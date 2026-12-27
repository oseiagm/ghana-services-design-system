import { OneTimeCode } from '@ghana-services/react';

export default function Example() {
  return (
    <OneTimeCode id="old-code" hint="We sent 6 numbers to 024 000 0000." error="That code has run out. Ask for a new one." defaultValue="123456" />
  );
}
