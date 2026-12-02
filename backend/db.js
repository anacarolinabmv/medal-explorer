import { Database } from "node:sqlite";
import { fileURLToPath } from "node:url";

// const dbPath = fileURLToPath(new URL("./data/olympic_data.db", import.meta.url));

const db = new Database("./data/olympic_data.db");
export default db;
