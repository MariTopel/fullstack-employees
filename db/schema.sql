
--if a table named employees already exists, remove it. 
--CREAT TABLE degines a new table named employees
--id SERIAL PRIMARY KEY
--  SERIAL is an auto incrementing integer. PRIMARY KEY engorces uniqgueness and non-null. it also indexes the collumn. 
--name TEXT NOT NULL
--   NOT NULL is required because a name has to be there for things to work
-- birthday DATE NOT NULL
--  DATE stores calendar date but not also time. NOT NULL so every employee must have a birthday on file.
--salary INTEGER NOT NULL
--  INTEGER is a whole number only and NOT NULL is needed so that all emplyees have a salary on file.
DROP TABLE IF EXISTS employees;
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    birthday DATE NOT NULL,
    salary INTEGER NOT NULL  -- do not put a comma on the last line, it causes issues. 
);


--now that i have written the above in this file, I need to check in powershell that the database exists
-- psql -U postgres -c "\l" | findstr /I fullstack_employees
--now that i see no info in powershell i will create it
-- psql -U postgres -c "CREATE DATABASE fullstack_employees;"
-- now i will check and see what the database looks like
-- psql -U postgres -d fullstack_employees -c "SELECT current_database();"
-- looks like it exists but there is no formatting the way i wanted.
-- it was because i didn't run the schema????
-- npm run schema does not work i need a different way
--this will work
-- psql -U postgres -d fullstack_employees -f .\db\schema.sql
-- use this line of code to check the table shape. this will make the table show up in psql.
-- psql -U postgres -d fullstack_employees -c "\d employees"
-- created .env file to make sure app knows how to access database