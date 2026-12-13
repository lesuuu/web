CREATE DATABASE notes;
CREATE TABLE notes (
    id SERIAL PRIMARY KEY,
    title VARCHAR(50) NOT NULL,
    description JSONB,
    date DATE NOT NULL,
    creation_date DATE DEFAULT NOW()
);