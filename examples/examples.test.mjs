import assert from 'node:assert/strict';
import test from 'node:test';
import { formatBrief } from './project-brief.js';
import { milestones } from './project-milestones.js';
import { requestUrl } from './request-route.js';
import { summarizeQueue } from './support-queue.js';

test('format and validate a bilingual project brief', () => {
  assert.equal(formatBrief({ goal: '  Build  a shop ', outcome: 'Checkout' }, 'en'), 'Goal: Build a shop\nExpected outcome: Checkout');
  assert.match(formatBrief({ goal: 'فروشگاه', outcome: 'ثبت سفارش' }), /خروجی مورد انتظار: ثبت سفارش/);
  assert.throws(() => formatBrief({ goal: '' }), TypeError);
});

test('separate finished and upcoming milestones', () => {
  const result = milestones('review');
  assert.deepEqual(result.slice(0, 3).map(x => x.status), ['done', 'current', 'upcoming']);
  assert.throws(() => milestones('invalid'), RangeError);
});

test('show who should reply to customer tickets', () => {
  const result = summarizeQueue([{ status: 'awaiting-team' }, { status: 'closed' }]);
  assert.deepEqual(result, { open: 1, awaitingTeam: 1, awaitingCustomer: 0, closed: 1 });
  assert.throws(() => summarizeQueue([{ status: 'invalid' }]), RangeError);
});

test('link to the requested Telegram flow', () => {
  assert.equal(new URL(requestUrl('support')).searchParams.get('start'), 'ticket');
  assert.equal(new URL(requestUrl('unknown')).search, '');
});

