import { default as React } from 'react';
export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    initialFocusRef?: React.RefObject<HTMLElement>;
}
export declare const Modal: React.FC<ModalProps>;
