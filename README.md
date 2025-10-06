# A concurrency-safe event ticket booking API built with NestJS & PostgreSQL

This is a sample ticket booking project built with NestJS, TypeORM and PostgreSQL. It demonstrates the core entities: users, events, tickets, bookings and the join table `booking_tickets`.

This README explains how to set up the development environment (Docker Compose for Postgres + Redis), run the application, and run two demo scripts that illustrate race-condition behavior:

- `demo.race-condition.success.ts` — demonstrates handling race conditions using pessimistic locking (expected to succeed).
- `demo.race-condition.fail.ts` — demonstrates the same operation without locking (may fail or produce double-booking).

## Requirements

- Node.js (>= 18) and npm
- Docker & Docker Compose

## Environment configuration

The repository includes a `.env` file at the project root. By default it uses the settings that match `docker-compose.yml`:

```
DB_HOST=localhost
DB_PORT=5440
DB_USER=ticket_admin
DB_PASS=secret123
DB_NAME=ticket_booking
```

If you change the ports or credentials in `docker-compose.yml`, update `.env` accordingly.

## Start Postgres & Redis using Docker Compose

From the project root run:

```bash
docker-compose up -d
```

Check Postgres logs to ensure it is ready:

```bash
docker logs -f ticket-booking-postgres
```

Or test the host port (default mapping in this repo is host 5440 -> container 5432):

```bash
nc -vz localhost 5440
```

## Install dependencies & run the app

```bash
npm install

# Run in dev mode (watch)
npm run start:dev
```

The app listens on `http://localhost:3000` by default (or the port set in `PORT`).

## Main entities

- `User` (`users`)
- `Event` (`events`)
- `Ticket` (`tickets`)
- `Booking` (`bookings`)
- `BookingTicket` (`booking_tickets`) — join table with composite primary key

Entities live under `src/entities`.

## Running the race-condition demos

Two demo scripts are included under `src/test`:

- `demo.race-condition.success.ts` — uses pessimistic locking to prevent concurrent updates.
- `demo.race-condition.fail.ts` — does not use locking and will show the race condition.

Before running the demos, make sure:

1. Docker Compose is up and Postgres is ready.
2. Dependencies are installed (`npm install`).

Run the demos from the project root:

```bash
npx ts-node src/test/demo.race-condition.success.ts

# and
npx ts-node src/test/demo.race-condition.fail.ts
```

Expected outcomes:

- `demo.race-condition.success.ts`: the pessimistic-locking version should prevent double-booking and complete successfully.
- `demo.race-condition.fail.ts`: the unprotected version may result in double-booking or errors depending on timing.

### Test result screenshots

After you run each demo, you can add screenshots here to document the behavior.

- Success demo (pessimistic lock):

  ![Success demo result](docs/screenshots/demo-success.png)

- Fail demo (no lock):

  ![Fail demo result](docs/screenshots/demo-fail.png)

---

Run summary:

```bash
docker-compose up -d
npm install
npx ts-node src/test/demo.race-condition.success.ts
npx ts-node src/test/demo.race-condition.fail.ts
```
