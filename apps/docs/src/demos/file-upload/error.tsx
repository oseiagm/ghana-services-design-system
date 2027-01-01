import { FileUpload } from '@gsds/react';

export default function Example() {
  return (
    <FileUpload id="old-licence" label="Upload your driver's licence" hint="JPG, PNG or PDF, up to 5 MB" error="The file must be smaller than 5 MB" />
  );
}
