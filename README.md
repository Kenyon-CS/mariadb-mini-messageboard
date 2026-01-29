# MariaDB Mini Messageboard (Shared Server)

This is a small Node.js + Express + MariaDB web app.

There is **no login** in this version.
Users simply select who they are from a dropdown and post messages as that user.

MariaDB is already installed and running on the shared Linux server.
Your database account has already been created for you.

---

## Your Database Credentials (per student)

Each student has their own database and MariaDB user.

- **Database username:** your Linux username
- **Database password:** your student ID
- **Database name:** `db_<username>`

Example:
- Linux username: `jdoe`
- Database name: `db_jdoe`

You do **not** need to create databases or users.

---

## Step 1 — Create your `.env`

Copy the example file and edit it:

```bash
cp .env.example .env
nano .env
```

Fill in:
- `DB_USER` = your Linux username
- `DB_PASSWORD` = your student ID
- `DB_NAME` = `db_<your_username>`
- `PORT` = `41xx` where `xx` is the last two digits of your student ID

---

## Step 2 — Initialize your schema (run once)

This creates the `users` and `posts` tables inside your personal database and inserts sample data.

```bash
make initdb
```

(You will be prompted for your DB password — your student ID.)

---

## Step 3 — Install dependencies

```bash
make install
```

---

## Step 4 — Run the web app

Run using the `PORT` in your `.env`:

```bash
make run
```

Or override the port explicitly:

```bash
make run PORT=41xx
```

---

## Use the app

Open:

- `http://localhost:41xx`

Example:

- `http://localhost:4178`

---

## What this app demonstrates

- Reading config from `.env`
- Connecting Node.js to MariaDB
- Basic SQL: SELECT, INSERT, JOIN
- Very simple web app flow (no auth yet)
