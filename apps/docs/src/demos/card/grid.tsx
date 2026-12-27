import { Card } from '@ghana-services/react';

export default function Example() {
  return (
    <div className="gs-card-grid">
      <Card title="Apply" href="#apply" level={4}><p>Start a new application.</p></Card>
      <Card title="Pay" href="#pay" level={4}><p>Pay a fee or a fine.</p></Card>
      <Card title="Check" href="#check" level={4}><p>See how your application is going.</p></Card>
    </div>
  );
}
