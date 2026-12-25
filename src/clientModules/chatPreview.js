/**
 * Optional chat loader, off by default. It loads the chat only in a browser tab opened with
 * `?chat=preview`, and keeps it on across page changes in that tab; `?chat=off` forgets the
 * choice from the next full page load. Other visitors download nothing from chat.wordlift.io.
 *
 * To load the chat on every page instead, delete this file and its `clientModules` entry and
 * add the loader to `scripts` in docusaurus.config.js:
 *   { src: CHAT_LOADER, async: true, 'data-cfasync': 'false' }
 */
export const CHAT_LOADER = 'https://chat.wordlift.io/v1/dhzijzirsgq3e93b.js';
export const STORAGE_KEY = 'wordlift-chat-preview';

/** Whether this tab wants the preview, remembering a `?chat=` choice in the tab's storage. */
export function wantsPreview(search, win) {
  const choice = new URLSearchParams(search).get('chat');
  try {
    const storage = win.sessionStorage;
    if (choice === 'preview') storage.setItem(STORAGE_KEY, '1');
    if (choice === 'off') storage.removeItem(STORAGE_KEY);
    return storage.getItem(STORAGE_KEY) === '1';
  } catch {
    // Blocked storage: the preview lasts for this page only.
    return choice === 'preview';
  }
}

/** Adds the loader once; the loader itself follows later page changes and dark mode. */
export function loadChat(doc) {
  if (doc.querySelector(`script[src="${CHAT_LOADER}"]`)) return;
  const script = doc.createElement('script');
  script.src = CHAT_LOADER;
  script.async = true;
  script.setAttribute('data-cfasync', 'false');
  doc.head.appendChild(script);
}

/** Docusaurus client lifecycle: runs in the browser only, on the first page and each change. */
export function onRouteDidUpdate({ location }) {
  if (wantsPreview(location.search, window)) loadChat(document);
}
