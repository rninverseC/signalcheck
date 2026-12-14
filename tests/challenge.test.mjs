import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeMessage } from '../dist/analyzer.mjs';
import { challengeSet } from './challenge-set.mjs';
import { holdoutSet } from './holdout-set.mjs';

// Ordinary emails the email model still flags at "some concern". They are
// listed so a new false alarm fails the test instead of going unnoticed.
const KNOWN_FALSE_ALARMS = ['password-reset-requested', 'statement', 'github-alert', 'security-awareness', 'h-o-flight'];
const flagged = row => analyzeMessage(row).score >= 15;

for (const [name, rows] of [['challenge', challengeSet], ['holdout', holdoutSet]]) {
  test(`${name} set: every suspicious message is flagged`, () => {
    assert.deepEqual(rows.filter(row => row.label === 'suspicious' && !flagged(row)).map(row => row.id), []);
  });
  test(`${name} set: ordinary messages are not flagged beyond the known list`, () => {
    assert.deepEqual(rows.filter(row => row.label === 'ordinary' && flagged(row) && !KNOWN_FALSE_ALARMS.includes(row.id)).map(row => row.id), []);
  });
}

test('a routine code or reminder text with no request stays below the concern threshold', () => {
  for (const message of ['Your Google verification code is 482913. Don\'t share it with anyone.', 'Reminder: You have an appointment with Dr. Patel on Tuesday, Oct 14 at 3:30 PM. Reply C to confirm or call 555-0144 to reschedule.']) {
    assert.ok(analyzeMessage({ message, type: 'text' }).score < 15, message);
  }
});

test('a warning that quotes a gift card scam is not scored as the request itself', () => {
  const result = analyzeMessage({ message: 'Several employees have reported emails pretending to be from executives asking them to buy gift cards and send the codes. Nobody at this company will ever ask you to share your password.', type: 'email' });
  assert.ok(!result.findings.some(finding => ['gift-card-codes', 'credentials'].includes(finding.id)));
});

test('an unrelated "no one" clause does not hide a later request', () => {
  const result = analyzeMessage({ message: 'No one is available right now, send your bank account details to continue.', type: 'email' });
  assert.ok(result.findings.some(finding => finding.id === 'financial-info'));
});

test('a present-tense "no one asks you to share your password" notice is not a request', () => {
  const result = analyzeMessage({ message: 'No one at the bank asks you to share your password.', type: 'email' });
  assert.ok(!result.findings.some(finding => finding.id === 'credentials'));
});
