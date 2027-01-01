import { Icon, KeyPoints } from '@gsds/react';

export default function Example() {
  return (
    <KeyPoints>
      <li><Icon name="phone" /><h3>Pay only the official way</h3><p>Use mobile money or the bank. Offices do not take cash.</p></li>
      <li><Icon name="document" /><h3>Read the printout</h3><p>Check every letter before you sign.</p></li>
      <li><Icon name="alert" /><h3>Someone asks for extra money?</h3><p>Do not pay. <a href="#report">Tell us what happened</a></p></li>
    </KeyPoints>
  );
}
