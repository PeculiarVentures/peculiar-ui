import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{J as l,Q as e,V as c,Z as i,dt as a,q as o}from"./iframe-Cme-EKnJ.js";import{n as s,r,t}from"./create_dialog.stories-DdQIQLOC.js";function u(n){let l={code:`code`,h2:`h2`,p:`p`,pre:`pre`,...e(),...n.components};return f.jsxs(f.Fragment,{children:[f.jsx(o,{of:s}),`
`,f.jsx(l.h2,{id:`overview`,children:`Overview`}),`
`,f.jsxs(l.p,{children:[`Generic hook factory for managing dialog state. The `,f.jsx(l.code,{children:`createDialog`}),` function creates a reusable hook that manages the open/close state of a dialog component and provides parameters to the dialog when opened.`]}),`
`,f.jsx(l.h2,{id:`usage`,children:`Usage`}),`
`,f.jsxs(l.p,{children:[`The `,f.jsx(l.code,{children:`createDialog`}),` function is a factory that accepts a component function and returns a hook. The component function receives `,f.jsx(l.code,{children:`openParams`}),` (the parameters passed when opening the dialog) and a `,f.jsx(l.code,{children:`close`}),` function.`]}),`
`,f.jsx(l.pre,{children:f.jsx(l.code,{className:`language-tsx`,children:`import {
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
`,f.jsx(l.h2,{id:`demo`,children:`Demo`}),`
`,f.jsx(c,{of:t})]})}function d(n={}){let{wrapper:l}={...e(),...n.components};return l?f.jsx(l,{...n,children:f.jsx(u,{...n})}):u(n)}var f;function p(){return(p=n((()=>{f=a(),i(),l(),r()})))()}p();export{d as default};