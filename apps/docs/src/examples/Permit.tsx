// The permit application in React. Nothing is sent anywhere. The answers stay in this browser tab.
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { BackLink, Breadcrumbs, Button, ErrorSummary, Notice, Radios, Select, StepIndicator, SummaryList, TextInput, Timeline } from '@ghana-services/react';
import { parseDigitalAddress, parsePhone } from '@ghana-services/core/ghana';
import { load, sample, save } from '../lib/permit';
import { url } from '../lib/url';

const titles = { start: 'Apply for a market stall permit', details: 'Your details', check: 'Check your answers', pay: 'Pay for your permit', done: 'Application sent' };
type Step = keyof typeof titles;
const to = (step: Step) => `?step=${step}`;
const stepNow = (): Step => { const step = new URLSearchParams(location.search).get('step'); return step && Object.hasOwn(titles, step) ? (step as Step) : 'start'; };

export default function Permit() {
  const [step, setStep] = useState<Step>('start');
  const box = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const go = (href: string) => { history.pushState(null, '', href); moved.current = true; setStep(stepNow()); };

  // The step is in the address, so the Back button and a refresh work. The answers never are.
  useEffect(() => {
    const back = () => { moved.current = true; setStep(stepNow()); };
    setStep(stepNow());
    addEventListener('popstate', back);
    return () => removeEventListener('popstate', back);
  }, []);

  // A new step is like a new page: it gets its own title, and people start at its heading, or at the answer they want to change.
  useEffect(() => {
    document.title = `${titles[step]} | Example`;
    if (!moved.current) return;
    moved.current = false;
    const field = location.hash && document.getElementById(location.hash.slice(1));
    if (field) { field.scrollIntoView({ block: 'center' }); field.focus({ preventScroll: true }); return; }
    scrollTo(0, 0);
    box.current?.querySelector('h1')?.focus({ preventScroll: true });
  }, [step]);

  const follow = (event: MouseEvent) => {
    const href = (event.target as Element).closest('a')?.getAttribute('href');
    if (!href?.startsWith('?step=') || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    go(href);
  };
  const View = { start: Start, details: Details, check: Check, pay: Pay, done: Done }[step];
  return <div className="permit" ref={box} onClick={follow}><View go={go} /></div>;
}

const Heading = ({ step }: { step: Step }) => <h1 tabIndex={-1}>{titles[step]}</h1>;
const Steps = ({ current }: { current: number }) => <StepIndicator steps={['Your details', 'Check', 'Pay']} current={current} />;
type Go = { go: (href: string) => void };

function Start() {
  return <>
    <Breadcrumbs items={[{ label: 'Home', href: url('/examples/agency/') }, { label: 'Market stall permit' }]} />
    <Heading step="start" />
    <p>You need a permit to sell from a fixed stall in a public market.</p>
    <ul><li>It costs GH₵ 120.00 and lasts one year.</li><li>Applying takes about 5 minutes.</li><li>We decide within 15 working days.</li></ul>
    <Button size="large" href={to('details')} iconEnd="arrow-right">Start now</Button>
  </>;
}

type Errors = Partial<Record<'name' | 'phone' | 'address' | 'market', string>>;
function Details({ go }: Go) {
  const [saved] = useState(load);
  const [errors, setErrors] = useState<Errors>({});
  const [tries, setTries] = useState(0);
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const answers = new FormData(event.currentTarget);
    const read = (key: string) => String(answers.get(key) ?? '').trim();
    const name = read('name'), market = read('market'), typed = read('address');
    const phone = parsePhone(read('phone'));
    const address = typed ? parseDigitalAddress(typed) : undefined; // People may leave it empty.
    const wrong: Errors = {};
    if (!name) wrong.name = 'Enter your full name';
    if (!phone.ok) wrong.phone = phone.message;
    if (address && !address.ok) wrong.address = address.message;
    if (!market) wrong.market = 'Choose a market';
    if (!phone.ok || (address && !address.ok) || Object.keys(wrong).length) {
      setErrors(wrong);
      setTries(tries + 1);
      document.title = `Error: ${titles.details} | Example`;
      return;
    }
    save({ name, phone: phone.display, address: address?.value ?? '', market });
    go(to('check'));
  };
  const list = Object.entries(errors).map(([id, text]) => ({ text, href: `#${id}` }));
  return <>
    <BackLink href={to('start')} />
    {list.length > 0 && <ErrorSummary key={tries} focus errors={list} />}
    <Steps current={1} />
    <Heading step="details" />
    <p>Please use made-up details. This is only an example.</p>
    <form className="gs-stack" onSubmit={send} noValidate>
      <TextInput id="name" label="Full name" autoComplete="off" required defaultValue={saved.name} error={errors.name} />
      <TextInput id="phone" label="Phone number" hint="For example, 024 000 0000" type="tel" width="medium" autoComplete="off" required defaultValue={saved.phone} error={errors.phone} />
      <TextInput id="address" label="Digital address" hint="For example, GA-000-0000. Leave it empty if you do not know it." width="medium" code autoCapitalize="characters" autoComplete="off" defaultValue={saved.address} error={errors.address} />
      <Select id="market" label="Which market?" required options={['Sample Market', 'Example Lorry Park', 'Test Junction Market']} defaultValue={saved.market} error={errors.market} />
      <Button type="submit">Continue</Button>
    </form>
  </>;
}

