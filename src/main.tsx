import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './utils/msw-debug';

// Enable MSW in development mode
async function enableMocking() {
  if (import.meta.env.MODE !== 'development') {
    return;
  }

  try {
    const { worker } = await import('./test/mocks/browser');

    // Start the MSW worker
    await worker.start({
      onUnhandledRequest: 'bypass', // Don't warn about unhandled requests in dev
      serviceWorker: {
        url: '/mockServiceWorker.js',
        options: {
          scope: '/',
        },
      },
      quiet: false, // Show MSW logs for debugging
    });

    console.log('MSW is intercepting requests');
  } catch (error) {
    console.error('MSW failed to start:', error);
    console.warn('Make sure to run: npx msw init public/ --save');
    // Continue anyway - app will work but API calls will fail
  }
}

function renderApp() {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

// Start MSW before rendering the app
enableMocking()
  .then(() => {
    renderApp();
  })
  .catch(error => {
    console.error('Failed to initialize app:', error);
    // Render app anyway - MSW might not be critical for initial load
    renderApp();
  });
