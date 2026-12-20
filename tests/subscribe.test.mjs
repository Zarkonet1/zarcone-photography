import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { jsonRequest, stubFetch, silenceConsoleError, RESEND_500 } from './helpers.mjs';
import { POST as subscribe } from '../app/api/subscribe/route.js';
import { Resend } from 'resend';

let saved, net, log;
beforeEach(() => { saved = process.env.RESEND_API_KEY; process.env.RESEND_API_KEY = 're_test_fake_key'; log = silenceConsoleError(); });
afterEach(() => { net?.restore(); log.restore(); if (saved === undefined) delete process.env.RESEND_API_KEY; else process.env.RESEND_API_KEY = saved; });

const OK = () => ({ status: 200, body: { id: 'contact-id', object: 'contact' } });
// The POST /contacts call (the route may first GET /segments).
const contactCall = (calls) => calls.find((c) => c.method === 'POST' && /api\.resend\.com\/contacts$/.test(c.url));
// Route-aware stub: GET /segments returns `segPages` in order; POST /contacts -> OK.
const routed = (segPages) => {
  let i = 0;
  return (call) => {
    if (call.method === 'GET' && /\/segments\?/.test(call.url)) {
      const page = segPages[Math.min(i, segPages.length - 1)]; i += 1;
      return typeof page === 'function' ? page() : { status: 200, body: page };
    }
    return OK();
  };
};
const SEGS = (data, has_more = false) => ({ object: 'list', has_more, data });

// Documents WHY the old call was wrong: the installed SDK (3.5.0) builds the
// path from audienceId and strips `properties`.
test('SDK 3.5.0 contacts.create() posts to /audiences/undefined and drops properties (the old bug)', async () => {
  net = stubFetch(OK);
  const resend = new Resend('re_test_fake_key');
  await resend.contacts.create({ email: 'a@b.co', unsubscribed: false, properties: { team: 'Football' } });
  assert.match(net.calls[0].url, /\/audiences\/undefined\/contacts$/);
  assert.equal(net.calls[0].body.properties, undefined);
});

test('subscribe: posts email + team/source properties to /contacts and succeeds', async () => {
  net = stubFetch(OK);
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: 'Football', source: 'Gallery Alert' }));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { success: true });
  const c = contactCall(net.calls);
  assert.ok(c, 'POST /contacts was made');
  assert.ok(!c.url.includes('undefined'));
  assert.deepEqual(c.body, {
    email: 'pat@example.com', unsubscribed: false, properties: { team: 'Football', source: 'Gallery Alert' },
  });
});

test('subscribe: Resend error is NOT reported as success (regression)', async () => {
  net = stubFetch(() => ({ status: 422, body: { name: 'validation_error', message: 'bad', statusCode: 422 } }));
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: 'Football' }));
  assert.equal(res.status, 502);
  assert.equal((await res.json()).success, undefined);
});

test('subscribe: network failure is NOT success', async () => {
  net = stubFetch(() => { throw new Error('down'); });
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com' }));
  assert.equal(res.status, 502);
});

test('subscribe: missing RESEND_API_KEY -> 503, no request made, no secrets in body', async () => {
  delete process.env.RESEND_API_KEY;
  net = stubFetch(OK);
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com' }));
  assert.equal(res.status, 503);
  assert.equal(net.calls.length, 0);
  assert.ok(!/RESEND|api[_ ]?key/i.test(JSON.stringify(await res.json())));
});

test('subscribe: oversized email -> 400 (not truncated into a valid-looking address)', async () => {
  net = stubFetch(OK);
  const res = await subscribe(jsonRequest('/api/subscribe', { email: `${'a'.repeat(250)}@b.co` }));
  assert.equal(res.status, 400);
  assert.equal(net.calls.length, 0);
});

test('subscribe: non-JSON gateway error (HTML 502) is NOT success', async () => {
  net = stubFetch(RESEND_500);
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com' }));
  assert.equal(res.status, 502);
});

test('subscribe: 200 without an id is NOT success', async () => {
  net = stubFetch(() => ({ status: 200, body: {} }));
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com' }));
  assert.equal(res.status, 502);
});

test('subscribe: malformed JSON / invalid / non-string email -> 400', async () => {
  net = stubFetch(OK);
  assert.equal((await subscribe(jsonRequest('/api/subscribe', null, '{bad'))).status, 400);
  assert.equal((await subscribe(jsonRequest('/api/subscribe', { email: 'nope' }))).status, 400);
  assert.equal((await subscribe(jsonRequest('/api/subscribe', { email: ['a@b.co'] }))).status, 400);
  assert.equal((await subscribe(jsonRequest('/api/subscribe', {}))).status, 400);
  assert.equal(net.calls.length, 0);
});

test('subscribe: non-string team/source fall back to defaults', async () => {
  net = stubFetch(OK);
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: { x: 1 }, source: 5 }));
  assert.equal(res.status, 200);
  assert.deepEqual(contactCall(net.calls).body.properties, { team: 'Unknown', source: 'Gallery Alert' });
  assert.ok(!net.calls.some((c) => /\/segments/.test(c.url)), 'no segment lookup for Unknown team');
});

