---
english_only: true
dashboard_guide: true
---

# 8. The Dashboard Editor

[Guide index](index.md) · [← Previous: 7. Analysis during the session](07_session_analysis.md) · [Next: 9. Profiles and backups →](09_profiles_and_backups.md)

Select **Edit Dashboard** on Overview to enter editing explicitly. The toolbar
shows grid columns, Undo, Redo and Save Profile. The fixed 3D viewer sits beside
the editable card grid. A **draft** is the current editing session; applying a
card dialog changes the draft, while **Save Profile** writes the named layout to
this browser's saved profile collection.

[![Explicit Dashboard edit mode with grid toolbar and card action menus](../../assets/dashboard/10_editor_mode.png)](../../assets/dashboard/10_editor_mode.png){ data-dashboard-figure="editor-toolbar" }

*Actual DEMO editor; this is a temporary browser workspace. Click the image to open the full-resolution PNG.*

## Add and configure

The add tile offers System state, Real Time Telemetry, Telemetry History,
Analysis, Controller and Recording Options. The System state variant can show
communication or Game state. Open a card's top-right ellipsis → **Configure box**
to choose its readings, history window or analysis options, then Apply. The
experimental EMG analysis option is not a functional workflow in this version.

[![Configure box drawer with the selected real-time readings](../../assets/dashboard/11_editor_configuration.png)](../../assets/dashboard/11_editor_configuration.png){ data-dashboard-figure="editor-configuration" }

*Actual DEMO card configuration. Applying this dialog edits the draft, not a saved profile. Click the image to open the full-resolution PNG.*

## Move and resize

Hover the card's center to reveal the whole-card move grip; edges and the lower
right corner reveal resize controls. Drag to a valid grid position, wait for the
accepted preview (500 ms dwell), then release. An early release cancels the
pending move. Escape cancels an active gesture. Grid spans are integer cells,
1–3 rows/columns, subject to the selected grid width and card constraints.

The ellipsis menu provides **Move before**, **Move after**, **Move to position**,
Rows and Columns without dragging. Focus the central move grip and use arrow
keys to reorder. Prefer these controls when a pointer gesture is difficult.

[![Box action menu with position and row/column dimensions](../../assets/dashboard/12_editor_dimensions.png)](../../assets/dashboard/12_editor_dimensions.png){ data-dashboard-figure="editor-dimensions" }

*Actual DEMO editor menu. Dimensions are constrained by the current grid. Click the image to open the full-resolution PNG.*

[![Editor after moving the telemetry card ahead of the system card](../../assets/dashboard/17_editor_move.png)](../../assets/dashboard/17_editor_move.png)

*Actual DEMO editor; movement changes the temporary draft order. Click the image to open the full-resolution PNG.*

## Group, separate and transpose readings

The central grip moves a whole card. The six-dot grip beside an individual
numeric reading moves just that reading. A metric's ellipsis can reorder it,
**Detach into separate box**, or **Merge into** a compatible real-time target.
The card menu can merge its entire numeric stack. Wait for the accepted preview
before releasing a pointer merge. Capacity is four readings per grid unit,
up to twelve; a rejected merge leaves the readings intact.

[![Individual metric menu offering detachment and merge targets](../../assets/dashboard/13_editor_metric_menu.png)](../../assets/dashboard/13_editor_metric_menu.png){ data-dashboard-figure="editor-metric-menu" }

*Actual DEMO metric menu, distinct from the whole-card menu. Click the image to open the full-resolution PNG.*

[![Elbow reading separated from its original numeric stack](../../assets/dashboard/14_editor_detached.png)](../../assets/dashboard/14_editor_detached.png)

*Actual DEMO editor after Detach into separate box; unavailable fields remain unavailable. Click the image to open the full-resolution PNG.*

Transpose swaps outer row/column spans and the internal numeric arrangement.
It preserves reading identities and can be disabled when the target shape does
not fit or has no effect. It does not change the telemetry values.

[![Numeric stack after transposition in the editor](../../assets/dashboard/15_editor_transposed.png)](../../assets/dashboard/15_editor_transposed.png)

*Actual DEMO editor; the same draft readings use the transposed arrangement. Click the image to open the full-resolution PNG.*

## Finish, save and undo

Use the highlight control to emphasize a supported card. Copy/Paste duplicates a
box configuration inside the editor; this is separate from system text copying.
Delete requires confirmation. Undo/Redo operate on draft changes.

| Shortcut | Action in the editor |
|---|---|
| Ctrl+Z | Undo. |
| Ctrl+Shift+Z / Ctrl+Y | Redo. |
| Ctrl+C / Ctrl+V | Copy / paste the selected box configuration. |
| Ctrl+B | Toggle supported box highlight. |
| Delete | Request deletion of the selected box. |
| Ctrl+S | Open Save Profile. |
| Escape | Close the current menu/dialog or cancel a gesture first; otherwise begin finishing the edit session. |

Select **Finish Editing** or Save Profile, choose an existing profile to update
or **Save as new profile**, enter a unique name and select **Save Profile**.
Cancel returns to the draft; Discard abandons unsaved changes. Saving and
reloading was checked in the disposable browser used for this guide.

[![Save dashboard profile dialog with update and save-as-new choices](../../assets/dashboard/16_editor_save_profile.png)](../../assets/dashboard/16_editor_save_profile.png){ data-dashboard-figure="editor-save-profile" }

*Actual DEMO save dialog. Saving commits the browser profile; it does not record telemetry. Click the image to open the full-resolution PNG.*

Settings/profile navigation can ask you to save, discard or cancel a pending
draft. Saving to a different profile preserves the other named layout. Back up
profiles as described in [chapter 9](09_profiles_and_backups.md).

---

[Guide index](index.md) · [← Previous: 7. Analysis during the session](07_session_analysis.md) · [Next: 9. Profiles and backups →](09_profiles_and_backups.md)
