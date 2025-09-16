import { default as React } from 'react';
export interface TabsProps {
    defaultIndex?: number;
    onChange?: (index: number) => void;
    children: React.ReactNode;
}
export declare const Tabs: React.FC<TabsProps>;
export declare const TabList: React.FC<React.HTMLAttributes<HTMLDivElement>>;
export declare const Tab: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & {
    index: number;
}>;
export declare const TabPanels: React.FC<{
    children: React.ReactNode;
}>;
export declare const TabPanel: React.FC<React.HTMLAttributes<HTMLDivElement> & {
    index: number;
}>;
