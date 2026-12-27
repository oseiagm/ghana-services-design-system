import { Accordion, AccordionItem } from '@ghana-services/react';

export default function Example() {
  return (
    <Accordion>
      <AccordionItem title="What documents do I need?"><p>Your Ghana Card and proof of address.</p></AccordionItem>
      <AccordionItem title="How long does it take?"><p>Most applications take 15 working days.</p></AccordionItem>
      <AccordionItem title="Can someone apply for me?"><p>Yes. They need a letter signed by you.</p></AccordionItem>
    </Accordion>
  );
}
