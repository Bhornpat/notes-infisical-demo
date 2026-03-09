import pg from "pg";
import { getSecretByName } from "./infisical.js";

const { Pool } = pg;

let pool;

export async function getDb() {
  if (pool) return pool;

  const host = await getSecretByName("DB_HOST");
  const port = Number(await getSecretByName("DB_PORT"));
  const database = await getSecretByName("DB_NAME");
  const user = await getSecretByName("DB_USER");
  const password = await getSecretByName("DB_PASSWORD");

  pool = new Pool({
    host,
    port,
    database,
    user,
    password
  });

  return pool;
}