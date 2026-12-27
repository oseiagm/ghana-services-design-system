import { Button, Notice, Radios, SummaryList, TextInput } from '@ghana-services/react';

export default function Example() {
  return (
    <form className="gs-stack" action="#approve">
      <SummaryList rows={[{ label: 'You are paying', value: 'Sample Permits Office' }, { label: 'For', value: 'Market stall permit' }, { label: 'Amount', value: 'GH₵ 120.00' }]} />
      <Radios id="network" legend="Which mobile money service do you use?" options={[
        { value: 'mtn', label: 'MTN MoMo' },
        { value: 'telecel', label: 'Telecel Cash' },
        { value: 'at', label: 'AT Money' },
      ]} />
      <TextInput id="wallet" label="Mobile money number" hint="For example, 024 000 0000" type="tel" autoComplete="tel" width="medium" />
      <Notice kind="warning" title="We will never ask for your PIN"><p>You enter it only on your own phone, when the request arrives.</p></Notice>
      <Button type="submit">Pay GH₵ 120.00</Button>
    </form>
  );
}
