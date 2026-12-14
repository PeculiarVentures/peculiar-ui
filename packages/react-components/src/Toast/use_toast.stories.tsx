import { useToast, ToastProvider, type IBaseToastType } from './index';

const meta = {
  title: 'Hooks/useToast',
  component: useToast,
};

export default meta;

const ToastStatuses = () => {
  const { addToast, removeAllToasts } = useToast();
  const statuses: IBaseToastType['variant'][] = ['success', 'wrong', 'attention', 'pending'];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'baseline',
        gap: 10,
      }}
    >
      {statuses.map((status) => (
        <button
          key={status}
          type="button"
          onClick={() => {
            addToast({
              message: `${status} toast`,
              variant: status,
              disableIcon: false,
              isClosable: true,
            });
          }}
        >
          Show {status} toast
        </button>
      ))}
      <button
        type="button"
        onClick={removeAllToasts}
      >
        Remove all toasts
      </button>
    </div>
  );
};

export const Demo = () => (
  <ToastProvider maxToasts={4}>
    <ToastStatuses />
  </ToastProvider>
);
