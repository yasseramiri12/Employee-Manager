import React, { useEffect } from 'react';

export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    type = 'confirm', // 'confirm', 'alert', 'success', 'error'
    confirmText = 'OK',
    cancelText = 'Cancel'
}) {
    // Handle keyboard events
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            } else if (e.key === 'Enter' && type !== 'confirm') {
                onConfirm();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose, onConfirm, type]);

    if (!isOpen) return null;

    const getIcon = () => {
        switch (type) {
            case 'success':
                return <i className="bi bi-check-circle-fill" style={{ fontSize: '3rem', color: '#198754' }}></i>;
            case 'error':
                return <i className="bi bi-exclamation-triangle-fill" style={{ fontSize: '3rem', color: '#dc3545' }}></i>;
            case 'alert':
                return <i className="bi bi-info-circle-fill" style={{ fontSize: '3rem', color: '#0d6efd' }}></i>;
            default:
                return <i className="bi bi-question-circle-fill" style={{ fontSize: '3rem', color: '#362bda' }}></i>;
        }
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className="modal-backdrop"
                onClick={onClose}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 9998,
                    animation: 'fadeIn 0.2s ease-out'
                }}
            />

            {/* Modal */}
            <div
                style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 9999,
                    animation: 'scaleIn 0.2s ease-out'
                }}
            >
                <div
                    className="card border-0 shadow-lg"
                    style={{
                        minWidth: '400px',
                        maxWidth: '500px',
                        borderRadius: '12px'
                    }}
                >
                    <div className="card-body p-4">
                        {/* Icon */}
                        <div className="text-center mb-3">
                            {getIcon()}
                        </div>

                        {/* Title */}
                        {title && (
                            <h4 className="text-center mb-3" style={{ fontWeight: '600' }}>
                                {title}
                            </h4>
                        )}

                        {/* Message */}
                        <p className="text-center text-muted mb-4" style={{ whiteSpace: 'pre-line' }}>
                            {message}
                        </p>

                        {/* Buttons */}
                        <div className="d-flex gap-2 justify-content-center">
                            {type === 'confirm' && (
                                <button
                                    onClick={onClose}
                                    className="btn btn-outline-secondary"
                                    style={{ minWidth: '100px' }}
                                >
                                    {cancelText}
                                </button>
                            )}
                            <button
                                onClick={() => {
                                    onConfirm();
                                    onClose();
                                }}
                                className={`btn ${type === 'error' ? 'btn-danger' :
                                        type === 'success' ? 'btn-success' :
                                            'btn-primary'
                                    }`}
                                style={{ minWidth: '100px' }}
                                autoFocus
                            >
                                {confirmText}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Animations */}
            <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }
      `}</style>
        </>
    );
}