test("subscribe: apostrophe email (o'neil@example.com) is accepted", async () => {
  net = stubFetch(OK);
  const res = await subscribe(jsonRequest('/api/subscribe', { email: "o'neil@example.com", team: 'Football' }));
  assert.equal(res.status, 200);
  assert.equal(contactCall(net.calls).body.email, "o'neil@example.com");
});

// ───── Team segment auto-filing (2026-12-19) ─────
test('segment: "<Team> Parents" exists -> contact created WITH that segment in one call', async () => {
  net = stubFetch(routed([SEGS([{ id: 'seg-other', name: 'Football Parents' }, { id: 'seg-wr', name: 'Wrestling Parents' }])]));
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: 'Wrestling', source: 'BRHS Panther Wrestling — Gallery Alert' }));
  assert.equal(res.status, 200);
  assert.match(net.calls[0].url, /api\.resend\.com\/segments\?limit=100$/);
  const c = contactCall(net.calls);
  assert.deepEqual(c.body.segments, [{ id: 'seg-wr' }]);
  assert.deepEqual(c.body.properties, { team: 'Wrestling', source: 'BRHS Panther Wrestling — Gallery Alert' });
});

test('segment: name match is case-insensitive and trims whitespace', async () => {
  net = stubFetch(routed([SEGS([{ id: 'seg-wr', name: '  wrestling PARENTS ' }])]));
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: 'Wrestling' }));
  assert.equal(res.status, 200);
  assert.deepEqual(contactCall(net.calls).body.segments, [{ id: 'seg-wr' }]);
});

test('segment: no matching segment -> sign-up still succeeds, no segments field', async () => {
  net = stubFetch(routed([SEGS([{ id: 'seg-wr', name: 'Wrestling Parents' }])]));
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: 'Football' }));
  assert.equal(res.status, 200);
  assert.equal(contactCall(net.calls).body.segments, undefined);
});

test('segment: lookup error (401/500) never blocks the sign-up', async () => {
  net = stubFetch(routed([() => ({ status: 500, body: { name: 'internal_server_error', message: 'x', statusCode: 500 } })]));
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: 'Wrestling' }));
  assert.equal(res.status, 200);
  assert.equal(contactCall(net.calls).body.segments, undefined);
});

test('segment: lookup network throw never blocks the sign-up', async () => {
  net = stubFetch((call) => { if (call.method === 'GET') throw new Error('down'); return OK(); });
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: 'Wrestling' }));
  assert.equal(res.status, 200);
  assert.equal(contactCall(net.calls).body.segments, undefined);
});

test('segment: pages through results (has_more) to find the segment', async () => {
  net = stubFetch(routed([
    SEGS([{ id: 'seg-a', name: 'Football Parents' }], true),
    SEGS([{ id: 'seg-wr', name: 'Wrestling Parents' }], false),
  ]));
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: 'Wrestling' }));
  assert.equal(res.status, 200);
  const gets = net.calls.filter((c) => c.method === 'GET');
  assert.equal(gets.length, 2);
  assert.match(gets[1].url, /after=seg-a/);
  assert.deepEqual(contactCall(net.calls).body.segments, [{ id: 'seg-wr' }]);
});

test('segment: create rejected WITH segment -> retried once WITHOUT segment and succeeds', async () => {
  net = stubFetch((call) => {
    if (call.method === 'GET') return { status: 200, body: SEGS([{ id: 'seg-wr', name: 'Wrestling Parents' }]) };
    return call.body.segments
      ? { status: 422, body: { name: 'validation_error', message: 'bad segments', statusCode: 422 } }
      : OK();
  });
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: 'Wrestling' }));
  assert.equal(res.status, 200);
  const posts = net.calls.filter((c) => c.method === 'POST');
  assert.equal(posts.length, 2);
  assert.deepEqual(posts[0].body.segments, [{ id: 'seg-wr' }]);
  assert.equal(posts[1].body.segments, undefined);
});

test('segment: create fails with AND without segment -> reported as failure (502)', async () => {
  net = stubFetch((call) => call.method === 'GET'
    ? { status: 200, body: SEGS([{ id: 'seg-wr', name: 'Wrestling Parents' }]) }
    : { status: 422, body: { name: 'validation_error', message: 'bad', statusCode: 422 } });
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: 'Wrestling' }));
  assert.equal(res.status, 502);
  assert.equal(net.calls.filter((c) => c.method === 'POST').length, 2);
});

test('segment: no segment matched -> a failed create is NOT retried', async () => {
  net = stubFetch((call) => call.method === 'GET'
    ? { status: 200, body: SEGS([]) }
    : { status: 422, body: { name: 'validation_error', message: 'bad', statusCode: 422 } });
  const res = await subscribe(jsonRequest('/api/subscribe', { email: 'pat@example.com', team: 'Wrestling' }));
  assert.equal(res.status, 502);
  assert.equal(net.calls.filter((c) => c.method === 'POST').length, 1);
});
