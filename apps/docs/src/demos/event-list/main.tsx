import { EventList } from '@ghana-services/react';

export default function Example() {
  return (
    <EventList items={[
      { title: 'Permit help day', href: '#help', date: '2027-03-08', time: '9am to 3pm', place: 'Sample Permits Office, Ho' },
      { title: 'Public meeting on market fees', href: '#fees', date: '2027-03-18', time: '10am to noon', place: 'Online and at the Tamale office' },
      { title: 'Training for shop owners', date: '2027-04-02', time: '2pm to 4pm', place: 'Sample Hall, Kumasi', cancelled: true },
    ]} />
  );
}
