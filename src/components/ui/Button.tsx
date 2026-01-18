import type { ButtonHTMLAttributes, ReactNode } from 'react';
import cn from 'clsx';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: ReactNode;
}

export function Button({
  className,
  onClick,
  children,
  type = 'button',
  disabled,
}: Props) {
  return (
    <button
      className={cn(
           'text-sm bg-neutral-700 px-1 py-2 rounded-lg transition-opacity hover:opacity-70 disabled:opacity-30 disabled:cursor-not-allowed',
        {
          className,
        }
      )}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
