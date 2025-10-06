// booking-race-test.ts
import axios from 'axios';

/**
Insert to DB before running this test

INSERT INTO events (id, title, description, venue, start_time, end_time, created_at)
VALUES
  (1, 'Concert A', 'Live music concert', 'Stadium X', '2025-12-01 19:00:00', '2025-12-01 22:00:00', NOW()),
  (2, 'Football Match B', 'Championship final', 'Arena Y', '2025-12-05 18:00:00', '2025-12-05 20:00:00', NOW());

INSERT INTO bookings (id, user_id, event_id, status, total_price, created_at)
VALUES
  (1, 1, 1, 'CONFIRMED', 200.00, NOW()),
  (2, 2, 2, 'PENDING', 300.00, NOW());

INSERT INTO tickets (id, event_id, seat_number, price, status, created_at, booking_id)
VALUES
  (1, 1, 'A1', 100.00, 'BOOKED', NOW(), 1),
  (2, 1, 'A2', 100.00, 'BOOKED', NOW(), 1),
  (3, 2, 'B1', 150.00, 'BOOKED', NOW(), 2),
  (4, 2, 'B2', 150.00, 'BOOKED', NOW(), 2);

INSERT INTO events (id, title, venue, start_time)
VALUES (3, 'Concert Test', 'Stadium A', '2025-12-01 19:00:00');

INSERT INTO tickets (id, event_id, seat_number, price, status)
VALUES (5, 3, 'A1', 100000, 'AVAILABLE');
 */
async function simulateRace() {
  const bookingPayload1 = {
    userId: '1',
    eventId: '3',
    ticketIds: ['5'],
  };

  const bookingPayload2 = {
    userId: '3',
    eventId: '3',
    ticketIds: ['5'],
  };

  try {
    const [res1, res2] = await Promise.all([
      axios.post('http://localhost:3000/bookings/test', bookingPayload1),
      axios.post('http://localhost:3000/bookings/test', bookingPayload2),
    ]);

    console.log('Response 1:', res1.data);
    console.log('Response 2:', res2.data);
  } catch (err) {
    console.error('Error in race:', err.response?.data || err.message);
  }
}

simulateRace();
