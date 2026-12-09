package com.hazia.forgetmenot.ui.screens.settings

import android.Manifest
import android.app.Activity
import androidx.activity.compose.LocalActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.core.app.ActivityCompat

/**
 * True when Android refused POST_NOTIFICATIONS without showing its dialog: no rationale was due
 * before the ask and none is due after it. That is the permanent-denial answer (SPEC §4 "The two
 * Android permissions"); a dialog the user just turned down leaves a rationale before, after, or
 * both.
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
    val before = remember { BooleanArray(1) }
    val launcher = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        if (refusedWithoutDialog(granted, before[0], rationale(activity))) platform.openNotificationSettings()
        onResult(granted)
    }
    return {
        before[0] = rationale(activity)
        launcher.launch(Manifest.permission.POST_NOTIFICATIONS)
    }
}
