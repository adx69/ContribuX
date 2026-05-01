# ContribuX — SQL Runbook
> Run these queries in order, top to bottom, in MySQL Workbench.

---

## ✅ Phase 1 — Setup (Run Once)

### Step 1 · Disable Foreign Key Checks (Before Drop)

```sql
SET FOREIGN_KEY_CHECKS = 0;
```

---

### Step 2 · Drop All Tables (Clean Slate)

```sql
DROP TABLE IF EXISTS Transaction;
DROP TABLE IF EXISTS Wallet;
DROP TABLE IF EXISTS Booking;
DROP TABLE IF EXISTS Listing;
DROP TABLE IF EXISTS verification;
DROP TABLE IF EXISTS account;
DROP TABLE IF EXISTS session;
DROP TABLE IF EXISTS user;
```

---

### Step 3 · Re-enable Foreign Key Checks

```sql
SET FOREIGN_KEY_CHECKS = 1;
```

---

## ✅ Phase 2 — DDL: Create Tables

### Step 4 · Create `user` Table

```sql
CREATE TABLE user (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  emailVerified BOOLEAN NOT NULL,
  image TEXT,
  createdAt TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP NOT NULL,
  department VARCHAR(255),
  bio TEXT,
  rating FLOAT DEFAULT 5.0,
  totalSessions INT DEFAULT 0
);
```

---

### Step 5 · Create `session` Table

```sql
CREATE TABLE session (
  id VARCHAR(255) PRIMARY KEY,
  expiresAt TIMESTAMP NOT NULL,
  token VARCHAR(255) NOT NULL UNIQUE,
  createdAt TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP NOT NULL,
  ipAddress TEXT,
  userAgent TEXT,
  userId VARCHAR(255) NOT NULL,
  FOREIGN KEY (userId) REFERENCES user(id) ON DELETE CASCADE
);
```

---

### Step 6 · Create `account` Table

```sql
CREATE TABLE account (
  id VARCHAR(255) PRIMARY KEY,
  accountId VARCHAR(255) NOT NULL,
  providerId VARCHAR(255) NOT NULL,
  userId VARCHAR(255) NOT NULL,
  accessToken TEXT,
  refreshToken TEXT,
  idToken TEXT,
  accessTokenExpiresAt TIMESTAMP,
  refreshTokenExpiresAt TIMESTAMP,
  scope TEXT,
  password TEXT,
  createdAt TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP NOT NULL,
  FOREIGN KEY (userId) REFERENCES user(id) ON DELETE CASCADE
);
```

---

### Step 7 · Create `verification` Table

```sql
CREATE TABLE verification (
  id VARCHAR(255) PRIMARY KEY,
  identifier VARCHAR(255) NOT NULL,
  value VARCHAR(255) NOT NULL,
  expiresAt TIMESTAMP NOT NULL,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);
```

---

### Step 8 · Create `Listing` Table

```sql
CREATE TABLE Listing (
  id VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(255) NOT NULL,
  creditsPerHour FLOAT DEFAULT 1.0,
  durationMinutes INT DEFAULT 60,
  isActive BOOLEAN DEFAULT TRUE,
  providerId VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (providerId) REFERENCES user(id) ON DELETE CASCADE
);
```

---

### Step 9 · Create `Booking` Table

```sql
CREATE TABLE Booking (
  id VARCHAR(255) PRIMARY KEY,
  listingId VARCHAR(255) NOT NULL,
  requesterId VARCHAR(255) NOT NULL,
  providerId VARCHAR(255) NOT NULL,
  status VARCHAR(255) DEFAULT 'requested',
  scheduledAt TIMESTAMP NULL,
  durationMinutes INT DEFAULT 60,
  notes TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (listingId) REFERENCES Listing(id) ON DELETE CASCADE,
  FOREIGN KEY (requesterId) REFERENCES user(id) ON DELETE CASCADE,
  FOREIGN KEY (providerId) REFERENCES user(id) ON DELETE CASCADE
);
```

---

### Step 10 · Create `Wallet` Table

```sql
CREATE TABLE Wallet (
  id VARCHAR(255) PRIMARY KEY,
  userId VARCHAR(255) NOT NULL UNIQUE,
  balance FLOAT DEFAULT 5.0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES user(id) ON DELETE CASCADE
);
```

---

### Step 11 · Create `Transaction` Table

```sql
CREATE TABLE Transaction (
  id VARCHAR(255) PRIMARY KEY,
  walletId VARCHAR(255) NOT NULL,
  amount FLOAT NOT NULL,
  type VARCHAR(255) DEFAULT 'credit',
  description TEXT NOT NULL,
  status VARCHAR(255) DEFAULT 'completed',
  bookingId VARCHAR(255),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (walletId) REFERENCES Wallet(id) ON DELETE CASCADE
);
```