function Check() {
  const [answers] = useState(() => ({ ...sample, ...load() }));
  const edit = (id: string) => `${to('details')}#${id}`;
  return <>
    <BackLink href={to('details')} />
    <Steps current={2} />
    <Heading step="check" />
    <SummaryList rows={[
      { label: 'Full name', value: answers.name, change: edit('name') }, { label: 'Phone number', value: answers.phone, change: edit('phone') },
      { label: 'Digital address', value: answers.address || 'Not given', change: edit('address') }, { label: 'Market', value: answers.market, change: edit('market') },
    ]} />
    <p>By continuing, you confirm that these details are true.</p>
    <Button href={to('pay')}>Continue to payment</Button>
  </>;
}

function Pay({ go }: Go) {
  const [network, setNetwork] = useState('');
  const [error, setError] = useState<string>();
  const [tries, setTries] = useState(0);
  const send = (event: FormEvent) => {
    event.preventDefault();
    if (network) { go(to('done')); return; }
    setError('Choose a mobile money service');
    setTries(tries + 1);
    document.title = `Error: ${titles.pay} | Example`;
  };
  return <>
    <BackLink href={to('check')} />
    {error && <ErrorSummary key={tries} focus errors={[{ text: error, href: '#network' }]} />}
    <Steps current={3} />
    <Heading step="pay" />
    <form className="gs-stack" onSubmit={send} noValidate>
      <SummaryList rows={[{ label: 'You are paying', value: 'Sample Permits Office' }, { label: 'For', value: 'Market stall permit, 1 year' }, { label: 'Amount', value: 'GH₵ 120.00' }]} />
      <Radios id="network" legend="Which mobile money service do you use?" value={network} onChange={setNetwork} error={error} options={[{ value: 'mtn', label: 'MTN MoMo' }, { value: 'telecel', label: 'Telecel Cash' }, { value: 'at', label: 'AT Money' }]} />
      <TextInput id="wallet" label="Mobile money number" type="tel" width="medium" defaultValue="024 000 0000" autoComplete="off" />
      <Notice kind="warning" title="We will never ask for your PIN"><p>You enter it only on your own phone. In this example no request is sent and no money moves.</p></Notice>
      <Button type="submit">Pay GH₵ 120.00</Button>
    </form>
  </>;
}

function Done() {
  const [{ phone }] = useState(() => ({ ...sample, ...load() }));
  return <div className="gs-stack">
    <Heading step="done" />
    <Notice kind="success" title="We have your payment of GH₵ 120.00"><p>Your reference is <strong>SP-0000-0000</strong></p></Notice>
    <h2>What happens next</h2>
    <Timeline label="Your application" events={[{ title: 'We got your application', state: 'done' }, { title: 'We check your details', text: 'You do not need to do anything.', state: 'now' }, { title: 'We text you the result', text: 'Within 15 working days', state: 'next' }]} />
    <p>We will text the result to {phone}. You do not need to visit an office.</p>
    <p>If you have not heard from us by then, call 030 000 0000 with your reference.</p>
    <Button variant="secondary" href={url('/examples/')}>Back to the examples</Button>
  </div>;
}
