'use client';

import type { ReactNode } from 'react';
import { useContact, type ContactMode } from './ContactProvider';

type Props = {
  mode?: ContactMode;
  message?: string;
  className?: string;
  children: ReactNode;
  label?: string;
};

/** A button that opens the two-number chooser. */
export default function ContactButton({ mode = 'both', message, className, children, label }: Props) {
  const { open } = useContact();
  return (
    <button type="button" className={className} aria-label={label} aria-haspopup="dialog" onClick={() => open({ mode, message })}>
      {children}
    </button>
  );
}
