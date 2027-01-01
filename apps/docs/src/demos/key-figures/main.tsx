import { KeyFigures } from '@gsds/react';

export default function Example() {
  return (
    <KeyFigures figures={[
      { value: '5.4%', label: 'inflation', note: 'November 2026, down from 5.5%' },
      { value: '6.9%', label: 'economic growth', note: 'July to September 2026' },
      { value: '34.4 million', label: 'people in Ghana', note: '2026' },
    ]} />
  );
}
