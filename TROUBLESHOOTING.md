# Troubleshooting MSW (Mock Service Worker)

If API requests are failing in development, follow these steps:

## Check MSW Status

1. **Open browser console** and look for:
   - `✅ MSW is intercepting requests` - MSW started successfully
   - `❌ MSW failed to start` - MSW failed to initialize

2. **Check service worker registration**:
   - Open DevTools → Application → Service Workers
   - Look for `mockServiceWorker.js`
   - Should be "activated and running"

3. **Test MSW manually**:
   - Open browser console
   - Type: `window.checkMSW()`
   - This will test if MSW is intercepting requests

## Common Issues

### Issue: Service Worker Not Found

**Symptoms**: Requests fail with `ERR_CONNECTION_REFUSED`

**Solution**:
```bash
npx msw init public/ --save
```

Then restart the dev server.

### Issue: Service Worker Not Activating

**Symptoms**: Service worker exists but requests still fail

**Solution**:
1. Open DevTools → Application → Service Workers
2. Click "Unregister" on any existing service workers
3. Hard refresh the page (Cmd+Shift+R or Ctrl+Shift+R)
4. Check console for MSW startup message

### Issue: Handlers Not Matching

**Symptoms**: Requests go through but return wrong data or 404

**Solution**:
- Check browser console for MSW logs (should show when requests are intercepted)
- Verify handlers in `src/test/mocks/handlers.ts` match the API URLs
- Handler order matters - more specific routes should come first

### Issue: MSW Works Intermittently

**Symptoms**: Sometimes requests work, sometimes they don't

**Possible Causes**:
1. Service worker cache issues
2. Browser extensions interfering
3. Multiple service workers registered

**Solution**:
1. Clear browser cache and service workers
2. Try incognito/private mode
3. Disable browser extensions temporarily
4. Check for multiple service worker registrations

## Manual Verification

To verify MSW is working:

1. Open browser console
2. Run: `fetch('http://localhost:3000/api/restaurants').then(r => r.json()).then(console.log)`
3. Should return mock restaurant data, not fail

## Fallback Behavior

If MSW fails to start, the app will still render but API calls will fail. This is intentional - you'll see error messages in the UI indicating the API is unavailable.

## Production

MSW is **disabled in production** (`import.meta.env.MODE !== 'development'`), so these issues only affect development.

