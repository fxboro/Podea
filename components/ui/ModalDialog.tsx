import React, { useEffect, useRef, useCallback } from 'react';

interface ModalDialogProps {
    isOpen: boolean;
    onClose: () => void;
    labelledBy?: string;
    ariaLabel?: string;
    maxWidthClass?: string;
    className?: string;
    closedBy?: 'any' | 'closerequest' | 'none';
    children: React.ReactNode;
}

let supportsDisplayTransitionCache: boolean | undefined;

function canTransitionDisplay(): boolean {
    if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
    if (typeof window === 'undefined' || !window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
        return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransitionCache = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransitionCache;
}

function supportsTopLayerExit(): boolean {
    if (typeof window === 'undefined') return false;
    return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

export const ModalDialog: React.FC<ModalDialogProps> = ({
    isOpen,
    onClose,
    labelledBy,
    ariaLabel,
    maxWidthClass = 'max-w-md',
    className = '',
    closedBy = 'any',
    children,
}) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const onCloseRef = useRef(onClose);
    onCloseRef.current = onClose;

    const animateAndClose = useCallback(async () => {
        const dialog = dialogRef.current;
        if (!dialog || !dialog.open) return;

        if (!supportsTopLayerExit()) {
            dialog.setAttribute('data-closing', '');
            const animations = dialog.getAnimations ? dialog.getAnimations({ subtree: true }) : [];
            if (animations.length > 0) {
                await Promise.race([
                    Promise.allSettled(animations.map((a) => a.finished)),
                    new Promise((resolve) => setTimeout(resolve, 400)),
                ]);
            }
            if (!dialog.hasAttribute('data-closing')) return;
            dialog.removeAttribute('data-closing');
        }

        if (dialog.open) {
            dialog.close();
        }
    }, []);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen) {
            dialog.removeAttribute('data-closing');
            if (!dialog.open) {
                dialog.showModal();
                const autoTarget = dialog.querySelector<HTMLElement>('[data-autofocus], [autofocus]');
                autoTarget?.focus({ preventScroll: true });
            }
        } else if (dialog.open) {
            animateAndClose();
        }
    }, [isOpen, animateAndClose]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const handleClose = () => {
            dialog.removeAttribute('data-closing');
            dialog.returnValue = '';
            onCloseRef.current();
        };

        const handleCancel = (event: Event) => {
            if (closedBy === 'none') {
                event.preventDefault();
                return;
            }
            if (!supportsTopLayerExit()) {
                event.preventDefault();
                animateAndClose();
            }
        };

        dialog.addEventListener('close', handleClose);
        dialog.addEventListener('cancel', handleCancel);

        // Fallback for browsers without <dialog closedby="any">
        let cleanupOutside: (() => void) | undefined;
        if (closedBy === 'any' && !('closedBy' in HTMLDialogElement.prototype)) {
            let pressedOutside = false;
            const isOutside = (e: PointerEvent) => {
                const rect = dialog.getBoundingClientRect();
                return (
                    e.clientX < rect.left ||
                    e.clientX > rect.right ||
                    e.clientY < rect.top ||
                    e.clientY > rect.bottom
                );
            };
            const onPointerDown = (e: PointerEvent) => {
                pressedOutside = isOutside(e);
            };
            const onPointerUp = (e: PointerEvent) => {
                if (pressedOutside && isOutside(e)) {
                    animateAndClose();
                }
                pressedOutside = false;
            };
            dialog.addEventListener('pointerdown', onPointerDown);
            dialog.addEventListener('pointerup', onPointerUp);
            cleanupOutside = () => {
                dialog.removeEventListener('pointerdown', onPointerDown);
                dialog.removeEventListener('pointerup', onPointerUp);
            };
        }

        return () => {
            dialog.removeEventListener('close', handleClose);
            dialog.removeEventListener('cancel', handleCancel);
            cleanupOutside?.();
        };
    }, [closedBy, animateAndClose]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={labelledBy}
            aria-label={!labelledBy ? ariaLabel : undefined}
            {...({ closedby: closedBy } as any)}
            className={`podea-dialog w-full ${maxWidthClass} ${className}`}
        >
            {children}
        </dialog>
    );
};

export default ModalDialog;
