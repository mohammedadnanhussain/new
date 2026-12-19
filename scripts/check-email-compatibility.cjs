const assert = require('node:assert/strict')
const { test } = require('node:test')
const PostalMime = require('postal-mime')
const { Resend } = require('resend')

test('patched MIME parser retains the API used by Resend', async () => {
  const message = await PostalMime.parse('From: Test <test@example.com>\r\nTo: Inbox <inbox@example.com>\r\nSubject: Compatibility check\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nLocal verification only', { attachmentEncoding: 'base64' })
  assert.equal(message.subject, 'Compatibility check')
  assert.equal(message.from.address, 'test@example.com')
  assert.ok(Array.isArray(message.attachments))
})

test('Resend outbound sending works with the patched dependency; no email sent', async () => {
  const originalFetch = global.fetch
  try {
    global.fetch = async (url, options) => {
      assert.equal(String(url), 'https://api.resend.com/emails')
      assert.equal(JSON.parse(options.body).subject, 'Compatibility check')
      return new Response(JSON.stringify({ id: 'local-verification' }), { status: 200, headers: { 'content-type': 'application/json' } })
    }
    const response = await new Resend('re_local_verification').emails.send({ from: 'test@example.com', to: 'inbox@example.com', subject: 'Compatibility check', text: 'Mock transport only' })
    assert.equal(response.data.id, 'local-verification')
    assert.equal(response.error, null)
  } finally {
    global.fetch = originalFetch
  }
})
