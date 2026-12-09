package com.hazia.forgetmenot.ui.screens.settings

import android.Manifest
import android.app.Activity
import androidx.activity.compose.LocalActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.runtime.Composable
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.core.app.ActivityCompat

/**
 * True when Android refused POST_NOTIFICATIONS with no rationale due before the ask or after it:
 * the permanent-denial answer, given without a dialog (SPEC §4 "The two Android permissions"). A
 * dialog turned down leaves a rationale on one side; one dismissed unanswered at the first ask
 * leaves none, so it reads the same, and the notification settings open.
 */
fun refusedWithoutDialog(granted: Boolean, rationaleBefore: Boolean, rationaleAfter: Boolean): Boolean =
    !granted && !rationaleBefore && !rationaleAfter

/**
 * The POST_NOTIFICATIONS ask shared by onboarding, the reminders-off banner and the Settings row.
 * [canAskNotifications] only knows "not granted", so after a permanent denial Android answers the
 * launch at once without a dialog; this then opens the app's notification settings, the only
 * place the toggle still lives, before [onResult] reports the refusal.
 */
@Composable
fun rememberNotificationAsk(
    platform: SettingsPlatform,
    rationale: (Activity?) -> Boolean = { a ->
        a != null && ActivityCompat.shouldShowRequestPermissionRationale(a, Manifest.permission.POST_NOTIFICATIONS)
    },
    onResult: (granted: Boolean) -> Unit,
): () -> Unit {
    val activity = LocalActivity.current
    val before = rememberSaveable { BooleanArray(1) } // survives a recreation while the dialog is up
    val launcher = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        if (refusedWithoutDialog(granted, before[0], rationale(activity))) platform.openNotificationSettings()
        onResult(granted)
    }
    return {
        before[0] = rationale(activity)
        launcher.launch(Manifest.permission.POST_NOTIFICATIONS)
    }
}
