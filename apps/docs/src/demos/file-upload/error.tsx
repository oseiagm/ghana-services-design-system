import { FileUpload } from '@ghana-services/react';

export default function Example() {
  return (
    <FileUpload id="permit" label="Upload your old permit" hint="JPG, PNG or PDF, up to 5 MB" error="The file must be smaller than 5 MB" />
  );
}
