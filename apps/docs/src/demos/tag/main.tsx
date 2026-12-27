import { Tag } from '@ghana-services/react';

export default function Example() {
  return (
    <ul className="gs-tags">
      <li><Tag>Not started</Tag></li>
      <li><Tag kind="info">In review</Tag></li>
      <li><Tag kind="success">Approved</Tag></li>
      <li><Tag kind="warning">Expires soon</Tag></li>
      <li><Tag kind="danger">Refused</Tag></li>
    </ul>
  );
}
