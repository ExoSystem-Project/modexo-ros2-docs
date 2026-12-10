---
english_only: true
dashboard_guide: true
---

# 9. Profiles and backups

[Guide index](index.md) · [← Previous: 8. The Dashboard Editor](08_dashboard_editor.md) · [Next: 10. Movement calibration →](10_movement_calibration.md)

A profile stores the grid, card configuration and viewer choices. It is local to
the browser storage for that Dashboard address. It contains neither telemetry
recordings nor credentials. A profile saved at one host/port is not automatically
available in another browser or at a different server address.

Use **New Profile** to create a named workspace. Select its name in the sidebar
to load it. Use the profile ellipsis to rename or duplicate it; F2 on a profile
row opens Rename. Drag the profile grip to reorder the tree, or focus the grip
and use Up/Down. Deletion is confirmed and the final profile cannot simply be
removed; the UI instead offers a default reset.

[![Profile management dialog with rename, duplicate and delete controls](../../assets/dashboard/18_profile_management.png)](../../assets/dashboard/18_profile_management.png){ data-dashboard-figure="manage-profile" }

*Actual disposable browser profile created through Save as new profile. No personal layout was copied. Click the image to open the full-resolution PNG.*

In **Settings → Profiles & Backup**, export the selected profile or all profiles
as JSON. Import JSON validates its schema and limits. On a name/identity
collision, **Import as Copy** preserves existing profiles; replacement requires
an additional explicit confirmation. Review which option you choose.

[![JSON profile import dialog with copy and replacement options](../../assets/dashboard/19_profile_import.png)](../../assets/dashboard/19_profile_import.png){ data-dashboard-figure="profile-import" }

*Actual backup round-trip in the disposable browser; the imported JSON contains only demonstration layouts. Click the image to open the full-resolution PNG.*

[![Settings showing the Profiles and Backup controls after import](../../assets/dashboard/20_profiles_backup.png)](../../assets/dashboard/20_profiles_backup.png){ data-dashboard-figure="profile-backup" }

*Actual local JSON backup/import flow. Layout export is independent of session ZIP export. Click the image to open the full-resolution PNG.*

Save a draft before exporting the profile you intend to preserve. Keep JSON
backups outside browser storage before clearing site data or changing machines.
This session verified export, import-as-copy, duplication and persistence after
reload. Existing installed profiles were not read or modified.

---

[Guide index](index.md) · [← Previous: 8. The Dashboard Editor](08_dashboard_editor.md) · [Next: 10. Movement calibration →](10_movement_calibration.md)
