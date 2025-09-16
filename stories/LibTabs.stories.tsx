import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '../src/components/Tabs';

const meta = {
  title: 'Library/Tabs',
  component: Tabs,
  parameters: { layout: 'centered' },
  tags: ['autodocs']
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => (
    <div style={{ width: 400 }}>
      <Tabs defaultIndex={1}>
        <TabList style={{ display: 'flex', gap: 8 }}>
          <Tab index={0}>Account</Tab>
          <Tab index={1}>Password</Tab>
          <Tab index={2}>Billing</Tab>
        </TabList>
        <TabPanels>
          <TabPanel index={0}>Account content</TabPanel>
          <TabPanel index={1}>Password content</TabPanel>
          <TabPanel index={2}>Billing content</TabPanel>
        </TabPanels>
      </Tabs>
    </div>
  )
};