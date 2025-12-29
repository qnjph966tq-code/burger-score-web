import { BrowserRouter } from 'react-router-dom';
import type { ReactNode } from 'react';

interface RouterWrapperProps {
  children: ReactNode;
}

/**
 * Wrapper component for BrowserRouter with React Router v7 future flags enabled.
 * Used in tests to avoid future flag warnings.
 */
export function RouterWrapper({ children }: RouterWrapperProps) {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      {children}
    </BrowserRouter>
  );
}
