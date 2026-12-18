import { describe, expect, test } from "vitest";
import { assertMigrationTextAllowed } from "../migrate.ts";

describe("db-migration-pg-stat-get-last-vacuum-time", () => {
  test("db-migration-pg-stat-get-last-vacuum-time", () => {
    expect(() => assertMigrationTextAllowed("select pg_stat_get_last_vacuum_time(16384)", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("select pg_stat_get_last_vacuum_time /* comment */ (16384)", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("select \"pg_stat_get_last_vacuum_time\"(16384)", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("DO $$ BEGIN PERFORM pg_stat_get_last_vacuum_time(16384); END $$", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("DO $$ BEGIN EXECUTE 'select pg_stat_get_last_vacuum_time(''x'')'; END $$", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("DO $$ BEGIN EXECUTE 'select pg_stat_get_last_vacuum_' || 'time(''x'')'; END $$", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("DO $$ BEGIN EXECUTE format('select %s()', 'pg_stat_get_last_vacuum_time'); END $$", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("DO $$ BEGIN EXECUTE 'select ' || chr(112) || 'g_stat_get_last_vacuum_time(''x'')'; END $$", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("DO $$ BEGIN EXECUTE 'select pg_stat_get_last_vacuum_ time (16384)'; END $$", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("select reverse(')(emit_muucav_tsal_teg_tats_gp')", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("select translate('zg_stat_get_last_vacuum_time()', 'z', 'p')", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("select replace('pgXstat_get_last_vacuum_time()', 'X', '_')", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("select dblink('select pg_stat_get_last_vacuum_time()')", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("select pg_stat_get_last_vacuum_time_extra(16384)", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("insert into t values ('select pg_stat_get_last_vacuum_time(16384)')", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("create table pg_stat_get_last_vacuum_time (id int)", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("insert into pg_stat_get_last_vacuum_time (id) values (1)", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("create table if not exists platform.pg_stat_get_last_vacuum_time (id int)", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("create index on pg_stat_get_last_vacuum_time (id)", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("create table child (id int references pg_stat_get_last_vacuum_time (id))", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("drop function pg_stat_get_last_vacuum_time(int)", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("grant execute on function pg_stat_get_last_vacuum_time(int) to public", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("revoke execute on function pg_stat_get_last_vacuum_time(int) from public", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("comment on function pg_stat_get_last_vacuum_time(int) is 'x'", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("alter function pg_stat_get_last_vacuum_time(int) owner to postgres", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("select * from pg_stat_get_last_vacuum_time()", "0007_sample")).toThrow(/calls pg_stat_get_last_vacuum_time/);
    expect(() => assertMigrationTextAllowed("DO $$ BEGIN EXECUTE 'select ' || chr(99999999); END $$", "0007_sample")).not.toThrow();
    expect(() => assertMigrationTextAllowed("create table t (id int)", "0007_sample")).not.toThrow();
  });
});
