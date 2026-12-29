import { createRoot } from 'react-dom/client';
import { Router } from 'wouter';
import { useHashLocation } from 'wouter/use-hash-location';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';

import './index.css';

const locationHook =
  import.meta.env.BASE_URL === '/DecisionBoard/' ? useHashLocation : undefined;

createRoot(document.getElementById('root')!, {
  // Keeps caught errors off reportError(), which would raise the dev overlay.
  onCaughtError: (error, errorInfo) => {
    console.error(error, errorInfo.componentStack);
  },
}).render(
  <Router hook={locationHook}>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </Router>,
);
