import db from "#db/client";
import { createEmployee } from "#db/queries/employees";

/** Return at least 10 employees to insert */
function getSeedData() {
  return [
    { name: "Ada Lovelace", birthday: "1815-12-10", salary: 120000 },
    { name: "Zelda Hessler", birthday: "1990-11-12", salary: 130000 },
    { name: "Ashley Alt", birthday: "1996-07-29", salary: 115000 },
    { name: "Otto Hessler", birthday: "1995-10-15", salary: 110000 },
    { name: "Tory Grecco", birthday: "1989-05-23", salary: 135000 },
    { name: "Mari Topel", birthday: "1989-02-23", salary: 125000 },
    { name: "Blarg Bompson", birthday: "1972-11-05", salary: 118000 },
    { name: "Margaret Bimbup", birthday: "1996-08-07", salary: 122000 },
    { name: "Sonali Blarp", birthday: "1951-11-11", salary: 119000 },
    { name: "Tanka Banka", birthday: "1975-03-01", salary: 121000 },
  ];
}

/**
 * Truncate and insert seed rows.
 * @returns {Promise<Array>} inserted rows
 */
export async function seedEmployees() {
  await db.query("TRUNCATE employees RESTART IDENTITY CASCADE;");

  const data = getSeedData();
  const created = [];
  for (const e of data) {
    const row = await createEmployee(e);
    created.push(row);
  }
  return created;
}

/** Windows-safe check for direct execution */
const isDirectRun = (() => {
  const a = (process.argv[1] || "").toLowerCase().replaceAll("\\", "/");
  return a.endsWith("/db/seed.js");
})();

if (isDirectRun) {
  const main = async () => {
    await db.connect();
    const rows = await seedEmployees();
    console.log(`Seeded ${rows.length} employees.`);
    await db.end();
  };
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
