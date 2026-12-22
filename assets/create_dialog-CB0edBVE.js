import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as t,Q as n,V as r,Z as i,dt as a,q as o}from"./iframe-CY2KsKkg.js";import{n as s,r as c,t as l}from"./create_dialog.stories-B44Wkbfi.js";function u(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...n(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(o,{of:s}),`
`,f.jsx(t.h2,{id:`overview`,children:`Overview`}),`
`,f.jsxs(t.p,{children:[`Generic hook factory for managing dialog state. The `,f.jsx(t.code,{children:`createDialog`}),` function creates a reusable hook that manages the open/close state of a dialog component and provides parameters to the dialog when opened.`]}),`
`,f.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,f.jsxs(t.p,{children:[`The `,f.jsx(t.code,{children:`createDialog`}),` function is a factory that accepts a component function and returns a hook. The component function receives `,f.jsx(t.code,{children:`openParams`}),` (the parameters passed when opening the dialog) and a `,f.jsx(t.code,{children:`close`}),` function.`]}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-tsx`,children:`import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  createDialog,
} from '@peculiar/react-components';

interface IConfirmDialogParams {
  message: string;
  onConfirm: VoidFunction;
}

const useConfirmDialog = createDialog<IConfirmDialogParams>(({ openParams, close }) => {
  const handleConfirm = () => {
    openParams.onConfirm();
    close();
  };

  return (
    <Dialog
      open
      onClose={close}
    >
      <DialogTitle>Confirm Action</DialogTitle>
      <DialogContent dividers={false}>{openParams.message}</DialogContent>
      <DialogActions>
        <Button onClick={close}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleConfirm}
        >
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
});

// Usage in component
function MyComponent() {
  const confirmDialog = useConfirmDialog();

  return (
    <>
      <Button
        onClick={() => {
          confirmDialog.open({
            message: 'Are you sure?',
            onConfirm: () => {
              console.log('Confirmed!');
            },
          });
        }}
      >
        Open Dialog
      </Button>
      {confirmDialog.dialog}
    </>
  );
}
`})}),`
`,f.jsx(t.h2,{id:`demo`,children:`Demo`}),`
`,f.jsx(r,{of:l})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=a(),i(),t(),c()})))()}p();export{d as default};