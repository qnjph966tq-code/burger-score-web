/**
 * Debug utility to check if MSW is working
 * Call this in browser console: window.checkMSW()
 */

// Extend Window interface to include checkMSW
declare global {
  interface Window {
    checkMSW?: () => void;
  }
}

export function checkMSW() {
  if (typeof window === 'undefined') {
    console.log('Not in browser environment');
    return;
  }

  // Check if service worker is registered
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(registrations => {
      console.log('Service Worker registrations:', registrations.length);
      registrations.forEach((reg, index) => {
        console.log(`SW ${index}:`, reg.scope, reg.active?.state);
      });
    });
  }

  // Try to make a test request
  fetch('http://localhost:3000/api/restaurants')
    .then(res => {
      console.log('✅ Test request succeeded:', res.status, res.statusText);
      return res.json();
    })
    .then(data => {
      console.log('✅ Response data:', data);
    })
    .catch(err => {
      console.error('❌ Test request failed:', err);
    });
}

// Make it available globally for debugging
if (typeof window !== 'undefined') {
  window.checkMSW = checkMSW;
}
