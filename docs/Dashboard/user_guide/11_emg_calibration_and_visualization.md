---
english_only: true
dashboard_guide: true
---

# 11. EMG calibration and visualization

[Guide index](index.md) · [← Previous: 10. Movement calibration](10_movement_calibration.md) · [Next: 12. Experimental EMG analysis →](12_experimental_emg_analysis.md)

The nonexperimental EMG panel configures **EMG1 and EMG2 setpoints** independently
of angular movement limits. It uses received counts, not a physiological force
measurement. Open Sensor Calibration or use **Open EMG calibration** below the
viewer. Fresh supported input and an authenticated operator are required for
editing. Select Unlock to edit the local setpoint previews.

The shared chart presents both received signals and their editable setpoint
lines on a common time axis. Enter a value from 0–1023 counts or adjust a line
with the chart controls. Arrow keys adjust by one count and Page Up/Down by ten.
Changes remain a preview until Apply. One Apply saves both pending channels
together; Cancel discards both previews. Leaving or locking the page also
abandons previews.

[![Shared EMG chart and unsaved EMG1 and EMG2 setpoint inputs](../../assets/dashboard/26_emg_setpoint_preview.png)](../../assets/dashboard/26_emg_setpoint_preview.png){ data-dashboard-figure="emg-setpoint-preview" }

*Existing EMG fixture with synthetic ADC counts; 550 and 350 are demonstration thresholds, not recommended physiological values. Click the image to open the full-resolution PNG.*

[![EMG1 and EMG2 setpoints after atomic Apply](../../assets/dashboard/27_emg_setpoints_saved.png)](../../assets/dashboard/27_emg_setpoints_saved.png){ data-dashboard-figure="emg-setpoints-saved" }

*Existing EMG fixture; the pair was saved to a separate disposable data directory. No experimental EMG analysis was executed. Click the image to open the full-resolution PNG.*

In the viewer enable **Show EMG activation**, then enable Biceps and/or Forearm
and select each region's channel. Biceps uses orange; Forearm uses green. The
text status, received value and saved setpoint explain each overlay without
relying on color. Missing/interrupted input remains unavailable. A missing
setpoint cannot be replaced by an assumed zero.

[![Viewer with biceps and forearm EMG channel mapping and threshold status](../../assets/dashboard/28_emg_activation.png)](../../assets/dashboard/28_emg_activation.png){ data-dashboard-figure="emg-activation" }

*Actual Dashboard with existing synthetic EMG fixture and disposable saved setpoints. The overlay is a threshold indicator, not a clinical activation or fatigue score. Click the image to open the full-resolution PNG.*

Setpoints are tied to the input context and stored by the backend; browser
profile backups store viewer mapping/layout, not these backend calibration data.
Experimental EMG analysis has the separate limitation in the next chapter.

---

[Guide index](index.md) · [← Previous: 10. Movement calibration](10_movement_calibration.md) · [Next: 12. Experimental EMG analysis →](12_experimental_emg_analysis.md)
