import { useEffect, useSyncExternalStore } from 'react';
import {
  applyTheme,
  readTheme,
  setTheme,
  watchSystemTheme,
  type AcongmTheme,
} from '@acongm-peng/platform-header/theme';

/**
 * __CUSTOM__TAG__
 * @purpose 让独立 Chat 顶栏跟随共享偏好，以及宿主和系统触发的主题更新。
 * @reason 只有本地选择需要通知宿主，回放宿主主题时不能再次上报。
 */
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

export const useChatHeaderTheme = () => {
  const theme = useChatTheme();
  useEffect(
    () => watchSystemTheme(theme, () => window.dispatchEvent(new Event('acongm-theme-applied'))),
    [theme],
  );
  return { value: theme, onValueChange: selectTheme };
};
