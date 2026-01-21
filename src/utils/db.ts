import { Pool, neonConfig } from "@neondatabase/serverless";
import { Kysely, PostgresDialect } from "kysely";
import { DB } from "../db/types";

// PlanetScale PostgreSQL requires WebSocket mode with these settings
neonConfig.pipelineConnect = false;
neonConfig.wsProxy = (host, port) => `${host}/v2?address=${host}:${port}`;

export function getDb(env: { DATABASE_URL: string }): Kysely<DB> {
  const pool = new Pool({ connectionString: env.DATABASE_URL });

  return new Kysely<DB>({
    dialect: new PostgresDialect({
      pool,
    }),
  });
}