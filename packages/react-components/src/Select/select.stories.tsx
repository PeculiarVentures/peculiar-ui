import type { Meta, StoryObj } from '@storybook/react-vite';
import { top100Films } from '../Autocomplete/top_100_films.docs';
import { Select } from './index';

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  args: {
    options: top100Films,
    placeholder: 'Select a movie',
    getOptionLabel: (option: any) => option.title,
  },
  tags: ['autodocs'],
  argTypes: {
    options: {
      control: false,
    },
    getOptionLabel: {
      control: false,
    },
    defaultValue: {
      control: false,
    },
    value: {
      control: false,
    },
    filterOptions: {
      control: false,
    },
    popoverProps: {
      control: false,
    },
  },
};

export default meta;

type TStory = StoryObj<typeof Select>;

export const Playground: TStory = {};
