import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './index';

const meta: Meta<typeof TextField> = {
  title: 'Components/TextField',
  component: TextField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Text fields let users enter and edit text.',
      },
    },
  },
  args: {
    placeholder: 'Placeholder',
  },
  argTypes: {
    inputProps: {
      control: false,
    },
    inputRef: {
      control: false,
    },
    onChange: {
      control: false,
    },
  },
};

export default meta;

type TStory = StoryObj<typeof TextField>;

export const Playground: TStory = {};

export const FormProps = () => (
  <>
    <TextField
      defaultValue="Hello World"
      required
      label="Required"
    />
    <TextField
      defaultValue="Hello World"
      type="password"
      label="Password"
    />
    <TextField
      type="number"
      label="Number"
    />
    <TextField
      defaultValue="Hello World"
      readOnly
      label="Read Only"
    />
    <TextField
      defaultValue="Hello World"
      disabled
      label="Disabled"
    />
  </>
);

/** Use the `size` prop to change the size of the text field: `small`, `medium` (default) or `large`. */
export const Sizes = () => (
  <>
    <TextField
      size="small"
      defaultValue="Small"
      placeholder="Size"
    />
    <TextField
      size="medium"
      defaultValue="Medium"
      placeholder="Size"
    />
    <TextField
      size="large"
      defaultValue="Large"
      placeholder="Size"
    />
  </>
);

/** Supports only the `secondary` color. */
export const Color = () => (
  <TextField
    placeholder="Color"
    defaultValue="Secondary"
  />
);

/** The `error` prop toggles the error state. Use `errorText` to tell the user what is wrong. */
export const Validation = () => (
  <TextField
    error
    errorText="Incorrect entry."
    placeholder="Error"
    defaultValue="Hello World"
  />
);
