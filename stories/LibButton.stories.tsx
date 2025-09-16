import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../src/components/Button';

const meta = {
  title: 'Library/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs']
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { children: 'Primary' } };
export const Secondary: Story = { args: { children: 'Secondary', variant: 'secondary' } };
export const Ghost: Story = { args: { children: 'Ghost', variant: 'ghost' } };
export const Loading: Story = { args: { children: 'Loading', isLoading: true } };