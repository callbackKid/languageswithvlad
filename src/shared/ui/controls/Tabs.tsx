import './Tabs.css';

import { type FC, type ReactNode, createContext, use, useEffect, useRef } from 'react';

import { useTabs } from '@/shared/lib/useTabs';

import Button from './Button';

type TabsContextValue = {
  value: string;
  onChange: (value: string) => void;
  tabListProps: ReturnType<typeof useTabs>['tabListProps'];
  tabProps: ReturnType<typeof useTabs>['tabProps'];
  panelProps: ReturnType<typeof useTabs>['panelProps'];
};

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabsContext = (): TabsContextValue => {
  const context = use(TabsContext);

  if (!context) {
    throw new Error('Tab components must be used inside <Tabs>.');
  }

  return context;
};

export type TabsProps = {
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
};

const Tabs: FC<TabsProps> = ({ value, onChange, children }) => {
  const { tabListProps, tabProps, panelProps } = useTabs(value);

  return (
    <TabsContext value={{ value, onChange, tabListProps, tabProps, panelProps }}>
      {children}
    </TabsContext>
  );
};

export type TabListProps = {
  label: string;
  className?: string | undefined;
  children: ReactNode;
};

export const TabList: FC<TabListProps> = ({ label, className, children }) => {
  const { value, tabListProps } = useTabsContext();
  const listRef = useRef<HTMLDivElement>(null);

  // Keep the selected tab visible inside horizontally scrollable tab bars on narrow screens.
  useEffect(() => {
    const list = listRef.current;
    const open = list?.querySelector<HTMLElement>('[aria-selected="true"]');

    if (!list || !open) {
      return;
    }

    const box = list.getBoundingClientRect();
    const own = open.getBoundingClientRect();

    if (own.left < box.left || own.right > box.right) {
      list.scrollLeft += own.left - box.left - (box.width - own.width) / 2;
    }
  }, [value]);

  return (
    <div
      ref={listRef}
      className={['tabs', className].filter(Boolean).join(' ')}
      role="tablist"
      tabIndex={-1}
      aria-label={label}
      onKeyDown={tabListProps.onKeyDown}
      onBlur={tabListProps.onBlur}
    >
      {children}
    </div>
  );
};

export type TabProps = {
  id: string;
  count?: number | undefined;
  children: ReactNode;
};

export const Tab: FC<TabProps> = ({ id, count, children }) => {
  const { onChange, tabProps } = useTabsContext();

  const attributes = tabProps(id);

  return (
    <Button
      variant="unstyled"
      className="tab"
      role="tab"
      id={attributes.id}
      aria-controls={attributes['aria-controls']}
      aria-selected={attributes['aria-selected']}
      tabIndex={attributes.tabIndex}
      onFocus={attributes.onFocus}
      onClick={() => onChange(id)}
    >
      {children}
      {count !== undefined && <span className="count">{count}</span>}
    </Button>
  );
};

export type TabPanelProps = {
  id: string;
  className?: string | undefined;
  keepMounted?: boolean | undefined;
  children?: ReactNode;
};

export const TabPanel: FC<TabPanelProps> = ({ id, className, keepMounted = false, children }) => {
  const { value, panelProps } = useTabsContext();

  const attributes = panelProps(id);
  const isActive = id === value;

  if (!isActive && !keepMounted) {
    return (
      <div
        role="tabpanel"
        id={attributes.id}
        aria-labelledby={attributes['aria-labelledby']}
        hidden={attributes.hidden}
        tabIndex={attributes.tabIndex}
      />
    );
  }

  return (
    <div
      className={className}
      role="tabpanel"
      id={attributes.id}
      aria-labelledby={attributes['aria-labelledby']}
      hidden={attributes.hidden}
      tabIndex={attributes.tabIndex}
    >
      {children}
    </div>
  );
};

export default Tabs;
