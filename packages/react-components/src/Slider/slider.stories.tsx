import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from './index';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
};

export default meta;

type TStory = StoryObj<typeof Slider>;

export const Playground: TStory = {};
