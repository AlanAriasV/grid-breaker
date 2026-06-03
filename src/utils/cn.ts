import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn: (...classes: ClassValue[]) => string = (...classes: ClassValue[]) => twMerge(clsx(classes));