---

## ✅ Phase 3 — DML: Insert Sample Data

### Step 12 · Insert Users

```sql
INSERT INTO user (id, name, email, emailVerified, createdAt, updatedAt, department, bio)
VALUES
  ('u1', 'Aditya',  'aditya@example.com',  1, NOW(), NOW(), 'Computer Science', 'Full-stack dev exploring AI.'),
  ('u2', 'Vidya',   'vidya@example.com',   1, NOW(), NOW(), 'Mathematics',      'Math major, loves algorithms.'),
  ('u3', 'Sarthak', 'sarthak@example.com', 1, NOW(), NOW(), 'Physics',          'Solving real-world problems with physics.'),
  ('u4', 'Shilpi',  'shilpi@example.com',  1, NOW(), NOW(), 'Design',           'UI/UX enthusiast.');
```

---

### Step 13 · Insert Wallets (5 starter credits each)

```sql
INSERT INTO Wallet (id, userId, balance, createdAt, updatedAt)
VALUES
  ('w1', 'u1', 5.0, NOW(), NOW()),
  ('w2', 'u2', 5.0, NOW(), NOW()),
  ('w3', 'u3', 5.0, NOW(), NOW()),
  ('w4', 'u4', 5.0, NOW(), NOW());
```

---

### Step 14 · Insert Listings (Skill Offers)

```sql
INSERT INTO Listing (id, title, description, category, creditsPerHour, durationMinutes, isActive, providerId, createdAt, updatedAt)
VALUES
  ('l1', 'Python Programming',     'Beginner to advanced Python for CS students.',     'Programming', 1.0, 60, TRUE, 'u1', NOW(), NOW()),
  ('l2', 'Calculus Fundamentals',  'Limits, derivatives, integrals explained simply.', 'Mathematics', 1.0, 60, TRUE, 'u2', NOW(), NOW()),
  ('l3', 'Mechanics & Thermodynamics', 'Core physics with problem solving.',           'Physics',     1.0, 60, TRUE, 'u3', NOW(), NOW()),
  ('l4', 'UI/UX Design Basics',    'Figma, wireframing, and visual design principles.','Design',      1.0, 60, TRUE, 'u4', NOW(), NOW());
```

---

### Step 15 · Insert Bookings

```sql
INSERT INTO Booking (id, listingId, requesterId, providerId, status, scheduledAt, durationMinutes, notes, createdAt, updatedAt)
VALUES
  ('b1', 'l1', 'u2', 'u1', 'completed', '2024-03-15 10:00:00', 60, 'Looking forward to learning Python!', NOW(), NOW()),
  ('b2', 'l2', 'u3', 'u2', 'scheduled', '2024-03-20 14:00:00', 60, 'Need help with integration by parts.', NOW(), NOW()),
  ('b3', 'l4', 'u1', 'u4', 'requested', NULL,                  60, 'Want to learn Figma basics.',          NOW(), NOW());
```

---

### Step 16 · Insert Transactions (for completed booking b1)

```sql
INSERT INTO Transaction (id, walletId, amount, type, description, bookingId, status, createdAt)
VALUES
  ('t1', 'w2', -1.0, 'debit',  'Session: "Python Programming" with Aditya', 'b1', 'completed', NOW()),
  ('t2', 'w1',  1.0, 'credit', 'Session: "Python Programming" with Vidya',  'b1', 'completed', NOW());
```

---

### Step 17 · Update Balances After Completed Session

```sql
UPDATE Wallet SET balance = 6.0, updatedAt = NOW() WHERE id = 'w1'; -- Aditya earned
UPDATE Wallet SET balance = 4.0, updatedAt = NOW() WHERE id = 'w2'; -- Vidya spent
UPDATE user  SET totalSessions = 1 WHERE id IN ('u1', 'u2');
UPDATE Booking SET status = 'completed' WHERE id = 'b1';
```

---

## ✅ Phase 4 — Views

### Step 18 · Create Active Marketplace View

```sql
CREATE OR REPLACE VIEW ActiveMarketplace AS
SELECT
  L.id, L.title, L.description, L.category,
  L.creditsPerHour, L.durationMinutes,
  U.name AS provider_name,
  U.department AS provider_dept,
  U.rating AS provider_rating,
  U.totalSessions AS provider_sessions,
  COUNT(B.id) AS total_bookings
FROM Listing L
INNER JOIN user U ON L.providerId = U.id
LEFT JOIN Booking B ON B.listingId = L.id
WHERE L.isActive = TRUE
GROUP BY L.id, U.id;
```

---

### Step 19 · Create User Financial Summary View

