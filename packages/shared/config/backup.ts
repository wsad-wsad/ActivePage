// Which config source wins at startup. Shared only decides; writing the
// backup is the app's job and happens only after a successful primary.

import { load } from "./load";
import type { Config } from "./schema";

export type BackupResolution =
  | { source: "primary"; config: Config }
  | { source: "backup"; config: Config; issues: string[] }
  | { source: "none"; issues: string[] };

function labelIssues(issues: string[], label: string): string[] {
  return issues.map((issue) => `${label}: ${issue}`);
}

export function resolveWithBackup(
  primary_raw: string,
  backup_raw: string | null,
): BackupResolution {
  const primary = load(primary_raw);
  if (primary.ok) return { source: "primary", config: primary.config };

  const backup = backup_raw === null ? null : load(backup_raw);
  if (backup !== null && backup.ok) {
    // Banner text: the primary's own issues, unlabelled.
    return { source: "backup", config: backup.config, issues: primary.issues };
  }

  const backup_issues =
    backup === null
      ? ["backup: not provided"]
      : labelIssues(backup.issues, "backup");
  return {
    source: "none",
    issues: [...labelIssues(primary.issues, "primary"), ...backup_issues],
  };
}
