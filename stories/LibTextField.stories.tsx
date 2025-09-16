import type { Meta, StoryObj } from '@storybook/react';
import { TextField } from '../src/components/TextField';

const meta = {
  title: 'Library/TextField',
  component: TextField,
  parameters: { layout: 'centered' },
  tags: ['autodocs']
} satisfies Meta<typeof TextField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = { args: { label: 'Email', placeholder: 'name@example.com' } };
export const WithDescription: Story = {
  args: { label: 'Username', description: '3-15 characters', placeholder: 'yourname' }
};
export const WithError: Story = {
  args: { label: 'Password', type: 'password', error: 'Password is too weak' }
};