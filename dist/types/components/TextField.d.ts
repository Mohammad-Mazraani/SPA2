import { default as React } from 'react';
export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
    label: string;
    description?: string;
    error?: string;
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
}
export declare const TextField: React.ForwardRefExoticComponent<TextFieldProps & React.RefAttributes<HTMLInputElement>>;
