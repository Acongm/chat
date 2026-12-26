'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { PlatformThemeSwitch } from '@acongm-peng/platform-header';
import { Button, type ButtonProps } from '@/components/ui/button';
import {
  applyTheme,
  readTheme,
  setTheme,
  watchSystemTheme,
  type AcongmTheme,
} from '@/lib/theme';

const THEME_ORDER: AcongmTheme[] = ['system', 'light', 'dark'];

const THEME_META: Record<
  AcongmTheme,
  { label: string; nextLabel: string; icon: typeof Sun }
> = {
  system: { label: '跟随系统', nextLabel: '切换到浅色模式', icon: Monitor },
  light: { label: '浅色模式', nextLabel: '切换到深色模式', icon: Sun },
  dark: { label: '深色模式', nextLabel: '切换到跟随系统', icon: Moon },
};

export type ThemeToggleProps = Omit<ButtonProps, 'children' | 'onClick'> & {
  showLabel?: boolean;
};

const subscribeTheme = (sync: () => void) => {
  const onFocus = () => {
    applyTheme(readTheme());
    sync();
  };
  window.addEventListener('acongm-theme-applied', sync);
  window.addEventListener('acongm-theme-change', sync);
  window.addEventListener('focus', onFocus);
  return () => {
    window.removeEventListener('acongm-theme-applied', sync);
    window.removeEventListener('acongm-theme-change', sync);
    window.removeEventListener('focus', onFocus);
  };
};

const useChatTheme = () =>
  useSyncExternalStore<AcongmTheme>(subscribeTheme, readTheme, () => 'system');

const selectTheme = (theme: AcongmTheme) => {
  setTheme(theme);
  window.dispatchEvent(new Event('acongm-theme-change'));
};

export const ChatHeaderThemeSwitch = () => {
  const theme = useChatTheme();
  useEffect(
    () => watchSystemTheme(theme, () => window.dispatchEvent(new Event('acongm-theme-applied'))),
    [theme],
  );
  return <PlatformThemeSwitch value={theme} onValueChange={selectTheme} />;
};

export function ThemeToggle({ showLabel = true, ...buttonProps }: ThemeToggleProps) {
  const theme = useChatTheme();
  const meta = THEME_META[theme];
  const Icon = meta.icon;
  const nextTheme = useMemo(() => {
    const index = THEME_ORDER.indexOf(theme);
    return THEME_ORDER[(index + 1) % THEME_ORDER.length] ?? 'system';
  }, [theme]);

  return (
    <Button
      variant="ghost"
      size={showLabel ? 'default' : 'icon'}
      title={meta.nextLabel}
      aria-label={`${meta.label}，${meta.nextLabel}`}
      {...buttonProps}
      onClick={() => selectTheme(nextTheme)}
    >
      <Icon className="size-4" aria-hidden />
      {showLabel ? <span>{meta.label}</span> : null}
    </Button>
  );
}
