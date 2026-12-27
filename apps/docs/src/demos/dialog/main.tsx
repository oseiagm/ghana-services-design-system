import { Button, Dialog } from '@ghana-services/react';

export default function Example() {
  return (
    <>
      <Button variant="danger" command="show-modal" commandfor="cancel-dialog">Cancel application</Button>
      <Dialog id="cancel-dialog" title="Cancel this application?" actions={
        <>
          <Button command="close" commandfor="cancel-dialog">Keep application</Button>
          <Button variant="danger" command="close" commandfor="cancel-dialog">Cancel application</Button>
        </>
      }>
        <p>We will delete your answers. You cannot undo this.</p>
      </Dialog>
    </>
  );
}
