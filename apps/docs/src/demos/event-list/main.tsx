import { EventList } from '@gsds/react';

export default function Example() {
  return (
    <EventList items={[
      { title: 'Independence Day', href: '#independence', date: '2027-03-06', time: 'all day', place: 'All regions' },
      { title: 'New figures on economic growth', href: '#growth', date: '2027-03-10', time: 'online', place: 'Ghana Statistical Service' },
      { title: 'Training for shop owners', date: '2027-04-02', time: '2pm to 4pm', place: 'Kumasi', cancelled: true },
    ]} />
  );
}
