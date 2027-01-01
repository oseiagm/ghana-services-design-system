import { Accordion, AccordionItem } from '@gsds/react';

export default function Example() {
  return (
    <Accordion>
      <AccordionItem title="What do I need to register a vehicle?"><p>The customs documents, your Ghana Card and two passport photos.</p></AccordionItem>
      <AccordionItem title="When can I renew my roadworthy certificate?"><p>From one month before it runs out.</p></AccordionItem>
      <AccordionItem title="Can someone register my vehicle for me?"><p>Yes. They need a letter from you that gives them permission.</p></AccordionItem>
    </Accordion>
  );
}
