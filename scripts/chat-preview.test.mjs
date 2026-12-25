import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  CHAT_LOADER,
  STORAGE_KEY,
  loadChat,
  onRouteDidUpdate,
  wantsPreview,
} from '../src/clientModules/chatPreview.js';

function memoryStorage() {
  const items = new Map();
  return {
    getItem: (key) => (items.has(key) ? items.get(key) : null),
    setItem: (key, value) => items.set(key, String(value)),
    removeItem: (key) => items.delete(key),
  };
}

function fakeDocument() {
  const scripts = [];
  return {
    scripts,
    querySelector: (selector) =>
      scripts.find((script) => selector === `script[src="${script.src}"]`) ?? null,
    createElement: () => ({
      attributes: {},
      setAttribute(name, value) {
        this.attributes[name] = value;
      },
    }),
    head: { appendChild: (script) => scripts.push(script) },
  };
}

test('stays off without the preview link', () => {
  const win = { sessionStorage: memoryStorage() };
  assert.equal(wantsPreview('', win), false);
  assert.equal(wantsPreview('?chat=yes', win), false);
});

test('remembers the preview link for the tab, across later pages', () => {
  const win = { sessionStorage: memoryStorage() };
  assert.equal(wantsPreview('?chat=preview', win), true);
  assert.equal(win.sessionStorage.getItem(STORAGE_KEY), '1');
  assert.equal(wantsPreview('', win), true);
});

test('?chat=off forgets the choice', () => {
  const win = { sessionStorage: memoryStorage() };
  wantsPreview('?chat=preview', win);
  assert.equal(wantsPreview('?chat=off', win), false);
  assert.equal(wantsPreview('', win), false);
});

test('with blocked storage, the preview lasts for the page that has the link', () => {
  const win = {
    get sessionStorage() {
      throw new Error('SecurityError');
    },
  };
  assert.equal(wantsPreview('?chat=preview', win), true);
  assert.equal(wantsPreview('', win), false);
});

test('adds the loader once, async and kept from Rocket Loader', () => {
  const doc = fakeDocument();
  loadChat(doc);
  loadChat(doc);
  assert.equal(doc.scripts.length, 1);
  assert.equal(doc.scripts[0].src, CHAT_LOADER);
  assert.equal(doc.scripts[0].async, true);
  assert.equal(doc.scripts[0].attributes['data-cfasync'], 'false');
});

test('the route lifecycle loads the chat only for a preview tab', () => {
  const doc = fakeDocument();
  globalThis.window = { sessionStorage: memoryStorage() };
  globalThis.document = doc;
  try {
    onRouteDidUpdate({ location: { search: '' } });
    assert.equal(doc.scripts.length, 0);
    onRouteDidUpdate({ location: { search: '?chat=preview' } });
    onRouteDidUpdate({ location: { search: '' } });
    assert.equal(doc.scripts.length, 1);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});
