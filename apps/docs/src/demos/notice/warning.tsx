import { Notice } from '@gsds/react';

export default function Example() {
  return (
    <Notice kind="warning" title="Your permit expires in 14 days"><p><a href="#renew">Renew it now</a> to avoid a new application.</p></Notice>
  );
}
