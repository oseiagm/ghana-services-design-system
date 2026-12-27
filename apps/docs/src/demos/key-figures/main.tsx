import { KeyFigures } from '@ghana-services/react';

export default function Example() {
  return (
    <KeyFigures figures={[
      { value: '8,910', label: 'permits given', note: '1,110 more than last year' },
      { value: '9 days', label: 'average wait' },
      { value: '94%', label: 'applied online' },
    ]} />
  );
}
