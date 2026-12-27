// Shows the theme's four blocks in the editor.
( ( { blocks, element, blockEditor, components, serverSideRender: Preview, i18n } ) => {
  const el = element.createElement;
  const { __ } = i18n;
  const add = ( name, title, description, icon, attributes = {}, panel ) => blocks.registerBlockType( `ghana-services/${ name }`, {
    apiVersion: 3, title, description, icon, category: 'design', attributes, supports: { html: false, multiple: name === 'file-download' },
    edit: ( props ) => el( 'div', blockEditor.useBlockProps(), panel && panel( props ), el( components.Disabled, null, el( Preview, { block: `ghana-services/${ name }`, attributes: props.attributes } ) ) ),
    save: () => null,
  } );
  add( 'official-banner', __( 'Official website banner', 'ghana-services' ), __( 'Shows only on a .gov.gh address.', 'ghana-services' ), 'shield' );
  add( 'breadcrumbs', __( 'Breadcrumbs', 'ghana-services' ), __( 'Shows where the page sits in the website.', 'ghana-services' ), 'arrow-right-alt2' );
  add( 'mode-button', __( 'Dark mode button', 'ghana-services' ), __( 'Lets people switch between light and dark.', 'ghana-services' ), 'lightbulb' );
  add( 'file-download', __( 'File download', 'ghana-services' ), __( 'Links to a file and shows its type and size.', 'ghana-services' ), 'download', { id: { type: 'number', default: 0 }, title: { type: 'string', default: '' } }, ( { attributes, setAttributes } ) =>
    el( blockEditor.InspectorControls, null, el( components.PanelBody, { title: __( 'File', 'ghana-services' ) },
      el( blockEditor.MediaUploadCheck, null, el( blockEditor.MediaUpload, { value: attributes.id, onSelect: ( file ) => setAttributes( { id: file.id, title: attributes.title || file.title || '' } ), render: ( { open } ) => el( components.Button, { variant: 'secondary', onClick: open, style: { marginBottom: '1rem' } }, attributes.id ? __( 'Change the file', 'ghana-services' ) : __( 'Choose a file', 'ghana-services' ) ) } ) ),
      el( components.TextControl, { __nextHasNoMarginBottom: true, __next40pxDefaultSize: true, label: __( 'Name people will see', 'ghana-services' ), value: attributes.title, onChange: ( title ) => setAttributes( { title } ) } ) ) ) );
} )( window.wp );
