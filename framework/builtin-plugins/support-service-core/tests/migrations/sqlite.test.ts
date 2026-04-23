import { describe, expect, it } from "bun:test";

import {
  buildSupportServiceCoreSqliteMigrationSql,
  buildSupportServiceCoreSqliteRollbackSql,
  getSupportServiceCoreSqliteLookupIndexName,
  getSupportServiceCoreSqliteStatusIndexName
} from "../../src/sqlite";

describe("support-service-core sqlite helpers", () => {
  it("creates the business tables and indexes", () => {
    const sql = buildSupportServiceCoreSqliteMigrationSql().join("\n");

    expect(sql).toContain("CREATE TABLE IF NOT EXISTS support_service_core_primary_records");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS support_service_core_secondary_records");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS support_service_core_exception_records");
    expect(sql).toContain(getSupportServiceCoreSqliteLookupIndexName("support_service_core_"));
    expect(sql).toContain(getSupportServiceCoreSqliteStatusIndexName("support_service_core_"));
  });

  it("rolls the sqlite tables back safely", () => {
    const sql = buildSupportServiceCoreSqliteRollbackSql({ tablePrefix: "support_service_core_preview_" }).join("\n");
    expect(sql).toContain("DROP TABLE IF EXISTS support_service_core_preview_exception_records");
  });
});
