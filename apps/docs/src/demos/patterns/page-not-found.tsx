import { Search } from '@ghana-services/react';

export default function Example() {
  return (
    <div className="gs-stack">
      <h2>Page not found</h2>
      <p>If you typed the web address, check that it is correct.</p>
      <p>If you pasted the web address, check that you copied all of it.</p>
      <p>If the address is correct, or you followed a link or button, <a href="#home">start from the home page</a>, search for what you need or call 030 000 0000.</p>
      <Search id="not-found-search" label="Search this website" action="#search" />
    </div>
  );
}
