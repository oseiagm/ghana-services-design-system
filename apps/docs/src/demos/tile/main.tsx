import { Tile } from '@ghana-services/react';

export default function Example() {
  return (
    <ul className="gs-tiles">
      <li><Tile title="Work" href="#work" icon="work"><p>Permits, jobs and training</p></Tile></li>
      <li><Tile title="Health" href="#health" icon="health"><p>Clinics and insurance</p></Tile></li>
      <li><Tile title="Education" href="#education" icon="education"><p>Schools and exams</p></Tile></li>
    </ul>
  );
}
