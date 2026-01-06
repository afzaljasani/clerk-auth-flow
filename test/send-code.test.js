import test from 'node:test';
import assert from 'node:assert/strict';
import { sendVerificationCode } from '../lib/verification.js';

test('sendVerificationCode throws on invalid email', async (t) => {
  await assert.rejects(async () => {
    await sendVerificationCode(null, {});
  }, /Missing or invalid email/);
});

test('sendVerificationCode returns success when no user exists', async (t) => {
  const usersNs = {
    getUserList: async (opts) => {
      assert.equal(opts.emailAddress, 'noone@example.com');
      return [];
    }
  };

  const res = await sendVerificationCode('noone@example.com', usersNs);
  assert.deepEqual(res, { success: true });
});

test('sendVerificationCode calls prepareVerification when user exists', async (t) => {
  let called = false;
  const usersNs = {
    getUserList: async (opts) => {
      return [
        {
          id: 'user_1',
          emailAddresses: [
            {
              emailAddress: 'alice@example.com',
              prepareVerification: async ({ strategy }) => {
                called = true;
                assert.equal(strategy, 'email_code');
              }
            }
          ]
        }
      ];
    }
  };

  const res = await sendVerificationCode('alice@example.com', usersNs);
  assert.equal(res.success, true);
  assert.equal(called, true);
});
