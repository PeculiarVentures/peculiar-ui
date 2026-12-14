import type { Meta, StoryObj } from '@storybook/react-vite';
import { Autocomplete } from './index';
import { top100Films } from './top_100_films.docs';

const meta: Meta<typeof Autocomplete> = {
  title: 'Components/Autocomplete',
  component: Autocomplete,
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

type TStory = StoryObj<typeof Autocomplete>;

export const Playground: TStory = {};
