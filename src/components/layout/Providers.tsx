import React, { ReactNode } from 'react';
import { AppStateProvider } from '../../context/AppStateContext';
import { ToastProvider } from '../ui/Toast';
import { CartProvider } from '../../context/CartContext';
import { AuthProvider } from '../../context/AuthContext';

interface ProvidersProps {
  children: ReactNode;
}

export const Providers: React.FC<ProvidersProps> = ({ children }) => {
  return (
    <AuthProvider>
      <AppStateProvider>
        <CartProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </CartProvider>
      </AppStateProvider>
    </AuthProvider>
  );
};
