import { Pagination } from '@ghana-services/react';

export default function Example() {
  return <Pagination label="Notices" page={1} pages={3} href={(n) => `?page=${n}`} />;
}
