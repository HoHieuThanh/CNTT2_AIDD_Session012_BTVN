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

test('từ chối hủy lần hai một lịch tương lai', async () => {
  const title = 'Lịch hủy hai lần';
  assert.equal((await app.book({date: '2099-06-01', title})).status, 201);
  const booking = (await app.listBookings()).find((item) => item.title === title);
  const path = `/api/bookings/${booking.id}/cancel`;
  assert.equal((await app.api(path, 'PATCH', {scope: 'single'})).status, 200);
  const before = (await app.listBookings()).find((item) => item.id === booking.id);
  assert.equal(before.status, 'cancelled');
  const response = await app.api(path, 'PATCH', {scope: 'single'});
  assert.equal(response.status, 409);
  assert.match(response.body.error, /đã hủy/i);
  assert.deepEqual((await app.listBookings()).find((item) => item.id === booking.id), before);
});

test('không hủy các buổi còn lại khi buổi được chọn đã hủy', async () => {
  const title = 'Chuỗi hủy lại';
  const created = await app.book({date: '2099-07-01', title, repeatWeekly: true, weeks: 3});
  assert.equal(created.status, 201);
  const listSeries = async () => (await app.listBookings()).filter((item) => item.seriesId === created.body.seriesId);
  const series = await listSeries();
  assert.equal(series.length, 3);
  const path = `/api/bookings/${series[1].id}/cancel`;
  assert.equal((await app.api(path, 'PATCH', {scope: 'single'})).status, 200);
  const before = await listSeries();
  assert.deepEqual(before.map((item) => item.status), ['booked', 'cancelled', 'booked']);
  const response = await app.api(path, 'PATCH', {scope: 'following'});
  assert.equal(response.status, 409);
  assert.match(response.body.error, /đã hủy/i);
  assert.deepEqual(await listSeries(), before);
});
