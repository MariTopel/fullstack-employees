import express from "express";
const app = express();
export default app;
import db from "#db/client";
// TODO: this file!
// Parse JSON request bodies into req.body
app.use(express.json());

// GET / — health message
app.get("/", (req, res) => {
  res.send("Welcome to the Fullstack Employees API.");
});

// GET /employees — list all
app.get("/employees", async (req, res, next) => {
  try {
    const { rows } = await db.query(
      `
        SELECT * FROM employees
        ORDER BY id;
      `
    );
    res.status(200).json(rows);
  } catch (err) {
    next(err);
  }
});

// helper: validate and parse :id, must be an integer string (allow "0")
function parseIdParam(req, res) {
  const { id } = req.params;
  // Only digits allowed (no signs, no decimals, no scientific notation)
  if (!/^\d+$/.test(id)) {
    res.sendStatus(400);
    return null;
  }
  // Note: we no longer reject 0 here. Let the DB lookup decide 404 vs 200.
  return Number(id);
}

// GET /employees/:id — get one
app.get("/employees/:id", async (req, res, next) => {
  const id = parseIdParam(req, res);
  if (id === null) return;

  try {
    const { rows } = await db.query(
      `
        SELECT * FROM employees
        WHERE id = $1;
      `,
      [id]
    );

    if (rows.length === 0) return res.sendStatus(404);
    res.status(200).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// POST /employees — create one
app.post("/employees", async (req, res, next) => {
  try {
    // If no body at all
    if (!req.body) return res.sendStatus(400);

    const { name, birthday, salary } = req.body;

    // Missing any required field
    if (name == null || birthday == null || salary == null) {
      return res.sendStatus(400);
    }

    const { rows } = await db.query(
      `
        INSERT INTO employees (name, birthday, salary)
        VALUES ($1, $2, $3)
        RETURNING *;
      `,
      [name, birthday, salary]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE /employees/:id — delete one
app.delete("/employees/:id", async (req, res, next) => {
  const id = parseIdParam(req, res);
  if (id === null) return;

  try {
    const { rows } = await db.query(
      `
        DELETE FROM employees
        WHERE id = $1
        RETURNING *;
      `,
      [id]
    );

    if (rows.length === 0) return res.sendStatus(404);
    // Success: no content body
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});

// PUT /employees/:id — update one
app.put("/employees/:id", async (req, res, next) => {
  const id = parseIdParam(req, res);
  if (id === null) return;

  try {
    if (!req.body) return res.sendStatus(400);

    const { name, birthday, salary } = req.body;

    // All three required by tests
    if (name == null || birthday == null || salary == null) {
      return res.sendStatus(400);
    }

    const { rows } = await db.query(
      `
        UPDATE employees
        SET name = $2,
            birthday = $3,
            salary = $4
        WHERE id = $1
        RETURNING *;
      `,
      [id, name, birthday, salary]
    );

    if (rows.length === 0) return res.sendStatus(404);
    res.status(200).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// Fallback 404 for any other route
app.use((req, res) => {
  res.sendStatus(404);
});

//  error handler 
app.use((err, req, res, _next) => {
  console.error(err);
  res.sendStatus(500);
});

export default app;