import { Feedback } from '@gsds/react';

export default function Example() {
  return (
    <Feedback
      action="#feedback"
      problemHref="#problem"
      thanks={{ title: 'Thank you for your answer', text: 'Answers like yours help us improve this website.' }}
    />
  );
}
