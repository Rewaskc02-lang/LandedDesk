#!/bin/sh
set -eu

test_dir="$(mktemp -d /tmp/quoteproof-postgres.XXXXXX)"
connection="$test_dir/socket"
mkdir "$connection"
cleanup() {
  pg_ctl -D "$test_dir/data" -m fast -w stop >/dev/null 2>&1 || :
}
trap cleanup EXIT

initdb -D "$test_dir/data" --auth=trust >/dev/null
pg_ctl -D "$test_dir/data" -l "$test_dir/server.log" -o "-c listen_addresses='' -k $connection" -w start >/dev/null
psql -X -h "$connection" -d postgres -f tests/snapshot-policy.sql
