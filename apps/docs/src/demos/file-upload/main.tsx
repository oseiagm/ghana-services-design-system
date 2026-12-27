import { FileUpload } from '@ghana-services/react';

export default function Example() {
  return (
    <FileUpload id="passport-photo" label="Upload a photo of your passport" hint="JPG, PNG or PDF, up to 5 MB" accept="image/jpeg,image/png,application/pdf" />
  );
}
