import { useEffect, useSyncExternalStore } from 'react';
import {
  applyTheme,
  readTheme,
  setTheme,
  watchSystemTheme,
  type AcongmTheme,
} from '@acongm-peng/platform-header/theme';

// 跨站切换后，窗口重新获得焦点时读取共享偏好。
const subscribeTheme = (sync: () => void) => {
  const onFocus = () => {
    applyTheme(readTheme());
    sync();
  };
  window.addEventListener('acongm-theme-change', sync);
  window.addEventListener('focus', onFocus);
  return () => {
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
  useEffect(() => watchSystemTheme(theme), [theme]);
  return { value: theme, onValueChange: selectTheme };
};