```sql
CREATE OR REPLACE VIEW UserFinancialSummary AS
SELECT
  U.id, U.name, U.email, U.department,
  W.balance AS current_balance,
  COUNT(DISTINCT B1.id) AS sessions_taught,
  COUNT(DISTINCT B2.id) AS sessions_taken
FROM user U
JOIN Wallet W ON W.userId = U.id
LEFT JOIN Booking B1 ON B1.providerId = U.id AND B1.status = 'completed'
LEFT JOIN Booking B2 ON B2.requesterId = U.id AND B2.status = 'completed'
GROUP BY U.id, W.balance;
```

---

## ✅ Phase 5 — Triggers

### Step 20 · Trigger: Prevent Negative Wallet Balance

```sql
DELIMITER $$

CREATE TRIGGER prevent_negative_balance
BEFORE UPDATE ON Wallet
FOR EACH ROW
BEGIN
  IF NEW.balance < 0 THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Insufficient credits: Wallet balance cannot go negative.';
  END IF;
END $$

DELIMITER ;
```

---

### Step 21 · Trigger: Auto-create Wallet for New User

```sql
DELIMITER $$

CREATE TRIGGER auto_create_wallet
AFTER INSERT ON user
FOR EACH ROW
BEGIN
  INSERT INTO Wallet (id, userId, balance, createdAt, updatedAt)
  VALUES (UUID(), NEW.id, 5.0, NOW(), NOW());
END $$

DELIMITER ;
```

---

### Step 22 · Trigger: Update `updatedAt` on Listing Change

```sql
DELIMITER $$

CREATE TRIGGER update_listing_timestamp
BEFORE UPDATE ON Listing
FOR EACH ROW
BEGIN
  SET NEW.updatedAt = NOW();
END $$

DELIMITER ;
```

---

## ✅ Phase 6 — Stored Procedure & Cursor

### Step 23 · Procedure: Credit Report Using Cursor

```sql
DELIMITER $$

CREATE PROCEDURE GenerateCreditReport()
BEGIN
  DECLARE done INT DEFAULT FALSE;
  DECLARE uid VARCHAR(255);
  DECLARE uname VARCHAR(255);
  DECLARE bal FLOAT;

  DECLARE user_cursor CURSOR FOR
    SELECT U.id, U.name, W.balance
    FROM user U
    JOIN Wallet W ON W.userId = U.id;

  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;

  CREATE TEMPORARY TABLE IF NOT EXISTS CreditReport (
    user_name VARCHAR(255),
    balance FLOAT,
    credit_status VARCHAR(50)
  );

  OPEN user_cursor;

  read_loop: LOOP
    FETCH user_cursor INTO uid, uname, bal;
    IF done THEN LEAVE read_loop; END IF;

    INSERT INTO CreditReport (user_name, balance, credit_status)
    VALUES (
      uname,
      bal,
      CASE
        WHEN bal >= 5.0 THEN 'Healthy'
        WHEN bal >= 2.0 THEN 'Low'
        ELSE 'Critical'
      END
    );
  END LOOP;

  CLOSE user_cursor;

  SELECT * FROM CreditReport;
  DROP TEMPORARY TABLE CreditReport;
END $$

DELIMITER ;
```

---

## ✅ Phase 7 — Complex SELECT Queries

### Step 24 · All users with their current balance

```sql
SELECT U.name, U.email, U.department, W.balance
FROM user U
JOIN Wallet W ON W.userId = U.id
ORDER BY W.balance DESC;
```

---

### Step 25 · All bookings with full details (JOIN)

```sql
SELECT
  B.id AS booking_id,
  B.status,
  B.scheduledAt,
  B.durationMinutes,
  L.title AS skill,
  L.creditsPerHour,
  R.name AS learner,
  P.name AS teacher
FROM Booking B
INNER JOIN Listing L ON B.listingId = L.id
INNER JOIN user R ON B.requesterId = R.id
INNER JOIN user P ON B.providerId = P.id
ORDER BY B.createdAt DESC;
```

---

### Step 26 · Total credits earned and spent per user (Aggregate)

```sql
SELECT
  U.name,
  SUM(CASE WHEN T.amount > 0 THEN T.amount ELSE 0 END) AS total_earned,
  SUM(CASE WHEN T.amount < 0 THEN ABS(T.amount) ELSE 0 END) AS total_spent,
  W.balance AS current_balance
FROM user U
JOIN Wallet W ON W.userId = U.id
LEFT JOIN Transaction T ON T.walletId = W.id
GROUP BY U.id, U.name, W.balance
ORDER BY total_earned DESC;
```

---

### Step 27 · Most popular skill categories (Aggregate)

