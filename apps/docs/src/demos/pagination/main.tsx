import { Pagination } from '@ghana-services/react';

export default function Example() {
  return <Pagination label="Search results" page={4} pages={12} href={(n) => `?page=${n}`} />;
}
