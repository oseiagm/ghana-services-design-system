import { Media } from '@ghana-services/react';
import arch from '../../assets/photos/independence-arch.jpg';

export default function Example() {
  return (
    <Media caption="The Independence Arch in Accra." credit="See our licences and credits page">
      <img src={arch.src} width={arch.width} height={arch.height} alt="A tall stone arch with a black star on top" />
    </Media>
  );
}
