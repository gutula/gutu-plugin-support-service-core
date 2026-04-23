import { describe, expect, it } from "bun:test";

import {
  buildSupportServiceCoreMigrationSql,
  buildSupportServiceCoreRollbackSql,
  getSupportServiceCoreLookupIndexName,
  getSupportServiceCoreStatusIndexName
} from "../../src/postgres";

describe("support-service-core postgres helpers", () => {
  it("creates the business tables and indexes", () => {
    const sql = buildSupportServiceCoreMigrationSql().join("\n");

    expect(sql).toContain("CREATE TABLE IF NOT EXISTS support_service_core.primary_records");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS support_service_core.secondary_records");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS support_service_core.exception_records");
    expect(sql).toContain(getSupportServiceCoreLookupIndexName());
    expect(sql).toContain(getSupportServiceCoreStatusIndexName());
  });

  it("rolls the schema back safely", () => {
    const sql = buildSupportServiceCoreRollbackSql({ schemaName: "support_service_core_preview", dropSchema: true }).join("\n");
    expect(sql).toContain("DROP TABLE IF EXISTS support_service_core_preview.exception_records");
    expect(sql).toContain("DROP SCHEMA IF EXISTS support_service_core_preview CASCADE");
  });
});
