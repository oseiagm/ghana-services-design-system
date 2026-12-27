import { Timeline } from '@ghana-services/react';

export default function Example() {
  return (
    <Timeline label="Your application" events={[
      { title: 'We got your application', date: '2 March 2027', state: 'done' },
      { title: 'We are checking your documents', date: 'Started 4 March 2027', text: 'You do not need to do anything.', state: 'now' },
      { title: 'We text you the result', date: 'By 23 March 2027', state: 'next' },
    ]} />
  );
}
