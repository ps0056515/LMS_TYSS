/**
 * SQL cheat sheets — comprehensive reference.
 */
export default [
  {
    id: 'sql-basics',
    title: 'SQL Basics',
    topic: 'SQL',
    content: `# SQL Basics

## SELECT
\`\`\`sql
SELECT col1, col2 FROM table;
SELECT * FROM table WHERE col = 'val';
SELECT DISTINCT col FROM table;
SELECT col AS alias FROM table;
SELECT col1 || ' ' || col2 AS full FROM table;  -- concat
\`\`\`

## Filtering
\`\`\`sql
WHERE col = 'val'
WHERE col IN (1, 2, 3)
WHERE col BETWEEN 1 AND 10
WHERE col LIKE 'a%'
WHERE col IS NULL
WHERE col NOT IN (...)
WHERE col1 = 1 AND col2 = 2 OR col3 = 3
\`\`\`

## JOINs
\`\`\`sql
INNER JOIN  -- only matching rows
LEFT JOIN   -- all left + matching right
RIGHT JOIN
FULL OUTER JOIN
CROSS JOIN  -- cartesian product
\`\`\`

## Aggregates
\`\`\`sql
SELECT COUNT(*), AVG(col), SUM(col), MIN(col), MAX(col)
FROM table
GROUP BY col
HAVING COUNT(*) > 1
ORDER BY col DESC
LIMIT 10 OFFSET 20;
\`\`\`

## DML
\`\`\`sql
INSERT INTO t (c1, c2) VALUES (1, 'a');
INSERT INTO t SELECT * FROM other;
UPDATE t SET col = val WHERE id = 1;
DELETE FROM t WHERE id = 1;
\`\`\`

## DDL
\`\`\`sql
CREATE TABLE t (id INT PRIMARY KEY, name VARCHAR(100));
ALTER TABLE t ADD col INT;
DROP TABLE t;
\`\`\`
`
  },
  {
    id: 'sql-advanced',
    title: 'SQL Advanced',
    topic: 'SQL',
    content: `# SQL Advanced

## Subqueries
\`\`\`sql
SELECT * FROM t WHERE id IN (SELECT id FROM other);
SELECT * FROM (SELECT id, name FROM t) AS sub WHERE id > 10;
SELECT col, (SELECT MAX(x) FROM other) FROM t;
\`\`\`

## CTE (Common Table Expression)
\`\`\`sql
WITH cte AS (
  SELECT id, name FROM products WHERE price > 0
)
SELECT * FROM cte WHERE id > 10;

WITH RECURSIVE cte AS (
  SELECT 1 AS n UNION ALL SELECT n+1 FROM cte WHERE n < 10
) SELECT * FROM cte;
\`\`\`

## Window Functions
\`\`\`sql
SELECT id, name,
  ROW_NUMBER() OVER (ORDER BY created_at),
  RANK() OVER (PARTITION BY cat ORDER BY price),
  DENSE_RANK() OVER (...),
  LAG(price) OVER (ORDER BY date),
  LEAD(price) OVER (...),
  SUM(amt) OVER (PARTITION BY user ORDER BY date ROWS UNBOUNDED PRECEDING)
FROM products;
\`\`\`

## Indexes
\`\`\`sql
CREATE INDEX idx_name ON table(col);
CREATE UNIQUE INDEX idx_unique ON table(col);
CREATE INDEX idx_comp ON table(c1, c2);
DROP INDEX idx_name;
\`\`\`

## Constraints
\`\`\`sql
PRIMARY KEY
FOREIGN KEY (col) REFERENCES other(id)
UNIQUE (col)
CHECK (col > 0)
NOT NULL
DEFAULT value
\`\`\`
`
  },
  {
    id: 'sql-transactions',
    title: 'SQL Transactions & ACID',
    topic: 'SQL',
    content: `# SQL Transactions

## ACID
- **Atomicity**: All or nothing
- **Consistency**: Valid state before/after
- **Isolation**: Concurrent txns don't interfere
- **Durability**: Committed data persists

## Transaction Control
\`\`\`sql
BEGIN;
-- or START TRANSACTION;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
-- or ROLLBACK;
\`\`\`

## Isolation Levels
| Level | Dirty Read | Non-repeatable | Phantom |
|-------|------------|----------------|---------|
| READ UNCOMMITTED | yes | yes | yes |
| READ COMMITTED | no | yes | yes |
| REPEATABLE READ | no | no | yes |
| SERIALIZABLE | no | no | no |

\`\`\`sql
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
\`\`\`

## SAVEPOINT
\`\`\`sql
SAVEPOINT sp1;
-- ...
ROLLBACK TO sp1;
\`\`\`
`
  },
  {
    id: 'sql-views-triggers',
    title: 'Views, Triggers & Stored Procedures',
    topic: 'SQL',
    content: `# Views, Triggers & Stored Procedures

## Views
\`\`\`sql
CREATE VIEW active_users AS
SELECT * FROM users WHERE deleted_at IS NULL;

CREATE OR REPLACE VIEW v AS SELECT ...;
DROP VIEW v;
\`\`\`

## Triggers
\`\`\`sql
CREATE TRIGGER before_insert
BEFORE INSERT ON orders
FOR EACH ROW
BEGIN
  SET NEW.created_at = NOW();
END;
\`\`\`

## Stored Procedure (MySQL)
\`\`\`sql
DELIMITER //
CREATE PROCEDURE get_user(IN uid INT)
BEGIN
  SELECT * FROM users WHERE id = uid;
END //
DELIMITER ;
CALL get_user(1);
\`\`\`

## Functions
\`\`\`sql
CREATE FUNCTION full_name(f VARCHAR(50), l VARCHAR(50))
RETURNS VARCHAR(100)
RETURN CONCAT(f, ' ', l);
\`\`\`
`
  },
  {
    id: 'sql-postgresql',
    title: 'PostgreSQL Specific',
    topic: 'SQL',
    content: `# PostgreSQL Specific

## Types
\`\`\`sql
SERIAL, BIGSERIAL
UUID
JSONB
ARRAY[]
\`\`\`

## JSON
\`\`\`sql
SELECT data->>'name' FROM t;
SELECT * FROM t WHERE data @> '{"a": 1}';
SELECT jsonb_agg(row) FROM t;
\`\`\`

## Full-Text Search
\`\`\`sql
SELECT * FROM t WHERE to_tsvector('english', col) @@ to_tsquery('word');
\`\`\`

## EXPLAIN
\`\`\`sql
EXPLAIN ANALYZE SELECT * FROM t WHERE ...
\`\`\`

## Common Extensions
\`\`\`sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\`\`\`
`
  },
  {
    id: 'sql-mysql',
    title: 'MySQL Specific',
    topic: 'SQL',
    content: `# MySQL Specific

## Storage Engines
| Engine | Use |
|--------|-----|
| InnoDB | Default, transactions, FK |
| MyISAM | Legacy, no transactions |

## String Functions
\`\`\`sql
CONCAT(a, b)
SUBSTRING(str, 1, 5)
LENGTH(str)
TRIM(str)
\`\`\`

## Date Functions
\`\`\`sql
NOW(), CURDATE(), CURTIME()
DATE_ADD(col, INTERVAL 1 DAY)
DATE_FORMAT(col, '%Y-%m-%d')
\`\`\`

## ON DUPLICATE KEY
\`\`\`sql
INSERT INTO t (id, cnt) VALUES (1, 1)
ON DUPLICATE KEY UPDATE cnt = cnt + 1;
\`\`\`

## EXPLAIN
\`\`\`sql
EXPLAIN SELECT ...
\`\`\`
`
  }
];
