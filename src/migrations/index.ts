import * as migration_20261223_155753_initial from './20261223_155753_initial';
import * as migration_20261223_175140_storage_fields from './20261223_175140_storage_fields';

export const migrations = [
  {
    up: migration_20261223_155753_initial.up,
    down: migration_20261223_155753_initial.down,
    name: '20261223_155753_initial',
  },
  {
    up: migration_20261223_175140_storage_fields.up,
    down: migration_20261223_175140_storage_fields.down,
    name: '20261223_175140_storage_fields'
  },
];
