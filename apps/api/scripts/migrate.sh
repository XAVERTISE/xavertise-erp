#!/bin/sh
# Prisma migrate deploy with safe baseline handling for the existing Neon DB
# (pre-Prisma app_test_entries table, no migration history -> P3005).
# No data is dropped: baseline is only marked applied, then real migrations run.
set -e
if ./node_modules/.bin/prisma migrate deploy; then
  exit 0
fi
echo "migrate deploy failed; attempting baseline resolve for existing database"
./node_modules/.bin/prisma migrate resolve --applied 20261231000000_baseline_existing
./node_modules/.bin/prisma migrate deploy
