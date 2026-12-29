'use client';

import type { ReactNode } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { X } from '@acongm-peng/platform-header/icons';
import { useChatSurface } from '../ChatUiProvider';

export type WorkspacePanelSheetProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

/**
 * __CUSTOM__TAG__
 * @purpose 移动面板交由 Base UI 管理焦点和关闭，联邦模式只覆盖所属的 Chat 实例。
 * @reason 跨出 ShadowRoot 会丢失样式，锁定宿主文档也会阻断其他项目的导航。
 */
export function WorkspacePanelSheet({
  open,
  title,
  onClose,
  children,
}: WorkspacePanelSheetProps) {
  const { portalContainer, active } = useChatSurface();

  return (
    <Dialog.Root
      open={open && active !== false}
      modal={portalContainer ? 'trap-focus' : true}
      onOpenChange={(next) => { if (!next) onClose(); }}
    >
      <Dialog.Portal container={portalContainer} className="acongm-workspace-sheet">
        <Dialog.Backdrop className="acongm-workspace-sheet__backdrop" />
        <Dialog.Popup className="acongm-workspace-sheet__panel">
          <div className="acongm-workspace-sheet__header">
            <Dialog.Title render={<strong />}>{title}</Dialog.Title>
            <Dialog.Close className="acongm-workspace-sheet__close" title="关闭" aria-label="关闭">
              <X size={16} aria-hidden />
            </Dialog.Close>
          </div>
          <div className="acongm-workspace-sheet__body">{children}</div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
