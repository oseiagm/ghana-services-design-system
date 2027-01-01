import { PersonCard } from '@gsds/react';

export default function Example() {
  return (
    <ul className="gs-people">
      <li><PersonCard name="Dr. Alhassan Iddrisu" role="Government Statistician" href="#iddrisu" /></li>
      <li><PersonCard name="Omar Seidu" role="Deputy, Social and Population Statistics" href="#seidu" /></li>
      <li><PersonCard name="Abena Osei-Akoto" role="Director, Survey and Census Organisation" href="#osei-akoto" /></li>
    </ul>
  );
}
