import { useEffect } from "react";
import "./ConfirmDialog.css";

function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Confirm",
  cancelText = "Cancel",
  type = "warning",
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onCancel();
      } else if (e.key === "Enter") {
        // Prevent default submit behaviors elsewhere if enter was pressed
        e.preventDefault();
        onConfirm();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onCancel, onConfirm]);

  if (!isOpen) return null;

  return (
    <>
      <div className="confirm-overlay" onClick={onCancel}></div>
      <div className={`confirm-dialog confirm-${type}`} role="dialog" aria-modal="true">
        <div className="confirm-header">
          <h2>{title}</h2>
          <button className="confirm-close" onClick={onCancel} aria-label="Close dialog">
            ✕
          </button>
        </div>

        <div className="confirm-content">
          <p>{message}</p>
        </div>

        <div className="confirm-footer">
          <button
            className="confirm-btn cancel-btn"
            onClick={onCancel}
          >
            {cancelText}
          </button>
          <button
            className={`confirm-btn action-btn ${type}`}
            onClick={onConfirm}
            autoFocus
          >
            {confirmText}
          </button>
        </div>
      </div>
    </>
  );
}

export default ConfirmDialog;
