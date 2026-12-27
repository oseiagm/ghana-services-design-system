import { Notice } from '@ghana-services/react';

export default function Example() {
  return (
    <Notice kind="warning" title="Your permit expires in 14 days"><p><a href="#renew">Renew it now</a> to avoid a new application.</p></Notice>
  );
}
