import type { ReactNode } from "react";
import { Button, type ButtonProps } from "./button";
import { Dialog, type DialogProps } from "./dialog";

export type AlertDialogTone = "default" | "destructive";

export interface AlertDialogProps
  extends Omit<DialogProps, "footer" | "role"> {
  confirmLabel?: ReactNode;
  cancelLabel?: ReactNode;
  tone?: AlertDialogTone;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmDisabled?: boolean;
  cancelDisabled?: boolean;
  closeOnConfirm?: boolean;
  confirmProps?: Omit<ButtonProps, "children" | "onPress" | "disabled">;
  cancelProps?: Omit<ButtonProps, "children" | "onPress" | "disabled">;
}

/**
 * Confirmation dialog built on Dialog with role="alertdialog".
 * Defaults dismissOnBackdrop to false so users confirm or cancel explicitly.
 */
export function AlertDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "default",
  onConfirm,
  onCancel,
  confirmDisabled = false,
  cancelDisabled = false,
  closeOnConfirm = true,
  dismissOnBackdrop = false,
  dismissOnEscape = true,
  confirmProps,
  cancelProps,
  children,
  ...rest
}: AlertDialogProps) {
  const handleCancel = () => {
    onCancel?.();
    onOpenChange?.(false);
  };

  const handleConfirm = () => {
    onConfirm?.();
    if (closeOnConfirm) {
      onOpenChange?.(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      dismissOnBackdrop={dismissOnBackdrop}
      dismissOnEscape={dismissOnEscape}
      role="alertdialog"
      footer={
        <>
          <Button
            tone="outline"
            controlSize="sm"
            disabled={cancelDisabled}
            onPress={handleCancel}
            {...cancelProps}
          >
            {cancelLabel}
          </Button>
          <Button
            tone={tone === "destructive" ? "destructive" : "primary"}
            controlSize="sm"
            disabled={confirmDisabled}
            onPress={handleConfirm}
            {...confirmProps}
          >
            {confirmLabel}
          </Button>
        </>
      }
      {...rest}
    >
      {children}
    </Dialog>
  );
}
