import { StepIndicator } from '@ghana-services/react';

export default function Example() {
  return <StepIndicator steps={['Your details', 'Check', 'Pay']} current={2} />;
}
