import React from 'react';

export interface TabsProps {
  defaultIndex?: number;
  onChange?: (index: number) => void;
  children: React.ReactNode;
}

interface TabsContextValue {
  selectedIndex: number;
  setSelectedIndex: (index: number) => void;
  labelIdPrefix: string;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

export const Tabs: React.FC<TabsProps> = ({ defaultIndex = 0, onChange, children }) => {
  const [selectedIndex, setSelectedIndex] = React.useState(defaultIndex);
  const labelIdPrefix = React.useId();

  const value = React.useMemo(
    () => ({ selectedIndex, setSelectedIndex: (i: number) => { setSelectedIndex(i); onChange?.(i); }, labelIdPrefix }),
    [selectedIndex, onChange, labelIdPrefix]
  );

  return <TabsContext.Provider value={value}>{children}</TabsContext.Provider>;
};

export const TabList: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, ...rest }) => {
  return (
    <div role="tablist" {...rest}>
      {children}
    </div>
  );
};

export const Tab: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { index: number }> = ({ index, className, ...rest }) => {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error('Tab must be used within Tabs');
  const { selectedIndex, setSelectedIndex, labelIdPrefix } = ctx;
  const isSelected = selectedIndex === index;

  return (
    <button
      role="tab"
      id={`${labelIdPrefix}-tab-${index}`}
      aria-selected={isSelected}
      aria-controls={`${labelIdPrefix}-panel-${index}`}
      tabIndex={isSelected ? 0 : -1}
      className={[
        'px-3 py-2 text-sm rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        isSelected ? 'bg-blue-600 text-white' : 'bg-transparent text-blue-700 hover:bg-blue-50',
        className
      ].filter(Boolean).join(' ')}
      onClick={(e) => {
        rest.onClick?.(e);
        setSelectedIndex(index);
      }}
      {...rest}
    />
  );
};

export const TabPanels: React.FC<{ children: React.ReactNode }> = ({ children }) => <div>{children}</div>;

export const TabPanel: React.FC<React.HTMLAttributes<HTMLDivElement> & { index: number }> = ({ index, className, ...rest }) => {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error('TabPanel must be used within Tabs');
  const { selectedIndex, labelIdPrefix } = ctx;
  const isSelected = selectedIndex === index;

  return (
    <div
      role="tabpanel"
      id={`${labelIdPrefix}-panel-${index}`}
      aria-labelledby={`${labelIdPrefix}-tab-${index}`}
      hidden={!isSelected}
      className={['mt-3', className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
};

