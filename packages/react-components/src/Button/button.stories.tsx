import type { Meta, StoryObj } from '@storybook/react-vite';
import { CloseIcon, PlusIcon } from '../icons';
import { Button } from './index';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Buttons allow users to take actions, and make choices, with a single tap.',
      },
    },
  },
  args: {
    children: 'Action',
  },
  argTypes: {
    children: {
      control: 'text',
    },
    startIcon: {
      control: false,
    },
    endIcon: {
      control: false,
    },
    // @ts-expect-error: `component` is not a valid prop
    component: {
      control: false,
    },
  },
};

export default meta;

type TStory = StoryObj<typeof Button>;

export const Playground: TStory = {};

/** The default `text` variant. */
export const Text = () => (
  <>
    <Button>Text</Button>
    <Button disabled>Disabled</Button>
  </>
);

export const Contained = () => (
  <>
    <Button variant="contained">Contained</Button>
    <Button
      variant="contained"
      disabled
    >
      Disabled
    </Button>
  </>
);

export const Outlined = () => (
  <>
    <Button variant="outlined">Outlined</Button>
    <Button
      variant="outlined"
      disabled
    >
      Disabled
    </Button>
  </>
);

/** Use the `size` prop to change the size of the button: `small`, `medium` (default) or `large`. */
export const Sizes = () => (
  <>
    <Button
      variant="contained"
      size="small"
    >
      Small
    </Button>
    <Button
      variant="contained"
      size="medium"
    >
      Medium
    </Button>
    <Button
      variant="contained"
      size="large"
    >
      Large
    </Button>
  </>
);

/** Use the `color` prop to change the color of the button: `default` (default), `primary`, `secondary`, `wrong` or `white`. */
export const DefaultColor = () => (
  <>
    <Button>Text</Button>
    <Button variant="contained">Contained</Button>
    <Button variant="outlined">Outlined</Button>
  </>
);

export const PrimaryColor = () => (
  <>
    <Button color="primary">Text</Button>
    <Button
      color="primary"
      variant="contained"
    >
      Contained
    </Button>
    <Button
      color="primary"
      variant="outlined"
    >
      Outlined
    </Button>
  </>
);

export const SecondaryColor = () => (
  <>
    <Button color="secondary">Text</Button>
    <Button
      color="secondary"
      variant="contained"
    >
      Contained
    </Button>
    <Button
      color="secondary"
      variant="outlined"
    >
      Outlined
    </Button>
  </>
);

export const WrongColor = () => (
  <>
    <Button color="wrong">Text</Button>
    <Button
      color="wrong"
      variant="contained"
    >
      Contained
    </Button>
    <Button
      color="wrong"
      variant="outlined"
    >
      Outlined
    </Button>
  </>
);

/** Meant for dark backgrounds. */
export const WhiteColor = () => (
  <div
    className="bg-dark"
    style={{ display: 'flex', gap: 10, padding: 10 }}
  >
    <Button color="white">Text</Button>
    <Button
      color="white"
      variant="contained"
    >
      Contained
    </Button>
    <Button
      color="white"
      variant="outlined"
    >
      Outlined
    </Button>
  </div>
);

/** Use `startIcon` or `endIcon` to place an icon before or after the label. */
export const WithIcons = () => (
  <>
    <Button
      color="primary"
      variant="outlined"
      startIcon={<PlusIcon />}
    >
      Add
    </Button>
    <Button
      color="wrong"
      variant="contained"
      endIcon={<CloseIcon />}
    >
      Remove
    </Button>
  </>
);
