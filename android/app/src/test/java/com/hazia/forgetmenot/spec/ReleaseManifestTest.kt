package com.hazia.forgetmenot.spec

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import org.w3c.dom.Element
import java.io.File
import javax.xml.parsers.DocumentBuilderFactory

/**
 * SPEC R11 on the release build's merged manifest, which holds what libraries add at build time,
 * plus the two XML files it points at. app/build.gradle passes the merged file's path.
 */
class ReleaseManifestTest {
    private val root = repoRoot()
    private val res = File(root, "android/app/src/main/res/xml")

    private fun parse(f: File): Element = DocumentBuilderFactory.newInstance()
        .apply { isNamespaceAware = true }.newDocumentBuilder().parse(f).documentElement

    private val manifest: Element by lazy {
        val path = System.getProperty("forgetmenot.releaseManifest")
            ?: error("forgetmenot.releaseManifest is not set: run the tests through Gradle (app/build.gradle)")
        parse(File(path))
    }

    private fun Element.children(tag: String): List<Element> =
        (0 until getElementsByTagName(tag).length).map { getElementsByTagName(tag).item(it) as Element }

    private fun Element.android(name: String): String = getAttributeNS(ANDROID, name)

    /**
     * Every permission the release app asks for. A new one, from the app or from a library, fails
     * here until it is added with where it comes from.
     */
    private val known = mapOf(
        "android.permission.SCHEDULE_EXACT_ALARM" to "the app: exact reminders",
        "android.permission.POST_NOTIFICATIONS" to "the app: reminders",
        "android.permission.RECEIVE_BOOT_COMPLETED" to "the app: re-arm reminders after a reboot; also WorkManager",
        "android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS" to "the app: the battery row in Settings",
        "android.permission.READ_CONTACTS" to "the app: importing contacts",
        "android.permission.WAKE_LOCK" to "WorkManager, through Glance",
        "android.permission.ACCESS_NETWORK_STATE" to "WorkManager, through Glance: reads whether there is a network, cannot connect",
        "android.permission.FOREGROUND_SERVICE" to "WorkManager, through Glance",
        "com.hazia.forgetmenot.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION" to "androidx.core: the app's own receivers",
    )

    @Test fun noInternetAndNoPermissionNobodyKnowsAbout() {
        // A library can also ask through uses-permission-sdk-23, granted the same on API 23 and up.
        val asked = (manifest.children("uses-permission") + manifest.children("uses-permission-sdk-23")).map { it.android("name") }.toSet()
        assertTrue("INTERNET is in the release manifest", "android.permission.INTERNET" !in asked)
        assertEquals("permissions the release manifest asks for", known.keys.sorted(), asked.sorted())
    }

    @Test fun backupIsOffAndCleartextIsBlocked() {
        val app = manifest.children("application").single()
        assertEquals("false", app.android("allowBackup"))
        assertEquals("@xml/data_extraction_rules", app.android("dataExtractionRules"))
        assertEquals("@xml/network_security_config", app.android("networkSecurityConfig"))
        assertTrue("usesCleartextTraffic is set", app.android("usesCleartextTraffic").isEmpty())

        val nsc = parse(File(res, "network_security_config.xml"))
        assertEquals("false", nsc.children("base-config").single().getAttribute("cleartextTrafficPermitted"))
        assertTrue("a domain-config could let cleartext through", nsc.children("domain-config").isEmpty())
    }

    // Cloud backup and device-to-device transfer each exclude every domain: a section that
    // excludes less leaves the rest of that mode on.
    @Test fun noBackupOrTransferTakesAnything() {
        val rules = parse(File(res, "data_extraction_rules.xml"))
        for (section in listOf("cloud-backup", "device-transfer")) {
            val s = rules.children(section).single()
            assertTrue("$section includes something", s.children("include").isEmpty())
            val excluded = s.children("exclude").filter { it.getAttribute("path") == "." }.map { it.getAttribute("domain") }.toSet()
            assertEquals(section, DOMAINS, excluded)
        }
    }

    private companion object {
        const val ANDROID = "http://schemas.android.com/apk/res/android"
        val DOMAINS = setOf(
            "root", "file", "database", "sharedpref", "external",
            "device_root", "device_file", "device_database", "device_sharedpref",
        )
    }
}
