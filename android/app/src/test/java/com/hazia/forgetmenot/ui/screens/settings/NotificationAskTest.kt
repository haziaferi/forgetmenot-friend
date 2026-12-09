package com.hazia.forgetmenot.ui.screens.settings

import com.hazia.forgetmenot.data.InstallTag
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import java.security.SecureRandom

/** SPEC §4 "The two Android permissions": when a refusal means the dialog will never show again. */
class NotificationAskTest {
    @Test fun aRefusalWithNoRationaleEitherSideIsPermanent() {
        // Blocked for good: Android answers at once, no dialog, no rationale before or after.
        assertTrue(refusedWithoutDialog(granted = false, rationaleBefore = false, rationaleAfter = false))
    }

    @Test fun aDialogTheUserTurnedDownIsNotTreatedAsBlocked() {
        // First refusal: no rationale before, one after.
        assertFalse(refusedWithoutDialog(granted = false, rationaleBefore = false, rationaleAfter = true))
        // Second refusal, which makes it permanent: rationale before, none after. The user just chose.
        assertFalse(refusedWithoutDialog(granted = false, rationaleBefore = true, rationaleAfter = false))
        assertFalse(refusedWithoutDialog(granted = true, rationaleBefore = false, rationaleAfter = false))
    }
}

/** SPEC §2 "Backup export and import": the per-install tag in a backup's file name. */
class InstallTagTest {
    @Test fun aTagIsShortAndReadable() {
        val r = SecureRandom.getInstance("SHA1PRNG").apply { setSeed(7L) }
        repeat(200) {
            val tag = InstallTag.generate(r)
            assertEquals(InstallTag.LENGTH, tag.length)
            assertTrue(tag, tag.all { it in 'a'..'z' || it in '2'..'9' })
            assertTrue("no lookalikes: $tag", tag.none { it in "01lo" })
        }
    }
}
