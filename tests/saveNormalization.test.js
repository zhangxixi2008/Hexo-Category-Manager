'use strict';

// Exercise the actual registered save handler with a temporary posts
// directory and a minimal Express stub. No server, dependency installation,
// or real blog files are needed by this regression test.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { normalizeMarkdown } = require('../utils/normalizeMarkdown');

function loadSaveHandler(directory) {
  const routes = new Map();
  const express = () => ({
    use() {},
    get() {},
    post() {},
    put(url, handler) { routes.set(url, handler); },
  });
  express.json = () => () => {};
  express.static = () => () => {};
  const module = { exports: {} };
  const source = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8');
  const fakeRequire = name => {
    if (name === 'express') return express;
    if (name === 'gray-matter' || name === 'js-yaml') return {};
    if (name === './utils/normalizeMarkdown') return { normalizeMarkdown };
    return require(name);
  };
  vm.runInNewContext(source, {
    module, require: fakeRequire, __dirname: directory, process, console,
  });
  return routes.get('/api/posts/:filename/source');
}

function invoke(handler, filename, body) {
  const response = {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.payload = payload; return this; },
  };
  handler({ params: { filename }, body }, response);
  return response;
}

test('save route writes normalized article via existing temp-file flow and reports counts', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hexo-normalize-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const posts = path.join(dir, '_posts');
  fs.mkdirSync(posts);
  const filePath = path.join(posts, 'post.md');
  const otherPath = path.join(posts, 'other.md');
  fs.writeFileSync(filePath, 'Old source', 'utf8');
  fs.writeFileSync(otherPath, '$ untouched $', 'utf8');
  const handler = loadSaveHandler(dir);
  const source = '---\ntitle: "** keep **"\n---\n\n** hello **\n$ A $';
  const response = invoke(handler, 'post.md', { source });
  assert.equal(response.statusCode, 200);
  assert.equal(response.payload.success, true);
  assert.equal(response.payload.normalization.total, 2);
  assert.equal(response.payload.normalization.counts['**'], 1);
  assert.equal(response.payload.normalization.counts['$'], 1);
  assert.equal(fs.readFileSync(filePath, 'utf8'), '---\ntitle: "** keep **"\n---\n\n**hello**\n$A$');
  assert.equal(fs.readFileSync(otherPath, 'utf8'), '$ untouched $');
  assert.deepEqual(fs.readdirSync(posts).sort(), ['other.md', 'post.md']);

  const saved = fs.readFileSync(filePath, 'utf8');
  assert.equal(invoke(handler, 'post.md', { source: saved }).payload.normalization.total, 0);
  assert.equal(invoke(handler, 'post.md', { source: 42 }).statusCode, 400);
  assert.equal(invoke(handler, 'missing.md', { source: '$ A $' }).statusCode, 404);
  assert.equal(fs.readFileSync(filePath, 'utf8'), saved);
});
