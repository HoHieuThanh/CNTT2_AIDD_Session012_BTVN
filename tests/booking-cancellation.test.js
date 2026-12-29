import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => {
  // 09:00 in Vietnam on 2 March 2099.
  app = await startTestServer({BOOKING_NOW: '2099-03-02T02:00:00.000Z'});
});
after(async () => { await app.stop(); });

async function assertStartedBookingCannotBeCancelled({title, startTime, endTime}) {
  const created = await app.book({date: '2099-03-02', title, startTime, endTime});
  assert.equal(created.status, 201);
  const booking = (await app.listBookings()).find((item) => item.title === title);
  const response = await app.api(`/api/bookings/${booking.id}/cancel`, 'PATCH', {scope: 'single'});
  assert.equal(response.status, 409);
  assert.match(response.body.error, /đã bắt đầu/i);
  const saved = (await app.listBookings()).find((item) => item.id === booking.id);
  assert.equal(saved.status, 'booked');
}

test('từ chối hủy lịch đã bắt đầu và giữ nguyên trạng thái', async () => {
  await assertStartedBookingCannotBeCancelled({
    title: 'Lịch đã bắt đầu', startTime: '08:00', endTime: '08:45',
  });
});

test('từ chối hủy tại đúng giờ bắt đầu', async () => {
  await assertStartedBookingCannotBeCancelled({
    title: 'Lịch đúng giờ bắt đầu', startTime: '09:00', endTime: '10:00',
  });
});
