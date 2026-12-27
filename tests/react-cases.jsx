// A small page for tests/react.mjs. It does the things only React pages do: hold answers, draw again, and take parts away.
import { StrictMode, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import * as gs from '@ghana-services/react';
import { enhance } from '@ghana-services/core';
const { Autocomplete, Button, Checkboxes, CookieBanner, DateInput, Dialog, ErrorSummary, ExitThisPage, Filters, Header, OnThisPage, PasswordInput, Radios, Search, Select, Tabs, Textarea, TextInput } = gs;
function Page() {
  const [n, setN] = useState(0);
  const [there, setThere] = useState(true);
  const [all, setAll] = useState({ name: '', region: '', why: '', docs: ['b'], who: '', date: {}, office: '', topics: [] });
  const [pressed, setPressed] = useState(0);
  const [sent, setSent] = useState('');
  const box = useRef(null);
  const dialog = useRef(null);
  const set = (key) => (value) => setAll((a) => ({ ...a, [key]: value.target ? value.target.value : value }));
  return <main id="main">
    <button id="again" onClick={() => setN(n + 1)}>Draw again {n}</button>
    <button id="remove" onClick={() => setThere(false)}>Remove</button>
    <button id="fill" onClick={() => setAll({ ...all, name: 'Ama', region: 'Volta', why: 'Because', docs: ['a', 'b'], who: 'y', date: { day: '6', month: '3', year: '1987' }, office: 'Ho', topics: ['p'] })}>Fill</button>
    <button id="focus" onClick={() => box.current.focus()}>Focus</button>
    <button id="show" onClick={() => dialog.current.showModal()}>Show</button>
    <pre id="state">{JSON.stringify(all)}</pre><output id="sent">{sent}</output><output id="pressed">{pressed}</output>
    {there && <div id="parts">
      <Header name="Office" links={[{ label: 'About', href: '#about', links: [{ label: 'Us', href: '#us' }] }, { label: 'News', href: '#news' }]} />
      <ErrorSummary focus errors={[{ text: 'Same', href: '#name' }, { text: 'Same', href: '#name' }]} />
      <TextInput id="name" label="Name" value={all.name} onChange={set('name')} ref={box} />
      <Autocomplete id="region" label="Region" options={['Volta', 'Oti', 'Eastern', 'North East']} value={all.region} onChange={set('region')} required />
      <Textarea id="why" label="Why" maxCharacters={10} value={all.why} onChange={set('why')} />
      <Checkboxes id="docs" legend="Docs" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value={all.docs} onChange={set('docs')} />
      <Radios id="who" legend="Who" options={[{ value: 'x', label: 'X' }, { value: 'y', label: 'Y' }]} value={all.who} onChange={set('who')} />
      <DateInput id="date" legend="Date" value={all.date} onChange={set('date')} />
      <Select id="office" label="Office" options={['Ho', 'Wa']} value={all.office} onChange={set('office')} />
      <Filters id="topics" legend="Topics" options={[{ value: 'p', label: 'P' }, { value: 'q', label: 'Q' }]} value={all.topics} onChange={set('topics')} />
      <Tabs label="Tabs" tabs={[{ id: 'one', label: 'One', content: `One ${n}` }, { id: 'two', label: 'Two', content: `Two ${n}` }]} />
      <Dialog id="ask" title="Sure?" ref={dialog} actions={<Button command="close" commandfor="ask">Close</Button>}><p>Drawn {n}</p></Dialog>
      <Button id="opener" command="show-modal" commandfor="ask">Open</Button>
      <OnThisPage links={[{ id: 'name', label: 'Name' }, { id: 'last', label: 'Last' }]} />
      <ExitThisPage href="https://www.google.com/search?q=weather" />
      <CookieBanner service="Office" href="#cookies" name="case-cookies" />
      <form id="busy" onSubmit={(e) => { e.preventDefault(); setSent('busy'); }}><Button type="submit" loading onClick={() => setPressed(pressed + 1)}>Sending</Button></form>
      <form id="form" action={(data) => setSent(JSON.stringify([...data]))}>
        <Autocomplete id="town" label="Town" options={['Ho', 'Wa']} defaultValue="Ho" /><Textarea id="note" label="Note" maxCharacters={5} />
        <PasswordInput id="secret" minLength={4} /><Button type="submit">Send</Button>
      </form>
      <Search id="find" label="Find" onSubmit={(e) => { e.preventDefault(); setSent(`find ${new FormData(e.currentTarget).get('q')}`); }} />
    </div>}
    <div id="last">Last</div>
  </main>;
}
createRoot(document.getElementById('root')).render(<StrictMode><Page /></StrictMode>);
// Someone may run this by mistake. React's parts must not be changed by it.
window.enhanceAll = enhance;
