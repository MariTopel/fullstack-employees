//brings in shared Postgres client created in db/client.js
import db from "#db/client";

/** @returns the employee created according to the provided details */
export async function createEmployee({ name, birthday, salary }) {
  // $1, $2, and $3 are place holders for the values
  const { rows } = await db.query(
    //the result rows from postgres
    // db.query sends SQL to Postgres using shared client, hopefully
    `
    INSERT INTO employees (name, birthday, salary) 
    values ($1, $2, $3)
    RETURNING *;
    `,
    [name, birthday, salary]
    //RETURNING gives the newly inserted row back
  );
  // rows[0] returns the single employee that was just created.
  return rows[0];
}

// === Part 2 ===

/** @returns all employees */
export async function getEmployees() {
  const { rows } = await db.query(
    `
      SELECT * FROM employees
      ORDER BY id;
    `
  );
  return rows; // array (possibly empty)
}

/**
 * @returns the employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function getEmployee(id) {
  const { rows } = await db.query(
    `
      SELECT * FROM employees
      WHERE id = $1;
    `,
    [id]
  );
  return rows[0]; // undefined if not found
}

/**
 * @returns the updated employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function updateEmployee({ id, name, birthday, salary }) {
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
  return rows[0]; // undefined if not found
}

/**
 * @returns the deleted employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function deleteEmployee(id) {
  const { rows } = await db.query(
    `
      DELETE FROM employees
      WHERE id = $1
      RETURNING *;
    `,
    [id]
  );
  return rows[0]; // undefined if not found
}
