import { Tabs } from '@ghana-services/react';

export default function Example() {
  return (
    <Tabs label="Ways to pay" tabs={[
      { id: 'momo', label: 'Mobile money', content: <p>Approve the payment on your phone. It takes about a minute.</p> },
      { id: 'bank', label: 'Bank', content: <p>Take your invoice number to any branch.</p> },
      { id: 'office', label: 'At an office', content: <p>Pay at the cash desk between 8am and 4pm, Monday to Friday.</p> },
    ]} />
  );
}
