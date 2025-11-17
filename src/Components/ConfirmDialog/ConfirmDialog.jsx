import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import './ConfirmDialog.css';

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "تأكيد العملية",
  message = "هل أنت متأكد من تنفيذ هذه العملية؟",
  cancelText = "إلغاء",
  confirmText = "تأكيد",
  confirmColor = "primary",
  confirmVariant = "contained",
  children,
  size = "sm"
}) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth={size} style={{ direction: 'rtl' }}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        {message && (
          <DialogContentText sx={{ mb: children ? 2 : 0 }}>
            {message}
          </DialogContentText>
        )}
        {children}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          color={confirmColor}
          variant={confirmVariant}
        >
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
