import { expect, type Page } from '@playwright/test';

/**
 * __CUSTOM__TAG__
 * @purpose 在独立站和联邦模块上验证同一套移动面板键盘交互。
 * @reason 联邦浮层须留在原实例的样式树内，按 Escape 后焦点应回到实际触发按钮。
 */
export const checkMobilePanel = async (page: Page) => {
  const threads = page.getByRole('button', { name: '会话', exact: true });
  const dialog = page.getByRole('dialog', { name: '会话' });
  const close = dialog.getByRole('button', { name: '关闭', exact: true });
  await threads.press('Enter');
  await expect(dialog).toBeInViewport();
  await expect(close).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.locator(':focus')).toHaveCount(1);
  await page.keyboard.press('Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(threads).toBeFocused();
  await threads.press('Enter');
  await close.click();
  await expect(dialog).toBeHidden();
  await expect(threads).toBeFocused();
  await threads.click();
  const backdrop = page.locator('.acongm-workspace-sheet__backdrop');
  await backdrop.click({ position: { x: 350, y: 100 } });
  await expect(dialog).toBeHidden();
};
