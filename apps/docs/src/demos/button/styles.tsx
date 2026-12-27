import { Button } from '@ghana-services/react';

export default function Example() {
  return (
    <div className="gs-button-group">
      <Button>Save and continue</Button>
      <Button variant="secondary">Save for later</Button>
      <Button variant="tonal">Add another person</Button>
      <Button variant="quiet">Cancel</Button>
    </div>
  );
}
