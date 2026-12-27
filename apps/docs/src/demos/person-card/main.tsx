import { PersonCard } from '@ghana-services/react';

export default function Example() {
  return (
    <ul className="gs-people">
      <li><PersonCard name="Ama Example" role="Chief Director" href="#ama" /></li>
      <li><PersonCard name="Kwame Example" role="Director, Permits" href="#kwame" /></li>
      <li><PersonCard name="Zainab Example" role="Director, Finance" href="#zainab" /></li>
    </ul>
  );
}
