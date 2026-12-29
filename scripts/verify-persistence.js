import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createServer} from 'node:net';

const directory = mkdtempSync(join(tmpdir(), 'booking-persistence-'));
const databasePath = join(directory, 'existing.db');
process.env.DB_PATH = databasePath;
const {db} = await import('../server/db.js');
db.prepare("INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (1, 'Nam', ?, '2099-12-14', '09:00', '10:00')").run('Booking from 0.1');
db.close();

const probe = createServer();
await new Promise((resolve) => probe.listen(0, '127.0.0.1', resolve));
const port = probe.address().port;
await new Promise((resolve) => probe.close(resolve));
const child = spawn(process.execPath, ['server/index.js'], {
  env: {...process.env, PORT: String(port)}, stdio: 'ignore',
});
try {
  let response;
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      response = await fetch(`http://127.0.0.1:${port}/api/bookings?owner=Nam`);
      break;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  }
  assert.ok(response?.ok, 'Server must start');
  const bookings = await response.json();
  assert.equal(bookings.find((booking) => booking.title === 'Booking from 0.1')?.status, 'booked');
  console.log('PASS: existing booking remains available after reopening the SQLite database.');
} finally {
  if (child.exitCode === null) {
    await new Promise((resolve) => { child.once('exit', resolve); child.kill(); });
  }
  rmSync(directory, {recursive: true, force: true});
}
