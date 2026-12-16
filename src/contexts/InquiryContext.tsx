import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { InquiryFormValues } from '../types';

type Prefill = Partial<InquiryFormValues>;

interface InquiryContextValue {
  isOpen: boolean;
  prefill: Prefill;
  openInquiry: (prefill?: Prefill) => void;
  closeInquiry: () => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: {children: React.ReactNode;}) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<Prefill>({});

  const openInquiry = useCallback((values: Prefill = {}) => {
    setPrefill(values);
    setIsOpen(true);
  }, []);

  const closeInquiry = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, prefill, openInquiry, closeInquiry }),
    [isOpen, prefill, openInquiry, closeInquiry]
  );

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

export function useInquiry(): InquiryContextValue {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error('useInquiry must be used within an InquiryProvider');
  return ctx;
}