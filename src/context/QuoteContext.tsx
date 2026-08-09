import React, { createContext, useContext, useState, useEffect } from 'react';
import { QuoteRequest, QuoteStatus, UploadedDrawing } from '../types';

interface QuoteContextType {
  quotes: QuoteRequest[];
  submitQuoteRequest: (data: Omit<QuoteRequest, 'id' | 'status' | 'createdAt'>) => string;
  updateQuoteStatus: (
    quoteId: string,
    status: QuoteStatus,
    priceDetails?: {
      quotedPrice: number;
      gstRate: number;
      gstAmount: number;
      shippingAmount: number;
      totalAmount: number;
      validUntil: string;
    }
  ) => void;
  getQuoteById: (quoteId: string) => QuoteRequest | undefined;
  activeDrawing: UploadedDrawing | null;
  setActiveDrawing: (file: UploadedDrawing | null) => void;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export const QuoteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [quotes, setQuotes] = useState<QuoteRequest[]>(() => {
    const saved = localStorage.getItem('grp_quotes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return []; // Clean empty quotes array
  });

  const [activeDrawing, setActiveDrawing] = useState<UploadedDrawing | null>(null);

  useEffect(() => {
    localStorage.setItem('grp_quotes', JSON.stringify(quotes));
  }, [quotes]);

  const submitQuoteRequest = (data: Omit<QuoteRequest, 'id' | 'status' | 'createdAt'>): string => {
    const id = `GRP-RFQ-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const newQuote: QuoteRequest = {
      ...data,
      id,
      status: 'NEW',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setQuotes((prev) => [newQuote, ...prev]);
    return id;
  };

  const updateQuoteStatus = (
    quoteId: string,
    status: QuoteStatus,
    priceDetails?: {
      quotedPrice: number;
      gstRate: number;
      gstAmount: number;
      shippingAmount: number;
      totalAmount: number;
      validUntil: string;
    }
  ) => {
    setQuotes((prev) =>
      prev.map((q) => {
        if (q.id === quoteId) {
          return {
            ...q,
            status,
            ...(priceDetails || {}),
          };
        }
        return q;
      })
    );
  };

  const getQuoteById = (quoteId: string) => quotes.find((q) => q.id === quoteId);

  return (
    <QuoteContext.Provider
      value={{
        quotes,
        submitQuoteRequest,
        updateQuoteStatus,
        getQuoteById,
        activeDrawing,
        setActiveDrawing,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
};

export const useQuote = () => {
  const context = useContext(QuoteContext);
  if (!context) throw new Error('useQuote must be used within QuoteProvider');
  return context;
};