```sql
SELECT L.category, COUNT(B.id) AS booking_count
FROM Listing L
LEFT JOIN Booking B ON B.listingId = L.id
GROUP BY L.category
ORDER BY booking_count DESC;
```

---

### Step 28 · Users with above-average wallet balance (Subquery)

```sql
SELECT U.name, W.balance
FROM user U
JOIN Wallet W ON W.userId = U.id
WHERE W.balance > (
  SELECT AVG(balance) FROM Wallet
);
```

---

### Step 29 · Listing with most bookings (Subquery)

```sql
SELECT L.title, L.category, L.creditsPerHour
FROM Listing L
WHERE L.id = (
  SELECT listingId
  FROM Booking
  GROUP BY listingId
  ORDER BY COUNT(*) DESC
  LIMIT 1
);
```

---

### Step 30 · Users who are BOTH learners AND teachers (Set Operation)

```sql
SELECT DISTINCT requesterId AS userId FROM Booking
INTERSECT
SELECT DISTINCT providerId AS userId FROM Booking;
```

---

### Step 31 · Providers who have never been a learner (Set Operation)

```sql
SELECT DISTINCT providerId AS userId FROM Booking
EXCEPT
SELECT DISTINCT requesterId AS userId FROM Booking;
```

---

### Step 32 · Stale pending bookings older than 7 days (Constraint Query)

```sql
SELECT B.id, B.status, B.createdAt, U1.name AS requester, U2.name AS provider, L.title
FROM Booking B
JOIN user U1 ON B.requesterId = U1.id
JOIN user U2 ON B.providerId = U2.id
JOIN Listing L ON B.listingId = L.id
WHERE B.status = 'requested'
  AND B.createdAt < NOW() - INTERVAL 7 DAY;
```

---

### Step 33 · Full transaction ledger with wallet owner (JOIN)

```sql
SELECT
  T.id, T.amount, T.type, T.description, T.createdAt,
  U.name AS wallet_owner,
  W.balance AS current_balance
FROM Transaction T
INNER JOIN Wallet W ON T.walletId = W.id
INNER JOIN user U ON W.userId = U.id
ORDER BY T.createdAt DESC;
```

---

## ✅ Phase 8 — Use Views & Run Procedure

### Step 34 · Query the Active Marketplace View

```sql
SELECT * FROM ActiveMarketplace;
```

```sql
SELECT * FROM ActiveMarketplace WHERE category = 'Programming';
```

---

### Step 35 · Query the Financial Summary View

```sql
SELECT * FROM UserFinancialSummary;
```

---

### Step 36 · Run the Credit Report Stored Procedure

```sql
CALL GenerateCreditReport();
```

---

## ✅ Phase 9 — Simulate a Session Completion (Atomic Transaction)

### Step 37 · Full credit transfer (as the app does it)

```sql
START TRANSACTION;

-- Debit learner (Vidya spent 1 credit for Sarthak's physics session)
UPDATE Wallet SET balance = balance - 1.0, updatedAt = NOW() WHERE userId = 'u3';

-- Credit teacher (Vidya earns 1 credit for teaching Sarthak)
UPDATE Wallet SET balance = balance + 1.0, updatedAt = NOW() WHERE userId = 'u2';

-- Log debit transaction
INSERT INTO Transaction (id, walletId, amount, type, description, bookingId, status, createdAt)
VALUES (UUID(), 'w3', -1.0, 'debit', 'Session: "Calculus Fundamentals" with Vidya', 'b2', 'completed', NOW());

-- Log credit transaction
INSERT INTO Transaction (id, walletId, amount, type, description, bookingId, status, createdAt)
VALUES (UUID(), 'w2', 1.0, 'credit', 'Session: "Calculus Fundamentals" with Sarthak', 'b2', 'completed', NOW());

-- Mark booking complete
UPDATE Booking SET status = 'completed', updatedAt = NOW() WHERE id = 'b2';

-- Increment session counts
UPDATE user SET totalSessions = totalSessions + 1 WHERE id = 'u2';
UPDATE user SET totalSessions = totalSessions + 1 WHERE id = 'u3';

COMMIT;
```

---

### Step 38 · Verify final state after transaction

```sql
-- Check balances
SELECT U.name, W.balance FROM user U JOIN Wallet W ON W.userId = U.id;

-- Check transactions
SELECT T.amount, T.type, T.description, U.name AS owner
FROM Transaction T
JOIN Wallet W ON T.walletId = W.id
JOIN user U ON W.userId = U.id
ORDER BY T.createdAt DESC;

-- Check booking status
SELECT id, status FROM Booking;

-- Check session counts
SELECT name, totalSessions FROM user;
```

---

*End of Runbook — ContribuX v1.0.0*
