import { DateInput } from '@ghana-services/react';

export default function Example() {
  return (
    <DateInput id="expiry" legend="When does it expire?" error="Expiry date must include a year" errorIn={['year']} defaultValue={{ day: '27', month: '3' }} />
  );
}
