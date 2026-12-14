import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '../Box';
import { FlexContainer, Flex } from './index';

const meta: Meta<typeof FlexContainer> = {
  title: 'Components/Flex',
  component: FlexContainer,
  subcomponents: { Flex },
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'A flexbox layout: `FlexContainer` lays out its `Flex` children.',
      },
    },
  },
  args: {
    children: (
      <>
        <Flex>1</Flex>
        <Flex>2</Flex>
        <Flex>3</Flex>
      </>
    ),
  },
  argTypes: {
    children: {
      control: false,
    },
    // @ts-expect-error: `component` is not a valid prop
    component: {
      control: false,
    },
  },
};

export default meta;

type TStory = StoryObj<typeof FlexContainer>;

export const Playground: TStory = {};

/** Auto-layout gives equal space to all items. When you set the width of one item, the others resize to match it. */
export const AutoLayout = () => (
  <FlexContainer gap={20}>
    <Flex
      size="grow"
      component={Box}
      background="gray-5"
    >
      size=grow
    </Flex>
    <Flex
      component={Box}
      background="gray-8"
      style={{
        width: '60%',
      }}
    >
      size=60%
    </Flex>
    <Flex
      size="grow"
      component={Box}
      background="gray-5"
    >
      size=grow
    </Flex>
  </FlexContainer>
);

/** With `size="auto"` an item sizes itself to the width of its content. */
export const VariableWidth = () => (
  <FlexContainer gap={20}>
    <Flex
      size="auto"
      component={Box}
      background="gray-5"
    >
      size=auto
    </Flex>
    <Flex
      component={Box}
      background="gray-8"
      style={{
        width: '60%',
      }}
    >
      size=60%
    </Flex>
    <Flex
      size="grow"
      component={Box}
      background="gray-5"
    >
      size=grow
    </Flex>
  </FlexContainer>
);

export const Column = () => (
  <FlexContainer
    gap={10}
    direction="column"
  >
    <Flex
      component={Box}
      background="gray-5"
    >
      1
    </Flex>
    <Flex
      component={Box}
      background="gray-5"
    >
      2
    </Flex>
    <Flex
      component={Box}
      background="gray-5"
    >
      3
    </Flex>
  </FlexContainer>
);
