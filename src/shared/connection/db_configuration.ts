import { DataSourceOptions } from "typeorm";
import path from "path";
import { News } from "../../feature/instructure/domain/entities/instructure.entity";

export function dbConfiguration(): DataSourceOptions {
  const isProd = process.env.NODE_ENV === "production";

  return {
    type: "mysql",
    host: "127.0.0.1", 
    port: 3306,
    username: "artn7986_artha",
    password: "Zero1755",
    database: "artn7986_artha_db",
    entities: [News],
    migrations: [
      isProd
        ? path.join(__dirname, "../dist/migrations/*.{js}")
        : path.join(__dirname, "../../core/migrations/*.{ts,js}"),
    ],
    synchronize: true,
  };
}