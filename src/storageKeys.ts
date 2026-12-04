// LAB BUILD ONLY — never merge this file (or its imports) into the main app.
//
// Every localStorage key the app uses lives here, with a "-lab" marker, so
// this build and the main build (same browser origin, khalidar22.github.io)
// can never read, export, overwrite or delete each other's data.
// If a new localStorage key is ever needed, add it HERE; a literal
// 'safespend-...' string anywhere else in src/ is a bug in the lab build.

export const KEY_APP_STATE = 'safespend-lab-v1';
export const KEY_CONFLICT_BACKUP = 'safespend-lab-conflict-backup-v1';
export const KEY_SYNC_META = 'safespend-lab-sync-meta-v2';
export const KEY_RECORDS_SNAPSHOT = 'safespend-lab-records-snapshot-v1';
export const KEY_RECORDS_CURSOR = 'safespend-lab-records-cursor-v2';
export const KEY_DEMO_NOTICE_SEEN = 'safespend-lab-demo-notice-seen';
export const KEY_TOUR_SEEN = 'safespend-lab-tour-seen';
export const KEY_SUPABASE_AUTH = 'safespend-lab-supabase-auth';
