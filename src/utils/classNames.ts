import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes
 * Combines clsx for conditional classes with tailwind-merge for conflicting classes
 * 
 * @param inputs - Class names, conditional objects, arrays etc.
 * @returns Merged class string with conflicts resolved
 * 
 * @example
 * cn('px-2 py-1', 'px-4') // Returns: 'py-1 px-4' (px-4 overrides px-2)
 * cn('bg-red-500', { 'bg-blue-500': isActive }) // Conditional classes
 */
export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}
