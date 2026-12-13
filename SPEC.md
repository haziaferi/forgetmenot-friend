# forgetmenot spec

Scope: the forgetmenot Android app: what it does, how it stores and syncs data, its reminders, widgets, platform use, interface and build.

History: `SPEC-history.md`, one line per change. It is never a source of current rules.

Kinds: O owner rule · D decided · I inherited · A assumed · Q open.

Where this file and the code disagree, the code is right and this file is a bug. `SpecCitationsTest` checks every `file:line` citation above the appendix on each `testDebugUnitTest` run.

Every section and the out-of-scope list are written as rules; `SPEC-history.md` records each change. The appendix is a dated record kept as written: an entry there was true on its date.

## Rule index

| ID | Name | Section |
|---|---|---|
| D-R01 | Jobs | 1. Purpose and jobs |
| D-R31 | Where each job is done | 1. Purpose and jobs |
| D-R02 | Cadence | 1. Purpose and jobs |
| D-R03 | Reach-out log | 1. Purpose and jobs |
| D-R04 | Notes | 1. Purpose and jobs |
| D-R05 | Classification | 1. Purpose and jobs |
| O-R06 | Home section titles | 1. Purpose and jobs |
| D-R07 | Tags as cadence presets | 1. Purpose and jobs |
| D-R08 | Starter tags | 1. Purpose and jobs |
| D-R09 | Groups | 1. Purpose and jobs |
| D-R10 | Archiving | 1. Purpose and jobs |
| O-R11 | No network | 1. Purpose and jobs |
| O-R12 | User-owned data folder | 1. Purpose and jobs |
| O-R13 | One Gradle build | 1. Purpose and jobs |
| O-R14 | Android API levels | 1. Purpose and jobs |
| O-R15 | Confirmations and undo | 1. Purpose and jobs |
| O-R16 | First-run permission asks | 1. Purpose and jobs |
| O-R17 | No-folder banner | 1. Purpose and jobs |
| D-R32 | Testing owner rules | 1. Purpose and jobs |
| D-R33 | Record types | 2. Data model and storage |
| I-R34 | On-disk format of the web build | 2. Data model and storage |
| D-R35 | Decoding a record | 2. Data model and storage |
| D-R36 | Saves merge over the stored record | 2. Data model and storage |
| D-R37 | Friend record | 2. Data model and storage |
| D-R38 | Cadence on disk | 2. Data model and storage |
| D-R39 | Friend timestamps | 2. Data model and storage |
| D-R40 | A record that cannot be decoded | 2. Data model and storage |
| D-R41 | Order of reach-outs | 2. Data model and storage |
| D-R42 | Day of a back-dated reach-out | 2. Data model and storage |
| D-R43 | Reach-out kind | 2. Data model and storage |
| D-R44 | Tag record | 2. Data model and storage |
| D-R45 | Group record | 2. Data model and storage |
| D-R46 | Settings record | 2. Data model and storage |
| D-R47 | Seen first-run steps | 2. Data model and storage |
| D-R48 | Id generation | 2. Data model and storage |
| D-R49 | Id validation | 2. Data model and storage |
| D-R50 | Storage keys | 2. Data model and storage |
| D-R51 | The cache is the only store | 2. Data model and storage |
| D-R52 | Store calls | 2. Data model and storage |
| D-R53 | Write queue | 2. Data model and storage |
| D-R54 | Waiting for queued writes | 2. Data model and storage |
| D-R55 | A write that fails | 2. Data model and storage |
| D-R56 | One thread for folder calls | 2. Data model and storage |
| D-R57 | Key to path | 2. Data model and storage |
| D-R58 | Folder interface | 2. Data model and storage |
| D-R59 | Folder implementations | 2. Data model and storage |
| D-R60 | Before a folder is picked | 2. Data model and storage |
| D-R61 | Sync folder layout | 2. Data model and storage |
| D-R62 | When the folder is loaded | 2. Data model and storage |
| D-R63 | Reading the folder in batches | 2. Data model and storage |
| D-R64 | What counts as absent | 2. Data model and storage |
| D-R65 | An index that cannot be read | 2. Data model and storage |
| D-R66 | Read-only session | 2. Data model and storage |
| D-R67 | Read-only notices | 2. Data model and storage |
| D-R68 | Leaving a read-only session | 2. Data model and storage |
| D-R69 | A record file that is missing | 2. Data model and storage |
| D-R70 | A picked folder that is gone | 2. Data model and storage |
| D-R71 | Group files of the older layout | 2. Data model and storage |
| D-R72 | Avatar sidecar file | 2. Data model and storage |
| D-R73 | Avatar marker decoding | 2. Data model and storage |
| D-R74 | Backup file | 2. Data model and storage |
| D-R75 | Backup file name | 2. Data model and storage |
| D-R76 | Backup version | 2. Data model and storage |
| D-R77 | Backup in a read-only session | 2. Data model and storage |
| D-R78 | Backup that is refused | 2. Data model and storage |
| D-R79 | Backup values that are repaired | 2. Data model and storage |
| D-R80 | Import replaces | 2. Data model and storage |
| D-R81 | Sync hint in Settings | 3. Sync and conflict resolution |
| D-R82 | Folder picker | 3. Sync and conflict resolution |
| D-R83 | Folder pointer names | 3. Sync and conflict resolution |
| D-R84 | A pick refused or cancelled | 3. Sync and conflict resolution |
| D-R85 | Provisional grant | 3. Sync and conflict resolution |
| D-R86 | Grant checked on every call | 3. Sync and conflict resolution |
| D-R87 | A grant lost mid-session | 3. Sync and conflict resolution |
| D-R88 | Adopting a picked folder | 3. Sync and conflict resolution |
| D-R89 | Changes the folder did not get | 3. Sync and conflict resolution |
| D-R90 | Records a same-address folder lacks | 3. Sync and conflict resolution |
| D-R91 | A pick whose folder cannot be read | 3. Sync and conflict resolution |
| D-R92 | Writes held during an adoption | 3. Sync and conflict resolution |
| D-R93 | Settling held writes | 3. Sync and conflict resolution |
| D-R94 | Flushing during a hold | 3. Sync and conflict resolution |
| D-R95 | Widgets and reminders during an adoption | 3. Sync and conflict resolution |
| D-R96 | One pick at a time | 3. Sync and conflict resolution |
| D-R97 | Conflict copy pattern | 3. Sync and conflict resolution |
| D-R98 | Conflict treatment by content | 3. Sync and conflict resolution |
| D-R99 | Index conflicts | 3. Sync and conflict resolution |
| D-R100 | Settings and avatar conflicts | 3. Sync and conflict resolution |
| D-R101 | Record conflicts with differing stamps | 3. Sync and conflict resolution |
| D-R102 | A friend's logs in a conflict | 3. Sync and conflict resolution |
| D-R103 | Record conflicts the user settles | 3. Sync and conflict resolution |
| D-R104 | Record kinds in the scan | 3. Sync and conflict resolution |
| D-R105 | Derived surfaces after a scan | 3. Sync and conflict resolution |
| D-R106 | Conflict resolution surfaces | 3. Sync and conflict resolution |
| D-R107 | A stale resolution | 3. Sync and conflict resolution |
| D-R108 | Resolution feedback in the sheet | 3. Sync and conflict resolution |
| D-R109 | Conflicts in a read-only session | 3. Sync and conflict resolution |
| D-R110 | When the scan runs | 3. Sync and conflict resolution |
| D-R111 | Auto-resolved toast | 3. Sync and conflict resolution |
| D-R112 | No scan on resume | 3. Sync and conflict resolution |
| D-R113 | Last reach-out and days since | 4. Reminders and notifications |
| D-R114 | Fill fraction and its clamp | 4. Reminders and notifications |
| D-R115 | Paused | 4. Reminders and notifications |
| D-R116 | Day code | 4. Reminders and notifications |
| D-R117 | Order within a home section | 4. Reminders and notifications |
| D-R118 | Paused row mark | 4. Reminders and notifications |
| D-R119 | Smaller home | 4. Reminders and notifications |
| D-R120 | Show everyone | 4. Reminders and notifications |
| D-R121 | Next-nudge readback | 4. Reminders and notifications |
| D-R122 | Home search | 4. Reminders and notifications |
| D-R123 | Offer after Message | 4. Reminders and notifications |
| D-R124 | Reminder time of day | 4. Reminders and notifications |
| D-R125 | Full rebuild of the plan | 4. Reminders and notifications |
| D-R126 | One bad date skips one reminder | 4. Reminders and notifications |
| D-R127 | Saved plan | 4. Reminders and notifications |
| D-R128 | Check-in date | 4. Reminders and notifications |
| D-R129 | Check-in adjustments | 4. Reminders and notifications |
| D-R130 | Check-ins grouped into one notification | 4. Reminders and notifications |
| D-R131 | Check-in body | 4. Reminders and notifications |
| D-R132 | Birthdays and anniversaries | 4. Reminders and notifications |
| D-R133 | Gift ideas in the birthday nudge | 4. Reminders and notifications |
| D-R134 | A friend's own dates | 4. Reminders and notifications |
| D-R135 | Pause and dated reminders | 4. Reminders and notifications |
| D-R136 | Group events | 4. Reminders and notifications |
| D-R137 | Past one-off event in the interface | 4. Reminders and notifications |
| D-R138 | Overdue anchor | 4. Reminders and notifications |
| D-R139 | Minute of slack | 4. Reminders and notifications |
| D-R140 | Reminders already shown | 4. Reminders and notifications |
| D-R141 | Delivery and channel | 4. Reminders and notifications |
| D-R142 | Notification icon and colour | 4. Reminders and notifications |
| D-R143 | Nightly heartbeat | 4. Reminders and notifications |
| D-R144 | Reboot, update and exact-alarm grant | 4. Reminders and notifications |
| D-R145 | Receivers wait for their pass | 4. Reminders and notifications |
| D-R146 | Nudge buttons | 4. Reminders and notifications |
| D-R147 | A press stays in the background | 4. Reminders and notifications |
| D-R148 | What each button does | 4. Reminders and notifications |
| D-R149 | After a press | 4. Reminders and notifications |
| D-R150 | Tapping a nudge | 4. Reminders and notifications |
| D-R151 | Notification ids | 4. Reminders and notifications |
| D-R152 | Pending-alarm cap | 4. Reminders and notifications |
| D-R153 | Quiet mode | 4. Reminders and notifications |
| D-R154 | Notification ask | 4. Reminders and notifications |
| D-R155 | Reading the notification answer | 4. Reminders and notifications |
| D-R156 | Where a refused notification ask leads | 4. Reminders and notifications |
| D-R157 | Notification toasts | 4. Reminders and notifications |
| D-R158 | Exact-alarm check | 4. Reminders and notifications |
| I-R159 | Exact alarms denied by default | 4. Reminders and notifications |
| D-R160 | Exact reminders row | 4. Reminders and notifications |
| D-R161 | Checking the exact-alarm grant | 4. Reminders and notifications |
| D-R162 | Alarm permissions declared | 4. Reminders and notifications |
| D-R163 | Inexact fallback | 4. Reminders and notifications |
| D-R164 | When rescheduling runs | 4. Reminders and notifications |
| D-R165 | Bulk callers | 4. Reminders and notifications |
| D-R166 | Scheduling failures | 4. Reminders and notifications |
| D-R167 | Widgets | 5. Home screen widgets |
| D-R168 | Widget receiver class names | 5. Home screen widgets |
| D-R169 | Widget friend link | 5. Home screen widgets |
| D-R170 | What a widget tap opens | 5. Home screen widgets |
| D-R171 | Widgets draw a stored summary | 5. Home screen widgets |
| I-R172 | Friend summary | 5. Home screen widgets |
| D-R173 | Summary weight | 5. Home screen widgets |
| D-R174 | Widget store | 5. Home screen widgets |
| D-R175 | Summary encoding | 5. Home screen widgets |
| D-R176 | Widget colours | 5. Home screen widgets |
| D-R177 | Default widget theme | 5. Home screen widgets |
| D-R178 | Widget contrast | 5. Home screen widgets |
| D-R179 | Day and night colours | 5. Home screen widgets |
| D-R180 | Widgets read the store as Glance state | 5. Home screen widgets |
| D-R181 | Glance state file | 5. Home screen widgets |
| D-R182 | When the widgets are pushed | 5. Home screen widgets |
| D-R183 | Day-change refresh | 5. Home screen widgets |
| D-R184 | Updating the three widgets | 5. Home screen widgets |
| D-R185 | Spotlight and Top 3 pick | 5. Home screen widgets |
| D-R186 | Thinking-of pick | 5. Home screen widgets |
| D-R187 | Thinking-of seed | 5. Home screen widgets |
| D-R188 | Responsive size buckets | 5. Home screen widgets |
| D-R189 | Provider sizes | 5. Home screen widgets |
| D-R190 | Font-scale headroom | 5. Home screen widgets |
| D-R191 | Card background | 5. Home screen widgets |
| D-R192 | Widget labels | 5. Home screen widgets |
| D-R193 | Empty widget wording | 5. Home screen widgets |
| D-R194 | Small card layouts | 5. Home screen widgets |
| D-R195 | Top 3 compact layout | 5. Home screen widgets |
| A-R196 | Top 3 resize floor | 5. Home screen widgets |
| D-R197 | Log tick | 5. Home screen widgets |
| D-R198 | Logging from the tick | 5. Home screen widgets |
| D-R199 | Tick outcomes | 5. Home screen widgets |
| D-R200 | Tick friend id | 5. Home screen widgets |
| D-R201 | Initial layout | 5. Home screen widgets |
| D-R202 | Picker previews | 5. Home screen widgets |
| D-R203 | Platform interfaces | 6. Platform integrations: what the app asks of Android |
| D-R204 | Real integrations | 6. Platform integrations: what the app asks of Android |
| D-R205 | Platform services used | 6. Platform integrations: what the app asks of Android |
| D-R206 | Failure reporting | 6. Platform integrations: what the app asks of Android |
| D-R207 | Sync folder methods | 6. Platform integrations: what the app asks of Android |
| D-R208 | Name lookup in a directory | 6. Platform integrations: what the app asks of Android |
| D-R209 | Batch reads | 6. Platform integrations: what the app asks of Android |
| D-R210 | Listing lifetime | 6. Platform integrations: what the app asks of Android |
| D-R211 | Mime type of a written file | 6. Platform integrations: what the app asks of Android |
| D-R212 | Atomic replace | 6. Platform integrations: what the app asks of Android |
| D-R213 | Recovery of an interrupted replace | 6. Platform integrations: what the app asks of Android |
| D-R214 | Missing directories and files | 6. Platform integrations: what the app asks of Android |
| D-R215 | Reminder platform calls | 6. Platform integrations: what the app asks of Android |
| D-R216 | Battery limits row | 6. Platform integrations: what the app asks of Android |
| D-R217 | Exact-alarm settings hand-off | 6. Platform integrations: what the app asks of Android |
| D-R218 | Share outcome | 6. Platform integrations: what the app asks of Android |
| D-R219 | Friend card share | 6. Platform integrations: what the app asks of Android |
| D-R220 | Invite file share | 6. Platform integrations: what the app asks of Android |
| D-R221 | Plan something | 6. Platform integrations: what the app asks of Android |
| D-R222 | Message link per channel | 6. Platform integrations: what the app asks of Android |
| D-R223 | Message hand-off | 6. Platform integrations: what the app asks of Android |
| D-R224 | Contacts permission | 6. Platform integrations: what the app asks of Android |
| D-R225 | Contact import paths | 6. Platform integrations: what the app asks of Android |
| D-R226 | Contact assembly | 6. Platform integrations: what the app asks of Android |
| D-R227 | Contact birthday formats | 6. Platform integrations: what the app asks of Android |
| D-R228 | Avatar photo source | 6. Platform integrations: what the app asks of Android |
| D-R229 | Avatar image processing | 6. Platform integrations: what the app asks of Android |
| D-R230 | One system dialog at a time | 6. Platform integrations: what the app asks of Android |
| D-R231 | Declared permissions | 6. Platform integrations: what the app asks of Android |
| D-R232 | Merged permissions | 6. Platform integrations: what the app asks of Android |
| I-R233 | WorkManager under Glance | 6. Platform integrations: what the app asks of Android |
| D-R234 | Merged permissions kept | 6. Platform integrations: what the app asks of Android |
| D-R235 | Package visibility queries | 6. Platform integrations: what the app asks of Android |
| D-R236 | Share FileProvider | 6. Platform integrations: what the app asks of Android |
| D-R237 | Receivers | 6. Platform integrations: what the app asks of Android |
| D-R238 | Activity intent filters | 6. Platform integrations: what the app asks of Android |
| D-R239 | Backup and device transfer | 6. Platform integrations: what the app asks of Android |
| D-R240 | Skins and modes | 7. Theming, accessibility and interaction |
| D-R241 | Palette values | 7. Theming, accessibility and interaction |
| D-R242 | Theme picker swatch | 7. Theming, accessibility and interaction |
| D-R243 | One place that changes theme | 7. Theming, accessibility and interaction |
| D-R244 | Mode and first frame | 7. Theming, accessibility and interaction |
| D-R245 | Token roles | 7. Theming, accessibility and interaction |
| O-R246 | Light and OLED grounds | 7. Theming, accessibility and interaction |
| D-R247 | Muted text and its step from body text | 7. Theming, accessibility and interaction |
| O-R248 | No red, and pink only on fills | 7. Theming, accessibility and interaction |
| O-R249 | One harmony template per palette | 7. Theming, accessibility and interaction |
| D-R250 | Type and corner radii | 7. Theming, accessibility and interaction |
| D-R251 | Unrecognised theme keys | 7. Theming, accessibility and interaction |
| I-R252 | Light-colour test | 7. Theming, accessibility and interaction |
| D-R253 | System bars | 7. Theming, accessibility and interaction |
| D-R254 | Window insets | 7. Theming, accessibility and interaction |
| D-R255 | Questions are the app's own sheet | 7. Theming, accessibility and interaction |
| D-R256 | Question answers | 7. Theming, accessibility and interaction |
| D-R257 | What each question is for | 7. Theming, accessibility and interaction |
| D-R258 | Modal sheets | 7. Theming, accessibility and interaction |
| D-R259 | Sheet pane name and heading | 7. Theming, accessibility and interaction |
| D-R260 | What a sheet does as it opens | 7. Theming, accessibility and interaction |
| D-R261 | How a sheet closes | 7. Theming, accessibility and interaction |
| D-R262 | Focus while a sheet is open | 7. Theming, accessibility and interaction |
| D-R263 | Toast | 7. Theming, accessibility and interaction |
| D-R264 | Every control reachable without touch | 7. Theming, accessibility and interaction |
| D-R265 | Where a control's role and state come from | 7. Theming, accessibility and interaction |
| D-R266 | Switch rows | 7. Theming, accessibility and interaction |
| D-R267 | Chip roles | 7. Theming, accessibility and interaction |
| O-R268 | Home row targets | 7. Theming, accessibility and interaction |
| D-R269 | What TalkBack reads | 7. Theming, accessibility and interaction |
| D-R270 | Focus order | 7. Theming, accessibility and interaction |
| D-R271 | Focus indication | 7. Theming, accessibility and interaction |
| O-R272 | Size tiers | 7. Theming, accessibility and interaction |
| D-R273 | Emphasis among equals | 7. Theming, accessibility and interaction |
| O-R274 | Hit areas | 7. Theming, accessibility and interaction |
| D-R275 | Focus on a screen change | 7. Theming, accessibility and interaction |
| D-R276 | Reduced motion | 7. Theming, accessibility and interaction |
| D-R277 | Text grows, containers follow | 7. Theming, accessibility and interaction |
| D-R278 | Rows that share by weight | 7. Theming, accessibility and interaction |
| D-R279 | Settings row label and value | 7. Theming, accessibility and interaction |
| D-R280 | Pull to refresh | 7. Theming, accessibility and interaction |
| D-R281 | Back-dating a reach-out | 7. Theming, accessibility and interaction |
| D-R282 | A drag is not a long press | 7. Theming, accessibility and interaction |
| D-R283 | Log-date picks | 7. Theming, accessibility and interaction |
| D-R284 | Add form draft | 7. Theming, accessibility and interaction |
| D-R322 | Recent changes | 7. Theming, accessibility and interaction |
| D-R285 | Build JDK and bytecode level | 8. Building, signing and releasing |
| D-R286 | Android SDK location | 8. Building, signing and releasing |
| D-R287 | Gradle and library versions | 8. Building, signing and releasing |
| D-R288 | Compiler plugins of the app module | 8. Building, signing and releasing |
| D-R289 | What the android folder commits | 8. Building, signing and releasing |
| D-R290 | What a clean checkout lacks | 8. Building, signing and releasing |
| D-R291 | Gradle tasks | 8. Building, signing and releasing |
| D-R292 | Palette screenshots | 8. Building, signing and releasing |
| D-R293 | Test task inputs | 8. Building, signing and releasing |
| D-R294 | CI job | 8. Building, signing and releasing |
| D-R295 | Citation check | 8. Building, signing and releasing |
| D-R296 | Citation checker self-test | 8. Building, signing and releasing |
| D-R297 | Build hygiene test | 8. Building, signing and releasing |
| D-R298 | Shared debug keystore | 8. Building, signing and releasing |
| D-R299 | Shared release key | 8. Building, signing and releasing |
| D-R300 | Release signing guard | 8. Building, signing and releasing |
| D-R301 | Release keystore paths | 8. Building, signing and releasing |
| O-R302 | Release key on the developer's machine | 8. Building, signing and releasing |
| D-R303 | R8 and the keep rules | 8. Building, signing and releasing |
| D-R304 | App version | 8. Building, signing and releasing |
| D-R305 | Gradle daemon settings | 8. Building, signing and releasing |
| D-R323 | Where the tests stop | 8. Building, signing and releasing |
| I-R306 | Widget row floor on the test phone's launcher | 9. Known limitations and deliberate non-goals |
| I-R307 | Splash screen on Android 12 and up | 9. Known limitations and deliberate non-goals |
| I-R308 | Exact alarms on a build that hides their screen | 9. Known limitations and deliberate non-goals |
| A-R309 | Widget font | 9. Known limitations and deliberate non-goals |
| D-R310 | Nothing server-side | 9. Known limitations and deliberate non-goals |
| D-R311 | Uninstalling | 9. Known limitations and deliberate non-goals |
| D-R312 | Cost of an overwrite | 9. Known limitations and deliberate non-goals |
| D-R313 | The swap's leftovers | 9. Known limitations and deliberate non-goals |
| D-R314 | Conflict naming | 9. Known limitations and deliberate non-goals |
| D-R315 | Widgets show a snapshot | 9. Known limitations and deliberate non-goals |
| D-R316 | Theme at cold start on Android 11 | 9. Known limitations and deliberate non-goals |
| D-R317 | Edge-to-edge on Android 15 and up | 9. Known limitations and deliberate non-goals |
| D-R18 | Package layout | 10. Structure and navigation |
| D-R19 | Dependency wiring | 10. Structure and navigation |
| D-R20 | Single activity | 10. Structure and navigation |
| D-R21 | Navigation graph | 10. Structure and navigation |
| D-R22 | Screens | 10. Structure and navigation |
| D-R23 | Add friend placement | 10. Structure and navigation |
| D-R24 | Back stack | 10. Structure and navigation |
| D-R25 | Add form state | 10. Structure and navigation |
| D-R26 | Overlay sheets | 10. Structure and navigation |
| D-R27 | Tests | 10. Structure and navigation |
| D-R28 | Accounts and servers | Out of scope |
| D-R29 | Analytics and telemetry | Out of scope |
| D-R30 | Sync of its own | Out of scope |
| D-R318 | One user per friend list | Out of scope |
| D-R319 | Telling that a reach-out happened | Out of scope |
| D-R320 | Calendar, contacts and message hand-offs | Out of scope |
| D-R321 | Languages | Out of scope |

## Glossary

| Term | Meaning |
|---|---|
| Friend | one person the user keeps in touch with, stored as one JSON record |
| Cadence | how many days the user wants to let pass between reach-outs with a friend |
| Reach-out | one logged contact with a friend: an entry in the friend's `contacts` log |
| Classification | the value `classify()` derives from a friend: days, pct, section and code |
| Tag | a named cadence preset that can be put on friends |
| Group | a named set of friends with its own events |
| Archived friend | a friend kept in storage but left out of every list, reminder and widget |
| Sync folder | the Storage Access Framework folder the user picks, where every record is written |
| Sheet | an overlay drawn over the current screen; never a navigation route |
| Recent changes | the last five changes, each undoable from Settings |

## 1. Purpose and jobs

forgetmenot is an offline-first Android app for keeping in touch with people the user cares about. The user adds someone, says roughly how often they want to reach out to them, and taps a button each time they do. The app does the arithmetic and sorts everyone into who is overdue, who is coming up, and who the user was in touch with lately. It is a native Kotlin and Jetpack Compose app with the application id `com.hazia.forgetmenot` (`android/app/build.gradle:14`).

forgetmenot was a Capacitor WebView app (JavaScript UI, Kotlin plugins) until phase P7 of its port. Kotlin comments of the form `Port of www/js/…` name files of that web build, which is not in this repository; the archived private repository development started in keeps it at commit `93b9db7`.

### D-R01 · Jobs

**Rule:** forgetmenot serves the jobs below, all done by the phone's one user, in the order the owner gave them, about as often as the table says (R31 places each job by it).

**Values:**

| Job | How often | Done when |
|---|---|---|
| See who's overdue/coming up | daily | home shows each friend in their section (R05, R06) |
| Log reach-out | a few times a week | the reach-out is in the friend's log (R03) |
| Add notes | weekly, after a conversation | the note is on the friend's detail screen (R04) |
| Add friend | monthly or less | the friend is saved with a cadence (R02) |

**Acceptance:** Each job can be done from the screens in R22, and its row's result holds.

**Since:** 2026-12-11 · owner · agreed rewording

### D-R31 · Where each job is done

**Rule:** Each job in R01 is done where its frequency puts it, as below: home serves the daily job first, and logging a reach-out stays one tap from it.

**Why:** A daily job belongs on the first screen; a monthly one can sit a tap away.

**Values:**

| Job | Where |
|---|---|
| See who's overdue/coming up | home, the start screen (R22) |
| Log reach-out | one tap: the Log button on a home row, or "Logged it" on the reminder |
| Add notes | the friend's screen |
| Add friend | a tap away, from home's top bar (R23) |

**Evidence:** Home is the start destination (`AppNavHost.kt:66`); the row's Log button at `HomeRow.kt:138-141`; the reminder's "Logged it" action at `ReminderPlan.kt:29`.

**Acceptance:** `HomeScreenTest` passes `logTapLogsTodayWithUndo()`, and `ReminderActionsTest` passes `loggedItAddsAReachOutNowAndWritesItToTheFolder()`.

**Since:** 2026-12-11 · owner · agreed rewording

### D-R02 · Cadence

**Rule:** Every friend has a cadence in days, `cadenceDays`, with the default below; a missing or non-positive cadence reads as that default everywhere. The cadence is picked from the presets below, or typed as days, months or years in the same sheet.

**Values:**

| Setting | Value |
|---|---|
| Default | 90 days |
| Presets | 7, 14, 30, 90, 182, 365 days |
| Typed units | days, months, years |

**Evidence:** The default is applied through `cadenceOf()` (`Classify.kt:38-39`) and `DEFAULT_CADENCE_DAYS` (`Config.kt:63`); the presets are `CADENCE_PRESETS` (`Config.kt:54-61`).

**Acceptance:** A friend saved with no `cadenceDays`, or with 0 or a negative value, classifies and schedules as a 90-day friend; the cadence sheet offers exactly the six presets.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R03 · Reach-out log

**Rule:** A friend's `contacts` log changes only when the user deliberately records or removes a reach-out, in one of the ways below. Writing a note never adds to it: a friend added with a first note is saved with an empty log.

**Why:** A note is memory, not proof of contact.

**Values:**

| Where | Control | Effect |
|---|---|---|
| Home row | tap Log | logs a reach-out today |
| Home row | hold Log | opens a date picker for an earlier reach-out |
| Detail screen | "Log today" | logs a reach-out today |
| Detail screen | "Earlier…" | logs a reach-out on a picked date |
| Detail screen history card | remove | deletes one wrong reach-out |
| Detail screen dates card, on the birthday | "Mark as wished" | logs a reach-out today |
| Spotlight and Thinking-of widgets | tap the tick | logs a reach-out at the tap (R197 to R199) |
| A nudge | "Logged it" or "Wished them" | logs a reach-out at the press (R148) |

**Evidence:** `FriendRow()` (`HomeRow.kt:134-138`) on home; `LogActions()` (`DetailScreen.kt:320`), `HistoryCard()` (`DetailScreen.kt:479`), `DatesCard()`'s "Mark as wished" (`DetailScreen.kt:384`) and `HeaderBlock()` (`DetailScreen.kt:287`), which says when the user was last in touch, on the detail screen; the empty log of a friend added with a note at `AddForm.kt:213-215`.

**Acceptance:** Each row's control adds or removes exactly one entry in `contacts`; adding a friend with a first note, or adding a note later, leaves `contacts` unchanged.

**Since:** 2026-12-12 · builder · migrated

### D-R04 · Notes

**Rule:** A note is free text with a timestamp. The detail screen filters a friend's notes with the chips below.

**Values:**

| Chip | Shows |
|---|---|
| "This month" | notes from this calendar month |
| "This year" | notes from this calendar year |
| "All time" | every note; the default |

**Evidence:** `NoteFilter`, `DetailFormat.kt:31`.

**Acceptance:** The detail screen shows the three chips with "All time" selected on opening, and each chip shows the notes its row names.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R05 · Classification

**Rule:** `classify()` turns a friend into the one derived value everything else reads, a `Classification` of days, pct, section and code, with pct the fill fraction of R114 and the section each case below gives. The same pct draws the ring around the avatar, so the ring filling and the friend moving up the home list are one fact shown twice.

**Why:** A new friend is a fresh start, not infinitely overdue.

**Values:**

| Case | Section |
|---|---|
| No logged reach-out | `RECENT`, with 0 days, pct 0 and code `new` |
| pct below 0.33 | `RECENT` |
| pct from 0.33 to below 1 | `COMING` |
| pct 1 or more | `THINKING` |
| Paused friend | `RECENT`, whatever its pct |

**Evidence:** `classify()` (`Classify.kt:51-63`). R113 to R116 hold the rest: the days since the last reach-out, the fill fraction, the pause and the day code.

**Acceptance:** With a 30-day cadence, a friend with no reach-out is `RECENT` with code `new`, and last reach-outs 9, 10, 29 and 30 days back give `RECENT`, `COMING`, `COMING` and `THINKING`; a paused friend 60 days past due is `RECENT`.

**Since:** 2026-12-12 · builder · migrated

### O-R06 · Home section titles

**Rule:** The home list shows each section under the title below, in the order below.

**Why:** Picked on scored mockups (2026-10-14, appendix A.3): the titles say how long it has been without calling anyone overdue.

**Values:**

| Section | Title |
|---|---|
| `THINKING` | "Been a while" |
| `COMING` | "In between" |
| `RECENT` | "Recently in touch" |

**Evidence:** `SECTION_TITLES`, `HomeModel.kt:30-32`.

**Acceptance:** Home shows these exact titles, in this order, over the matching sections, and no title over an empty section.

**Since:** 2026-12-11 · owner · migrated

### D-R07 · Tags as cadence presets

**Rule:** A tag carries its own `cadenceDays`. Picking a tag on the add screen copies its cadence onto the form once: dropping it again, or a later change to the tag's cadence, leaves the friend's cadence as it is. Deleting a tag removes it from every friend and leaves their cadence as it was; undoing the deletion puts the tag back on each of them.

**Evidence:** `toggleTag()` (`AddForm.kt:127-130`); `deleteTag()` (`Records.kt:167-181`); `deleteTagUndoably()` (`ListSheets.kt:51-68`).

**Acceptance:** On a form with cadence 90, picking "Family" sets it to 30 and dropping "Family" leaves 30; deleting a tag two friends wear leaves both cadences unchanged, and its Undo puts the tag back on both.

**Since:** 2026-12-12 · builder · migrated

### D-R08 · Starter tags

**Rule:** A first install seeds the tags below, and only when the folder has no tag index at all, so a user who deletes every tag on purpose does not get them back.

**Values:**

| Tag | Cadence |
|---|---|
| "Family" | 30 days |
| "Close friends" | 14 days |
| "Friends" | 60 days |

**Evidence:** `DEFAULT_TAGS` (`Config.kt:78-82`); `seedIfEmpty()` (`Records.kt:211-223`).

**Acceptance:** A new, empty folder gets exactly these three tags; a folder whose tag index exists but lists no tags gets none.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R09 · Groups

**Rule:** A group is its own record type, with `memberIds` and `events`. An event is a title, a date and a recurrence of `once`, `monthly` or `yearly`. Deleting a group leaves its members untouched.

**Evidence:** `Group`, `Models.kt:115-121`; `EVENT_RECURRENCE`, `Config.kt:27-31`; `deleteGroup()` (`Records.kt:198-203`).

**Acceptance:** Deleting a group with two members leaves both members' records unchanged on disk.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R10 · Archiving

**Rule:** Archiving hides a friend without deleting them: an archived friend stays in storage and is left out of every list, reminder and widget. Settings, "Archived friends", restores them or deletes them for good.

**Evidence:** `activeFriends()` (`Records.kt:125-126`), which every list, reminder and widget reads; `ArchivedSheet()` (`ListSheets.kt:153-184`).

**Acceptance:** An archived friend is in no home section, search result, widget or scheduled reminder, and is listed under "Archived friends" with restore and delete.

**Since:** 2026-09-02 · unrecorded · migrated

### O-R11 · No network

**Rule:** The app never opens a network connection: the manifest declares no `android.permission.INTERNET`, and each part below stays offline as its row says.

**Why:** Without the permission the app is physically incapable of opening a connection, so nothing that phones home can be added by accident.

**Values:**

| Part | How it stays offline |
|---|---|
| Permission | no `INTERNET`; a manifest comment marks where it would be |
| Cleartext | blocked by the network security config |
| Fonts | bundled in `res/font`; no downloadable-fonts provider |
| Icons | vector paths built in code |
| Message links | `wa.me`, `t.me` and `signal.me` URLs are handed to another app with an intent, never fetched by this app; with no messaging app installed, the browser that opens one sees the friend's number |
| Backup | `android:allowBackup="false"` and `data_extraction_rules.xml` keep the data out of Google Drive, `adb backup` and device-to-device transfer |

**Evidence:** `android/app/src/main/AndroidManifest.xml:32-36`; `network_security_config.xml:8`; the fonts `Fredoka` (`Type.kt:20`) and `NunitoSans` (`Type.kt:25-28`); `AppIcon`, `Icons.kt:22`; `channelUrl()` (`MessageLinks.kt:11-22`), whose URL `viewIntent()` (`ShareIntents.kt:16`) hands on; the backup switches at `AndroidManifest.xml:73-74` and the exclusions at `data_extraction_rules.xml:19-29`. `ReleaseManifestTest` reads the release build's merged manifest, which holds what libraries add at build time, and the two XML files it names. R231 to R239 hold the rest of the manifest.

**Acceptance:** `BuildHygieneTest` passes `noInternetPermission()` and `backupIsOff()`, and `ReleaseManifestTest` passes: the release build's merged manifest has no `INTERNET` and no permission the test does not list, backup is off, cleartext is blocked, and cloud backup and device transfer each exclude every domain.

**Since:** 2026-12-11 · owner · migrated

### O-R12 · User-owned data folder

**Rule:** There is no app-private database. Every write updates an in-memory cache at once and is queued to a file in a Storage Access Framework folder the user picks, laid out as below, and the app keeps a persistable grant to that folder. Until a folder is picked no record persists. Outside the folder the app keeps only the device state in the second table below, never a record.

**Why:** The user owns the data. The intended folder is one a Syncthing fork already watches, which is how the same data reaches a second device.

**Values:**

| File | Holds |
|---|---|
| `friends/<id>.json` | one friend |
| `tags/<id>.json` | one tag |
| `groups/<id>.json` | one group |
| four index and settings files | the indexes and settings in `INDEX_FILES` |
| `avatars/<id>.b64` | one friend's photo |
| `backups/forgetmenot-backup-<date>-<install tag>.json` | one backup per device per day; a second on the same day replaces the first |
| `<kind>/<id>.lost-<stamp>.json` | the losing side of a conflict settled without the user; nothing reads it |
| `avatars/<id>.lost-<stamp>.b64` | the losing side's photo, when adopting a folder settles a friend's conflict (R89); nothing reads it |
| `<name>.tmp`, `<name>.bak` | a write in progress; left behind only by a write that died, then reused or cleared |
| `fm_group_<id>.json` at the top | read only, for a group missing from `groups/` (an older layout) |

The files are overwritten in place, not added beside the old ones, and the app settles Syncthing's `.sync-conflict-` copies itself (R97 to R111).

| Kept on the device | Holds |
|---|---|
| `sync_folder` preferences | which folder was picked |
| `install` preferences | a random tag for backup file names |
| `forgetmenot_onboarding` preferences | which first-run steps were seen, so one dismissed before a folder is picked is not asked again |
| `forgetmenot_widget_data` preferences | the widget summary and theme, built from the folder; the summary is written empty with no folder |
| `reminders` preferences | the reminder plan and the reminders already shown; with no folder, the next reschedule while notifications are on clears the plan |
| `cacheDir/shared/` | the last file handed to the share sheet, cleared at the next share |

**Evidence:** `CachedStore.write()` (`CachedStore.kt:70-78`); `RECORD_DIRS` and `INDEX_FILES`, `StoragePaths.kt:21-32`; `avatarPath()` (`StoragePaths.kt:49`); the system folder picker, `pickContract()` (`SafFolder.kt:42`); the grant at `SafFolder.kt:83`; the backup name at `Backup.kt:71`; the lost copy at `Conflicts.kt:145`; the swap through `.tmp` and `.bak` at `SafFolder.kt:186-188`; the older group files at `CachedStore.kt:401`; the device state: the preference names, `DevicePrefs` (`DevicePrefs.kt:8-14`), opened at `SafFolder.kt:30-31`, `InstallTag.kt:14-15`, `PrefsOnboardingMemory` (`Onboarding.kt:123`), `widgetPrefs()` (`WidgetData.kt:149`), `ReminderScheduler.kt:162-169`, `prepareShareFile()` (`ShareIntents.kt:41-44`); the empty summary and plan, `WidgetPusher.kt:41` and `ReminderScheduler.kt:57`. `DeviceStateTest` holds the code to this table. R33 to R96 hold the storage layer and the folder grant, and R97 to R112 conflict handling.

**Acceptance:** With a folder picked, saving a friend writes `friends/<id>.json` in it; with none picked, no record is written anywhere, including the app's private storage; `DeviceStateTest` passes, so every preferences file the code opens and every other local storage it uses is a row of the device table.

**Since:** 2026-12-12 · owner · migrated

### O-R13 · One Gradle build

**Rule:** The whole app is the `:app` module, built by `./gradlew` from `android/`, with no second toolchain and no web assets to stage. Nothing generated is committed: Gradle output and machine-local settings are gitignored, and the only committed files a tool drew are the inputs below.

**Why:** One build tool to set up, upgrade and run in CI; the web build it replaced needed a second, JavaScript toolchain beside Gradle.

**Values:**

| Files | Drawn by |
|---|---|
| widget picker previews | `tools/widget-previews.py`, run by hand |
| Roborazzi goldens under `src/test/screenshots/` | Roborazzi's record mode; its verify mode compares against them |
| `gradlew`, `gradlew.bat`, `gradle/wrapper/gradle-wrapper.jar` | Gradle's `wrapper` task, rerun only to move Gradle; `gradle-wrapper.properties` beside them is edited by hand |

The JDK the Gradle daemon runs on is pinned to 21 by `gradle/gradle-daemon-jvm.properties`, the JDK CI uses, so a machine whose default JDK is newer still builds on 21.

**Evidence:** `android/settings.gradle:1`; `.gitignore:20-28`; `tools/widget-previews.py:2-5`; `android/gradle/gradle-daemon-jvm.properties:2`.

**Acceptance:** After a full build, `git status` shows no new untracked files, and `BuildHygieneTest` passes `theWebBuildIsGone()`.

**Since:** 2026-12-11 · owner · migrated

### O-R14 · Android API levels

**Rule:** The app's API levels are set once, in `android/variables.gradle`, and read by `android/app/build.gradle`, with the values below. Each year, before Play's August deadline for raising the target level, the target and compile levels are reviewed and raised to what Play then requires.

**Why:** Minimum 30 because the oldest phone the app must run on is the Android 11 test phone; target 36 because Play requires a target within a year of the newest Android.

**Values:**

| Level | Value |
|---|---|
| `minSdkVersion` | 30 |
| `compileSdkVersion` | 36 |
| `targetSdkVersion` | 36 |

**Evidence:** `android/variables.gradle:4-6`; `android/app/build.gradle:11-16`. Not checked: the yearly review, a working practice no test can see.

**Acceptance:** `android/variables.gradle` holds these three values and `android/app/build.gradle` sets none of its own.

**Since:** 2026-12-11 · owner · agreed rewording

### O-R15 · Confirmations and undo

**Rule:** A question asks first only before what cannot be undone. The deletions that can be undone act at once, show a toast with Undo, and go on the recent-changes list. Each action is handled as its row says.

**Why:** A slip stays reversible without a dialog in front of every tap.

**Values:**

| Action | Handling |
|---|---|
| Delete a friend for good | asks first |
| Delete a group | asks first |
| Replace this device's data with a backup | asks first |
| Keep one side of a conflict | asks first |
| Archive a friend | acts at once; on recent changes |
| Delete a tag | acts at once; on recent changes |
| Delete a group event | acts at once; on recent changes |
| Remove a reach-out | acts at once; on recent changes |
| Remove a gift idea, a date or the next thing to ask | acts at once; on recent changes |

**Evidence:** The question is `AskState`, `AskSheet.kt:42-48`; it is asked at `ListSheets.kt:175`, `SettingsActions.kt:65`, `ConflictsSheet.kt:101` and, for deleting a group, `GroupDetailScreen.kt:146-156`. `archiveFriend()` (`DetailActions.kt:97-109`); `deleteEvent()` (`GroupDetailScreen.kt:93-104`); `clearAskNext()`, `removeGift()`, `removeDate()` and `removeContact()` (`DetailActions.kt:26-77`); `RecentChanges`, `Feedback.kt:83-84`; the toast's Undo, `Toaster.showWithUndo()` at `DetailActions.kt:108`. The owner chose the recent-changes list on scored mockups, 2026-10-14 (appendix A.3). R322 holds what the list keeps.

**Acceptance:** Each "asks first" action shows the question and changes nothing when it is cancelled; each "acts at once" action shows no question, shows a toast with Undo, and can be undone from Settings, "Recent changes".

**Not:** A question before archiving, deleting a tag or deleting a group event: it put a dialog in front of every tap. One toast per action as the only undo: it scored below the list on the 2026-10-14 mockups.

**Since:** 2026-12-11 · owner · migrated

### O-R16 · First-run permission asks

**Rule:** The permission asks are queued behind the home screen: home starts the onboarding queue once per process, after it is first up, and runs the steps below in order. Each step checks its own status, skips itself if already satisfied, and is marked seen however it is dismissed, so it is asked once per install. No step opens a system settings screen the user did not ask for: Back on the notification dialog means "not now" (R156). Settings keeps a tap-to-fix row for each, and is the only place exact alarms are asked for.

**Why:** The user sets the app up once, in one batch, and is not stopped by an extra step while actually using it, logging a reach-out or adding a friend (owner, 2026-12-11). Exact alarms stay out of the batch: with one nudge per step, a few hours of reminder drift does not earn a third prompt in a row.

**Values:**

| Order | Step |
|---|---|
| 1 | sync folder |
| 2 | notifications |

**Evidence:** `HomeScreen.kt:239-247`; `OnboardingStep`, `Onboarding.kt:27-40`; `onboardingQueue()` (`Onboarding.kt:43-54`); `SettingsScreen.kt:202`; the first-run ask, `HomeScreen.kt:232-237`, tested by `aFirstRunAskLeftWithBackOpensNoSettings` and, for the banner that does open the settings, `theBannerAskOpensSettingsWhenNoDialogShows` (both in `HomeScreenTest`). Exact alarms left the queue 2026-10-14 (appendix A.3). R154 to R163 hold the rest of the permission handling.

**Acceptance:** On a fresh install with both permissions missing, home shows the folder step and then the notifications step, once each; a step that was dismissed does not come back after a restart; no first-run step asks for exact alarms; closing the notification dialog with Back opens no settings screen.

**Not:** An exact-alarm step in the onboarding queue: a third prompt in a row for a few hours of drift.

**Since:** 2026-12-11 · owner · migrated

### O-R17 · No-folder banner

**Rule:** Until a folder is chosen, home shows a banner saying nothing is saved, which opens the folder picker. Home checks when its data changes until it has seen a folder, and on every resume and after every pick even after that, so the banner comes back when the grant is lost (revoked, or the folder deleted). A check that fails shows no banner and does not count as a folder seen.

**Why:** Nothing is saved without a folder, so the user has to see that before entering anything they would lose.

**Evidence:** The check, `HomeScreen.kt:200-209`; the banner, `HomeScreen.kt:302-304`; `folderSeen`, `HomeModel.kt:114-115`; the grant is read afresh by `refreshGrant()` (`CachedStore.kt:420`) through `folderGranted` (`HomeScreen.kt:122`).

**Acceptance:** With no folder the banner shows and a tap on it opens the picker; once a folder is picked the banner goes; if the grant is then lost, the banner is back on the next resume.

**Since:** 2026-12-11 · owner · migrated

### D-R32 · Testing owner rules

**Rule:** Owner rules can be put to the test with the relevant skills.

**Acceptance:** none: a working practice, not a property of the app.

**Since:** 2026-12-10 · owner · own words

## 2. Data model and storage

### D-R33 · Record types

**Rule:** There are three record types, friend, tag and group, plus one settings object. Each
lives in its own storage key; no record contains another, and cross-record references are always
by id.

**Evidence:** The models are `@Serializable` data classes in `domain/Models.kt`.

**Acceptance:** No model in `domain/Models.kt` holds another record type as a field; a friend's
tags and a group's members are lists of ids.

**Since:** 2026-10-10 · unrecorded · migrated

### I-R34 · On-disk format of the web build

**Rule:** The on-disk format is the web build's. The models' property names are the JSON field
names, declared in the order of the tables below, so an encoded record reads like one the web
build wrote; files are compact JSON, as the web build wrote them; and an unchanged record
re-encodes to the bytes it was read from.

**Evidence:** `toJsonText()`, `StoragePaths.kt:52-60`; `RoundTripTest` loads a folder written by the web build through `FileFolder`, writes every record back, and requires the files to be byte-identical (`RoundTripTest.kt:34-42`).

**Acceptance:** `RoundTripTest` passes `everyRecordWrittenBackUnchangedIsByteIdentical()`, and
`JsParityTest` passes `modelsRoundTripSpecFieldNames()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R35 · Decoding a record

**Rule:** Records are decoded through `DomainJson`: unknown fields are ignored, defaults are
encoded, and a missing or `null` list decodes to empty (`coerceInputValues`), so no reader needs
a `f.contacts ?: emptyList()` guard, even for a record from another device or an older build.

**Evidence:** `DomainJson` (`Models.kt:30-34`).

**Acceptance:** `JsParityTest` passes `modelsRoundTripSpecFieldNames()`, which reads a friend
with a field the models do not know; a friend whose `contacts` is missing or `null` decodes with
an empty list.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R36 · Saves merge over the stored record

**Rule:** A save never replaces the stored JSON outright: the encoded model is laid over the
cached record, so a field this build does not know (written by a newer one) keeps its value and
its place in the file. Every friend save goes through `saveFriend()`, whether the friend comes
from the add form or from contacts import, and settings are saved the same way.

**Evidence:** The add form's `save()` (`AddForm.kt:167`) and `importContacts()` (`ContactsImportSheet.kt:54`) create a friend; every save goes through `saveFriend()` (`Records.kt:130`); `mergeOver()` (`Records.kt:84`); `saveSettings()` (`Records.kt:118`) merges over the stored object like every other save.

**Acceptance:** `RoundTripTest` passes
`anEditKeepsFieldsTheModelsDoNotKnowAndTheAvatarStaysASidecar()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R37 · Friend record

**Rule:** A friend is one record with the fields below, in this order.

**Values:**

| Field | Type | Holds |
|---|---|---|
| `id` | string from `uid()` | primary key; also the filename and the storage-key suffix |
| `name` | string, non-empty | the add form refuses to save without one ("Give them a name first") |
| `tags` | array of tag ids | may be empty; ids, not names |
| `cadenceDays` | number | how often you want to reach out (R38, R02) |
| `paused` | boolean | stops check-in nudges and shows a moon instead of a day code; birthdays, anniversaries and the friend's own dates still fire (R135) |
| `pausedUntil` | `YYYY-MM-DD` or `null` | the same pause, ending that morning; set on the detail screen |
| `askNext` | string or `null` | "Next time, ask about…": shown on the detail screen, edited by tapping it, and used as a check-in nudge's body |
| `howWeMet` | string or `null` | free text from the add/edit form, shown on the detail screen |
| `dates` | array of `{ id, label, dateISO, yearly }` | the friend's own dated entries (an interview, a move); each gets a reminder (R134) |
| `snoozedUntil` | `YYYY-MM-DD` or `null` | set by "Next week" on a nudge: holds the next check-in until that morning, leaves the cadence and the classification alone |
| `archived` | boolean | drops the friend out of every list, widget and reminder (R10) |
| `phone` | string or `null` | free text, not normalised; stripped to digits per channel for a message link |
| `email` | string or `null` | |
| `birthday` | `YYYY-MM-DD` or `null` | only month/day are used; a contact with no birth year is stored as `1900-MM-DD` |
| `anniversary` | `YYYY-MM-DD` or `null` | same treatment as `birthday` |
| `messageChannel` | `'sms'`, `'whatsapp'`, `'telegram'`, `'signal'`, `'email'` or `null` | preferred app for the Message button |
| `avatar` | data URI or `null` | in memory always `data:image/jpeg;base64,…` (R229); on disk a marker (R72) |
| `contacts` | array of `{ id, date, kind? }` | one entry per logged reach-out (R03); `date` is a full ISO timestamp, `kind` an optional `call`, `meet` or `text`, left out of the file when unset (R43) |
| `notes` | array of `{ id, date, text }` | free text; never affects classification |
| `gifts` | array of `{ id, text, addedAt }` | gift ideas, added and removed on the detail screen and named in the birthday reminder |
| `createdAt` | epoch ms | R39 |
| `updatedAt` | epoch ms | R39 |

**Evidence:** The pause's end, `isPaused()` (`Classify.kt:44`); archiving, `activeFriends()` (`Records.kt:126`); the phone digits, `channelUrl()` (`MessageLinks.kt:11`); the year 1900, `birthdayToISO()` (`Text.kt:72`); the channels, `MESSAGE_CHANNELS`, `AddForm.kt:24`; gift ideas, `addGift()` (`DetailActions.kt:37`).

**Acceptance:** `JsParityTest` passes `modelsRoundTripSpecFieldNames()`, which round-trips every
field above; `AddFormModelTest` passes `aBlankNameSavesNothing()`; `LibTest` passes
`birthdayToIsoUses1900ForAnUnknownYear()`.

**Since:** 2026-12-12 · builder · migrated

### D-R38 · Cadence on disk

**Rule:** The add form and contacts import write a `cadenceDays` of `90` by default. A numeric
string such as `"30"` reads as its number. A missing cadence is left out of the file rather than
written as `null`; reading it falls back to the default (R02).

**Why:** Import rejects a `cadenceDays` that is present and not positive (R78).

**Evidence:** The fallback, `cadenceOf()` (`Classify.kt:39`); the numeric string, `JsNumberIntSerializer`, `Models.kt:141`.

**Acceptance:** `CadenceEncodingTest` passes `aNullCadenceIsLeftOutAndASetOneIsWritten()` and
`aBackupOfAFriendWithoutCadenceValidates()`; `JsParityTest` passes
`modelsRoundTripSpecFieldNames()`, which reads a quoted cadence.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R39 · Friend timestamps

**Rule:** A friend's timestamps are set and used as below.

**Values:**

| Field | Value | Used for |
|---|---|---|
| `createdAt` | epoch ms, stamped on the first friend save that lacks it | the anchor for a never-logged friend's first nudge (R128) |
| `updatedAt` | epoch ms, stamped on every save | deciding record conflicts (R101), and labelling their two sides |
| a gift's `addedAt` | an ISO timestamp; an epoch-ms number from an earlier native build is read as that instant | |

**Evidence:** `saveJson()` (`Records.kt:101-106`); stamped on every save, `Records.kt:105`; the gift's stamp, `JsIsoTimestampSerializer`, `Models.kt:163`.

**Acceptance:** `BackupAndRecordsTest` passes
`savingStampsAndDeletingAFriendLeavesNoDanglingMembers()`, and `RoundTripTest` passes
`aGiftStampedInMillisecondsStillLoads()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R40 · A record that cannot be decoded

**Rule:** A record that cannot be decoded at all (a non-numeric `updatedAt` from a foreign
writer, say) is logged and read as absent, so it drops out of the lists rather than failing them;
its JSON stays in the cache and on disk untouched. Decoding is memoised per cached value, so an
unchanged record is not decoded again on every recomposition.

**Evidence:** `decode()` (`Records.kt:69-78`).

**Acceptance:** A friend file with a non-numeric `updatedAt` loads without an error, is in no
list, and its file is unchanged on disk.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R41 · Order of reach-outs

**Rule:** `contacts` is kept apart from `notes` (R03), so a friend added with an opening note
still classifies as "new". Entries are prepended, but nothing depends on list order: the latest
reach-out is found by scanning the whole list by date, so a back-dated log sorts correctly
wherever it lands.

**Evidence:** The friend added with a note, `AddForm.kt:211-213`; `addContact()`, `Classify.kt:33`; `latestContact()` (`Classify.kt:18`).

**Acceptance:** `LibTest` passes `latestContactPicksTheNewestDateNotTheFirstEntry()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R42 · Day of a back-dated reach-out

**Rule:** A back-dated log anchors the chosen day at noon local time. The log-date picker's
default and maximum are today's local date, and stored day strings are local dates.

**Why:** At noon a timezone offset cannot move the reach-out to the neighbouring day, and the UTC
timestamp is a different calendar day for part of every day.

**Evidence:** `noonTimestamp()`, `FriendSheets.kt:171`; `LogDateSheet()`, `FriendSheets.kt:180-215`; `localDateISO()`, `Dates.kt:48` for the stored day strings.

**Acceptance:** `SheetLogicTest` passes `aBackDatedLogIsNoonLocalTime()`, `SheetsUiTest` passes
`saveLogsThePickedDateWhichDefaultsToToday()`, and `LibTest` passes
`localDateIsoIsTheLocalCalendarDay()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R43 · Reach-out kind

**Rule:** A reach-out may carry a kind, `call`, `meet` or `text`; adding a reach-out keeps only
those, and logging never asks for one: it is set in the places below. The detail header names the
newest one ("Last in touch 3 days ago, in person"). A kind changed on two devices at once follows
the winning copy, since the logs are merged by entry id without comparing the entries' fields.

**Why:** One tap stays one tap.

**Values:**

| Where | Kind |
|---|---|
| The log-date sheet | optional chips |
| The offer after Message | `text` |
| Any history row | set or changed afterwards |
| A backup | any other value is dropped, and the reach-out kept (R79) |

**Evidence:** `CONTACT_KINDS`, `Config.kt:47`; the chips, `KindChips()` (`FriendSheets.kt:226`); the offer, `offer()` (`HomeIntegrations.kt:35-43`); the history row, `KindSheet()` (`FriendSheets.kt:238`); the header, `lastInTouchLine()` (`DetailFormat.kt:47`); the merge, `mergeFriendLogsJson()` (`Conflicts.kt:71`).

**Acceptance:** `LibTest` passes `addContactKeepsAKnownKindAndIgnoresAnythingElse()` and
`mergeFriendLogsKeepsBothSidesEntriesTheWinnersFieldsAndAddsNothingTwice()`; `SheetsUiTest` passes
`aQuickPickLogsAtNoonWithTheChosenKind()` and `kindSetsAndClearsTheLoggedReachOutsKind()`;
`DetailScreenTest` passes `messageThenReturnOffersToLogItOnceAndLogItLogsAText()`;
`DetailFormatTest` passes `lastInTouchNamesTheKindOfTheNewestReachOut()`.

**Since:** 2026-10-16 · unrecorded · migrated

### D-R44 · Tag record

**Rule:** A tag is `{ id, name, cadenceDays, updatedAt }`. Picking and deleting a tag work as R07
says; a tag deleted while the add form is open is dropped from the form's selection on save.

**Evidence:** `Tag`, `Models.kt:97`; saved by `saveTag()`, `Records.kt:160`; picking, `toggleTag()` (`AddForm.kt:126`); deleting, `deleteTag()` (`Records.kt:168`); the selection on save, `AddForm.kt:185`.

**Acceptance:** `AddFormModelTest` passes `aTagDeletedWhileTheFormIsOpenIsDroppedOnSave()` and
`pickingATagCopiesItsCadenceAndDroppingItKeepsTheCadence()`.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R45 · Group record

**Rule:** A group is `{ id, name, memberIds, events, createdAt, updatedAt }`; `createdAt` is set
when the group is created, not stamped by the save. Deleting a friend removes their id from every
group, so there are no dangling members. `events` is an array of `{ id, title, dateISO, recurring
}`, with `recurring` one of `once`, `monthly` or `yearly` (R09), kept as a string.

**Why:** As a string, a `recurring` value from a newer build round-trips.

**Evidence:** `Group`, `Models.kt:116`; `createdAt` set at `GroupsScreen.kt:108`; `deleteFriend()` (`Records.kt:140`); `Recurring`, `Config.kt:20`.

**Acceptance:** `BackupAndRecordsTest` passes
`savingStampsAndDeletingAFriendLeavesNoDanglingMembers()`, and `GroupDetailScreenTest` passes
`addingAnEventSavesTitleDateAndRepeat()`.

**Since:** 2026-12-12 · builder · migrated

### D-R46 · Settings record

**Rule:** Settings is one object, decoded over the defaults below. It also holds `onboarded`, a
map of step key to `true`, written when an onboarding card is dismissed (R47).

**Values:**

| Key | Default |
|---|---|
| `skin` | `'blue'` |
| `mode` | `'light'` |
| `quietMode` | `false` |
| `smallHome` | `false` |

**Evidence:** Read through `getSettings()` (`Records.kt:116`); the defaults, `Settings`, `Models.kt:127`; the seen steps, `finish()`, `Onboarding.kt:94-98`.

**Acceptance:** With no settings stored, `getSettings()` returns the four defaults;
`RoundTripTest` passes `settingsCarryTheLavenderSkinAndOledMode()`.

**Since:** 2026-10-16 · unrecorded · migrated

### D-R47 · Seen first-run steps

**Rule:** The seen onboarding steps are kept twice: in the settings' `onboarded` map and in the
device's own preferences (R12). A step counts as seen when either says so.

**Why:** With no folder picked, the settings write is lost at restart.

**Evidence:** `PrefsOnboardingMemory`, `Onboarding.kt:123`; `seen()`, `Onboarding.kt:102`.

**Acceptance:** `HomeModelTest` passes `aSeenStepOutlivesSettingsThatWereNeverSaved()`, and
`HomeScreenTest` passes `dismissedStepsStayDismissedAfterARestartWithNoFolder()`.

**Since:** 2026-12-10 · unrecorded · migrated

### D-R48 · Id generation

**Rule:** A new id is the epoch milliseconds in base 36 plus six random base-36 characters: 14
lowercase alphanumeric characters in 2026, time-ordered by prefix, the same shape as the web
build's ids.

**Evidence:** `uid()` (`Text.kt:18-19`).

**Acceptance:** `JsParityTest` passes `modelsRoundTripSpecFieldNames()`, which checks that a new
id passes `isValidId()`.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R49 · Id validation

**Rule:** A valid id is a string of 1 to 40 characters matching `[A-Za-z0-9]`, checked with
`Regex.matches()`, which must consume the whole input. Any id arriving from outside the app must
clear this check before it is trusted, at each entry point below.

**Why:** An id is used verbatim both as a storage key and, through `keyToPath()`, as a path
segment; the length and character-class limits are the point. The check is deliberately looser
than new ids (R48), so ids from an older or hand-edited backup survive. Java's `$` also matches
before a trailing newline.

**Values:**

| Entry point | When the id fails |
|---|---|
| Backup import | the file is refused (R78) |
| Conflict filenames | R97 |
| A directory listing | the name is skipped |
| A deep link | R21 |
| An index entry | dropped when the index is loaded |

**Evidence:** `isValidId()` (`Text.kt:35`); the pattern, `Text.kt:29`; the trailing newline, `Text.kt:11-13`; the directory listing, `listRecordIds()` (`CachedStore.kt:323-324`); the index entry, `CachedStore.kt:361`.

**Acceptance:** `LibTest` passes `isValidIdRejectsAnythingThatCouldSteerAPath()`, `StorageTest`
passes `loadInvalidIdsInAnIndexAreDropped()`, and `DeepLinkTest` passes `invalidIdsGiveNothing()`.

**Since:** 2026-12-12 · builder · migrated

### D-R50 · Storage keys

**Rule:** The keys below are the whole key namespace. The `fm_` prefix is what backup import
filters on.

**Values:**

| Key | Names |
|---|---|
| `fm_friend_index` | the friend index |
| `fm_tag_index` | the tag index |
| `fm_group_index` | the group index |
| `fm_settings` | the settings |
| `fm_friend:<id>` | one friend |
| `fm_tag:<id>` | one tag |
| `fm_group:<id>` | one group |

**Evidence:** `Keys` (`Config.kt:6-17`); the import filter, `Backup.kt:86`.

**Acceptance:** `Keys` defines exactly these keys and builders, each beginning `fm_`.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R51 · The cache is the only store

**Rule:** The keys are only names: there is no database and no key-value store behind them. The
only store is the cache in `CachedStore`, a `LinkedHashMap` of key to the record's JSON as the
file holds it, mirrored to files in the sync folder (R12). Its values stay `JsonElement`s, and
`Records` decodes them into the models on read.

**Why:** As `JsonElement`s, a field this build does not know survives a load and save.

**Evidence:** The map, `CachedStore.kt:42`. SharedPreferences hold only device state, never records (R12).

**Acceptance:** `DeviceStateTest` passes `theCodeKeepsOnlyWhatR12Lists()`, and `RoundTripTest`
passes `anEditKeepsFieldsTheModelsDoNotKnowAndTheAvatarStaysASidecar()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R52 · Store calls

**Rule:** Everything else reads and writes the cache through the three synchronous calls below.
Every change bumps `revision`, a `StateFlow` the screens observe to re-read what they show.

**Values:**

| Call | Does |
|---|---|
| `read(key)` | returns the cached value, or `null` when the key is absent |
| `key in store` | the presence test, distinct from a stored value |
| `write(key, value)` | sets the key at once and queues the file write |
| `remove(key)` | drops the key at once and queues the file delete |

**Evidence:** `read(key)` (`CachedStore.kt:63`); `key in store` (`CachedStore.kt:62`); `write(key, value)` (`CachedStore.kt:71`); `remove(key)` (`CachedStore.kt:81`); `revision` (`CachedStore.kt:46`).

**Acceptance:** `read()` of a key never written returns `null` and `key in store` is false; a
`write()` is readable at once, before its file lands; each change raises `revision`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R53 · Write queue

**Rule:** The UI never waits on I/O, but writes are not unordered: the queue is one unlimited
channel drained by a single coroutine, so every write and delete runs after the one before it,
across all keys, and two quick saves of the same record cannot land on disk swapped. The queue
lives in memory: a write still queued when the process dies is lost.

**Evidence:** The queue, `CachedStore.kt:117-127`.

**Acceptance:** `StorageTest` passes `twoQuickWritesOfOneKeyLandInOrderEvenWhenTheFirstIsSlower()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R54 · Waiting for queued writes

**Rule:** `flushWrites()` waits for everything queued before the call and, during an adoption, for
its hold to end (R94). The callers below call it, so they do not read back, or leave the process
before, a write that has not landed; adopting a picked folder waits on the queue alone, with
`flushQueue()` (R92).

**Values:**

| Caller |
|---|
| pull-to-refresh |
| the widget actions |
| the notification actions |

**Evidence:** `flushWrites()` (`CachedStore.kt:134`).

**Acceptance:** `StorageTest` passes `aWriteMadeDuringAPickIsOnDiskWhenItsFlushReturns()`;
`ReminderActionsTest` passes `loggedItAddsAReachOutNowAndWritesItToTheFolder()`;
`WidgetDataPathTest` passes `theTickWritesTheReachOutToTheFolder()`.

**Since:** 2026-12-12 · builder · migrated

### D-R55 · A write that fails

**Rule:** A failed write is logged, not surfaced. A write that finds no folder is not logged; it
is noted as unsaved instead (R89).

**Acceptance:** `NoFolderLogTest` passes `aWriteThatFailsInAPickedFolderIsStillLogged()` and
`aWriteWithNoFolderPickedIsNotLogged()`; `StorageTest` passes
`aWriteTheFolderRefusesIsNotedAsUnsaved()`.

**Since:** 2026-12-12 · builder · migrated

### D-R56 · One thread for folder calls

**Rule:** Every folder call, queued or not, runs on `io`, a one-thread view of `Dispatchers.IO`:
`CachedStore` wraps each folder method in `withContext(io)`.

**Why:** The folder's `.tmp`/`.bak` crash recovery assumes no write of this app is mid-swap while
a directory is listed.

**Evidence:** `io`, `CachedStore.kt:39`; the assumption, `CachedStore.kt:33-35`; `withContext(io)` (`CachedStore.kt:233-246`).

**Acceptance:** Every `FolderFs` call in `CachedStore` runs inside `withContext(io)`, and `io` is
limited to one thread.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R57 · Key to path

**Rule:** `keyToPath()` maps a key to a path relative to the folder, as below. A new record type
is added to `RECORD_DIRS` rather than given its own branch, and to `RecordKind` too (R104).

**Why:** A key outside `RECORD_DIRS` skips `isValidId()` entirely.

**Values:**

| Key | Path |
|---|---|
| under one of the `RECORD_DIRS` prefixes | `<dir>/<id>.json`; the id is validated, and a malformed one throws |
| an index or settings key | its file from `INDEX_FILES` |
| anything else | a sanitising fallback that lands the file loose in the sync root |

**Evidence:** `keyToPath()` (`StoragePaths.kt:39-47`); `RECORD_DIRS` (`StoragePaths.kt:21`); `INDEX_FILES` (`StoragePaths.kt:27`); `RecordKind` (`Conflicts.kt:26`).

**Acceptance:** `StorageTest` passes
`keyToPathRecordsGoInTheirDirectoryIndexesAtTheRootBadIdsThrow()`.

**Since:** 2026-12-12 · builder · migrated

### D-R58 · Folder interface

**Rule:** The cache talks to the folder only through `FolderFs`: `status`, `writeFile`,
`readFile`, `readFiles`, `deleteFile` and `readdir`, on `/`-separated paths relative to the
folder, failing with the codes in `FolderError`. Every method blocks.

**Evidence:** `FolderFs` (`FolderFs.kt:44-65`); `FolderError` (`FolderFs.kt:11`).

**Acceptance:** `CachedStore` reaches the folder through no other type than `FolderFs`.

**Since:** 2026-10-21 · unrecorded · migrated

### D-R59 · Folder implementations

**Rule:** `FolderFs` has the implementations below; R82 to R86 and R207 cover the SAF folder's grant
and provider details. The unit tests drive `CachedStore`, `Records`,
`SyncSession` and `Backup` through the two test folders unchanged.

**Values:**

| Implementation | Used by | Keeps files |
|---|---|---|
| `SafFolder` | the app, one per process, handed to the store by `AppContainer` | in the Storage Access Framework tree the user picked, replaced atomically through a `.tmp` and a `.bak` sibling |
| `FakeFolder` | the JVM tests | in a map, with the same contract and error codes; it can inject read faults or a vanished root |
| `FileFolder` | the JVM tests | in a real directory, written through a `.tmp` and a rename |

**Evidence:** `AppContainer.kt:35-36`; `replaceAtomically()`, `SafFolder.kt:190`; `FakeFolder` (`FakeFolder.kt:10`); `FileFolder` (`FileFolder.kt:14`).

**Acceptance:** `StorageTest`, `MissingFolderTest`, `BackupAndRecordsTest` and `RoundTripTest`
run against `FakeFolder` or `FileFolder` and pass.

**Since:** 2026-12-12 · builder · migrated

### D-R60 · Before a folder is picked

**Rule:** Nothing is saved until a folder is chosen (the first onboarding step, R16): every folder
call fails with `NO_FOLDER_SELECTED`, the cache is the whole store, and each part below behaves as
its row says. The widgets' summary and the reminder plan tell whether a folder is granted from
`hasGrant`, refreshed off the main thread at each load and set by every write and delete, rather
than asking the folder's provider on each push. Picking a folder then copies the
whole cache into it, or loads the data it already holds (R88).

**Values:**

| Part | With no folder |
|---|---|
| Writes | fail harmlessly and quietly: a queued write fails unlogged and is noted as unsaved (R89) |
| Starter tags | seeded into memory afresh on each launch (R08) |
| Backup export | refuses |
| Widgets' summary | written empty, which also clears what a folder whose grant was revoked left behind |
| Reminder plan | the next pass, while notifications are on, plans nothing, which also clears what a folder whose grant was revoked left behind (R12) |
| The app's own preferences | keep which onboarding steps were seen, which is not the user's data |

**Evidence:** `adoptPickedFolder()`, `Records.kt:239`; no error logged, `CachedStore.kt:279`; `seedIfEmpty()` (`Records.kt:216-223`); backup export at `Backup.kt:68`; the empty summary and plan, `WidgetPusher.kt:41` and `ReminderScheduler.kt:57`; `hasGrant` (`CachedStore.kt:417`). R12 has every piece of device state kept outside the folder, and R17 the banner home shows meanwhile.

**Acceptance:** `NoFolderLogTest` passes `aWriteWithNoFolderPickedIsNotLogged()`;
`MissingFolderTest` passes `noFolderPickedYetIsStillAbsentNotFailed()`; `StorageTest` passes
`adoptAnEmptyFolderReceivesEverythingInMemory()` and
`adoptAFolderWithDataWinsAndFriendsMadeBeforeThePickAreAddedToIt()`; `BackupAndRecordsTest`
passes `exportRefusesWithoutAFolder()`; `WidgetDataPathTest` passes
`withNoFolderTheSummaryHoldsNoOne()` and `aRevokedGrantEmptiesTheSummary()`;
`ReminderSchedulerTest` passes `withNoFolderNothingIsArmedOrKept()` and
`aRevokedGrantCancelsTheOldPlan()`; `HomeScreenTest` passes
`dismissedStepsStayDismissedAfterARestartWithNoFolder()`.

**Since:** 2026-12-12 · builder · migrated

### D-R61 · Sync folder layout

**Rule:** Every path is relative to the folder the user picked, laid out as below (R12);
subdirectories are created on demand. Syncthing conflict copies and the conflict scan's
`<id>.lost-<updatedAt>.json` copies appear beside their originals (R97 and R101); a
`<name>.tmp` or `<name>.bak` beside a file is a write in progress or one interrupted by a crash,
recovered on the next listing of that directory (R213).

**Values:**

| Path | Holds |
|---|---|
| `friend_index.json` | the friend ids only, in insertion order, as `["m4k2p1abc9de", ...]` |
| `tag_index.json` | the tag ids, as `["m4k2p1f0a1b2", ...]` |
| `group_index.json` | the group index |
| `settings.json` | `{ skin, mode, quietMode, smallHome, onboarded }` |
| `friends/<id>.json` | the full friend record, its `avatar` the marker `"file:avatars/<id>.b64"` |
| `tags/<id>.json` | one tag |
| `groups/<id>.json` | one group |
| `avatars/<id>.b64` | raw base64, no `data:` prefix; JPEG for every avatar this app produces, but a PNG accepted on import is stored verbatim |
| `backups/forgetmenot-backup-<date>-<tag>.json` | one backup, such as `forgetmenot-backup-2026-09-02-k3f9.json` (R75) |

**Evidence:** `resolveDirs()` (`SafFolder.kt:221-227`).

**Acceptance:** `StorageTest` passes
`loadIndexesRecordsSettingsAndAvatarSidecarsComeBackIntoMemory()`, and `RoundTripTest` passes
`everyRecordWrittenBackUnchangedIsByteIdentical()` on a folder in this layout.

**Since:** 2026-12-09 · unrecorded · migrated

### D-R62 · When the folder is loaded

**Rule:** The folder is loaded into the cache at the times below.

**Values:**

| When | How |
|---|---|
| Cold start | once per process in `start()`, which `AppContainer.started` launches (R19) and the first render awaits, behind the splash on API 31+ (R20) |
| Pull-to-refresh | again, after `flushWrites()` |
| A picked folder already holds data | again (R88) |

**Evidence:** `load()` (`CachedStore.kt:347`); `start()` (`SyncSession.kt:63`); `AppContainer.started`, `AppContainer.kt:53-60`; the splash, `MainActivity.kt:53-55`; the refresh, `refreshFromDisk()`, `SyncSession.kt:77-80`.

**Acceptance:** `MissingFolderTest` passes `aPresentFolderLoadsAsBefore()`, and `HomeScreenTest`
passes `pullToRefreshReadsTheFolderAgain()`.

**Since:** 2026-12-12 · builder · migrated

### D-R63 · Reading the folder in batches

**Rule:** A load reads the three index files and settings, then reads every record by exact name
from its index in one batch: `fsReadMany()` chunks the paths at up to `READ_BATCH = 100` per
`readFiles()` call, which lists each directory once per call rather than once per record. Avatars
are a second batch, because they are sibling files rather than records.

**Why:** The chunking keeps one call's memory bounded: 500 avatar sidecars at ~10 KB would be 5 MB
of text held at once.

**Evidence:** `fsReadMany()` (`CachedStore.kt:242`); `READ_BATCH`, `CachedStore.kt:424`; the listing, `SafFolder.kt:258-262`; R209 has the measurements.

**Acceptance:** `StorageTest` passes
`loadIndexesRecordsSettingsAndAvatarSidecarsComeBackIntoMemory()`; `READ_BATCH` is 100, and
`fsReadMany()` passes no more than that many paths to one `readFiles()` call.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R64 · What counts as absent

**Rule:** Only `NOT_FOUND` (or `NO_FOLDER_SELECTED`) is an absent file. A read that fails any
other way, or a file that does not parse, throws.

**Why:** Absence is acted on: an absent tag index means "never set up", and the starter tags are
seeded only then, not for `[]`, which means the user deleted every tag (R08). Mistaking an
unreadable index for an absent one is how an empty index gets written over a real one.

**Evidence:** `readFileStrict()` (`CachedStore.kt:314-320`); `seedIfEmpty()` (`Records.kt:216-223`).

**Acceptance:** `StorageTest` passes `readFileStrictOnlyNotFoundAndNoFolderSelectedAreAbsent()`
and `loadAnAbsentIndexLeavesItsKeyOutSoSeedingCanTellANewInstall()`.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R65 · An index that cannot be read

**Rule:** An index that exists but cannot be read is rebuilt from its directory listing and
written back; if the listing fails too, the load throws. Seeding never touches the friend index
at all.

**Why:** Writing `[]` to the friend index would replace a real index whose read had failed.

**Evidence:** `listRecordIds()`, `CachedStore.kt:323`; `hydrateIndex()`, `CachedStore.kt:352-358`.

**Acceptance:** `StorageTest` passes `loadATruncatedIndexIsRebuiltFromItsDirectoryAndWrittenBack()`
and `loadAnUnreadableIndexWhoseDirectoryCannotBeListedEitherThrows()`; `BackupAndRecordsTest`
passes `seedingPlantsTheStarterTagsOnlyWhenThereIsNoTagIndex()`.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R66 · Read-only session

**Rule:** When the cold-start load throws, because the sync folder cannot be read or has vanished
(R70), the session is read-only until R68 lifts it: the user can look but not save. Edits
still reach the cache, so the screen reflects them, but none is saved to the folder: each is
noted as unsaved instead, so a folder with data picked in the same session brings it over
(R89). Everything else that writes or rebuilds from the cache stands down with it, as the rows
below say.

**Why:** Writing from a half-loaded cache would overwrite good files with partial ones. The
widget push and the reminder scheduler are also gated on their own, since a theme change or a
stale-widget refresh calls them too.

**Values:**

| Part | In a read-only session |
|---|---|
| Record writes and deletes | return before touching the folder |
| Seeding the starter tags | skipped |
| The widget push and reminder pass at start-up | skipped: `start()` returns before them |
| The conflict scan | not launched; finds nothing if called; a resolution writes nothing (R109, R110) |
| Pull-to-refresh | returns `Skipped` without reading |
| The widget push | skipped; the widgets keep the last good summary |
| The reminder scheduler | skipped; the schedule, which every pass cancels and rebuilds, keeps the reminders of friends that did not load |
| A widget tick, a notification action | refused rather than logged into the cache |
| Backup export and import | refused (R77) |
| Onboarding | skipped |

**Evidence:** `start()` (`SyncSession.kt:63-74`) calls `blockWrites()` (`SyncSession.kt:64-68`); `writesBlocked`, `CachedStore.kt:56`; `readOnly` (`CachedStore.kt:55`) makes `persistKey()` and `deleteKey()` return before touching the folder (`CachedStore.kt:260`, `CachedStore.kt:286`); seeding, `Records.kt:217`; at start-up, `SyncSession.kt:70`; the scan is not launched at `AppContainer.kt:57`, finds nothing in `check()`, `Conflicts.kt:100-101`, and a resolution writes nothing, `Conflicts.kt:206`; pull-to-refresh, `SyncSession.kt:78`; the widget push and scheduler, gated both in `Records` (`Records.kt:55-56`) and on their own (`WidgetPusher.kt:39`; `rescheduleReminders()`, `ReminderScheduler.kt:49-53`); the tick, `LogReachOutAction.kt:66`; the notification action, `perform()`, `ReminderActions.kt:32-41`; onboarding, `HomeScreen.kt:240-241`.

**Acceptance:** `MissingFolderTest` passes `aVanishedFolderMakesTheSessionReadOnly()`;
`StorageTest` passes `aReadOnlySessionPushesNothingToTheWidgetsAndLeavesTheRemindersAlone()`;
`ReminderSchedulerTest` passes `aReadOnlySessionLeavesTheScheduleAsItWas()`;
`WidgetDataPathTest` passes `readOnlyKeepsTheLastGoodSummary()` and
`theTickWritesNothingInAReadOnlySession()`; `ReminderActionsTest` passes
`aReadOnlySessionRefusesTheEdit()`; `HomeScreenTest` passes
`readOnlySessionNeitherRefreshesNorWrites()`; `AddFormModelTest` passes
`aReadOnlySessionKeepsTheSaveInMemoryOnly()`; `GroupDetailScreenTest` passes
`aReadOnlySessionWritesNothingToTheFolder()`; `SheetsUiTest` passes
`aReadOnlySessionSaysWhyAConflictCannotBeResolved()`; `BackupAndRecordsTest` passes
`seedingPlantsTheStarterTagsOnlyWhenThereIsNoTagIndex()`.

**Since:** 2026-12-12 · builder · migrated

### D-R67 · Read-only notices

**Rule:** A read-only session (R66) says so as below: the notice once per process, not once per
fresh activity, and the home banner in place of the choose-a-folder banner (R17).

**Why:** Android usually brings the app back by restoring the task after its process died, and
that is a new load.

**Values:**

| Where | Text |
|---|---|
| Notice, once per process | "Couldn’t read your sync folder — changes won’t be saved until the app restarts" |
| Home banner | "Couldn’t read your sync folder — nothing is saved until the app restarts. Tap to choose it again." |

**Evidence:** `ReadOnlyNotice`, `MainActivity.kt:134-137`, shown at `MainActivity.kt:67-69`; the banner, `HomeScreen.kt:300-301`.

**Acceptance:** `ReadOnlyNoticeTest` passes `aReadOnlyStartSaysItOncePerProcess()` and
`aWritableStartSaysNothing()`; `HomeScreenTest` passes
`readOnlySessionSaysTheFolderIsUnreadableAndSkipsOnboarding()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R68 · Leaving a read-only session

**Rule:** The session stays read-only until the process ends or a folder that already holds data
is picked and loads cleanly. A folder with data lifts the block, and an empty folder is refused
(R88); a load that fails puts the block back, and a failure after the load leaves the session
read-only (R91).

**Evidence:** `adoptPickedFolder()` clears the cache, lifts the block and loads (`Records.kt:253-261`).

**Acceptance:** `StorageTest` passes
`adoptALoadThatFailsPartwayLeavesTheSessionAsItWasFromAReadOnlyOne()`,
`adoptAReadOnlySessionRefusesToCopyItsPartialCacheIntoAnEmptyFolder()` and
`anAdoptionThatFailsAfterItsLoadLeavesTheSessionReadOnly()`; `SettingsActionsTest` passes
`aReadOnlySessionWhosePickFailsStaysReadOnly()`; a read-only session that picks a folder with
data that loads cleanly is writable again.

**Since:** 2026-12-12 · builder · migrated

### D-R69 · A record file that is missing

**Rule:** An index id whose record file is missing (deleted elsewhere, not synced yet) leaves no
key in the cache. The friend, tag and group lists map ids to records and drop the gaps.

**Evidence:** `putRecord()`, `CachedStore.kt:393`; `listFriends()` (`Records.kt:122`), `listTags()` and `listGroups()`.

**Acceptance:** `StorageTest` passes `loadAnIndexIdWithNoRecordLeavesNoKeyNotANull()`.

**Not:** A stored `null`: it was exported into every later backup and made it unimportable.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R70 · A picked folder that is gone

**Rule:** A picked folder that is still granted but gone (missing, not a directory, or not
writable) is a failure, not an absence: `currentRoot()`, and so every file method, throws
`FOLDER_UNAVAILABLE`, which does not count as absent, so the load throws and the session is
read-only (R66); `status()` still
answers, with `granted = false`, but the read-only banner takes the choose-a-folder banner's
place, and onboarding is skipped. Moving the folder back and restarting the app recovers
everything, as does picking a folder with data from the banner. A folder never picked, or one
whose grant is gone, is still `NO_FOLDER_SELECTED`: there is nothing to protect, and picking a
folder again is the way back.

**Why:** Such a folder (moved, deleted, storage unmounted) once read as "no folder": every read
was `NO_FOLDER_SELECTED`, the load succeeded with nothing in it, and home and the widgets showed
nobody; if the folder came back during that session, the first edit could write a partial index
over the real one. Onboarding is skipped because the settings were not read, so every step would
look unseen, and nothing it marks could be saved.

**Evidence:** `currentRoot()` (`SafFolder.kt:54-63`); `FOLDER_UNAVAILABLE` (`FolderFs.kt:18`), thrown at `SafFolder.kt:61-62`; `status()` (`SafFolder.kt:68-69`); tested with `rootGone` (`FakeFolder.kt:32`) in `MissingFolderTest` (`MissingFolderTest.kt:44-77`).

**Acceptance:** `MissingFolderTest` passes `aVanishedFolderMakesTheSessionReadOnly()`,
`anEditAfterTheFolderComesBackDoesNotOverwriteIt()` and `noFolderPickedYetIsStillAbsentNotFailed()`;
`HomeScreenTest` passes `readOnlySessionSaysTheFolderIsUnreadableAndSkipsOnboarding()`.

**Since:** 2026-12-12 · builder · migrated

### D-R71 · Group files of the older layout

**Rule:** Groups predate the `groups/` directory, and the older layout kept them loose in the root, so the group
index also tries `fm_group_index.json`, and records not found in `groups/` are looked for at
their old root names, `fm_group_<id>.json`. The next save writes them under `groups/`, and the
old root file is left where it was.

**Evidence:** The index, `CachedStore.kt:374`; the records, `CachedStore.kt:399-403`.

**Acceptance:** `StorageTest` passes `loadAGroupMissingFromGroupsIsFoundAtItsOldRootLocation()`.

**Since:** 2026-12-12 · builder · migrated

### D-R72 · Avatar sidecar file

**Rule:** On disk the avatar is not a data URI. A friend write whose `avatar` starts with
`data:image` writes the base64 payload to `avatars/<id>.b64` and stores the marker
`file:avatars/<id>.b64` in the JSON instead. An `avatar` written as `null` deletes the `.b64`, so
a cleared photo stops syncing, and deleting the friend does the same.

**Why:** Sync behaviour: a ~10 KB base64 blob inside a record means every note edit rewrites the
image too, and every conflict copy duplicates it; a sibling file changes only when the photo does.

**Evidence:** `persistKey()` (`CachedStore.kt:259-282`); `avatarPath()` (`StoragePaths.kt:49`); `deleteKey()` (`CachedStore.kt:285-299`).

**Acceptance:** `StorageTest` passes
`persistAnAvatarGoesToItsSidecarAndTheRecordKeepsOnlyTheMarker()`,
`persistClearingAnAvatarDeletesItsSidecar()` and
`persistDeletingAFriendDeletesTheRecordAndItsSidecar()`.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R73 · Avatar marker decoding

**Rule:** `hydrateAvatar(f, preread)` is the only decoder of the marker: it turns it back into
`data:image/jpeg;base64,…`, or `null` if the sidecar is unreadable, and its optional `preread`,
a path-to-contents map, lets the cold-start load hydrate a whole index from one batch. Every path
that pulls a friend record off disk into the cache calls it; there are the four below. The
conflict paths write the unhydrated record to disk and hydrate only the cached copy, so the
marker is never expanded into a file.

**Why:** A path that does not renders a broken image in the avatar ring.

**Values:**

| Path | How |
|---|---|
| The load | directly |
| Adopting a conflict copy | through `hydrate()` |
| Records brought in by an index merge | through `hydrate()` |
| `resolve()` | through `hydrate()` |

**Evidence:** `hydrateAvatar(f, preread)` (`CachedStore.kt:332-339`); the load, `CachedStore.kt:394`; adopting a conflict copy, `Conflicts.kt:109-111`; an index merge, `Conflicts.kt:195`; `resolve()` (`Conflicts.kt:205-216`); `hydrate()` (`Conflicts.kt:91-92`).

**Acceptance:** `StorageTest` passes `loadAnUnreadableAvatarSidecarReadsAsNoAvatar()` and
`loadIndexesRecordsSettingsAndAvatarSidecarsComeBackIntoMemory()`; no friend file the conflict
paths write holds a `data:` URI.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R74 · Backup file

**Rule:** Backup export serialises the cache into a flat object mapping storage key to the
stringified record: a JSON file of JSON strings, pretty-printed with a two-space indent. Because
it dumps the cache rather than the files, avatars are inline data URIs and a backup is
self-contained. Export writes it to the sync folder (R75), refusing if no folder is granted.

**Evidence:** `export()` (`Backup.kt:60-77`); the indent, `Backup.kt:47`.

**Acceptance:** `BackupAndRecordsTest` passes
`exportWritesEveryRecordAsAJsonStringUnderTheLocalDateAndInstallTag()` and
`exportRefusesWithoutAFolder()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R75 · Backup file name

**Rule:** A backup is written to `backups/forgetmenot-backup-<local YYYY-MM-DD>-<tag>.json`,
where the tag is this install's: four random characters made once and kept in the device's own
preferences (R12). A second export the same day replaces that device's own file, while two
devices exporting the same day write two files. A new install, or a new phone, gets a new tag.

**Why:** Two devices writing one name would make a Syncthing conflict copy in `backups/`, which
the conflict scan does not cover.

**Evidence:** `InstallTag` (`InstallTag.kt:13`); a new phone does not inherit the preferences, `data_extraction_rules.xml`.

**Acceptance:** `BackupAndRecordsTest` passes
`exportWritesEveryRecordAsAJsonStringUnderTheLocalDateAndInstallTag()`.

**Since:** 2026-12-09 · unrecorded · migrated

### D-R76 · Backup version

**Rule:** One key of a backup is not a record: `version`, from `BACKUP_VERSION`, which is 1. It
lacks the `fm_` prefix, which keeps it out of the import's record list. A backup with no
`version` is read as 1, and a newer one is refused.

**Why:** A build that changes the record shape can bump it, so an older build refuses the file
rather than half-reading it.

**Evidence:** `BACKUP_VERSION` (`Config.kt:39`); `parse()`, `Backup.kt:83-85`.

**Acceptance:** `BackupAndRecordsTest` passes `importRefusesNewerEmptyCorruptAndUnreadableFiles()`.

**Since:** 2026-09-13 · unrecorded · migrated

### D-R77 · Backup in a read-only session

**Rule:** A read-only session (R66) neither exports nor imports, and says why as below. Export
checks the grant first, so when the folder itself is gone it says the no-folder text instead.
Import checks read-only before asking to replace anything, and applying a backup refuses on its
own too.

**Why:** Its cache may be half-loaded: an export would replace this device's good backup from that
day with it, and an import would reach only the cache and be lost on restart.

**Values:**

| Case | Message |
|---|---|
| Read-only session | "Your sync folder couldn’t be read — restart the app, then try again" |
| No folder granted, or the folder gone, on export | "Choose a sync folder first (in Settings), then try exporting again" |

**Evidence:** `READ_ONLY_BACKUP`, `SettingsActions.kt:15`; the grant check, `Backup.kt:67-69`; `importText()`, `SettingsActions.kt:55-64`; `apply()` refuses on its own too (`Backup.kt:107`).

**Acceptance:** `SettingsActionsTest` passes `aReadOnlySessionNeitherExportsNorImports()` and
`exportWithoutAFolderSaysWhereToPickOne()`.

**Since:** 2026-12-09 · unrecorded · migrated

### D-R78 · Backup that is refused

**Rule:** Import keeps only keys beginning with `fm_`, refuses a value that is an object or a list
rather than a string, and validates the rest before touching anything. One failure below rejects
the whole file, and nothing is imported.

**Why:** A record's id must be the one in its key because rows and navigation go by record id.

**Values:**

| Failure |
|---|
| any value fails to parse as JSON |
| an index is not an array, or any entry fails `isValidId()` |
| a record key's id fails `isValidId()` |
| a record is not a plain object, or its `id` is not the id in its key |
| a friend's `contacts`, `notes`, `tags`, `dates` or `gifts`, or a group's `memberIds` or `events`, is present and not an array |
| `cadenceDays` is present and not a positive number |
| a group event lacks a `YYYY-MM-DD` `dateISO` |

**Evidence:** `parse()` (`Backup.kt:80-97`); `validateBackupData()` (`Validate.kt:30`); the arrays, `Validate.kt:89-94`.

**Acceptance:** `LibTest` passes `validateBackupDataRejectsMalformedRecords()` and
`validateBackupDataAcceptsAWellFormedBackup()`; `BackupAndRecordsTest` passes
`importRefusesNewerEmptyCorruptAndUnreadableFiles()`; `SettingsActionsTest` passes
`importRefusesWhatItCannotUse()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R79 · Backup values that are repaired

**Rule:** The values below are repaired rather than rejected, as each row says.

**Why:** Malformed cosmetics are not a reason to refuse someone's data. In the settings, the
repair means the settings screen always has a theme to show; the palette lookup would fall back
to the whole of blue/light anyway.

**Values:**

| Value | Repair |
|---|---|
| a `null` record, which older exports wrote for an index id with no record | skipped |
| an `avatar` that is not exactly `data:image/png;base64,`, `data:image/jpeg;base64,` or `data:image/jpg;base64,` plus base64 | `null` |
| an `askNext` or `howWeMet` that is not text | `null` |
| a malformed `pausedUntil` or `snoozedUntil` | `null` |
| a dated entry without a valid id and `YYYY-MM-DD` date | dropped |
| a gift without a valid id and some text | dropped |
| a reach-out `kind` other than `call`, `meet` or `text` | dropped; the reach-out is kept |
| in `fm_settings`, a `skin` not in `THEMES`, which lists `lavender` with the other four | `'blue'` |
| in `fm_settings`, any `mode` other than `'light'`/`'dark'` | `'light'` |

**Evidence:** `validateRecord()`, `Validate.kt:62-87`; the dates, `validateRecord()`, `Validate.kt:68-71`; the avatar check, `isValidAvatar()` (`Text.kt:37-40`); the settings, in `validateBackupData()`, `Validate.kt:47-54`, against `THEMES` (`Config.kt:69-75`); the palette fallback, `resolveKeys()`, `ThemeTokens.kt:78`, which R251 holds.

**Acceptance:** `LibTest` passes
`validateBackupDataSkipsNullRecordsFromOlderExportsInsteadOfRefusingTheFile()`,
`isValidAvatarAcceptsOnlyBase64PngJpegDataUris()`,
`validateBackupDataDropsMalformedNewFriendFieldsButKeepsTheFriend()`,
`validateBackupDataDropsAMalformedPauseOrSnoozeDateButKeepsTheFriend()`,
`giftIdeasMergeByIdAndMalformedOnesAreDroppedFromABackup()` and
`validateBackupDataDropsAnUnknownKindButKeepsTheReachOut()`; `BackupAndRecordsTest` passes
`importAcceptsTheLavenderSkinAndCoercesAnUnknownOne()`.

**Since:** 2026-12-12 · builder · migrated

### D-R80 · Import replaces

**Rule:** Import is a replace, not a merge. It confirms with the user ("Replace this device’s
data?", R15), writes every parsed key, then removes every key the backup did not contain, which
deletes those files and sidecars, and re-pushes the widgets and reminders, since neither
recomputes on its own; the theme follows the new settings by itself.

**Evidence:** `apply()` (`Backup.kt:105-109`).

**Acceptance:** `BackupAndRecordsTest` passes `importWritesFirstThenPrunesWhatTheBackupLacked()`;
`SettingsActionsTest` passes `importAsksAndADeclineChangesNothing()` and
`anAcceptedImportReplacesTheDataAndGoesHome()`.

**Not:** Pruning before writing: that order has a moment with nothing on disk, and a process
killed there would leave the device empty with the backup as the only copy.

**Since:** 2026-10-22 · unrecorded · migrated

## 3. Sync and conflict resolution

forgetmenot has no sync engine and no way to reach one (no INTERNET permission,
`android/app/src/main/AndroidManifest.xml:32-36`; R11, R30). It writes plain JSON files into a
folder the user picks and leaves moving them between devices to a separate app, in practice a
Syncthing fork watching that folder. Its only obligation is to write files that survive being
copied around by a third party. That shapes the storage layer (R61): one file per record rather
than one blob, avatars split into sibling files so a base64 string never sits in a document two
devices might both edit, and no directory listing deciding what exists on the normal read path.

### D-R81 · Sync hint in Settings

**Rule:** The Settings screen tells the user, under the folder row, "Point Syncthing-fork at this
same folder to sync across devices".

**Evidence:** `SettingsScreen.kt:233`.

**Acceptance:** `SettingsScreenTest` passes `everyRowShowsItsValue()`, which finds the hint under the folder row.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R82 · Folder picker

**Rule:** The picker is `pickContract()`, which is `ActivityResultContracts.OpenDocumentTree()`:
the system's `ACTION_OPEN_DOCUMENT_TREE`. Home and Settings each register it with
`rememberLauncherForActivityResult` and launch it with `null`. The Activity Result API
re-registers the launcher when the activity is recreated, so a pick survives a rotation or a
process trip while the picker is open.

**Evidence:** `pickContract()` (`SafFolder.kt:42`); launched with `null` (`HomeScreen.kt:221`, `SettingsScreen.kt:160`).

**Acceptance:** `HomeScreenTest` passes `noFolderBannerOpensThePicker()` and `onboardingFolderStepLaunchesThePicker()`; a folder picked after a rotation with the picker open is still adopted.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R83 · Folder pointer names

**Rule:** `takeGrant()` takes a persistable read and write grant on the picked tree with
`takePersistableUriPermission` and stores the tree URI as `tree_uri` in the `sync_folder`
SharedPreferences file. Those two names are fixed.

**Why:** An update that renamed either would leave the stored grant unread: the app would show no
folder until the user picked it again, and that pick would count as a new folder (R90). The names
came from the web build; that origin no longer matters, since the native app is a fresh install.

**Evidence:** `takeGrant()` (`SafFolder.kt:79`); the two names at `SafFolder.kt:30-31`.

**Acceptance:** `SafFolderGrantTest` passes `aGrantTheWebBuildStoredIsFound()`.

**Since:** 2026-12-12 · builder · migrated

### D-R84 · A pick refused or cancelled

**Rule:** A pick ends with no folder chosen in the cases below. `adoptPick()` turns either into
`PickResult.NotChosen`, and nothing about the current folder changes. The picker's result is
reported in one place, `SettingsActions.adoptPick()`, which toasts "No folder chosen" for a
refused or cancelled pick.

**Values:**

| Case | Code |
|---|---|
| The provider shows a tree it will not grant a persistable write on (read-only cloud and network providers, some OEM ones), so `takePersistableUriPermission` throws `SecurityException`, which is caught | `FolderException` with `PERMISSION_NOT_PERSISTED` |
| The pick is cancelled (a `null` URI) | `PICKER_CANCELLED` |

**Evidence:** `PERMISSION_NOT_PERSISTED` (`SafFolder.kt:82-86`); `PICKER_CANCELLED` (`SafFolder.kt:80`); `adoptPick()` (`SyncSession.kt:122`); `SettingsActions.adoptPick()` (`SettingsActions.kt:78`), whose toast is at `SettingsActions.kt:81`.

**Acceptance:** `SettingsActionsTest` passes `aCancelledPickChoosesNothing()`; a provider that refuses a lasting write grant gives the same toast and leaves the current folder in place.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R85 · Provisional grant

**Rule:** A grant is provisional until the folder is adopted. `takeGrant()` returns a
`PendingGrant`: the new URI is already stored, so adoption reads and writes the new folder, but
the previous folder keeps its grant until the adoption ends as its row says.

**Why:** Left on the new folder with the old folder's cache, the next edit would write that
cache's index over the new folder's. Only one folder is ever used, and the number of persisted
grants an app may hold is capped.

**Values:**

| Adoption | Grant |
|---|---|
| fails | `revert` stores the previous URI again and releases the new grant |
| works | `keep` runs `releaseTreeGrants()`, which releases every other persisted tree grant |

**Evidence:** `PendingGrant` (`FolderFs.kt:36-42`); `revert` (`SafFolder.kt:93-98`), which releases the new grant (`SyncSession.kt:145-149`); `releaseTreeGrants()` (`SafFolder.kt:102`), which releases every other persisted tree grant (`SyncSession.kt:151`).

**Acceptance:** `SafFolderGrantTest` passes `keepReleasesTheOldGrant()`, `revertGoesBackToTheOldFolderAndLetsTheNewGrantGo()` and `revertWithNoEarlierFolderForgetsThePick()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R86 · Grant checked on every call

**Rule:** The grant is re-derived on every call, never cached. `currentRoot()` reads the stored
URI and checks it is still in `persistedUriPermissions` as a write grant, returning null
otherwise; every file method then throws `NO_FOLDER_SELECTED`. A grant still held whose folder is
gone throws `FOLDER_UNAVAILABLE` instead (R70).

**Why:** A grant can die mid-session: a reinstall, the system reclaiming grants.

**Evidence:** `currentRoot()` (`SafFolder.kt:54`); `NO_FOLDER_SELECTED` (`SafFolder.kt:65-66`).

**Acceptance:** `SafFolderGrantTest` passes `nothingStoredMeansNoFolder()` and `aStoredUriWhoseGrantIsGoneMeansNoFolder()`.

**Since:** 2026-12-12 · builder · migrated

### D-R87 · A grant lost mid-session

**Rule:** When the grant dies mid-session, the store absorbs it as the rows below say, as it does
before a folder is picked (R60). The app
keeps working from the in-memory cache for the session while nothing reaches disk.

**Values:**

| Part | With the grant lost |
|---|---|
| queued writes and deletes | noted as unsaved rather than logged, and brought over when a folder is picked again (R89) |
| reading one file | reads as null |
| the conflict scan's directory listing | returns an empty list |
| the Settings folder row | reads "Not set — tap to choose" the next time it is shown |
| backup export | the one path that checks the folder first, and refuses up front |

**Evidence:** `persistKey()`, `CachedStore.kt:259-282`; `deleteKey()`, `CachedStore.kt:285-299`; `readFileJson()` (`CachedStore.kt:306`); `scanDir()` (`Conflicts.kt:88`); the Settings row at `SettingsScreen.kt:220-221`; `Backup.export()` (`Backup.kt:60`), which refuses at `Backup.kt:67-68`.

**Acceptance:** `StorageTest` passes `anEditMadeWhileTheGrantWasLostReachesTheFolderWhenItIsPickedAgain()`; `NoFolderLogTest` passes `aWriteWithNoFolderPickedIsNotLogged()`; `SettingsScreenTest` passes `withoutAFolderTheRowAndNoteSayNothingIsSaved()`; `BackupAndRecordsTest` passes `exportRefusesWithoutAFolder()`.

**Since:** 2026-12-12 · builder · migrated

### D-R88 · Adopting a picked folder

**Rule:** On a pick that worked the app does not simply start writing: `adoptPickedFolder()`
first waits for in-flight writes, then asks whether the folder already holds forgetmenot data
(either index file present), and adopts it as the row for that folder says.

**Values:**

| Folder picked | Adoption |
|---|---|
| holds data: a reinstall, a second device, the same folder picked again after its grant was lost | the cache is cleared and reloaded from it, read-only is lifted, and anything created in memory before the pick that the folder lacks is added on top (R90), except the starter tags, since the folder has its own |
| empty | receives everything in memory |
| empty, picked in a read-only session | refused: the cache is partial, and copying it would seed the new folder with gaps |

**Evidence:** `adoptPickedFolder()` (`Records.kt:239`); `seededTagIds`, `Records.kt:209`; the read-only refusal at `Records.kt:243-244`.

**Acceptance:** `StorageTest` passes `adoptAnEmptyFolderReceivesEverythingInMemory()`, `adoptAFolderWithDataWinsAndFriendsMadeBeforeThePickAreAddedToIt()` and `adoptAReadOnlySessionRefusesToCopyItsPartialCacheIntoAnEmptyFolder()`; `SettingsActionsTest` passes `aPickedFolderIsAdoptedNamedAndKept()`.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R89 · Changes the folder did not get

**Rule:** A write or delete the folder does not get, because no folder is granted, the folder
refuses it or the session is read-only, is noted in memory with the `updatedAt` of the version
the folder last got from this device, and that version itself: the change waits only in memory.
Picking a folder in the same session brings it over: an empty folder receives the whole cache
unless the session is read-only (R88), and after the load of a folder with data each noted change is brought over the folder's
copy as its row says. The notes live as long as the cache, so a change the folder did not get is
still lost if the process ends before a pick.

**Values:**

| Noted here | The folder's copy | Result |
|---|---|---|
| a changed record | still carries the noted stamp | goes on top of the folder's copy |
| a changed record | changed elsewhere since | settled as the conflict scan settles a conflict (R101): the later `updatedAt` wins, the other is kept beside it as `<id>.lost-<updatedAt>.json` (its photo as `avatars/<id>.lost-<updatedAt>.b64`), and a friend keeps both sides' logs |
| a deleted record | unchanged since | deleted from the folder too |
| a deleted record | changed since | stays, and so does its place in groups (a friend) or on friends (a tag), which the delete had taken out here |
| changed settings | any | win over the folder's |
| settings first written before any folder was read, such as a first run's onboarding steps | the folder has settings | the folder's are kept, so a reinstall keeps its own |
| settings first written before any folder was read | the folder has none | carried over |

**Evidence:** `noteUnsaved()` (`CachedStore.kt:170-173`; called at `CachedStore.kt:260`, `CachedStore.kt:279-280`, `CachedStore.kt:286-288` and `CachedStore.kt:296-297`); the settling of a changed record, `catchUp()` (`Records.kt:414-425`); deletes at `Records.kt:281-320`; settings at `Records.kt:275-279`.

**Acceptance:** `StorageTest` passes `adoptAnEmptyFolderReceivesEverythingInMemory()`, `adoptAFolderWithDataWinsAndFriendsMadeBeforeThePickAreAddedToIt()`, `anEditMadeWhileTheGrantWasLostReachesTheFolderWhenItIsPickedAgain()`, `anEditMadeHereThatIsLaterThanOneFromElsewhereWinsAndKeepsBothSidesNotes()`, `anEditFromElsewhereThatIsLaterWinsAndThisDevicesCopyIsKeptBesideIt()`, `aDeleteMadeWhileTheGrantWasLostReachesTheFolderUnlessItsCopyChangedSince()`, `aFriendWhoseDeleteDoesNotGoThroughKeepsTheirGroup()`, `settingsChangedWhileTheGrantWasLostWinButFirstRunSettingsDoNot()`, `aWriteTheFolderRefusesIsNotedAsUnsaved()`, `aDeleteTheFolderRefusesIsNotedAsUnsaved()` and `theLosingCopyKeepsItsPhotoInASidecarOfItsOwn()`.

**Since:** 2026-12-12 · builder · migrated

### D-R90 · Records a same-address folder lacks

**Rule:** When the folder picked is the one the cache came from, at the same address, a record
it lacks that was not changed here was deleted on another device, and stays deleted: only records
changed or created here are added, as the rows below say. A folder moved, renamed or reached
through another provider has another address, and gets everything, as any other folder does: a
record deleted on another device while this one had no folder comes back there, since adoption
adds every record in memory that the folder lacks.

**Why:** Only the address tells the folder the cache came from apart from a new one.

**Values:**

| Record in memory that a same-address folder lacks | Added |
|---|---|
| not changed here | no: deleted on another device, it stays deleted |
| changed or created here | yes |
| added to an index the folder did not get, even when its own file landed | yes: it counts as created here |
| only changed here by a delete taking a tag or a member out of it | no: that change was not made to it |

**Evidence:** `sameFolder`, set by `takeGrant()` at `SafFolder.kt:91`; only records changed or created here are added (`Records.kt:300-306`); an index the folder did not get (`Records.kt:288-293`); `onlyTrimmed()` (`Records.kt:376-383`).

**Acceptance:** `SafFolderGrantTest` passes `aPickOfTheStoredAddressIsTheSameFolderAndAnyOtherIsNot()`; `StorageTest` passes `aFriendDeletedElsewhereStaysDeletedWhenTheSameFolderIsPickedAgain()`, `aFriendAnotherFolderLacksIsCopiedIntoIt()`, `aFriendWhoseIndexTheFolderRefusedStaysWhenTheSameFolderIsPickedAgain()` and `aTagDeletedHereDoesNotBringBackAFriendDeletedElsewhere()`.

**Not:** A file in the folder carrying an identity of its own, which would tell a moved folder
apart too: the owner chose not to add it. The identity would travel with every copy, so an older
copy restored or a duplicate picked at a new address would count as the same folder, and the
records it lacks would be dropped as deleted elsewhere. Treating a moved folder as new only
brings deleted records back, which a second delete undoes; dropping records cannot be undone.

**Since:** 2026-12-12 · owner · migrated

### D-R91 · A pick whose folder cannot be read

**Rule:** If the folder cannot be read, the grant is reverted, and a load that fails puts back
the cache, the changes waiting in it and the read-only state as they were: the cache belongs to
the folder the grant went back to. A failure after the load (a malformed record, say) cannot put
the cache back the same way, since the adoption has started settling it with the new folder's
data, and the grant goes back to the old folder: the session becomes read-only instead, so
neither folder gets that cache.

**Values:**

| Session after the failure | Toast |
|---|---|
| writable (the cache was put back) | "Couldn’t read that folder — nothing was written to it" |
| read-only (it already was, or the failure came after the load) | "Couldn’t read your data — changes won’t be saved until the app restarts" |

**Evidence:** The failed load at `Records.kt:257-261`; the toasts at `SettingsActions.kt:82-84`; the failure after the load at `Records.kt:262-264`.

**Acceptance:** `SettingsActionsTest` passes `aFolderThatCannotBeReadIsReportedNothingWrittenAndTheGrantReverted()`, `aFolderWhoseLoadFailsIsRevertedAndTheSessionGoesOnAsItWas()` and `aReadOnlySessionWhosePickFailsStaysReadOnly()`; `StorageTest` passes `adoptALoadThatFailsPartwayLeavesTheSessionAsItWasFromAReadOnlyOne()`, `aLoadThatFailsDuringAnAdoptionKeepsTheChangesWaitingInMemory()` and `anAdoptionThatFailsAfterItsLoadLeavesTheSessionReadOnly()`.

**Since:** 2026-12-12 · builder · migrated

### D-R92 · Writes held during an adoption

**Rule:** Writes made while a folder is adopted are held: `adoptPick()` first holds writes and
lets the queue drain, so what was queued lands in the folder it was made for. Every write and
delete made meanwhile, from the screen, a notification action or the adoption itself, changes
the cache only and is held with the version it was made against and its `updatedAt`; whether a
write is held or queued is decided under the cache's lock, so one from another thread cannot slip
into the folder after the grant changed. The load reads the records the folder's indexes list,
not the cache's, which a held delete may have changed meanwhile.

**Why:** From before the grant changes until the adoption is over, the cache is the old folder's,
then empty, then the new folder's: a write queued then would reach the new folder with an index
built from the wrong cache, and a value set in the cache could be loaded over.

**Evidence:** The drain at `SyncSession.kt:122-137`; `holdWrites()` (`CachedStore.kt:200-204`); `hold()` (`CachedStore.kt:220-229`); the lock at `CachedStore.kt:67-87`; the load's indexes at `CachedStore.kt:369-374`.

**Acceptance:** `StorageTest` passes `aWriteQueuedBeforeAPickLandsBeforeTheGrantChanges()`, `aSaveMadeWhileAFolderIsAdoptedIsHeldThenSettledOnTheAdoptedData()`, `aSaveMadeWhileAnAdoptionFailsIsKeptAndWritten()`, `aFriendCreatedAsAnAdoptionStartsIsCopiedOnce()` and `aFriendDeletedMidLoadButChangedElsewhereIsKept()`.

**Since:** 2026-12-12 · unrecorded · migrated

### D-R93 · Settling held writes

**Rule:** Once the adoption is over, adopted, failed or no folder chosen, `replayHeld()` settles
each held write against what the cache then holds, as its row says. Deletes go last, so their
edits to other records are settled first. The adoption's own writes are what the cache holds by
then, so they are simply written.

**Values:**

| Held | The cache's copy | Result |
|---|---|---|
| a record | still carries the held stamp | goes on top |
| a record | does not carry it | settled as R89 settles a changed record |
| a record | absent | added, unless a delete's trim is all that changed it |
| an index | any | written as it stands then |
| settings | any | written as held |
| a delete | unchanged since | goes through |
| a delete | changed since | the record stays, with its places in groups and on friends put back |

**Evidence:** `replayHeld()` (`Records.kt:333-369`).

**Acceptance:** `StorageTest` passes `aSaveMadeWhileAFolderIsAdoptedIsHeldThenSettledOnTheAdoptedData()`, `aTagDeletedAsAPickStartsLeavesNoLostCopies()`, `aTagDeletedAsAPickStartsDoesNotBringBackAFriendDeletedElsewhere()` and `aFriendDeletedAsAPickStartsButChangedElsewhereKeepsTheirGroup()`.

**Since:** 2026-12-12 · unrecorded · migrated

### D-R94 · Flushing during a hold

**Rule:** `flushWrites()` waits for a hold to end and its writes to be settled, so a notification
action that saves and flushes before its process may end has its change on disk, not held.

**Evidence:** `CachedStore.kt:134-137`.

**Acceptance:** `StorageTest` passes `aWriteMadeDuringAPickIsOnDiskWhenItsFlushReturns()`.

**Since:** 2026-12-12 · unrecorded · migrated

### D-R95 · Widgets and reminders during an adoption

**Rule:** Widgets and reminders are not pushed while a folder is adopted. Once the adoption is
over, whatever its outcome, they are pushed from what the cache holds.

**Why:** The cache is half loaded during the adoption.

**Evidence:** `Records.kt:53-56`; the push after the adoption at `SyncSession.kt:132-134`.

**Acceptance:** `StorageTest` passes `widgetsAndRemindersWaitForAPickEvenOneThatFails()`.

**Since:** 2026-12-12 · unrecorded · migrated

### D-R96 · One pick at a time

**Rule:** One pick runs at a time, and once started it is not cancelled when the screen that
started it goes.

**Why:** Stopped halfway, a pick would leave the new folder's cache on the old folder's grant.

**Evidence:** `SyncSession.kt:122-123`, `SyncSession.kt:139`.

**Acceptance:** `StorageTest` passes `twoPicksRunOneAfterTheOther()` and `aPickWhoseScreenGoesMidwayStillFinishes()`.

**Since:** 2026-12-12 · unrecorded · migrated

### D-R97 · Conflict copy pattern

**Rule:** One pattern, `CONFLICT_RE`, matches the conflict copies of both records and avatar
sidecars, applied with `matchEntire`, so it is anchored at both ends:
`Regex("(.+)\\.sync-conflict-\\d{8}-\\d{6}(?:-[A-Za-z0-9]+)?\\.(json|b64)", RegexOption.IGNORE_CASE)`.
Group 1 is the original base name, for a record the id, which is put through `isValidId()` before
it builds any path; a record conflict whose base name is not a valid id is deleted as not one of
ours.

**Why:** When the same file is edited on two offline devices, Syncthing keeps one copy under the
original name and renames the loser, beside it, to
`<name>.sync-conflict-<YYYYMMDD>-<HHMMSS>-<device>.<ext>`. No normal read path acts on a name it
did not ask for, so the scan is the app's only awareness that conflicts exist. The device suffix
is optional because older Syncthing versions omit it.

**Evidence:** The scan, `Conflicts.check()` (`Conflicts.kt:100`); `readFiles()` lists each directory only to resolve the names it was asked for, so a conflict copy is seen there and dropped (`SafFolder.kt:262-281`); `CONFLICT_RE`, `Conflicts.kt:54`; `isValidId()` (`Text.kt:35`); the deletion at `Conflicts.kt:122`.

**Acceptance:** `StorageTest` passes `conflictAnUnreadableCopyOrOneWithAForeignIdIsDeleted()`; a copy named with no device suffix is scanned as one with it is.

**Since:** 2026-12-12 · builder · migrated

### D-R98 · Conflict treatment by content

**Rule:** The scan sorts every conflict copy by what the file contains, not where it sits, and
treats it as its row says.

**Values:**

| Conflict copy | Treatment |
|---|---|
| one of the three id indexes | auto-merged (R99) |
| `settings.json` | discarded (R100) |
| an avatar `.b64` | discarded (R100) |
| a friend, tag or group record whose copy is unreadable | deleted (R103) |
| a friend, tag or group record with no canonical file on this device | adopted outright (R103) |
| a friend, tag or group record whose stamps differ | the newest edit wins and the other is kept (R101) |
| a friend, tag or group record whose stamps cannot decide | resolved by the user (R103) |

**Acceptance:** Each row's rule passes its own Acceptance.

**Since:** 2026-12-12 · builder · migrated

### D-R99 · Index conflicts

**Rule:** An index conflict copy is merged: the cached index plus the conflict copy's ids,
`distinct()`, written back over the canonical name. The merge re-reads the cached index after its
write and writes again if it grew meanwhile (the user adding a friend), so that write is not
clobbered; ids the merge brought in have records this device never loaded, so those are read in
one batch and hydrated into the cache. A conflict copy that is not a JSON array is deleted
unmerged.

**Why:** An index is a flat list of ids, so a union is at least as correct as either side, and
keeping an id whose record file is gone costs nothing, since the list functions drop missing
records. Without the hydration, a friend synced in only through the index would stay invisible
until restart.

**Evidence:** `mergeIndex()`, `Conflicts.kt:178-181`; the second write at `Conflicts.kt:182-188`; the hydration at `Conflicts.kt:189-197`.

**Acceptance:** `StorageTest` passes `conflictIndexCopiesAreMergedAndRecordsTheyBringInAreLoaded()`.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R100 · Settings and avatar conflicts

**Rule:** A `settings.json` conflict copy is deleted and the active copy wins. Avatar `.b64`
conflict copies are deleted in their own loop. Both count toward `autoResolved`.

**Why:** `settings.json` is not mergeable, and a theme or quiet-mode choice is low-stakes; a
photo is not worth a resolution screen.

**Evidence:** The avatar loop at `Conflicts.kt:158-161`.

**Acceptance:** `StorageTest` passes `conflictSettingsAndAvatarCopiesAreDroppedWithoutAsking()`.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R101 · Record conflicts with differing stamps

**Rule:** When both copies of a friend, tag or group record carry an `updatedAt` stamp and the
stamps differ, the later one wins without the user, and the loser is written beside the record as
`<dir>/<id>.lost-<its updatedAt>.json`. That name matches neither `CONFLICT_RE` nor anything a
read path asks for, so the app never sees it again and no scan sweeps it; the sync app carries it
to every device, and recovering it is renaming it over the canonical file while the app is
closed. A winning conflict copy is adopted (written to the canonical name, hydrated into the
cache, its id appended to the index if missing); when the canonical copy wins, it is rewritten
only if the log merge (R102) added entries to it.

**Why:** These records hold real content. Every save stamps `updatedAt`, and the loser is not
discarded: that is what makes settling them silently safe.

**Evidence:** `Conflicts.kt:135-153`; the lost copy at `Conflicts.kt:145`; adopted by the local `adopt()` helper (`Conflicts.kt:109-114`); the canonical rewrite at `Conflicts.kt:148`.

**Acceptance:** `StorageTest` passes `conflictTheNewerConflictCopyWinsAndTheOlderRecordIsKeptAsLost()` and `conflictAnOlderConflictCopyLosesAndTheRecordIsUntouched()`.

**Since:** 2026-09-13 · unrecorded · migrated

### D-R102 · A friend's logs in a conflict

**Rule:** A friend's logs are not lost with the losing copy: `contacts`, `notes`, `dates` and
`gifts` only grow one entry at a time, each with its own id, so whichever copy wins the other
fields, the winner takes every entry of the loser's that it lacks: a reach-out logged on one
phone and a note written on the other both survive. The merge runs on the raw JSON so the entries
keep fields the models drop, and it applies too when the user picks a side. There is no record of
removals, so a removal can come back after a sync conflict: a reach-out or a date removed on one
phone while the other still had it returns when the conflict is resolved.

**Why:** Keeping a logged reach-out was judged worth more than a removal that comes back.

**Evidence:** `mergeFriendLogsJson()`, `Conflicts.kt:71`; its use at `Conflicts.kt:147`; `mergeFriendLogs()` (`Merge.kt:14`), the same rule on the domain model; on a side the user picks, `Conflicts.kt:211-214`.

**Acceptance:** `StorageTest` passes `conflictAFriendKeepsBothSidesReachOutsAndNotesWhicheverCopyWins()` and `conflictANewerCopyThatLacksTheOlderOnesNoteStillEndsUpWithIt()`; `LibTest` passes `mergeFriendLogsKeepsBothSidesEntriesTheWinnersFieldsAndAddsNothingTwice()`; `BackupAndRecordsTest` passes `resolvingKeepsTheCanonicalSideOnlyIfItHasNotChangedSince()`, in which the other side's notes survive.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R103 · Record conflicts the user settles

**Rule:** A record conflict copy is handled as its row says, in the order of the rows: the first
two are escapes that come before the user is asked.

**Values:**

| Case | Result |
|---|---|
| the conflict copy is unreadable | deleted |
| there is no canonical file on this device (never synced down, or deleted here but not there) | the conflict copy is the only surviving version and is adopted outright |
| equal stamps, or a missing stamp on either side (a record written by something other than this app) | a `PendingConflict` for the user |

**Evidence:** The escapes at `Conflicts.kt:126-133`.

**Acceptance:** `StorageTest` passes `conflictAnUnreadableCopyOrOneWithAForeignIdIsDeleted()`, `conflictWithNoCurrentRecordTheConflictCopyIsAdoptedAndIndexed()` and `conflictEqualOrMissingStampsAreLeftForTheUser()`.

**Since:** 2026-09-13 · unrecorded · migrated

### D-R104 · Record kinds in the scan

**Rule:** Each `PendingConflict` carries its `RecordKind`, from which its `dir` and `recordKey`
follow, so resolution needs no second kind-to-location table that could drift. Every entry in
`StoragePaths.RECORD_DIRS` and every index in `INDEX_FILES` needs a constant in `RecordKind`;
settings is the extra `"settings"` name the root loop appends (R50 and R57).

**Why:** A record type added without one has its conflict copies pile up unread, the exact
failure this code exists to prevent.

**Evidence:** `PendingConflict` (`Conflicts.kt:35-44`); `RecordKind` (`Conflicts.kt:26-32`); `StoragePaths.RECORD_DIRS` (`StoragePaths.kt:21`); `INDEX_FILES` (`StoragePaths.kt:27`); the name the root loop appends, `Conflicts.kt:165`.

**Acceptance:** Every entry in `StoragePaths.RECORD_DIRS` and every index in `INDEX_FILES` has a `RecordKind` constant.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R105 · Derived surfaces after a scan

**Rule:** A record changed without the user changes the same derived surfaces a user-resolved
one does, so the scan returns the set of kinds it touched, and `runScan()` hands it to one
per-kind rule, `applyTouched()`, which pushes again what its row says.

**Values:**

| Kind touched | Pushed again |
|---|---|
| friend | the widgets and the reminders |
| group | the reminders |
| tag | neither |

**Evidence:** `ScanResult`, `Conflicts.kt:46-52`; `runScan()` (`SyncSession.kt:90`); `applyTouched()` (`Records.kt:59-62`).

**Acceptance:** `StorageTest` passes `conflictTheNewerConflictCopyWinsAndTheOlderRecordIsKeptAsLost()`, whose touched set holds the friend kind, and `conflictAnOlderConflictCopyLosesAndTheRecordIsUntouched()`, whose set is empty; a touched friend re-pushes the widgets and the reminders, a group only the reminders, a tag neither.

**Since:** 2026-09-13 · unrecorded · migrated

### D-R106 · Conflict resolution surfaces

**Rule:** `SyncSession.pendingConflicts` drives three surfaces: the home banner ("N sync
conflicts found — tap to resolve"), the Settings row and the resolution sheet,
`SyncConflictsSheet()`. Each card offers "Keep this version" and "Keep the synced-in version",
each labelled by `conflictSummary()` with how long ago it was edited and what it holds
(check-ins logged, members), so the two sides differ by content, not only by time. The version
not kept is gone for good, so the choice is asked a second time, "Keep this version?", before
anything is discarded (R15).

**Evidence:** `SyncSession.pendingConflicts` (`SyncSession.kt:51`); the home banner, `HomeScreen.kt:305-307`; the Settings row (`SettingsScreen.kt:224-229`); `SyncConflictsSheet()` (`ConflictsSheet.kt:71`); `conflictSummary()` (`ConflictsSheet.kt:57`); the second ask at `ConflictsSheet.kt:101`.

**Acceptance:** `HomeScreenTest` passes `conflictBannerOpensTheConflictsSheet()`; `SettingsScreenTest` passes `theConflictsRowShowsOnlyWithConflictsAndOpensTheSheet()`; `SheetLogicTest` passes `conflictChoicesSummariseWhatEachVersionHolds()`; `SheetsUiTest` passes `aConflictIsKeptOnlyAfterAskingAndTheSheetClosesWhenNoneAreLeft()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R107 · A stale resolution

**Rule:** `Conflicts.resolve(item, keepConflicting)` does not trust the scan's snapshot: before
keeping the canonical side it re-reads the file and compares. If it changed, it returns `false`
without writing, `SyncSession.resolve()` re-runs the scan, and the sheet toasts "This entry
changed since the conflict was found — resolve it again to be safe". Otherwise the winner is
written and hydrated, the conflict file deleted and the per-kind rule (R105) applied, and the
session drops the item from the pending list.

**Why:** A changed file means the user edited that record after the banner appeared, and
honouring the snapshot would discard that edit.

**Evidence:** `Conflicts.resolve(item, keepConflicting)` (`Conflicts.kt:205`); the re-read at `Conflicts.kt:208-209`; `SyncSession.resolve()` (`SyncSession.kt:105-109`); the write at `Conflicts.kt:215-218`.

**Acceptance:** `BackupAndRecordsTest` passes `resolvingKeepsTheCanonicalSideOnlyIfItHasNotChangedSince()`.

**Since:** 2026-08-26 · unrecorded · migrated

### D-R108 · Resolution feedback in the sheet

**Rule:** The sheet's click handler awaits the resolution: the rows are disabled and taps
ignored while a resolution is in flight, it toasts "Kept one version, discarded the other" only
when the resolution actually happened, and it toasts "Couldn’t save that choice — try again"
rather than swallowing a failure. The sheet closes itself when the pending list empties, whether
by the user's last choice or by a rescan.

**Evidence:** The click handler at `ConflictsSheet.kt:94-112`; the close at `ConflictsSheet.kt:127-131`.

**Acceptance:** `SheetsUiTest` passes `aConflictIsKeptOnlyAfterAskingAndTheSheetClosesWhenNoneAreLeft()`.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R109 · Conflicts in a read-only session

**Rule:** A read-only session (R66) writes nothing, so it
neither scans nor resolves, as the rows say.

**Values:**

| Step | In a read-only session |
|---|---|
| the scan | `check()` returns an empty result at once |
| resolving | resolves nothing; the sheet checks for a read-only session before asking and toasts "Your sync folder couldn’t be read — restart the app, then try again" instead |

**Evidence:** `check()` returns an empty result at once (`Conflicts.kt:101`); resolve refuses at `Conflicts.kt:206`; the sheet's check at `ConflictsSheet.kt:99`.

**Acceptance:** `SheetsUiTest` passes `aReadOnlySessionSaysWhyAConflictCannotBeResolved()`; with writes blocked, `check()` returns no pending conflict and touches no file.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R110 · When the scan runs

**Rule:** `runScan()` exists so every caller reports identically: it publishes the pending list
and the outcome, and applies the touched kinds (R105). It runs at the times below, and not at
all when the cold-start load left the session read-only.

**Values:**

| When | How |
|---|---|
| cold start | in the background after the load, so the first frame does not wait for its directory listings |
| `refreshFromDisk()` | after the reload (R280) |
| a stale resolution | after the resolution returns (R107) |

**Evidence:** The outcome, `lastScan`, which home turns into the auto-resolved toast once per scan, `HomeScreen.kt:212-217`; the cold start, `started`, `AppContainer.kt:53-59`; `refreshFromDisk()` (`SyncSession.kt:77`).

**Acceptance:** `HomeScreenTest` passes `autoResolvedScanToastsOnce()`; after a cold-start load that fails, no scan runs.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R111 · Auto-resolved toast

**Rule:** Home turns a scan's outcome into at most one toast per scan, chosen by how many
conflicts were settled without the user and whether an older edit was kept beside its record.

**Values:**

| Scan outcome | Toast |
|---|---|
| none settled automatically | none |
| some settled, no older edit kept | "N sync conflicts resolved automatically" |
| some settled, an older edit kept | "N sync conflicts resolved automatically; the older edits are kept beside their records" |

**Evidence:** `autoResolvedText()`, `HomeModel.kt:99-103`.

**Acceptance:** `HomeModelTest` passes `autoResolvedToastText()`, and `HomeScreenTest` passes `autoResolvedScanToastsOnce()`.

**Since:** 2026-12-12 · builder · migrated

### D-R112 · No scan on resume

**Rule:** The scan deliberately does not run on resume. `MainActivity.onResume()` does only the
cheap work (reminders and widgets), and home's own resume handler reads nothing from the folder:
it re-reads the clock and offers the after-Message prompt from the cache (R123), and the folder
check of R17 runs then too. The expensive path sits behind a deliberate
gesture, pull-to-refresh (R280), so changes synced in from another device do not appear on
resume, only on pull-to-refresh or restart.

**Why:** A folder scan plus re-reading every record is real I/O, paid for a scenario, another
device having synced changes in while this one was backgrounded, that is often not even true.

**Evidence:** `MainActivity.onResume()` (`MainActivity.kt:114-123`); home's resume handler at `HomeScreen.kt:174-177`.

**Acceptance:** Resuming the app runs no conflict scan and no reload of the folder, and
`HomeScreenTest` passes `pullToRefreshReadsTheFolderAgain()`.

**Since:** 2026-12-12 · builder · migrated

## 4. Reminders and notifications

Everything the home screen shows about a person is derived, never stored. `classify()`
(`Classify.kt:51-63`) turns a record into a `Classification(days, pct, section, code)`, and every
list, ring, widget summary and section header reads it rather than recomputing (R05).

### D-R113 · Last reach-out and days since

**Rule:** `latestContact()` reduces a friend's `contacts` to the entry with the greatest date,
wherever it sits in the list; ties and unparseable dates keep the earlier entry. With no contacts
at all, `classify()` returns the `new` result of R05: counting starts at the first logged
reach-out, not at creation. `daysSince()` counts calendar days, not elapsed 24-hour periods, and
an unparseable date counts as 0.

**Why:** Both ends are taken to their local calendar day in the zone of `now` and
`ChronoUnit.DAYS` counts the days between, so someone logged at 11pm yesterday reads as `1d` the
moment the clock passes midnight. Counting dates rather than dividing a millisecond difference
keeps daylight-saving changes out of it: they produce 23- and 25-hour local days, and any
arithmetic on elapsed time would slide every day code by one twice a year.

**Evidence:** `latestContact()` (`Classify.kt:18`); `daysSince()` (`Dates.kt:42-45`).

**Acceptance:** `LibTest` passes `latestContactPicksTheNewestDateNotTheFirstEntry()` and
`classifyANeverLoggedFriendIsNewNotOverdue()`; a reach-out logged at 23:00 reads `1d` one minute
after midnight, also across a daylight-saving change.

**Since:** 2026-09-03 · unrecorded · migrated

### D-R114 · Fill fraction and its clamp

**Rule:** `pct` is `min(1.0, days / max(1, cadenceOf(f)))`, where `cadenceOf()` gives the
cadence with R02's fallback. The widget summary recomputes the same ratio unclamped as its
`weight` (R173).

**Why:** The backup validator allows a record with no cadence, and without one shared fallback it
would read differently on the list, the detail screen and the reminders. The clamp exists because
`pct` is the fill fraction of the avatar ring, and a ring cannot overfill.

**Evidence:** `cadenceOf()` (`Classify.kt:39`), `f.cadenceDays` when positive and `DEFAULT_CADENCE_DAYS` (90, `Config.kt:63`) otherwise; the ring, `AvatarRing()` (`AvatarRing.kt:45-48`); the widget's weight in `summarise()` (`WidgetData.kt:60`).

**Acceptance:** `LibTest` passes
`classifyAFriendWithNoCadenceIsJudgedOnThe90DayDefaultNotAsOverdue()`; a friend at twice their
cadence has `pct` 1 and a full ring, while their widget `weight` is 2.

**Since:** 2026-10-12 · unrecorded · migrated

### D-R115 · Paused

**Rule:** A friend is paused (`isPaused()`) when paused outright, or when `pausedUntil` is a day
still to come. A paused friend is always `RECENT` (R05).

**Evidence:** `isPaused()`, `Classify.kt:44`.

**Acceptance:** `RemindersTest` passes `isPausedCoversBothKindsOfPauseAndEndsOnTheDate()`.

**Since:** 2026-10-14 · unrecorded · migrated

### D-R116 · Day code

**Rule:** A friend's `code` is `formatCode()` of their `days`, as below; a friend with no
reach-out has the code `new` (R05).

**Values:**

| Days | Code |
|---|---|
| 0 or fewer | `today` |
| 1 to 29 | `Nd` |
| 30 to 364 | `Nm`, rounded months |
| 365 and above | `Ny` |

**Evidence:** `formatCode()` (`Dates.kt:50`).

**Acceptance:** `HomeScreenTest` passes `headingSectionsAndRows()`, which reads `1m` for 40 days
and `20d` for 20, and `logTapLogsTodayWithUndo()`, which reads `today` after a log.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R117 · Order within a home section

**Rule:** `buildHome()` buckets the active friends into the sections of R05 and emits them under
R06's titles, in R06's order; an empty section shows no title. Within a section the order is
the widgets' uncapped weight (R173), as the rows below say.

**Values:**

| Section | Order |
|---|---|
| "Been a while" | `days / cadence`, highest first |
| "In between" | soonest due first |
| "Recently in touch" | `days / cadence`, highest first |

**Evidence:** `buildHome()` (`HomeModel.kt:67`); the titles in fixed order (`SECTION_TITLES`, `HomeModel.kt:29-33`); the sort at `HomeModel.kt:83-87`; an empty section left out at `HomeModel.kt:94`. The owner chose this order on scored mockups, 2026-10-14 (appendix A.3).

**Acceptance:** `HomeModelTest` passes `sectionsUseTheWidgetsOrder()`, where a weekly friend a
month out comes before a yearly one at 400 days, and
`threeSectionsInFixedOrderAndEmptyOnesLeftOut()`.

**Since:** 2026-12-12 · owner · migrated

### D-R118 · Paused row mark

**Rule:** A paused friend's home row shows a moon glyph in place of the code, with "Paused" as the
open target's state description. The pause switch is on the detail screen.

**Evidence:** The row at `HomeRow.kt:112-126`.

**Acceptance:** `HomeModelTest` passes `pausedFriendIsRecentAndMarked()`; the paused row shows
the moon and TalkBack reads "Paused" on its open target.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R119 · Smaller home

**Rule:** With the `smallHome` setting on (Settings, Home) and no search typed, home shows one
section, "Maybe today": the first three of "Been a while" then "In between", in R117's order, or
a line saying nobody is due. A search always looks through everyone.

**Why:** For low days.

**Evidence:** `SMALL_HOME_COUNT`, `HomeModel.kt:36`.

**Acceptance:** `HomeModelTest` passes `smallerHomeShowsTheFirstThreeOfBeenAWhileThenInBetween()`
and `smallerHomeWithNobodyDueIsEmptyButCountsEveryone()`; `HomeScreenTest` passes
`smallerHomeWithNobodyDue()`.

**Since:** 2026-10-16 · unrecorded · migrated

### D-R120 · Show everyone

**Rule:** Below "Maybe today", "Show everyone (N)" opens the full list until the app restarts or
Smaller home is toggled, and moves focus to its first row.

**Evidence:** `HomeSession.showAll`, `HomeModel.kt:111`; the focus move at `HomeScreen.kt:269-274`.

**Acceptance:** `HomeScreenTest` passes `smallerHomeShowsMaybeTodayThenEveryone()`.

**Since:** 2026-10-16 · unrecorded · migrated

### D-R121 · Next-nudge readback

**Rule:** The detail screen reads the cadence back as the day of the next nudge, "Next nudge
around …", from the same `nextCheckIn()` the scheduler uses (R128).

**Evidence:** The line at `DetailScreen.kt:428-429`.

**Acceptance:** `DetailScreenTest` passes `cadenceRowShowsLabelAndNextNudgeAndSavesAtOnce()`.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R122 · Home search

**Rule:** Search folds case and accents, so "zoe" finds "Zoë", and matches a friend's notes and
tag names as well as the name.

**Evidence:** `foldText()`, `Text.kt:96`; `matchesQuery()`, `HomeModel.kt:57`.

**Acceptance:** `LibTest` passes `foldTextMatchesAcrossCaseAndAccents()`, `HomeModelTest` passes
`searchFoldsCaseAndAccentsOverNamesNotesAndTags()`, and `HomeScreenTest` passes
`searchFiltersByFoldedNameNoteAndTag()`.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R123 · Offer after Message

**Rule:** The detail screen's Message button records the hand-off. On the next resume of
whichever screen is on top, home or detail, if that friend has not been logged since and it is
within 12 hours, a toast asks "Talked to Ana?" with a Log it button that logs a reach-out of kind
"text". Logging stays a tap, and an ignored offer lapses with the toast.

**Why:** The app cannot see whether a message was sent, so it asks once.

**Evidence:** `AfterMessage.handedOff()`, `HomeIntegrations.kt:28`; `offer()`, `HomeIntegrations.kt:35-46`.

**Acceptance:** `HomeModelTest` passes `afterMessageOffersOnceWithinTwelveHours()` and
`afterMessageLapsesOrSkipsWhenAlreadyLogged()`; `HomeScreenTest` passes
`afterMessageOfferShowsOnResume()`; `DetailScreenTest` passes
`messageThenReturnOffersToLogItOnceAndLogItLogsAText()`.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R124 · Reminder time of day

**Rule:** Every kind of reminder lands at 09:00 local: each date is a `LocalDate` taken to
`atTime(9, 0)` in the current zone.

**Why:** Building from the local date keeps the wall-clock time across daylight-saving changes,
which a millisecond offset would not.

**Evidence:** `atNine()`, `Dates.kt:90`.

**Acceptance:** `DatesTest` passes
`yearlyDatesNeverPastNeverMoreThanAYearOutAlwaysNineClampedToARealDay()` and `RemindersTest`
passes `aCheckInDueAheadFiresOnItsDayAt9am()`.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R125 · Full rebuild of the plan

**Rule:** `buildReminders()` builds the whole pending set as plain `Reminder` data, and
`ReminderScheduler.rescheduleReminders()` applies it on AlarmManager: it builds the new list,
cancels every alarm of the previous plan and arms the new one, a full teardown and rebuild, never
a diff. The list is built before anything is cancelled. A pass returns early in a read-only
session (R66) and unless `areNotificationsEnabled()` reports the
app may post.

**Evidence:** `buildReminders()` (`ReminderPlan.kt:69`); `ReminderScheduler.rescheduleReminders()` (`ReminderScheduler.kt:49-62`).

**Acceptance:** `ReminderSchedulerTest` passes `everyPassCancelsWhatThePreviousOneArmed()`,
`aReadOnlySessionLeavesTheScheduleAsItWas()` and `withNotificationsOffNothingIsCancelledOrArmed()`.

**Since:** 2026-10-16 · unrecorded · migrated

### D-R126 · One bad date skips one reminder

**Rule:** Each reminder's date is computed separately: a date that throws or is malformed skips
only its own reminder.

**Why:** One bad synced or imported record cannot cancel everyone's reminders and schedule none.

**Evidence:** `safe()`, `ReminderPlan.kt:78`.

**Acceptance:** `ReminderPlanTest` passes `oneBadRecordSkipsOnlyItsOwnReminder()`.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R127 · Saved plan

**Rule:** The scheduler keeps the last plan in private preferences: it names what the next pass
cancels, and what a reboot re-arms (R144). The planning runs on the caller's thread, as every
read of the records does; the AlarmManager calls run in order on a single background executor.

**Why:** AlarmManager cannot list an app's pending alarms.

**Evidence:** `apply()`, `ReminderScheduler.kt:78-89`; the `reminders` preferences are a row of R12's device table.

**Acceptance:** `ReminderSchedulerTest` passes `everyPassCancelsWhatThePreviousOneArmed()`,
`afterABootTheSavedPlanIsReArmedFutureOnly()` and
`awaitQueuedReturnsOnlyOnceTheQueuedPassHasArmed()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R128 · Check-in date

**Rule:** `nextCheckIn()` gives one check-in per non-archived friend not paused outright: the
calendar day of `base` plus the cadence, with `plusDays` on the local calendar day, at 09:00.
`base` is the last reach-out, or `createdAt` for a friend never logged; a record with no
`createdAt` falls back to the time of the pass until its next save stamps one. It is pure and
lives in `domain/`, so `RemindersTest.kt` runs it directly with a pinned clock and zone.

**Why:** The schedule is rebuilt on every resume, so a `base` of the time of the pass would push
a never-logged friend's first nudge one cadence further out every time the app opened, and it
would never arrive. A raw offset of `cadenceDays` worth of milliseconds would tie the reminder to
the clock time of the last reach-out, so a friend logged at 11pm would be nudged at 11pm even
though `classify()` called them due at midnight; the calendar day is the same fix as in
`daysSince()` (R113).

**Evidence:** `nextCheckIn()` (`Reminders.kt:22`); `base` at `Reminders.kt:28-30`.

**Acceptance:** `RemindersTest` passes `aCheckInDueAheadFiresOnItsDayAt9am()` and
`pausedOutrightNoCheckInAtAll()`; `ReminderPlanTest` passes `archivedFriendsAreOutOfEveryKind()`
and `aSingleCheckInIsTheDomainsNextCheckInAtNineWithTwoButtons()`.

**Not:** The time of the pass as `base`: the nudge would be pushed out on every resume.

**Since:** 2026-10-14 · unrecorded · migrated

### D-R129 · Check-in adjustments

**Rule:** Three adjustments follow R128's due date, as the rows below say.

**Why:** A contacts import stamps every friend with the same `createdAt`, and without the spread
they would all come due on one morning. A due date already past has had its nudge, so the next is
a whole step later and an unanswered check-in comes back about four times a cadence rather than
every morning.

**Values:**

| Adjustment | Effect |
|---|---|
| Spread | the due day moves later by 0 to `min(7, cadence / 10)` days, fixed per friend by a hash of its id |
| Once per step | a due date already past moves on by whole steps of `max(7, round(cadence / 4))` days |
| Holds | `snoozedUntil` and `pausedUntil` move the nudge to 09:00 on that date when it is later |

**Evidence:** The spread at `Reminders.kt:33-35`; the step at `Reminders.kt:39-40`; the holds at `Reminders.kt:42-44`. `JsParityTest` pins the spread the web build computed. That match is kept from the web build, not needed: a different spread would move each check-in date once, and the old alarms would still be cancelled through the saved plan (R127).

**Acceptance:** `RemindersTest` passes `friendsImportedTogetherAreSpreadOverUpToAWeek()`,
`anUnansweredCheckInComesBackAStepLaterNotEveryMorning()`, `theStepGrowsWithTheCadence()` and
`aSnoozeOrAPauseDateHoldsTheNudgeUntilThatMorning()`; `JsParityTest` passes
`spreadMatchesJsAcrossTheMarchDstChange()`.

**Since:** 2026-12-12 · builder · migrated

### D-R130 · Check-ins grouped into one notification

**Rule:** `groupCheckIns()` splits every friend's check-in into runs: a run starts at the earliest
remaining check-in and takes in every other within five hours of it. A run of one is the usual
"Thinking of Ana?" nudge; a longer run is one notification, "A few people you might think of",
naming them with `namesLine()`, at the time of the first. Birthdays, anniversaries and group
events are never folded in.

**Why:** Since every check-in lands at 09:00, a run is in practice everyone due that day.
Birthdays, anniversaries and group events stay out because each is its own thing to act on.

**Evidence:** `groupCheckIns()` (`Reminders.kt:54`); `GROUP_WINDOW_MS`, `Reminders.kt:11`; `namesLine()` (`Reminders.kt:72`); the notification at `ReminderPlan.kt:114-126`. The five-hour window is the owner's rule, 2026-10-14 (appendix A.3).

**Acceptance:** `RemindersTest` passes `checkInsWithinFiveHoursOfTheFirstShareANotification()` and
`namesReadNaturallyAtEveryCount()`; `ReminderPlanTest` passes
`checkInsDueTheSameMorningShareOneNotificationWithOnlyNextWeek()`.

**Since:** 2026-10-14 · owner · migrated

### D-R131 · Check-in body

**Rule:** A check-in nudge whose friend has something to ask about says so ("Maybe ask about the
new flat.") instead of the generic line.

**Evidence:** The body at `ReminderPlan.kt:118-119`.

**Acceptance:** `ReminderPlanTest` passes `somethingToAskAboutReplacesTheGenericLine()`.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R132 · Birthdays and anniversaries

**Rule:** A friend gets one birthday and one anniversary reminder, each at
`nextYearlyOccurrence()`. Only month and day are read, so a contact imported without a birth year
still gets a yearly reminder. The day is clamped to the last real day of the target month, so a
Feb 29 birthday is observed on Feb 28 in common years rather than rolling into March.

**Evidence:** `nextYearlyOccurrence()` (`Dates.kt:109`); `clampedNineAm()`, `Dates.kt:97`.

**Acceptance:** `DatesTest` passes `aFeb29BirthdayIsFeb29InALeapYearAndFeb28Otherwise()` and
`yearlyDatesNeverPastNeverMoreThanAYearOutAlwaysNineClampedToARealDay()`.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R133 · Gift ideas in the birthday nudge

**Rule:** A birthday with gift ideas noted names them in its nudge ("Gift ideas: a book and
socks.").

**Evidence:** `birthdayBody()`, `Reminders.kt:65`.

**Acceptance:** `RemindersTest` passes `theBirthdayNudgeNamesTheGiftIdeasWhenThereAreAny()`.

**Since:** 2026-10-16 · unrecorded · migrated

### D-R134 · A friend's own dates

**Rule:** Each entry in a friend's `dates` gets one reminder: a yearly one at
`nextYearlyOccurrence()`, a one-off at 09:00 on its day, skipped once that moment is more than 60
seconds past. It is titled with a calendar emoji, then the label and the friend's name
("Interview · Ana").

**Evidence:** The planner at `ReminderPlan.kt:93-100`.

**Acceptance:** `ReminderPlanTest` passes
`aFriendsOwnDatesRecurOrFireOnceAndAPastOneOffIsSkipped()`.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R135 · Pause and dated reminders

**Rule:** Pausing is per-friend and narrower than archiving: each switch drops what its row says.

**Why:** Pausing means "stop nudging me on a schedule", not "let me forget their birthday".

**Values:**

| Switch | Check-in nudge | Birthday, anniversary, own dates | Lists and widgets |
|---|---|---|---|
| Paused outright | dropped | still scheduled | kept, in "Recently in touch" |
| Paused until a date | held to that date (R129) | still scheduled | kept, in "Recently in touch" |
| Archived (R10) | dropped | dropped | left out; kept on disk |

**Evidence:** `nextCheckIn()` skips a friend paused outright (R128); `activeFriends()` leaves archived friends out (R10).

**Acceptance:** `ReminderPlanTest` passes `pausingDropsTheCheckInButKeepsBirthdayAndAnniversary()`,
`aFriendsOwnDatesRecurOrFireOnceAndAPastOneOffIsSkipped()` (on a paused friend) and
`archivedFriendsAreOutOfEveryKind()`; `HomeModelTest` passes `pausedFriendIsRecentAndMarked()`.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R136 · Group events

**Rule:** Each group event gets one reminder, at `computeNextEventDate()` as its recurrence row
below says; a monthly or yearly series whose start date is still ahead returns that start date
rather than an earlier occurrence before the series exists. The body names members, `A & B` for
two or fewer and `A, B + N more` above, built only from members that still resolve to a
non-archived friend.

**Values:**

| Recurrence | Date |
|---|---|
| `YEARLY` | `nextYearlyOccurrence()` |
| `MONTHLY` | this month's clamped day, or next month's if that has passed |
| `ONCE` | its stored date; the planner skips it if it is more than 60 seconds past |

**Evidence:** `computeNextEventDate()` (`Dates.kt:120`); the skip at `ReminderPlan.kt:134`; the start date at `Dates.kt:123`; the members at `ReminderPlan.kt:129-131`.

**Acceptance:** `DatesTest` passes `monthlyEventsNeverPastAtMostAMonthOutDayClampedToTheMonth()` and
`yearlyGroupEventsDelegateToTheBirthdayRuleOnceEventsReturnTheirLiteralDayAtNine()`; `LibTest`
passes `aMonthlyOrYearlySeriesThatHasNotStartedYetReturnsItsStartDate()`; `ReminderPlanTest`
passes `groupEventsNameLiveMembersAndSkipAPastOneOff()`.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R137 · Past one-off event in the interface

**Rule:** `onceAlreadyPast()` is the interface's test of whether a one-off is past, keyed to the
calendar day rather than the planner's 60-second slack, so the groups list and the detail
screen's "Was" label always agree. `nextGroupEvent()` uses it to pick the groups-list teaser.

**Evidence:** `onceAlreadyPast()` (`Dates.kt:136`); `nextGroupEvent()` (`Dates.kt:142`).

**Acceptance:** `GroupsFormatTest` passes `eventLineSaysWasForAPastOneOffAndNamesARepeat()` and
`teaserCountsPeopleAndNamesTheSoonestUpcomingEvent()`.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R138 · Overdue anchor

**Rule:** When a check-in's due date is already past, the next nudge is a whole number of steps
after it (R129), counted from the due date, so rescheduling is idempotent: every rebuild between
two anchors produces the same instant.

**Why:** The rebuild runs on every resume, so it has to be idempotent. A relative anchor would be
recomputed from a new `now` each time, and someone who opens the app a few times a day would push
their own overdue nudge forward indefinitely; anchors counted from a fixed date converge.

**Acceptance:** `RemindersTest` passes `rebuildingTheScheduleLandsOnTheSameInstant()` and
`anUnansweredCheckInComesBackAStepLaterNotEveryMorning()`.

**Not:** A relative anchor ("now plus an hour"): it never converges. "The next 09:00": it
converged too, but fired again every morning for as long as the friend stayed due (appendix A.3,
2026-10-14).

**Since:** 2026-10-14 · unrecorded · migrated

### D-R139 · Minute of slack

**Rule:** `nextYearlyOccurrence()` and `computeNextEventDate()` treat an occurrence as current
until it is more than a minute past, so a rebuild at exactly 09:00:00 on the day still treats
today's occurrence as current.

**Why:** The same idea as R138 from the other side: a rebuild must not lose an occurrence that is
due that instant.

**Evidence:** `isMoreThanAMinuteBefore()`, `Dates.kt:102-103`.

**Acceptance:** `DatesTest` passes
`yearlyDatesNeverPastNeverMoreThanAYearOutAlwaysNineClampedToARealDay()`.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R140 · Reminders already shown

**Rule:** Every reminder that has been shown is recorded by id and due time and kept for two days,
and a pass skips arming one already delivered.

**Why:** The slack of R139 has a cost the scheduler pays: a rebuild in the minute after 09:00
still plans today's occurrence, and arming it again would fire it a second time at once.

**Evidence:** `markDelivered()`, `ReminderScheduler.kt:181-188`; the skip at `ReminderScheduler.kt:83`.

**Acceptance:** `ReminderCatchUpTest` passes
`aDeliveredReminderIsNotArmedAgainByARebuildInsideTheMinuteOfSlack()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R141 · Delivery and channel

**Rule:** An alarm fires a broadcast to `ReminderReceiver`, not exported, which decodes the
reminder carried in the alarm's intent and posts it, unless notifications have been turned off
since the alarm was armed. Every nudge goes on one notification channel, id `reminders`, named
"Reminders", created on each post (a no-op once it exists).

**Evidence:** `ReminderReceiver` (`ReminderReceiver.kt:21-31`); `ReminderNotifications.post()` (`ReminderNotifications.kt:26`); `CHANNEL_ID`, `ReminderNotifications.kt:18`.

**Acceptance:** `ReminderSchedulerTest` passes
`aFiredAlarmPostsTheNudgeWithItsButtonsOnTheRemindersChannel()`; with notifications turned off
after arming, a fired alarm posts nothing.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R142 · Notification icon and colour

**Rule:** Every notification carries the small icon `ic_stat_forgetmenot`, a monochrome vector
drawable, and the accent colour of the default theme's primary (Cyanotype light, `#0A5188`).

**Evidence:** Both set at `ReminderNotifications.kt:30-32`.

**Acceptance:** A posted nudge has `ic_stat_forgetmenot` as its small icon and `#0A5188` as its
colour.

**Since:** 2026-10-17 · unrecorded · migrated

### D-R143 · Nightly heartbeat

**Rule:** Each pass also arms one inexact heartbeat at 03:30 that rebuilds the schedule from the
folder without the app being opened, gated on the read-only session (R66) like any other pass. A pass
that stands down (read-only, notifications off) does not re-arm it; the next resume does.

**Why:** A fired check-in has no successor until a rebuild computes its next step, and a revoked
exact-alarm grant cancels every exact alarm.

**Evidence:** `armHeartbeat()`, `ReminderScheduler.kt:122-130`; the heartbeat's pass at `ReminderReceiver.kt:33-51`.

**Acceptance:** `ReminderCatchUpTest` passes `everyPassArmsOneInexactHeartbeatForTheComingNight()`.

**Since:** 2026-12-12 · builder · migrated

### D-R144 · Reboot, update and exact-alarm grant

**Rule:** A reboot drops every alarm. `BootReceiver` handles the three broadcasts below, each as
its row says.

**Why:** A reminder from an earlier day is past caring about, and the heartbeat's rebuild moves an
ignored check-in on to its next step. Alarms survive an update, but a rebuild then makes the new
build's rules apply before anyone opens it. Android sends the exact-alarm broadcast when the grant
is given.

**Values:**

| Broadcast | What it does |
|---|---|
| `BOOT_COMPLETED` | re-arms the saved plan's future reminders as they were, without reading the folder; posts at once any that fell due earlier that day while the phone was off, and drops one from an earlier day; re-arms the heartbeat |
| `MY_PACKAGE_REPLACED` | a full rebuild from the folder right after an update is installed |
| `SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED` | a full rebuild, so inexact alarms turn exact at once instead of on the next resume |

**Evidence:** `BootReceiver` (`BootReceiver.kt:23-47`); `rearmFromSavedPlan()` (`ReminderScheduler.kt:97`); `EXACT_ALARM_GRANTED`, `BootReceiver.kt:51`.

**Acceptance:** `ReminderSchedulerTest` passes `afterABootTheSavedPlanIsReArmedFutureOnly()`;
`ReminderCatchUpTest` passes `aReminderDueWhileThePhoneWasOffIsPostedAtBootOnce()` and
`aReminderMissedOnAnEarlierDayIsDropped()`; an update or an exact-alarm grant rebuilds the plan
from the folder.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R145 · Receivers wait for their pass

**Rule:** The two rebuilds of R144 wait for the cold-start load and are skipped in a read-only
session (R66). Each receiver awaits the queued pass within 45 seconds before it finishes.

**Why:** A background process may be ended as soon as its receiver finishes.

**Evidence:** `awaitQueued()`, `ReminderScheduler.kt:69`.

**Acceptance:** `ReminderSchedulerTest` passes `awaitQueuedReturnsOnlyOnceTheQueuedPassHasArmed()`.

**Since:** 2026-12-12 · builder · migrated

### D-R146 · Nudge buttons

**Rule:** Check-ins and birthdays carry the buttons below, and the other kinds carry none. A
nudge for one friend carries that friend's id; a grouped nudge carries every id.

**Values:**

| Nudge | Buttons | Why |
|---|---|---|
| One friend's check-in | "Logged it", "Next week" | |
| Grouped check-in | "Next week" | there is no one friend to log |
| Birthday | "Wished them", which logs a reach-out exactly as "Logged it" and the detail screen's "Mark as wished" on the day do (R03) | |
| Anniversary, a friend's date, group event | none | not something you log |

**Evidence:** `Reminder.actions`, `ReminderPlan.kt:51-57`; `ReminderAction`, `ReminderPlan.kt:28-32`.

**Acceptance:** `ReminderPlanTest` passes
`aSingleCheckInIsTheDomainsNextCheckInAtNineWithTwoButtons()`,
`checkInsDueTheSameMorningShareOneNotificationWithOnlyNextWeek()` and
`pausingDropsTheCheckInButKeepsBirthdayAndAnniversary()`; `ReminderSchedulerTest` passes
`aBirthdayNudgeHasOnlyWishedThem()`; `DetailScreenTest` passes `markAsWishedShowsOnTheDayAndLogs()`.

**Since:** 2026-12-12 · builder · migrated

### D-R147 · A press stays in the background

**Rule:** A press does not bring the app forward. Each button is a broadcast to
`ReminderReceiver`, which waits for the cold-start load when the app was not running and runs
`ReminderActions.perform()` on the main thread, as every edit of the records does.

**Evidence:** `ReminderReceiver` (`ReminderReceiver.kt:52-82`); `ReminderActions.perform()` (`ReminderActions.kt:34-65`).

**Acceptance:** `ReminderActionsTest` passes `nothingIsEditedBeforeTheColdStartLoadCompletes()`;
pressing a button in the shade leaves the app in the background.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R148 · What each button does

**Rule:** Each action does what its row says.

**Why:** The system toast has no button, so the recent-changes list is where a mistaken press is
undone.

**Values:**

| Action | Effect | Toast |
|---|---|---|
| `LOGGED`, `WISHED` | add a contact dated at the press and save the friend, with the same save, reschedule and widget push the on-screen Log button gets; put "Logged Ana" on the recent-changes list (R322) with its undo | "Logged — nice.", a system toast with no button |
| `LATER` | set each named friend's `snoozedUntil` `SNOOZE_DAYS` days ahead without touching the cadence, save them with `skipSync`, and reschedule once | "Next nudge for Ana in a week", or "Next nudges in a week" for several |

**Evidence:** The log at `ReminderActions.kt:43-52`; `SNOOZE_DAYS` (7, `Config.kt:42`); the snooze at `ReminderActions.kt:53-61`.

**Acceptance:** `ReminderActionsTest` passes `loggedItAddsAReachOutNowAndWritesItToTheFolder()`,
`loggedItCanBeUndoneFromRecentChanges()`, `wishedThemLogsExactlyAsLoggedItDoes()` and
`nextWeekSnoozesEveryNamedFriendAndReschedulesOnce()`.

**Since:** 2026-12-12 · builder · migrated

### D-R149 · After a press

**Rule:** Writes are flushed to the folder and the reschedule is awaited before the receiver
finishes. Ids that name no friend are skipped, and the nudge then ends as its row below says.

**Values:**

| Case | Nudge | Toast |
|---|---|---|
| Success | dismissed | the action's own (R148) |
| No named friend is left | dismissed | |
| Read-only session (R66) | stays, so the press can be retried once the folder is back; nothing is written | "Couldn’t save — open forgetmenot to check the sync folder" |

**Evidence:** The read-only refusal at `ReminderActions.kt:41` and `ReminderReceiver.kt:72-75`.

**Acceptance:** `ReminderActionsTest` passes `idsThatAreNoLongerAFriendAreSkipped()` and
`aReadOnlySessionRefusesTheEdit()`.

**Since:** 2026-12-12 · builder · migrated

### D-R150 · Tapping a nudge

**Rule:** A tap on the body of a nudge opens what its row says.

**Values:**

| Nudge | Opens |
|---|---|
| One friend's check-in, a birthday, a friend's date | that friend's detail screen, through the `forgetmenot://friend/<id>` deep link |
| Grouped check-in, an anniversary, a group event | home |

**Evidence:** `openIntent()`, `ReminderNotifications.kt:51-56`.

**Acceptance:** `ReminderPlanTest` passes `aFriendsOwnDatesRecurOrFireOnceAndAPastOneOffIsSkipped()`
and `pausingDropsTheCheckInButKeepsBirthdayAndAnniversary()`, which check which reminders carry a
friend to open; tapping each kind opens the screen its row names.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R151 · Notification ids

**Rule:** Each reminder's id is `hashToId()` of a string namespaced by its kind, as below, and
the same id is the alarm's request code and the posted notification's id. `hashToId()` is a
32-bit rolling string hash (`h * 31 + charCode` over UTF-16 code units), absolute-valued in
`Long` and taken mod `2000000000`, to stay inside the signed-int range Android uses for
notification ids and PendingIntent request codes.

**Why:** The same logical reminder gets the same id on every run, so a reschedule replaces its
predecessor instead of stacking a copy. Because every pass also cancels the whole previous plan by
the ids it saved, that is belt-and-braces, and changing a hash string can never orphan an
un-cancellable alarm. A collision at 2×10⁹ buckets would make one reminder displace another, not
crash.

**Values:**

| Reminder | Hashed string |
|---|---|
| Check-in | `checkin:<friendId>` |
| Grouped check-in | `checkins:<epoch ms of a run's first check-in>` |
| Birthday | `birthday:<friendId>` |
| Anniversary | `anniversary:<friendId>` |
| A friend's date | `date:<friendId>:<dateId>` |
| Group event | `gevent:<groupId>:<eventId>` |

**Evidence:** `hashToId()` (`Classify.kt:70-74`), hashed where each reminder is built; `Reminder`, `ReminderPlan.kt:34-39`. `JsParityTest` pins the ids the web build computed. That match is kept from the web build, not needed: a different hash would orphan no alarm (see Why), and would only let a notification still on screen appear twice, once.

**Acceptance:** `LibTest` passes `hashToIdIsStableAndInThePluginIdRange()`, `JsParityTest` passes
`hashToIdMatchesJs()`, and `ReminderPlanTest` passes `idsAreStableAcrossRebuilds()`.

**Since:** 2026-12-12 · builder · migrated

### D-R152 · Pending-alarm cap

**Rule:** The list to arm is sorted by trigger time and truncated to the soonest
`MAX_SCHEDULED_NOTIFICATIONS`, 400. Nothing further out is lost, only deferred: the schedule is
rebuilt on every resume, every data change and every night, so the window rolls forward on its own.

**Why:** Android caps how many alarms one app may hold pending, 500 in practice, and past that
drops the overflow without saying so; the app chooses rather than the OS.

**Evidence:** `MAX_SCHEDULED_NOTIFICATIONS = 400` (`Config.kt:35`); the truncation at `ReminderPlan.kt:141-142`; the rebuild on resume, `MainActivity.kt:114-123`.

**Acceptance:** `ReminderPlanTest` passes `overTheCapTheSoonestFourHundredAreKept()`.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R153 · Quiet mode

**Rule:** Quiet mode is the `quietMode` setting, default `false`, toggled from the Reminders card
in Settings, and the toggle reschedules at once. With it on, the list to schedule is empty but the
cancel pass still runs, so turning quiet mode on tears down every pending alarm rather than
suppressing them at delivery time. Turning it off rebuilds from current data.

**Evidence:** `toggleQuiet()`, `SettingsActions.kt:29-33`; `planReminders()`, `ReminderPlan.kt:61-62`.

**Acceptance:** `ReminderSchedulerTest` passes `quietModeTearsDownEveryPendingAlarm()`,
`ReminderPlanTest` passes `quietModeSchedulesNothing()`, and `SettingsScreenTest` passes
`theSwitchesSaveAndQuietModeReschedules()`.

**Since:** 2026-09-02 · unrecorded · migrated

Reminders need two separate grants, and they behave nothing alike: `POST_NOTIFICATIONS` has a
normal runtime dialog (R154 to R157), and `SCHEDULE_EXACT_ALARM` has none (R158 to R163).

### D-R154 · Notification ask

**Rule:** The onboarding queue, the reminders-off banner and the Notifications row in Settings
ask for `POST_NOTIFICATIONS` while it is not granted, all through one `rememberNotificationAsk()`,
and reschedule on success.

**Evidence:** `canAskNotifications()` (`SettingsPlatform.kt:44`); `rememberNotificationAsk()` (`NotificationAsk.kt:49`).

**Acceptance:** `SettingsScreenTest` passes `grantedNotificationsReschedule()`; `HomeScreenTest`
passes `onboardingAsksForTheFolderThenNotificationsOnce()` and
`remindersOffBannerOnceTheAskWasSeen()`.

**Since:** 2026-12-09 · unrecorded · migrated

### D-R155 · Reading the notification answer

**Rule:** The ask reads `shouldShowRequestPermissionRationale()` before and after, and names the
answer as below. The "before" reading survives the activity being recreated while the dialog is
up (`rememberSaveable`).

**Why:** Once the permission is blocked for good, Android answers the ask at once without showing
its dialog, and `canAskNotifications()` cannot tell, since it only knows "not granted".

**Values:**

| Rationale before and after | Answer | Covers |
|---|---|---|
| on one side | `DECLINED` | a refusal the user just gave in the dialog |
| on neither side | `NO_ANSWER` | blocked for good and answered without a dialog, or a first dialog dismissed unanswered (back, or a tap outside); the two read the same |

**Evidence:** `notifAnswer()`, `NotificationAsk.kt:23`; `refusedWithoutDialog()`, `NotificationAsk.kt:17`.

**Acceptance:** `NotificationAskTest` passes `aRefusalWithNoRationaleEitherSideIsPermanent()`,
`aDialogTheUserTurnedDownIsNotTreatedAsBlocked()` and `eachAnswerIsReadFromTheRationales()`.

**Since:** 2026-12-11 · unrecorded · migrated

### D-R156 · Where a refused notification ask leads

**Rule:** When an ask gets `NO_ANSWER`, or there is no dialog to show, it leads where its row says.

**Why:** The reminders-off banner and the Settings row are a "tap to fix", and the app's
notification settings are the only place the toggle still lives.

**Values:**

| Ask | Leads to |
|---|---|
| Reminders-off banner | opens the app's notification settings |
| Settings, Notifications row | opens the app's notification settings |
| First-run ask | opens nothing (R16) |
| Settings, Notifications row, below Android 13 | there is no dialog: the row opens the notification settings directly |

**Evidence:** The first-run ask at `HomeScreen.kt:232-237`; `PERM-024`.

**Acceptance:** `HomeScreenTest` passes `theBannerAskOpensSettingsWhenNoDialogShows()` and
`aFirstRunAskLeftWithBackOpensNoSettings()`; `SettingsScreenTest` passes
`statusRowsOpenWhereTheyAreFixed()`.

**Since:** 2026-12-12 · builder · migrated

### D-R157 · Notification toasts

**Rule:** The notification ask ends with the toast its row gives.

**Why:** A plain "Don't allow" blocks nothing, so the toast says "blocked" only when the settings
were opened.

**Values:**

| Outcome | Toast |
|---|---|
| Granted | "Notifications on" |
| Refused, and the notification settings were opened | "Notifications blocked in system settings" |
| Refused otherwise | "Notifications off — you can turn them on in Settings" |

**Evidence:** `notifToast()`, `NotificationAsk.kt:34`.

**Acceptance:** `NotificationAskTest` passes `onlyAnAskThatOpenedTheSettingsSaysBlocked()`;
`SettingsScreenTest` passes `grantedNotificationsReschedule()` and
`statusRowsOpenWhereTheyAreFixed()`.

**Since:** 2026-12-11 · unrecorded · migrated

### D-R158 · Exact-alarm check

**Rule:** `ExactAlarms.granted()` is the one check of the exact-alarm grant,
`SDK_INT < S || canScheduleExactAlarms()`, read by both the scheduler and the Settings row.

**Why:** The scheduler and the row never disagree, and no caller branches on API level.

**Evidence:** `ExactAlarms.granted()` (`ExactAlarms.kt:17-19`).

**Acceptance:** `canScheduleExactAlarms()` is called nowhere but `ExactAlarms.granted()`;
`ReminderSchedulerTest` passes `withoutTheExactGrantRemindersStillScheduleInexactly()`.

**Since:** 2026-10-22 · unrecorded · migrated

### I-R159 · Exact alarms denied by default

**Rule:** Because the app targets SDK 36, Android 14 and later deny `SCHEDULE_EXACT_ALARM` by
default on fresh installs, even though the manifest declares it: declaring makes it requestable,
not granted. The only route to it is the "Alarms & reminders" Settings screen.

**Evidence:** The declaration at `AndroidManifest.xml:16`. R308 holds what follows on an OEM build that hides that screen.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R160 · Exact reminders row

**Rule:** The Settings "Exact reminders" row first says what the "Alarms & reminders" screen is
for and what to switch ("Turn on exact reminders?"), then deep-links there with
`ACTION_REQUEST_SCHEDULE_EXACT_ALARM` and a `package:` URI, and swallows a failure to start it.
Cancel opens nothing; a row already granted opens the screen without asking.

**Why:** Some OEM builds omit that screen or hide it after a first denial, and the sheet has
already named the toggle to look for.

**Evidence:** `EXACT_TITLE`, `SettingsScreen.kt:124-126`; `openExactAlarmSettings()`, `SettingsPlatform.kt:60-64`.

**Acceptance:** `SettingsScreenTest` passes `statusRowsOpenWhereTheyAreFixed()`,
`aSystemScreenIsExplainedFirstAndCancelOpensNothing()` and
`aGrantedStatusOpensItsScreenWithoutAsking()`.

**Since:** 2026-12-09 · unrecorded · migrated

### D-R161 · Checking the exact-alarm grant

**Rule:** Whether the exact-alarm grant is held is read from the app op
(`cmd appops get com.hazia.forgetmenot SCHEDULE_EXACT_ALARM`), never from `dumpsys package`.

**Why:** `canScheduleExactAlarms()`, which is what the Settings row shows, reads the app op.
Anyone auditing from the permission list alone will conclude the reminders are inexact when they
are not.

**Evidence:** On the Android 14 test phone `dumpsys package` reported `SCHEDULE_EXACT_ALARM: granted=false` while `cmd appops get com.hazia.forgetmenot SCHEDULE_EXACT_ALARM` reported `allow`.

**Acceptance:** none: a working practice for whoever audits the app, not a property of it.

**Since:** 2026-09-05 · unrecorded · migrated

### D-R162 · Alarm permissions declared

**Rule:** Only `SCHEDULE_EXACT_ALARM` is declared for exact alarms, never `USE_EXACT_ALARM`.
`RECEIVE_BOOT_COMPLETED` lets `BootReceiver` re-arm the saved plan after a reboot (R144).

**Why:** `USE_EXACT_ALARM` is restricted to apps whose core function is an alarm clock, timer or
calendar.

**Evidence:** `RECEIVE_BOOT_COMPLETED` at `AndroidManifest.xml:18`; `BootReceiver` declared at `AndroidManifest.xml:121-129`. R231 and R232 list every permission.

**Acceptance:** `ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`, whose
list of the release build's permissions holds no `USE_EXACT_ALARM`.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R163 · Inexact fallback

**Rule:** Without the exact-alarm grant reminders still schedule, armed with
`setAndAllowWhileIdle` instead of `setExactAndAllowWhileIdle`; a grant revoked between the check
and the call falls through to inexact too. The OS may then delay them by hours.

**Why:** A delay of hours defeats a same-day birthday nudge as surely as a wrong date would.

**Evidence:** `arm()`, `ReminderScheduler.kt:132-146`.

**Acceptance:** `ReminderSchedulerTest` passes
`aRebuildArmsOneExactAllowWhileIdleWakeupPerReminder()` and
`withoutTheExactGrantRemindersStillScheduleInexactly()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R164 · When rescheduling runs

**Rule:** The rebuild runs at each trigger below, and every path goes through
`Records.rescheduleReminders()`, which stands down in a read-only session (R66).

**Why:** The rebuild is cheap and idempotent (R138), so it is called liberally. The resume case
is load-bearing: the Notifications and Exact reminders rows open Settings screens and return long
before the user has toggled anything, so a grant only lands when they come back. The exact-alarm
grant is also announced by broadcast (R144); the notification grant is not.

**Values:**

| Trigger |
|---|
| the cold start |
| every `saveFriend` or `saveGroup` that does not pass `skipSync` |
| deleting a friend, a group, or a tag that touched a friend |
| adopting a picked sync folder, a contacts import, a backup import, or a conflict resolution or scan that changed a friend or group |
| the quiet-mode toggle |
| a notification grant |
| pull-to-refresh |
| a nudge's button or a widget tick |
| the nightly heartbeat and `BootReceiver` |
| every resume |

**Evidence:** `SyncSession.start()`, `SyncSession.kt:63`; `applyTouched()`, `Records.kt:59-62`; `refreshFromDisk()`, `SyncSession.kt:77`; `MainActivity.onResume()`, `MainActivity.kt:114-123`; `Records.rescheduleReminders()` (`Records.kt:56`).

**Acceptance:** `SettingsScreenTest` passes `theSwitchesSaveAndQuietModeReschedules()`,
`grantedNotificationsReschedule()` and `aReadOnlySessionDoesNotReschedule()`;
`ReminderSchedulerTest` passes `aReadOnlySessionLeavesTheScheduleAsItWas()`; each other trigger
leaves the plan rebuilt.

**Since:** 2026-12-12 · builder · migrated

### D-R165 · Bulk callers

**Rule:** The bulk callers below pass `skipSync = true` and pay for one pass at the end.

**Why:** A ten-member edit would otherwise run as ten full passes.

**Values:**

| Caller | Pays |
|---|---|
| the group member picker | when the sheet closes |
| `deleteFriend`, `deleteTag` | at the end |
| contacts import | at the end |
| "Next week" on a grouped nudge | at the end |
| adopting a picked folder | at the end |

**Evidence:** The member picker at `GroupDetailScreen.kt:175-180`; `importContacts()`, `ContactsImportSheet.kt:54-63`; `adoptPickedFolder()`, `Records.kt:239`.

**Acceptance:** `ReminderActionsTest` passes `nextWeekSnoozesEveryNamedFriendAndReschedulesOnce()`;
each other caller runs one pass for the whole edit.

**Since:** 2026-10-14 · unrecorded · migrated

### D-R166 · Scheduling failures

**Rule:** If planning or arming throws, the failure is logged and emitted on `failures`, and the
activity toasts "Reminders couldn’t be scheduled — check notification permission in Settings";
the failure is never silent. A failure while the app is in the background is not toasted, but the
next resume runs the pass again.

**Evidence:** `failures` (`ReminderScheduler.kt:42`); the toast at `MainActivity.kt:75-77`.

**Acceptance:** A pass that throws while the app is in front shows that toast; one that throws in
the background shows none, and the next resume runs the pass again.

**Since:** 2026-07-18 · unrecorded · migrated

## 5. Home screen widgets

### D-R167 · Widgets

**Rule:** The app has the three home screen widgets below, written with Jetpack Glance
(`androidx.glance:glance-appwidget:1.2.0` in `android/app/build.gradle`). Each has a
`GlanceAppWidgetReceiver` declared in `android/app/src/main/AndroidManifest.xml`, pointing at its
own `appwidget-provider` XML.

**Values:**

| Widget | Label | Class | Picks |
|---|---|---|---|
| Spotlight | forgetmenot — Spotlight | `SpotlightWidget` | `topByWeight(friends, 1)` |
| Top 3 | forgetmenot — Top 3 | `TopThreeWidget` | `topByWeight(friends, 3)` |
| Thinking of | forgetmenot — Thinking of | `RandomWidget` | `weightedRandom(friends, Random(friends.hashCode()))` |

**Acceptance:** The launcher's widget picker offers exactly these three labels, and each places
the widget its row names.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R168 · Widget receiver class names

**Rule:** The receiver class names are `.widget.SpotlightWidgetReceiver`,
`.widget.TopThreeWidgetReceiver` and `.widget.RandomWidgetReceiver`, kept from the web build.

**Why:** Launchers persist widgets by receiver name, and a rename drops every placed widget.

**Evidence:** `BuildHygieneTest.kt:22-27`.

**Acceptance:** `BuildHygieneTest` passes `widgetReceiversKeepTheirNames()`, and
`WidgetResourcesTest` passes `receiverClassNamesAreKept()`.

**Since:** 2026-12-12 · builder · migrated

### D-R169 · Widget friend link

**Rule:** A widget tap that names a friend carries an explicit `ACTION_VIEW` intent to
`MainActivity` whose data is `forgetmenot://friend/<id>`. Explicit, so the manifest declares no
intent-filter and `MainActivity` accepts nothing it did not already; the URI is only a payload.
`MainActivity` reads it on a fresh start (`onCreate`) and in `onNewIntent` (R20),
`friendIdFromUrl()` accepts only `forgetmenot://friend/` followed by a valid id, and the friend
screen then rejects an id that is unknown or archived, so an intent from anything else on the
device that names no friend of ours does nothing.

**Evidence:** `friendIntent()` in `widget/WidgetData.kt`; `friendIdFromUrl()` (`ui/AppNavHost.kt`).

**Acceptance:** `WidgetResourcesTest` passes `aTapOpensTheFriend()`; `DeepLinkTest` passes
`otherSchemesAndHostsGiveNothing()` and `invalidIdsGiveNothing()`; `DetailScreenTest` passes
`unknownIdLeaves()` and `archivedIdLeavesUnlessReachedFromAGroup()`.

**Not:** A manifest intent-filter for the link: the explicit intent needs none, and without one
no deep-link filter exists for another app to aim at.

**Since:** 2026-09-13 · unrecorded · migrated

### D-R170 · What a widget tap opens

**Rule:** A tap opens the app at the friend the widget names, through the friend link (R169),
and just starts the app where there is no one to name, as below.

**Values:**

| Tapped | Result |
|---|---|
| the Spotlight or Thinking-of card | the friend the card names |
| one of Top 3's rows | that row's friend |
| a card with no one to name | the app starts |
| Top 3's card outside its rows | the app starts |
| the log tick on a small card | a reach-out is logged without opening the app (R197) |

**Evidence:** The no-one case is `openFriendAction()`.

**Acceptance:** `WidgetLayoutTest` passes `smallCardTapOpensTheFriend()` and
`topThreeRegularShowsNamesAndCodes()`; with no friends, a tap on any widget starts the app.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R171 · Widgets draw a stored summary

**Rule:** The widgets never read friend records, compute dates or format labels while they draw.
They repaint a summary that the app builds and stores for them.

**Evidence:** `WidgetPusher` (`widget/WidgetPusher.kt`) builds it and is the widgets' half of `DataEffects`: `AppContainer` sets `records.effects = CombinedEffects(reminders, widgets)`, so `Records.pushWidgets()` runs it.

**Acceptance:** No widget's content function reads `Records` or formats a date; each draws from
the Glance state of R180.

**Since:** 2026-09-02 · unrecorded · migrated

### I-R172 · Friend summary

**Rule:** Each push maps `records.activeFriends()` (R10) to one compact summary per friend, with
the five fields below, the shape the web build's `syncWidgetsNative()` built. `code` is the same
compact string Home shows, or `new`. With no folder picked the summary is empty (R60).

**Values:**

| Field | Value |
|---|---|
| `id` | `f.id` |
| `name` | `f.name` |
| `code` | `cl.code` |
| `weight` | `cl.days.toDouble() / maxOf(1, cadenceOf(f))` (R173) |
| `paused` | `isPaused(f, now)` |

**Evidence:** `summarise()` in `widget/WidgetData.kt` builds `FriendSummary(f.id, f.name, cl.code, cl.days.toDouble() / maxOf(1, cadenceOf(f)), isPaused(f, now))`.

**Acceptance:** `WidgetSummaryTest` passes `summaryHasTheFiveFieldsOfSyncWidgetsNative()`,
`neverLoggedIsNewWithWeightZero()` and `loggedTodayReadsToday()`; `WidgetDataPathTest` passes
`archivedFriendsLeaveTheSummary()`.

**Since:** 2026-12-12 · builder · migrated

### D-R173 · Summary weight

**Rule:** `weight` is `days / cadenceDays` uncapped, deliberately not `classify()`'s `pct`.

**Why:** `pct` is clamped to 1 for the ring (R114); as a ranking key that clamp ties every overdue
friend at 1.0, and since Kotlin's `sortedByDescending` is stable, `topByWeight` would fall back
to index order and name whoever was added first rather than whoever is most overdue.

**Acceptance:** `WidgetSummaryTest` passes `weightIsDaysOverCadenceUncapped()` and
`noCadenceUsesTheDefaultOf90()`.

**Not:** `classify()`'s clamped `pct` as the ranking key: it ties every overdue friend.

**Since:** 2026-12-12 · builder · migrated

### D-R174 · Widget store

**Rule:** The app writes; the widgets only read. A push, `WidgetPusher.pushWidgets()`, writes the
three keys below to the SharedPreferences file `forgetmenot_widget_data` (`WidgetPrefs.kt`, R12)
in one `commit()`, not `apply()`, then updates all three widgets, each in its own `try` (R184).
Every write of that prefs file holds `widgetPrefsLock`.

**Values:**

| Key | Holds |
|---|---|
| `friends_json` | the summary array (R172) |
| `theme_json` | the widget colours (R176) |
| `pushed_day` | the local date of the push |

**Evidence:** `WidgetPusher.pushWidgets()` (`WidgetPusher.kt:37`); the `forgetmenot_widget_data` prefs file (`WidgetPrefs.kt:5-11`); `updateAllWidgets()` (`WidgetData.kt:152`); `widgetPrefsLock` (`WidgetData.kt:146`).

**Acceptance:** `WidgetDataPathTest` passes `aFriendSavePushesSummaryThemeAndDay()`.

**Since:** 2026-10-21 · unrecorded · migrated

### D-R175 · Summary encoding

**Rule:** The writer (`encodeSummaries()`) and the reader (`decodeSummaries()`) live side by side
in `WidgetData.kt`, so the five fields are kept in step there. The reader is lenient field by
field: a missing field takes its default, and anything that is not an array of objects reads as
no friends. A shape change shows as an empty widget, not a crash.

**Acceptance:** `WidgetSummaryTest` passes `encodeDecodeRoundTrip()` and `decodeIsLenient()`.

**Since:** 2026-10-21 · unrecorded · migrated

### D-R176 · Widget colours

**Rule:** The widgets wear the app's active skin and mode: each push stores the four widget
tokens of `settings.skin`/`settings.mode` as `#RRGGBB` strings under `theme_json`, that is `bg`,
`text`, `textMuted` and `primary` of the same palette the app draws with. An unknown skin or mode
resolves to the whole of Cyanotype light, as the app's own fallback does (R251).

**Evidence:** `ThemeTokens.widget(ThemeTokens.resolve(skin, mode))` (`ui/theme/ThemeTokens.kt`).

**Acceptance:** `WidgetDataPathTest` passes `theSettingsSkinIsWhatTheWidgetsWear()`, and
`WidgetSummaryTest` passes `everyPaletteGivesItsWidgetTokens()` and `defaultIsCyanotypeLight()`.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R177 · Default widget theme

**Rule:** `decodeTheme()` parses the stored theme into a `WidgetTheme`; if any colour is missing
or unreadable it falls back to the whole default, never a mix. The default is
`DEFAULT_WIDGET_THEME = ThemeTokens.widget(ThemeTokens.DEFAULT)`, Cyanotype light, with the
colours below, which is also what a widget shows before the app has run.

**Values:**

| Token | Colour |
|---|---|
| `bg` | `#E9F1F7` |
| `text` | `#0B1A26` |
| `textMuted` | `#3B5364` |
| `primary` | `#0A5188` |

**Acceptance:** `WidgetSummaryTest` passes `defaultIsCyanotypeLight()` and
`anUnreadableColourFallsBackToTheWholeDefault()`, and `ThemeTokensTest` passes
`defaultWidgetIsCyanotypeLight()`.

**Since:** 2026-10-21 · unrecorded · migrated

### D-R178 · Widget contrast

**Rule:** All three cards sit on `bg`, where text, muted and accent all clear 7:1 in all ten
palettes (R245).

**Acceptance:** `ThemeTokensTest` passes `widgetTokens()`.

**Since:** 2026-12-12 · builder · migrated

### D-R179 · Day and night colours

**Rule:** Every widget colour passes the same value for day and night (`fixedColor()`).

**Why:** The app's own mode, not the system's, decides Light or OLED (R244).

**Acceptance:** With the app in Light and the system in dark mode, a placed widget draws the app's
Light colours.

**Since:** 2026-12-12 · builder · migrated

### D-R180 · Widgets read the store as Glance state

**Rule:** The widgets read the widget store, but not by calling it from `provideGlance()`: they
declare `FriendSummaryStateDefinition` (`widget/FriendSummaryState.kt`) as their Glance state, a
read-only `DataStore` whose every read is a fresh parse of the prefs, and take the list from
`currentState()` inside the content lambda. The theme is part of that state with the summaries
(`WidgetState`), so a theme change alone recomposes a live widget.

**Why:** A Glance widget composes inside a session that stays alive for 45 seconds after its last
event, and an update to a live session does not re-run `provideGlance()`: it re-reads the state
definition and recomposes whatever observed it. As Glance state, an update re-reads and
recomposes whether or not a session is live.

**Acceptance:** With a widget placed, two pushes less than 45 seconds apart each repaint it with
their own summary.

**Not:** Reading the summaries in `provideGlance()`: they observed nothing, so a push inside that
window repainted nothing and every push landed one behind.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R181 · Glance state file

**Rule:** The state definition's `getLocation()` points at a dummy file that nothing reads or
writes, never at the real prefs file.

**Why:** The state definition also names the file Glance keeps for it, and Glance deletes that
file whenever any widget instance is removed, so removing one widget from the home screen would
otherwise wipe the summary the others draw from.

**Acceptance:** With two widgets placed, removing one leaves the other showing its friends.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R182 · When the widgets are pushed

**Rule:** The app pushes the widgets on each event below. Other settings saves do not push, and
a read-only session pushes nothing (R66).

**Values:**

| Event | Push |
|---|---|
| a friend save without `skipSync` | after the save |
| a friend deleted | after the delete |
| a tag deleted that a friend wore | after the delete |
| the cold-start load | after the load |
| pull-to-refresh | after the reload |
| folder adoption | after the adoption (R95) |
| a conflict scan that touched a friend | after the scan (R105) |
| a backup or contacts import | after the import (R80 for a backup) |
| a change of the (skin, mode) pair | from `pushOnThemeChange()` |
| every resume | after `container.started`, with the reminders (R20) |
| a widget session starting on a summary from another local day | from `refreshIfStale()` (R183) |

**Evidence:** `Records.saveSettings` has no effects, so `pushOnThemeChange()` (`WidgetPusher.kt`, started by `AppContainer.started`) watches `store.revision` and pushes when the (skin, mode) pair changes. `MainActivity.onResume` awaits `container.started`, then reschedules the reminders and pushes the widgets. The deletes push from `deleteFriend()` (`Records.kt:151`) and `deleteTag()` (`Records.kt:180`).

**Acceptance:** `WidgetDataPathTest` passes `aFriendSavePushesSummaryThemeAndDay()` and
`aSkinOrModeChangePushesOtherSettingsDoNot()`; `MissingFolderTest` passes
`aPresentFolderLoadsAsBefore()`; `HomeScreenTest` passes `pullToRefreshReadsTheFolderAgain()`;
`StorageTest` passes `widgetsAndRemindersWaitForAPickEvenOneThatFails()`; `BackupAndRecordsTest`
passes `importWritesFirstThenPrunesWhatTheBackupLacked()`; `SheetsUiTest` passes
`contactsImportSelectsUnderTheSearchAndImportsTheChosen()`.

**Since:** 2026-12-12 · builder · migrated

### D-R183 · Day-change refresh

**Rule:** Each widget's `provideGlance()` calls `refreshIfStale()`, and a summary pushed on
another local day (`pushed_day`) is rebuilt from the records once `container.started` is done,
unless the session is read-only (R66). `provideGlance()` runs whenever a widget session starts:
a placement, a launcher reload, and the three-hourly `APPWIDGET_UPDATE` (`updatePeriodMillis`),
so a stale code ("9d" staying "9d") lasts at most about three hours past midnight without the app
being opened.

**Why:** Because the widget stores a formatted string rather than a date, the label goes stale at
midnight.

**Evidence:** `refreshIfStale()`, `WidgetPusher.kt:68-75`. Every resume pushes too (R182).

**Acceptance:** `WidgetSummaryTest` passes `summaryFromAnotherDayIsStale()`; a widget whose summary
was pushed the day before shows codes for the new day once its session next starts.

**Since:** 2026-12-12 · builder · migrated

### D-R184 · Updating the three widgets

**Rule:** `updateAllWidgets()` gives each widget its own `try`. The pusher launches it on
`AppContainer.appScope`, the process-long scope.

**Why:** A single `try` around all three would let the first throw (most often "this widget isn't
placed") skip the others.

**Acceptance:** With only Thinking of placed, a push repaints it.

**Since:** 2026-10-21 · unrecorded · migrated

### D-R185 · Spotlight and Top 3 pick

**Rule:** `topByWeight(friends, count)` (`WidgetData.kt`) drops paused friends, sorts by weight
descending and takes `count`. Spotlight and Top 3 both use it, so Top 3 is a superset of
Spotlight.

**Acceptance:** `WidgetSummaryTest` passes `topByWeightDropsPausedAndSortsDescending()`.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R186 · Thinking-of pick

**Rule:** `weightedRandom(friends, rng)` (`WidgetData.kt`) drops paused friends, weights each
`0.15 + max(0.0, weight)` and rolls once against the running sum.

**Why:** The 0.15 floor is what makes it a dice roll rather than a ranking: without it a
just-contacted friend would be unreachable.

**Acceptance:** `WidgetSummaryTest` passes `weightedRandomKeepsEveryoneReachable()` and
`weightedRandomIsNullWhenEveryoneIsPaused()`.

**Not:** Always picking the most overdue: it would duplicate Spotlight and turn the widget back
into a nag.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R187 · Thinking-of seed

**Rule:** `RandomWidget` seeds the roll from the friends, so the pick is stable until the summary
changes. The theme is left out of the seed, so changing skin does not pick someone new.

**Why:** Each Responsive size bucket composes separately.

**Acceptance:** `WidgetSummaryTest` passes `seededRollIsStablePerSummary()`.

**Not:** An unseeded roll: it showed a different friend per bucket and re-rolled on every
recomposition.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R188 · Responsive size buckets

**Rule:** Each widget composes discrete size buckets off `LocalSize.current` under
`SizeMode.Responsive`, which hands the launcher every variant up front so it picks the largest
that fits. Each provider declares a resize floor (R189) and a matching small bucket, kept although
the test phone's launcher never offers that size (R306): for Spotlight and Thinking of the name
alone (R194), for Top 3 the compact layout with the per-row codes dropped (R195).

**Why:** Glance has no `autoSizeTextType`: `Text` takes a fixed `fontSize`. The small buckets and
their floors are right on launchers that honour them and cost nothing on the test phone.

**Evidence:** The floors at `widget_spotlight_info.xml:10`, `widget_random_info.xml:6` and `widget_topthree_info.xml:6`; the buckets at `SpotlightWidget.kt:45`, `RandomWidget.kt:17` and `TopThreeWidget.kt:45`.

**Acceptance:** `WidgetLayoutTest` composes each widget in each of its buckets and passes,
including `smallCardTinyIsTheNameAlone()` and `topThreeCompactDropsTheCodes()`;
`WidgetResourcesTest` passes `spotlightProvider()`, `randomProvider()`, `topThreeProvider()` and
`layoutBucketsMatchTheProviders()`.

**Not:** The default `SizeMode.Single`: it composes once and lets the launcher stretch the result,
which clips instead of adapting.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R189 · Provider sizes

**Rule:** Each widget's provider XML and size buckets are as below, and all three set
`updatePeriodMillis="10800000"` (three hours). The period is a backstop: the real refresh is the
push (R182), and the periodic update also triggers the day-change refresh (R183).

**Values:**

| Widget | Provider | `minWidth` | `minHeight` | `minResizeHeight` | `targetCellWidth` × `targetCellHeight` | Buckets |
|---|---|---|---|---|---|---|
| Spotlight | `widget_spotlight_info.xml` | 110dp | 68dp | 40dp | 2 × 1 | `SMALL_CARD_TINY = DpSize(110.dp, 40.dp)`, `SMALL_CARD_REGULAR = DpSize(110.dp, 68.dp)` (`WidgetData.kt`) |
| Thinking of | `widget_random_info.xml` | 110dp | 68dp | 40dp | 2 × 1 | the same two as Spotlight |
| Top 3 | `widget_topthree_info.xml` | 180dp | 120dp | 32dp (R196) | 3 × 2 | `COMPACT = DpSize(180.dp, 90.dp)`, `REGULAR = DpSize(180.dp, 120.dp)` |

**Acceptance:** `WidgetResourcesTest` passes `spotlightProvider()`, `randomProvider()`,
`topThreeProvider()` and `layoutBucketsMatchTheProviders()`.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R190 · Font-scale headroom

**Rule:** The declared `minHeight`s carry headroom over what the type needs at 1×: 68 dp for a
layout that fits in 40 dp. Raising `minHeight` only affects new placements and the resize floor.

**Why:** `sp` scales with the system font size while the `dp` box does not.

**Acceptance:** `WidgetResourcesTest` passes `spotlightProvider()` and `randomProvider()`, which
hold `minHeight` at 68dp.

**Since:** 2026-09-01 · unrecorded · migrated

### D-R191 · Card background

**Rule:** The card is one white `<shape>`, `widget_card_bg.xml`, tinted to `bg` with
`background(…, colorFilter = ColorFilter.tint(…))`. The `.cornerRadius(16.dp)` calls stay for
child clipping on 31+.

**Why:** Glance's `cornerRadius()` compiles to an API 31+ call that silently does nothing at this
app's `minSdk 30`; a plain `<shape>` rounds on every level.

**Acceptance:** On the Android 11 test phone a placed widget's corners are rounded.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R192 · Widget labels

**Rule:** Labels are 12 sp at the smallest, with the wording below.

**Values:**

| Widget | Label |
|---|---|
| Spotlight | "Maybe say hi to" |
| Thinking of | "Thinking of" |
| Top 3, its header | "Maybe say hi" |

**Acceptance:** `WidgetLayoutTest` passes `smallCardRegularHasLabelNameAndTick()` and
`topThreeRegularShowsNamesAndCodes()`.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R193 · Empty widget wording

**Rule:** With no one to name, a widget says why (`emptyLabel()`), as below.

**Values:**

| Case | Says |
|---|---|
| no friend | "Add someone to think of" |
| no friend, in a tiny card | "Add someone" |
| every friend paused | "Everyone's paused" |

**Acceptance:** `WidgetSummaryTest` passes `emptyLabelsSayWhy()`, and `WidgetLayoutTest` passes
`smallCardSaysWhyWhenNobodyIsNamed()`, `smallCardEveryonePaused()` and `topThreeEmpty()`.

**Not:** "All caught up", which it used to say when everyone was paused: there is nothing to be
caught up on.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R194 · Small card layouts

**Rule:** Spotlight and Thinking of share one card layout (`SmallFriendCard()`,
`SpotlightWidget.kt`), drawn per bucket as below. Below REGULAR's height the label line goes, the
name drops to 14 sp and the padding to 8 dp: 16.8 + 16 = 33 dp inside the 40 dp cell.

**Why:** The label used to share the line with the tick and wrapped on a narrow card ("Thinking /
of"), hence its own line.

**Values:**

| Bucket | Label line | Name | Log tick |
|---|---|---|---|
| REGULAR | 12 sp, on a line of its own | 16 sp bold, capped at two lines, beside the tick | yes (R197) |
| TINY | none | 14 sp | none |

**Acceptance:** `WidgetLayoutTest` passes `smallCardRegularHasLabelNameAndTick()` and
`smallCardTinyIsTheNameAlone()`.

**Not:** The label on the tick's line: it wrapped on a narrow card.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R195 · Top 3 compact layout

**Rule:** Top 3's compact branch drops the per-row code and tightens row spacing from 6 dp to 2 dp,
needing 89 dp. That budget holds because every name is one line (`maxLines = 1`).

**Why:** On the Pixel launcher at one row (about 103 dp) a name that wrapped pushed the third row
out.

**Evidence:** Its layout is covered by a Glance unit test (`WidgetLayoutTest`), but on a device it has only been reached on the emulator's launcher.

**Acceptance:** `WidgetLayoutTest` passes `topThreeCompactDropsTheCodes()` and
`topThreeNamesStayOnOneLine()`.

**Since:** 2026-10-21 · unrecorded · migrated

### A-R196 · Top 3 resize floor

**Rule:** Top 3's 32 dp floor is a guess at the test phone's launcher cell threshold. If one cell
there is shorter than 89 dp, the compact layout clips and needs a third bucket designed against
the real height. None of the small buckets (R188) has been seen rendering on the test phone, and
Top 3's compact layout has been reached only on the emulator's Pixel launcher.

**Evidence:** `TopThreeWidget.kt:41-44`. Not checked: Top 3's compact layout on the test phone (R195); any small bucket on the test phone, whose launcher cannot show one; R306 records what that launcher offers.

**Since:** 2026-12-12 · builder · migrated

### D-R197 · Log tick

**Rule:** In REGULAR the small card shows the name beside a tick 48 dp wide (`LogTick()`;
content description "Log a reach-out with <name>"), and tapping the tick logs a reach-out without
opening the app (R198). TINY and Top 3's rows have no tick.

**Why:** TINY is 40 dp tall and Top 3's rows are about 18 dp, and a target that small is worse
than none.

**Acceptance:** `WidgetLayoutTest` passes `smallCardRegularHasLabelNameAndTick()` and
`smallCardTinyIsTheNameAlone()`.

**Since:** 2026-10-15 · unrecorded · migrated

### D-R198 · Logging from the tick

**Rule:** The tap runs `LogReachOutAction` (`widget/LogReachOutAction.kt`), a Glance
`ActionCallback`, in the app's own process, which writes the reach-out itself straight to the
friend's record through the same `Records` the app uses (`WidgetTick.log()`), in the steps below.
Only the wait in step 3 is capped; once the save
starts, it finishes.

**Why:** The native app ships as a fresh install, so there is no queue for the app to drain.

**Values:**

| Step | What it does | So that |
|---|---|---|
| 1 | stamps the tap time first (`Instant.now()`, written in `isoTimestamp()`'s `toISOString()` shape) | a tap made while the folder loads is still the tap's time |
| 2 | repaints the widget at once: that friend's summary becomes `today`, weight 0 (`markTappedToday()`) | a tap in a cold process does not sit for seconds with nothing shown |
| 3 | on the main thread, awaits `container.started`, the cold-start load (R19), which a widget tap in a cold process starts, for at most 45 s | |
| 4 | ends in the first case of R199 that applies | |

**Evidence:** `LogReachOutAction` (`LogReachOutAction.kt:101`); `WidgetTick` (`LogReachOutAction.kt:48`).

**Acceptance:** `WidgetDataPathTest` passes `theTickWritesTheReachOutToTheFolder()`, `theTickWaitsForTheColdStartLoad()`,
`aLoadThatNeverEndsTimesOutWithoutWriting()`, `markTodayRepaintsOneFriend()` and
`theTapRepaintsAtOnceAndAFailureRestores()`.

**Not:** A queue for the app to drain: the web build's `pending_logs` queue, `takePendingLogs` and
the "Logged N reach-outs from the widget" toast are gone, with `SyncSession.start()`'s drain hook.

**Since:** 2026-12-12 · builder · migrated

### D-R199 · Tick outcomes

**Rule:** A tick ends in the first case below that applies, or as the last row says if it throws.
If the tap is not saved (the first three rows) or the tick throws, the old summary is put back,
unless a real push has replaced the marked one since. There is no undo for a widget reach-out:
the tap already happened.

**Why:** The 60 s window catches a second tap made while the first waited for the load. The write
is flushed before returning since the process may end then.

**Values:**

| Case | Written | Toast | Widgets |
|---|---|---|---|
| the 45 s wait for the load ran out | nothing | "Couldn’t save — try again from the app" | old summary put back |
| the session is read-only (R66) | nothing | "Couldn’t save — open forgetmenot to check the sync folder" | old summary put back |
| the id is unknown or archived | nothing | — | old summary put back, then pushed again, so a stale name goes away |
| the friend's latest reach-out is within 60 s of this tap (`WidgetTick.DUPLICATE_WINDOW`) | nothing: it is the same reach-out again | "Already logged — nice." | — |
| otherwise | `addContact` and `records.saveFriend`, flushed to the folder before returning | "Logged — nice." | the save pushes them (that friend reads `today`, weight 0) and reschedules the reminders, as a Log from the app does |
| the tick throws, at any step | whatever was saved before the throw; the error is logged | "Couldn’t save — try again from the app" | old summary put back |

**Evidence:** The throw ends as the timeout does in `onAction()` (`LogReachOutAction.kt:113-116`, `LogReachOutAction.kt:126`).

**Acceptance:** `WidgetDataPathTest` passes `theTickWritesTheReachOutToTheFolder()`,
`theTickWritesNothingInAReadOnlySession()`, `theTickIgnoresUnknownAndArchivedIds()`,
`aSecondTapWithinAMinuteIsNotLoggedAgain()`, `aLoadThatNeverEndsTimesOutWithoutWriting()` and
`aRestoreNeverClobbersANewerPush()`.

**Since:** 2026-12-12 · builder · migrated

### D-R200 · Tick friend id

**Rule:** The friend's id travels to `LogReachOutAction` as a `String` through
`ActionParameters`.

**Why:** A `Float` does not survive Glance's Bundle exactly.

**Acceptance:** `WidgetLayoutTest` passes `smallCardRegularHasLabelNameAndTick()`, whose tick
carries the id as a string.

**Not:** A `Float` id: it does not come through the Bundle exactly.

**Since:** 2026-09-13 · unrecorded · migrated

### D-R201 · Initial layout

**Rule:** All three providers set
`android:initialLayout="@layout/glance_default_loading_layout"`, the placeholder shipped with
`glance-appwidget` (`widget_spotlight_info.xml` says why).

**Why:** Glance composes asynchronously, and without an `initialLayout` the launcher inflates
resource 0, throws `Resources$NotFoundException` and leaves the widget blank until composition
finishes, on every host reload, not just first placement.

**Acceptance:** `WidgetResourcesTest` passes `spotlightProvider()`, `randomProvider()` and
`topThreeProvider()`, which check `initialLayout`.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R202 · Picker previews

**Rule:** Each provider declares `android:previewImage`, backed by `widget_preview_spotlight.png`
/ `_topthree.png` / `_random.png` (`res/drawable-*/widget_preview_*.png`) at all five densities,
drawn by `tools/widget-previews.py` (R13) from the same numbers the widgets use (`SmallFriendCard`,
`TopThreeContent`, `DEFAULT_WIDGET_THEME`), as below: the widgets' wording in Cyanotype light, the
skin a fresh install starts on. They are static images, drawn once, so the picker shows Cyanotype
light whatever skin the app is in; a placed widget switches to the app's skin at once (R176). The
script, which needs Pillow and draws in the device's Roboto (pulled from a device or emulator with
`adb pull /system/fonts/Roboto-*.ttf`, since Windows has none), is not part of any Gradle task and
is rerun by hand when the wording, a size or the default colours change.

**Values:**

| Numbers | From |
|---|---|
| the card and tick sizes | `SpotlightWidget.kt` |
| the list | `TopThreeWidget.kt` |
| the default widget theme | `WidgetData.kt` |

**Evidence:** `tools/widget-previews.py` draws them (`tools/widget-previews.py:1-5`); what it needs (`tools/widget-previews.py:7-22`). R13 lists the images among the committed tool-drawn inputs.

**Acceptance:** `WidgetResourcesTest` passes `spotlightProvider()`, `randomProvider()` and
`topThreeProvider()`, which check each preview at five densities, and no Gradle task runs
`tools/widget-previews.py`.

**Not:** A Gradle task that draws them: the build has no font to draw with, and the PNGs change
rarely.

**Since:** 2026-10-16 · unrecorded · migrated

## 6. Platform integrations: what the app asks of Android

### D-R203 · Platform interfaces

**Rule:** There is no bridge layer: every platform service the app uses is called directly from
Kotlin, and each one sits behind a small interface, below, whose default does nothing. A screen
built before its integration existed, or a JVM test standing in for Android, simply offers less
instead of failing.

**Values:**

| Interface | Serves |
|---|---|
| `FolderFs` | the sync folder |
| `AddIntegrations` | the add screen |
| `DetailIntegrations` | the detail screen |
| `SettingsPlatform` | the reminder rows in Settings |

**Evidence:** `FolderFs` (`FolderFs.kt:44`); `AddIntegrations` (`AddIntegrations.kt:16`); `DetailIntegrations` (`DetailIntegrations.kt:13`); `SettingsPlatform` (`SettingsPlatform.kt:23`).

**Acceptance:** `DetailScreenTest` passes `integrationsRowIsHiddenByDefault()`: under the default
`NoDetailIntegrations` the detail screen shows no integrations row and does not fail.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R204 · Real integrations

**Rule:** The real implementations are built once per process or per activity. `MainActivity`
constructs one `DeviceIntegrations` and provides it to both the add and the detail screen through
composition locals, over an `ActivityResultsBridge` that is created as a field initialiser.

**Why:** `registerForActivityResult` may only be called while the activity is being created.

**Evidence:** `MainActivity` constructs one `DeviceIntegrations` (`MainActivity.kt:82`); the bridge is created as a field initialiser at `MainActivity.kt:45`.

**Acceptance:** `MainActivity` constructs one `DeviceIntegrations`, provides it to both screens,
and creates its `ActivityResultsBridge` in a field initialiser rather than in a method.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R205 · Platform services used

**Rule:** Each need below is met by the platform API its row names, in the code its row names.

**Values:**

| What the app needs | Platform API | Where |
|---|---|---|
| A folder a sync app also sees | Storage Access Framework, `ACTION_OPEN_DOCUMENT_TREE` + `DocumentsContract` | `data/SafFolder.kt`; R82, R83 and R207 |
| Home-screen widgets | Glance `GlanceAppWidget` + `AppWidgetProvider` receivers, SharedPreferences | `widget/`; R167 |
| Reminders at a set time | `AlarmManager` exact / inexact alarms, `NotificationManager`, boot broadcasts | `reminders/`; R125 and R141 |
| Message a friend | `ACTION_VIEW` on an `sms:` / `mailto:` / `https://wa.me/…` link | `integrations/MessageLinks.kt`, `integrations/ShareIntents.kt` |
| Plan something | `ACTION_INSERT` on `CalendarContract.Events`, else an `.ics` through `ACTION_SEND` + FileProvider | `DeviceIntegrations.plan()`, `integrations/ShareIntents.kt` |
| Share a friend card | `ACTION_SEND` `text/plain` in a chooser | `DeviceIntegrations.share()`, `integrations/ShareIntents.kt` |
| Import from contacts | `ContactsContract`, `ActivityResultContracts.PickContact`, `READ_CONTACTS` | `integrations/ContactsSource.kt`, `integrations/ContactRows.kt` |
| An avatar photo | System Photo Picker, `ActivityResultContracts.PickVisualMedia` | `integrations/DeviceBridge.kt`, `integrations/Avatars.kt` |

**Acceptance:** Each row's API is what the code in its "Where" column calls for that need.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R206 · Failure reporting

**Rule:** A failure carries a code where the caller branches on it, and a toast everywhere else,
as below. `readFileStrict()` treats only `NOT_FOUND` and `NO_FOLDER_SELECTED` as absent and
rethrows everything else; that test is what separates "absent" from "failed" (R64).

**Values:**

| Caller | A failure | Why |
|---|---|---|
| The sync folder | throws `FolderException` with one of the `FolderError` codes | its callers branch on the code |
| The device integrations | toasts its own failure and returns null or false | no caller branches, so the screen has nothing to apply |

**Evidence:** `FolderException` with one of the `FolderError` codes (`FolderFs.kt:11-27`); `readFileStrict()` (`CachedStore.kt:314`); the device integrations' toast and null or false return (`DeviceIntegrations.kt:22-27`).

**Acceptance:** `StorageTest` passes `readFileStrictOnlyNotFoundAndNoFolderSelectedAreAbsent()`, and
`DeviceIntegrationsTest` passes `anUnreadablePhotoIsToasted()`, `aFailedBulkReadIsToasted()`,
`messageWithNoAppToTakeItIsToasted()` and `planWithNothingToTakeItIsToasted()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R207 · Sync folder methods

**Rule:** `SafFolder` is the whole surface for the sync folder: the Storage Access Framework tree
the user picked, with named-file read, write, delete and list scoped to it through the methods
below, behind the `FolderFs` interface. No storage permission is involved, and none appears in the
manifest: the system picker is what grants access. Every method blocks, and `CachedStore` runs
them one at a time on a one-thread view of `Dispatchers.IO` (R56).

**Why:** Granting through the system picker is what makes an arbitrary user-chosen folder
workable.

**Values:**

| Method | Arguments | Returns | Throws | Called from |
|---|---|---|---|---|
| `status()` | none | `FolderStatus(granted, name)` | nothing — always answers | `fsStatus()` |
| `writeFile()` | `path` (`/`-separated, relative to the root), `data` (written UTF-8) | nothing | `NO_FOLDER_SELECTED`, `FOLDER_UNAVAILABLE`, `MISSING_PATH`, `WRITE_FAILED` | `CachedStore` |
| `readFile()` | `path` | the text | `NO_FOLDER_SELECTED`, `FOLDER_UNAVAILABLE`, `MISSING_PATH`, `NOT_FOUND`, `READ_FAILED` | `readFileStrict()`, `readFileJson()` |
| `readFiles()` | `paths` | `Map<path, text>` — absent and unreadable paths are omitted, not reported | `NO_FOLDER_SELECTED`, `FOLDER_UNAVAILABLE` | `fsReadMany()` |
| `deleteFile()` | `path` | nothing | `NO_FOLDER_SELECTED`, `FOLDER_UNAVAILABLE` | `CachedStore` |
| `readdir()` | `path` (default `""`, the root) | bare names | `NO_FOLDER_SELECTED`, `FOLDER_UNAVAILABLE` | `fsReaddir()`, `listRecordIds()` |

**Evidence:** The tree and its methods (`SafFolder.kt:14-27`); `SafFolder` (`SafFolder.kt:27`); the `FolderFs` interface (`FolderFs.kt:44`); R82 covers the picker, `pickContract()` (`SafFolder.kt:42`), R83 the lasting grant, `takeGrant()` (`SafFolder.kt:79`), and R86 why the grant is re-derived on every call, `currentRoot()` (`SafFolder.kt:54`). The callers: `fsStatus()` (`CachedStore.kt:239`); `readFileStrict()` (`CachedStore.kt:314`), `readFileJson()` (`CachedStore.kt:306`); `fsReadMany()` (`CachedStore.kt:242`); `fsReaddir()` (`CachedStore.kt:238`), `listRecordIds()` (`CachedStore.kt:323`). The one-thread view of `Dispatchers.IO` (`CachedStore.kt:33-40`).

**Acceptance:** `SafFolderGrantTest` passes `nothingStoredMeansNoFolder()` and
`aStoredUriWhoseGrantIsGoneMeansNoFolder()`; `ReleaseManifestTest` passes
`noInternetAndNoPermissionNobodyKnowsAbout()`, whose list of the release app's permissions holds
no storage permission; the rest of the table is checked on a device, since the JVM tests drive
`FakeFolder` and `FileFolder` under the same contract, not `SafFolder` (R323).

**Since:** 2026-12-12 · builder · migrated

### D-R208 · Name lookup in a directory

**Rule:** Every lookup by name goes through `children()`, one `DocumentsContract` query that
returns a name-to-URI map of the directory. On a duplicate name the first match wins, as
`findFile()` did, and a directory that cannot be listed reads as empty.

**Why:** `DocumentFile` has no lookup by name: `findFile()` lists the whole directory, and
`listFiles()` plus `.name` costs a provider query per child.

**Evidence:** `children()` (`SafFolder.kt:131`).

**Acceptance:** Every lookup by name in `SafFolder.kt` goes through `children()`, and none calls
`findFile()` or `listFiles()`; no JVM test exercises `SafFolder`
(R323).

**Not:** `findFile()`, or `listFiles()` with `.name`, for each lookup: a full listing, or a
provider query per child, every time.

**Since:** 2026-10-10 · unrecorded · migrated

### D-R209 · Batch reads

**Rule:** `readFile()` still lists the directory on every call, so reading N records one at a time
is N listings; `readFiles()` lists each directory once and answers the whole batch from it.

**Evidence:** `readFiles()` (`SafFolder.kt:262`). Measured on an Android 14 test phone against the web build, whose folder code used the same listing: a 201-friend folder with 40 avatars cold-started on 4 single reads and 4 batches where one call per record would have been 241, taking about 0.57 s at 20 friends and 6.4 s at 201. That is near enough linear at ~30 ms a record, so the remaining cost is the per-file `openInputStream`. At a few dozen friends the load is a fraction of a second. Not checked: the timings were not re-measured on the native build (appendix A.3).

**Acceptance:** A cold start reads the indexed records through `readFiles()` batches, not one
`readFile()` per record; no JVM test exercises `SafFolder`
(R323).

**Not:** Fewer, larger files to get below the per-file `openInputStream` cost: they are the one
thing the per-record layout exists to avoid.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R210 · Listing lifetime

**Rule:** The listing is call-scoped: built and dropped within one `readFiles()` call.

**Why:** The folder is written by another app while forgetmenot runs, and a longer-lived listing
would be a window for reading a directory that has since changed, the risk `currentRoot()`
refuses by re-deriving the grant on every call.

**Acceptance:** No listing outlives the `readFiles()` call that built it; `SafFolder` keeps none
between calls.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R211 · Mime type of a written file

**Rule:** `writeFile()` derives the mime type from the file's extension, as below.

**Why:** A SAF provider names a created file from the `(mimeType, displayName)` pair: AOSP's
`FileUtils.splitFileName` keeps the name only when its extension already maps to the mime passed,
and otherwise appends the mime's own extension. A provider that renamed `<id>.json` that way would
make every later lookup miss and every save create another file, silently; these two mime types
keep both on the exact-match path.

**Values:**

| Extension | Mime type |
|---|---|
| `.json` | `application/json` |
| any other, `.b64` included (it has no registered type) | octet-stream |

**Evidence:** `mimeFor()` (`SafFolder.kt:118`). On `ExternalStorageProvider` names landed as given under a generic mime too, so this is hardening rather than a fix for something observed.

**Acceptance:** `mimeFor()` gives `application/json` for a `.json` name and octet-stream for any
other, `.b64` included.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R212 · Atomic replace

**Rule:** `writeFile()` never truncates a file in place: it writes through a `.tmp` and a `.bak`
sibling, as each case below says. Every rename is checked to have landed on exactly the name asked
for, since a provider that finds the name taken picks `<name> (1)`.

**Why:** A sync app or a killed process never sees a truncated record (R312).

**Values:**

| Case | What `writeFile()` does |
|---|---|
| An existing file | writes `<name>.tmp`, renames the old file to `<name>.bak`, renames the `.tmp` into place and deletes the `.bak` |
| The second rename fails | puts the `.bak` back and throws `WRITE_FAILED` |
| A new file | writes `<name>.tmp`, then renames it |
| A provider that cannot rename at all | falls back to truncate-and-write |

**Evidence:** `replaceAtomically()` (`SafFolder.kt:190`); `rename()` (`SafFolder.kt:169`).

**Acceptance:** On a device, an overwritten record leaves only `<name>` in its directory, and a
second rename that fails leaves the old file in place and throws `WRITE_FAILED`; no JVM test
exercises `SafFolder` (R323).

**Since:** 2026-10-12 · unrecorded · migrated

### D-R213 · Recovery of an interrupted replace

**Rule:** Recovery is in the listing: `children()` calls `recoverInterrupted()`, which renames a
`<name>.bak` with no `<name>` beside it back into place, so every read, list and write sees the old
complete copy after a crash between the two renames. That is safe only because `CachedStore` runs
the folder's calls one at a time (R56), so no write of this app is ever mid-swap when a listing
runs. `deleteFile()` removes `<name>.tmp` and `<name>.bak` as well.

**Why:** Left behind by a delete, a stray `.bak` would bring a deleted record back.

**Evidence:** `recoverInterrupted()` (`SafFolder.kt:154`); the one-at-a-time premise, stated at `SafFolder.kt:24-25`; the delete of both siblings at `SafFolder.kt:287-291`. Verified on the Android 11 test phone by planting each crash state by hand (appendix A.3).

**Acceptance:** On a device, each crash state planted by hand (a lone `.bak`; `.tmp` and `.bak`
beside a live file; a `.bak` beside a file being deleted; a `.bak` seen only by `readdir`) reads
back as the old complete copy, and a deleted record does not come back; no JVM test exercises
`SafFolder` (R323).

**Since:** 2026-12-12 · builder · migrated

### D-R214 · Missing directories and files

**Rule:** The folder methods treat a missing path with three deliberate asymmetries, one per row
below.

**Why:** With `readdir()` answering an empty list, a first run with no `friends/` yet is not an
error path.

**Values:**

| Method | When the path is missing |
|---|---|
| `writeFile()` | creates the missing intermediate directories; the read, delete and list methods do not |
| `deleteFile()` | returns quietly when the file was already gone |
| `readdir()` | returns an empty list for a missing directory |

**Evidence:** `resolveDirs(..., create = true)`, `SafFolder.kt:233`; the quiet return of a delete at `SafFolder.kt:283`; the empty list for a missing directory at `SafFolder.kt:294-298`.

**Acceptance:** Writing `friends/<id>.json` into an empty folder creates `friends/`, deleting a
file that is already gone throws nothing, and listing a missing directory gives an empty list.

**Since:** 2026-10-22 · unrecorded · migrated

The widgets' own rules hold their side of the platform: the summary push and its prefs file (R174),
the summary shape (R172), the tick's write, its provisional repaint and its undo when the tap is
not saved (R198 and R199), and why the widget opens a friend through an explicit intent
(`friendIntent()`, `WidgetData.kt:163`) rather than an intent filter (R169).

### D-R215 · Reminder platform calls

**Rule:** Reminders use the platform APIs below, each through the code its row names.

**Values:**

| What | API | Where |
|---|---|---|
| Arm a reminder | `setExactAndAllowWhileIdle` when the exact-alarm grant allows it, else `setAndAllowWhileIdle` (R163) | `arm()` |
| Read the exact-alarm gate | `AlarmManager.canScheduleExactAlarms()`, granted below API 31 | `ExactAlarms` |
| Nightly rebuild | an inexact `setAndAllowWhileIdle` heartbeat (R143) | `armHeartbeat()` |
| Post a nudge | one `reminders` channel (R141), `NotificationCompat`, immutable `PendingIntent`s for the body and buttons | `ReminderNotifications.post()` |
| Fire, heartbeat and button presses | the unexported `ReminderReceiver` | `ReminderReceiver` |
| Reboot, update, exact-alarm grant | the exported `BootReceiver` | `BootReceiver` |
| Ask for notifications | `POST_NOTIFICATIONS` runtime dialog, API 33+ only | `canAskNotifications()` |
| Send the user to the exact-alarm toggle | `ACTION_REQUEST_SCHEDULE_EXACT_ALARM` for this package | `openExactAlarmSettings()` |
| Battery optimisation | `isIgnoringBatteryOptimizations()`; `ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` for this package | `batteryUnrestricted()`, `openBatterySettings()` |

**Evidence:** `arm()` (`ReminderScheduler.kt:132`); `ExactAlarms` (`ExactAlarms.kt:16`); `armHeartbeat()` (`ReminderScheduler.kt:122`); `ReminderNotifications.post()` (`ReminderNotifications.kt:26`); `ReminderReceiver` (`ReminderReceiver.kt:18`); `BootReceiver` (`BootReceiver.kt:23`); `canAskNotifications()` (`SettingsPlatform.kt:44`); `openExactAlarmSettings()` (`SettingsPlatform.kt:60`); `batteryUnrestricted()` (`SettingsPlatform.kt:51`), `openBatterySettings()` (`SettingsPlatform.kt:69`).

**Acceptance:** `ReminderSchedulerTest` passes
`aRebuildArmsOneExactAllowWhileIdleWakeupPerReminder()`,
`withoutTheExactGrantRemindersStillScheduleInexactly()` and
`aFiredAlarmPostsTheNudgeWithItsButtonsOnTheRemindersChannel()`.

**Since:** 2026-12-12 · builder · migrated

### D-R216 · Battery limits row

**Rule:** Beside the exact-alarm row (R160), Settings has a "Battery limits" row, which shows
`isIgnoringBatteryOptimizations()`; tapping it, after a sheet that says why ("Let reminders
through on time?"), opens what the row below says. Android's per-app dialog needs the declared
`REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` (R231).

**Why:** Battery optimisation is the other thing that holds a reminder back, and some phone makers
apply it hard. Play restricts `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` to a few kinds of app; this
one is sideloaded (R302), so the one-tap route wins.

**Values:**

| Case | The tap opens |
|---|---|
| The app is not exempt | Android's own per-app "let it run in the background?" dialog: `ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` with a `package:` URI |
| An OEM build has no such dialog | the system's battery-optimisation list, where the user exempts the app |
| The app is already exempt | that list straight away: Android's dialog closes at once for it, and the list is where the exemption can be undone |

**Evidence:** `SettingsPlatform.kt:66-72`.

**Acceptance:** `SettingsScreenTest` passes `statusRowsOpenWhereTheyAreFixed()`,
`aSystemScreenIsExplainedFirstAndCancelOpensNothing()` and
`aGrantedStatusOpensItsScreenWithoutAsking()`; which screen opens in each row's case is checked on
a device, since those tests stand in for `SettingsPlatform`.

**Since:** 2026-12-12 · builder · migrated

### D-R217 · Exact-alarm settings hand-off

**Rule:** Opening the exact-alarm screen returns at once, long before the user has toggled
anything; the grant lands by broadcast (R144) or on the next resume (R164). A failure to start
that screen is swallowed: R160. R158 covers the gate.

**Evidence:** `BootReceiver` turns the broadcast into a rebuild at `BootReceiver.kt:51`; the resume, `onResume()` (`MainActivity.kt:114`); the swallowed failure at `SettingsPlatform.kt:58-64`.

**Acceptance:** On a device, granting exact alarms on the system screen and coming back makes the
reminders exact without a restart, and on a build without that screen the row's tap does not
crash.

**Since:** 2026-12-12 · builder · migrated

### D-R218 · Share outcome

**Rule:** Both shares hand the work to another app through a chooser. `startActivity` returns as
soon as the chooser is started, not when the user picks a target or backs out; there is no result,
so the app cannot tell "shared" from "cancelled" and does not try.

**Acceptance:** No share path waits for, or reads, a result from the chooser.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R219 · Friend card share

**Rule:** A friend card is the vCard text from `buildVCard()`, sent as `ACTION_SEND` `text/plain`
inside `Intent.createChooser`, titled "Share <name>". A vCard pastes fine into contact apps; no
file is involved.

**Evidence:** `buildVCard()` (`Share.kt:21`); `textShareIntent()` (`ShareIntents.kt:27`); the title at `DeviceIntegrations.kt:130-136`.

**Acceptance:** `DeviceIntegrationsTest` passes `shareSendsTheVCardAsText()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R220 · Invite file share

**Rule:** An `.ics` invite is the fallback when no calendar app took the `ACTION_INSERT` intent
(R221). `writeShareFile()` writes the text into `cacheDir/shared/` (R12), cleared first so earlier
invites do not pile up, and returns a `content://` URI from the app's FileProvider (R236);
`fileShareIntent()` sends it as `EXTRA_STREAM` with `FLAG_GRANT_READ_URI_PERMISSION` and the URI
as `ClipData` too, so the chosen target can read that one file for this share only. The filename
goes through `File(filename).name`, so a `../` or leading `/` cannot escape the cache subfolder,
and `icsFileName()` has already reduced it to `time-with-<name>.ics`.

**Why:** Calendar apps generally add an event only from an attachment, not from `EXTRA_TEXT`.

**Evidence:** `writeShareFile()` (`ShareIntents.kt:37`); `File(filename).name` in `prepareShareFile()` (`ShareIntents.kt:41-43`); `icsFileName()` (`MessageLinks.kt:42`); `fileShareIntent()` (`ShareIntents.kt:47`).

**Acceptance:** `DeviceIntegrationsTest` passes `planWithoutACalendarSharesAnIcsFile()` and
`shareFolderIsClearedAndNamesCannotEscapeIt()`, and `MessageLinksTest` passes
`icsFileNameIsSanitisedThenFallsBack()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R221 · Plan something

**Rule:** "Plan something" builds a one-hour slot a week from today at 18:00 local and starts
`ACTION_INSERT` on `CalendarContract.Events.CONTENT_URI` with the title and both times as extras,
which opens the calendar app's own new-event screen, prefilled; the user saves or discards it
there. The app never writes the calendar provider, so no calendar permission is declared. `plan()`
falls through to the `.ics` share (R220) only on `ActivityNotFoundException`, and toasts "No
calendar app found on this device" only when that share could not start either.

**Evidence:** `planWindow()` (`MessageLinks.kt:31`); `calendarInsertIntent()` (`ShareIntents.kt:19`); `plan()` (`DeviceIntegrations.kt:111`).

**Acceptance:** `DeviceIntegrationsTest` passes `planOpensTheCalendarsNewEventScreen()`,
`planWithoutACalendarSharesAnIcsFile()` and `planWithNothingToTakeItIsToasted()`, and
`MessageLinksTest` passes `planIsNextWeekAtSixForAnHour()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R222 · Message link per channel

**Rule:** `channelUrl()` maps a channel to the link below, or to null when the friend lacks the
field. `messageUrl()` takes the friend's preferred channel, else SMS, else email.

**Values:**

| Channel | Link |
|---|---|
| `sms` | `sms:<phone>` |
| `whatsapp` | `https://wa.me/<digits>` |
| `telegram` | `https://t.me/+<digits>` |
| `signal` | `https://signal.me/#p/+<digits>` |
| `email` | `mailto:<email>` |

**Evidence:** `channelUrl()` (`MessageLinks.kt:11`); `messageUrl()` (`MessageLinks.kt:25`).

**Acceptance:** `MessageLinksTest` passes `everyChannelBuildsTheJsLink()`,
`aChannelWithoutItsFieldGivesNothing()` and `preferredThenSmsThenEmail()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R223 · Message hand-off

**Rule:** `message()` starts `ACTION_VIEW` on the link, so the messaging app, or a browser for the
`https` links, claims it; this app opens no connection (R11). It returns true only when something
took the link, which is what makes the detail screen ask "Talked to …?" on return; with no
address, or no app for the link, it toasts as below and returns false.

**Values:**

| Case | Toast |
|---|---|
| The friend has no address for the link | "Add a phone or email for <first name> to enable this" |
| No app on the phone takes the link | "No app on this phone can open that" |

**Evidence:** `message()` (`DeviceIntegrations.kt:100`); `viewIntent()` (`ShareIntents.kt:16`); `noAddressToast()` (`MessageLinks.kt:28`); the second toast at `DeviceIntegrations.kt:106`.

**Acceptance:** `DeviceIntegrationsTest` passes `messageOpensThePreferredChannel()`,
`messageWithoutPhoneOrEmailIsToasted()` and `messageWithNoAppToTakeItIsToasted()`, and
`DetailScreenTest` passes `messageThenReturnOffersToLogItOnceAndLogItLogsAText()` and
`messageThatOpensNothingIsNotAsked()`.

**Since:** 2026-12-12 · builder · migrated

### D-R224 · Contacts permission

**Rule:** Contacts are read only, and only with `READ_CONTACTS`. Both import paths (R225) ask for
it when it is used, and a refusal toasts "Contacts permission denied" and applies nothing.

**Evidence:** `ensureContactsPermission()` (`DeviceIntegrations.kt:90`).

**Acceptance:** `DeviceIntegrationsTest` passes `pickContactAsksForThePermissionAndMapsTheFields()`
and `deniedContactsPermissionIsToastedAndNothingIsRead()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R225 · Contact import paths

**Rule:** One contact comes from the contacts app's picker, then `readOne()` resolves the picked URI
to its contact id and reads that contact's rows; its photo, the high-resolution one when there is
one, goes through the same 128 px pipeline as a picked image (R229). Several at once come from
`readAll()`, one query on `ContactsContract.Data` for the name, phone, email and event mime types,
with an explicit projection, instead of one query per contact. A failed read after a single pick
says nothing and leaves the form as it was; a failed bulk read toasts "Could not read your
contacts".

**Evidence:** The picker (`ActivityResultContracts.PickContact`, `DeviceBridge.kt:50`); `readOne()` (`ContactsSource.kt:31`); `photo()` (`ContactsSource.kt:38-39`); the silent failure after a pick, `DeviceIntegrations.kt:57-74`; `readAll()` (`ContactsSource.kt:27`); `CONTACT_MIMES` (`ContactRows.kt:28`); the explicit projection at `ContactsSource.kt:22-24`.

**Acceptance:** `DeviceIntegrationsTest` passes `pickContactAsksForThePermissionAndMapsTheFields()`,
`aContactWithoutAPhotoKeepsNone()`, `aFailedPickedContactReadIsSilentAsInTheJs()`,
`readContactsMapsEveryContact()` and `aFailedBulkReadIsToasted()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R226 · Contact assembly

**Rule:** `assembleContacts()` turns the rows into one entry per contact, each field taken as its
row says.

**Values:**

| Field | Taken from |
|---|---|
| Name | the structured display name, else given + family, else the contact's display name |
| Phone | the primary phone, else the first |
| Email | the primary email, else the first |
| Birthday | the first birthday event that `parseContactBirthday()` can read (R227) |

**Evidence:** `assembleContacts()` (`ContactRows.kt:38`).

**Acceptance:** `ContactRowsTest` passes `oneEntryPerContactInProviderOrder()`,
`nameFallsBackToGivenFamilyThenTheContactName()`, `primaryPhoneAndEmailWinElseTheFirst()` and
`onlyBirthdayEventsCount()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R227 · Contact birthday formats

**Rule:** `parseContactBirthday()` accepts the forms below, each with an optional time after it,
and stores an unknown year as 1900.

**Values:**

| Form |
|---|
| `1990-03-05` |
| `--03-05` |
| `19900305` |
| `--0305` |

**Evidence:** `parseContactBirthday()` (`ContactRows.kt:61`).

**Acceptance:** `ContactRowsTest` passes `birthdayFormats()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R228 · Avatar photo source

**Rule:** `pickImage()` opens the system Photo Picker through
`ActivityResultContracts.PickVisualMedia` with `ImageOnly`. The picker grants access to the one
image picked, so no gallery or storage permission is declared.

**Evidence:** `pickImage()` (`DeviceBridge.kt:58`); `ActivityResultContracts.PickVisualMedia` with `ImageOnly` (`DeviceBridge.kt:59`).

**Acceptance:** `DeviceIntegrationsTest` passes `pickedPhotoBecomesAnAvatar()` and
`backingOutOfThePhotoPickerDoesNothing()`, and `ReleaseManifestTest` passes
`noInternetAndNoPermissionNobodyKnowsAbout()`, whose list holds no gallery or storage permission.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R229 · Avatar image processing

**Rule:** Avatars are produced locally only. A picked photo and a contact's photo both go through
`DecoderAvatarImages`, which decodes the image with `ImageDecoder`, applying the EXIF rotation
and decoding a large photo subsampled, so a 50 MP picture never sits in memory at full size.
`avatarDataUri()` then takes the centred square, scales it to `AVATAR_SIZE` and returns a JPEG as
a `data:` URI, with the values below; in memory the field is always that data URI.

**Why:** Contact photos can be full-size.

**Values:**

| Setting | Value |
|---|---|
| Crop | centre square, `AVATAR_SIZE` 128 px, so 128×128 |
| JPEG quality | 85 |
| Form | `data:image/jpeg;base64,…` |
| An unreadable image | toasts "Could not read that image" |

**Evidence:** `DecoderAvatarImages` (`Avatars.kt:44`); `sampleSizeFor()` (`Avatars.kt:24`); `avatarDataUri()` (`Avatars.kt:31`); `AVATAR_SIZE` (`Avatars.kt:14`); `pickPhoto()` (`DeviceIntegrations.kt:44`); `pickContact()`, `DeviceIntegrations.kt:57-65`. On disk the avatar is a sidecar file (R72).

**Acceptance:** `AvatarsTest` passes `centreCropTo128Jpeg()`, `portraitCropsTopAndBottom()`,
`sampleSizeKeepsTheShortSideAt128()` and `decoderReadsBytesAndSubsamples()`, and
`DeviceIntegrationsTest` passes `pickedPhotoBecomesAnAvatar()` and `anUnreadablePhotoIsToasted()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R230 · One system dialog at a time

**Rule:** One system dialog runs at a time: the bridge's three launchers share a mutex. A result
lost to process death leaves nothing waiting; the user just picks again.

**Evidence:** `DeviceBridge.kt:26-33`.

**Acceptance:** The three launchers in `DeviceBridge.kt` run under one mutex, and nothing waits on
a result across a process death.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R231 · Declared permissions

**Rule:** `android/app/src/main/AndroidManifest.xml` declares the five permissions below and no
more. Declaring `SCHEDULE_EXACT_ALARM` only makes it requestable: Android 14+ denies it by default
on a fresh install, with no runtime dialog (R159).

**Why:** Each is declared for what its row says. A reboot drops every alarm, so without
`RECEIVE_BOOT_COMPLETED` the schedule is lost on every restart. Play restricts
`REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`; the app is sideloaded.

**Values:**

| Permission | For |
|---|---|
| `SCHEDULE_EXACT_ALARM` | a nudge fires at its scheduled time |
| `POST_NOTIFICATIONS` | the reminders themselves, requested at runtime on API 33+ |
| `RECEIVE_BOOT_COMPLETED` | `BootReceiver` re-arms the saved plan after a reboot |
| `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` | the Battery limits row's one-tap "run in the background?" dialog (R216) |
| `READ_CONTACTS` | contact import, single and bulk (R224) |

**Evidence:** `SCHEDULE_EXACT_ALARM` (`AndroidManifest.xml:16`), with the comment at `AndroidManifest.xml:4-15`; `POST_NOTIFICATIONS` (`AndroidManifest.xml:17`); `RECEIVE_BOOT_COMPLETED` (`AndroidManifest.xml:18`); `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` (`AndroidManifest.xml:24`), with the sideloading note at `AndroidManifest.xml:20-23`; `READ_CONTACTS` (`AndroidManifest.xml:30`), with the note on `WRITE_CONTACTS` at `AndroidManifest.xml:26-29`.

**Acceptance:** The source manifest holds exactly these five `uses-permission` entries, and
`ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`.

**Not:** `USE_EXACT_ALARM` alongside `SCHEDULE_EXACT_ALARM`: never
(R162). `WRITE_CONTACTS`: the app never writes a contact.

**Since:** 2026-12-12 · builder · migrated

R11 keeps `android.permission.INTERNET` out (`AndroidManifest.xml:32-36`): fonts are bundled and
every outbound link is handed to another app by an implicit intent. The application still names
`networkSecurityConfig` (`AndroidManifest.xml:80`), and `network_security_config.xml:8` pins
`cleartextTrafficPermitted="false"` as a standing policy, in case a future dependency declares
`INTERNET` unnoticed.

### D-R232 · Merged permissions

**Rule:** Manifest merging adds the four permissions below to the five declared (R231), as read
off the release build's merged manifest and the merger's blame report. `ReleaseManifestTest` holds
that manifest to these nine, so a permission a new library brings fails the tests until it is
listed here and there.

**Values:**

| Merged in | From | Why it arrives |
|---|---|---|
| `WAKE_LOCK` | `androidx.work:work-runtime:2.7.1` | WorkManager holds the CPU awake while a worker runs |
| `ACCESS_NETWORK_STATE` | `androidx.work:work-runtime:2.7.1` | WorkManager's constraint trackers read connectivity |
| `FOREGROUND_SERVICE` | `androidx.work:work-runtime:2.7.1` | WorkManager's `SystemForegroundService` |
| `com.hazia.forgetmenot.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` | `androidx.core:core` | a `signature`-level permission androidx.core defines for the app's own runtime-registered receivers; nothing outside the app can hold it |

**Acceptance:** `ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`.

**Since:** 2026-12-11 · unrecorded · migrated

### I-R233 · WorkManager under Glance

**Rule:** WorkManager is not a dependency anyone here chose: `androidx.glance:glance`, pulled in by
`glance-appwidget` 1.2.0, depends on `work-runtime` (still 2.7.1), which also merges about a dozen
components of its own, each unexported or guarded by a permission only the system holds. Glance
adds six more of its own: trampoline activities, receivers and its `RemoteViewsService`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R234 · Merged permissions kept

**Rule:** The four merged permissions (R232) stay in the shipped app; no merger rule strips them.
So the installed app lists a network permission anyway, `ACCESS_NETWORK_STATE`, which WorkManager
brings in under Glance (R233); it does not permit opening a connection.

**Why:** Glance does not merely depend on WorkManager, it runs on it: it hosts each widget
composition in a `SessionWorker` enqueued through `WorkManager.enqueueUniqueWork`, so every widget
repaint goes through WorkManager. A removed permission that WorkManager's trackers need would fail
inside a widget update, and the per-widget `try` (R184) would swallow it: widgets that quietly
stop refreshing, indistinguishable from "no data yet". `ACCESS_NETWORK_STATE` permits reading
connectivity, not opening a socket, which still needs the absent `INTERNET` (R11); the cost is
disclosure, an APK inspector or Settings, "App info" showing a network-shaped permission, and the
honest fix for that is the listing text, not the manifest.

**Evidence:** In the 1.1.1 artifacts the `glance` jar references `androidx/work/` 46 times and `glance-appwidget` none, which is why the dependency looks like dead weight.

**Acceptance:** No `tools:node="remove"` rule in the manifest touches a merged permission, and
`ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`: the release build's
merged manifest lists `ACCESS_NETWORK_STATE` and no `INTERNET`.

**Not:** Stripping them with a `tools:node="remove"` merger rule: the obvious move for an app that
advertises having no network permission, and wrong here, since it would stop widget refresh.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R235 · Package visibility queries

**Rule:** The manifest has the three `<queries>` entries below. `startActivity()` itself does not
need visibility, but without them any `resolveActivity()` or `queryIntentActivities()` check would
see no target, and the app would take its fallback path though a suitable app is installed.

**Why:** minSdk is 30, so package-visibility filtering applies. Visibility is matched per action
and mime type, so the `.ics` chooser needs its own entry.

**Values:**

| Action | Mime type | For |
|---|---|---|
| `ACTION_INSERT` | `vnd.android.cursor.item/event` | the calendar hand-off (R221) |
| `ACTION_SEND` | `text/plain` | the vCard chooser (R219) |
| `ACTION_SEND` | `text/calendar` | the `.ics` chooser (R220) |

**Evidence:** The entries at `AndroidManifest.xml:44-62`; the manifest's own note at `AndroidManifest.xml:38-43`.

**Acceptance:** The manifest's `<queries>` holds exactly these three intents.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R236 · Share FileProvider

**Rule:** The app has one FileProvider, with the attributes below, and its only consumer is the
`.ics` share (R220). Its authority is the same string `writeShareFile()` builds from
`context.packageName`, so changing the applicationId keeps them aligned.

**Values:**

| Attribute | Value |
|---|---|
| authority | `${applicationId}.fileprovider` |
| `exported` | `false` |
| `grantUriPermissions` | `true` |
| paths | one `<cache-path name="shared" path="shared/" />`: not external storage, not the files root, not the whole cache |

**Evidence:** The provider at `AndroidManifest.xml:100-108`; `writeShareFile()` builds the authority from `context.packageName` (`ShareIntents.kt:38`); `file_paths.xml:9`.

**Acceptance:** The manifest's one provider has these attributes, and `file_paths.xml` holds only
the `shared/` cache path.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R237 · Receivers

**Rule:** The app has five receivers, each exported or not, and reached, as its row says.

**Why:** The app itself never broadcasts to the widget receivers: Glance updates run through its
own session and widget taps through Glance's own receiver, so their guard costs nothing.

**Values:**

| Receiver | Exported | Reached by |
|---|---|---|
| `ReminderReceiver` | no | only the app's own `PendingIntent`s |
| `BootReceiver` | yes, so the system can deliver its broadcasts | `BOOT_COMPLETED`, `MY_PACKAGE_REPLACED` and `SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED`; it ignores any other action, and a forged one of those only causes a harmless rebuild |
| the three widget receivers | yes, for `APPWIDGET_UPDATE`, as every app-widget provider must be | only the system's AppWidgetService: guarded by `android:permission="android.permission.BIND_APPWIDGET"`, so no other app can make them repaint |

**Evidence:** `ReminderReceiver` (`AndroidManifest.xml:112-114`); `BootReceiver` (`AndroidManifest.xml:121-129`), which ignores any other action at `BootReceiver.kt:24-27`; the three widget receivers at `AndroidManifest.xml:137-176`.

**Acceptance:** In the manifest `ReminderReceiver` is `exported="false"`, `BootReceiver` is
exported, and each widget receiver is exported with
`android:permission="android.permission.BIND_APPWIDGET"`.

**Since:** 2026-12-09 · unrecorded · migrated

### D-R238 · Activity intent filters

**Rule:** The one activity (R20) has only the launcher intent filter, so a widget tap while the
app runs arrives at `onNewIntent()`, and no deep-link filter exists for another app to aim at (R169).

**Evidence:** The activity, `singleTask` at `AndroidManifest.xml:87`; `onNewIntent()` (`MainActivity.kt:126`).

**Acceptance:** The manifest's activity has the launcher intent filter and no other, and
`WidgetResourcesTest` passes `aTapOpensTheFriend()`.

**Since:** 2026-12-12 · builder · migrated

### D-R239 · Backup and device transfer

**Rule:** `allowBackup="false"` keeps Auto Backup from copying the folder grant, the reminder plan,
the widget summaries, the install tag or the shared `.ics` to Google Drive, and `adb backup` gets
nothing. `dataExtractionRules` points at `data_extraction_rules.xml`, whose `<cloud-backup>` and
`<device-transfer>` sections each exclude every domain. So a new phone starts without the old
one's grant, plan or tag, and the user picks the sync folder again.

**Why:** `allowBackup="false"` alone is not enough from Android 12: Android's docs say that on some
manufacturers' devices it disables cloud backup "but doesn't disable D2D transfers for the app",
and a missing `<device-transfer>` section leaves that mode fully enabled.

**Evidence:** `allowBackup="false"` at `AndroidManifest.xml:73`, explained at `AndroidManifest.xml:64-71`; `dataExtractionRules` at `AndroidManifest.xml:74`; `data_extraction_rules.xml:7-30`. R11 states the same switches as part of staying offline.

**Acceptance:** `ReleaseManifestTest` passes `backupIsOffAndCleartextIsBlocked()` and
`noBackupOrTransferTakesAnything()`.

**Since:** 2026-12-09 · unrecorded · migrated

## 7. Theming, accessibility and interaction

### D-R240 · Skins and modes

**Rule:** The theme is one of the five skins below in one of the two modes below, ten complete
palettes in all. The stored keys are the ones below; the dark mode is stored as `dark`, and "OLED"
is only its display name.

**Why:** Keeping the stored mode keys `light` and `dark` keeps settings files and backups working.

**Values:**

| Setting | Stored key | Display name |
|---|---|---|
| Skin | `blue` | Cyanotype |
| Skin | `green` | Celadon |
| Skin | `pink` | Dusk |
| Skin | `amber` | Apricot |
| Skin | `lavender` | Provence |
| Mode | `light` | Light |
| Mode | `dark` | OLED |

**Evidence:** `Skin` (`ThemeTokens.kt:13-19`) holds the settings keys and display names and `Mode` (`ThemeTokens.kt:22`) the two modes. The palettes were retuned for the native app on 2026-10-17.

**Acceptance:** `ThemeTokensTest` passes `fivePalettesInTwoModes()` and `names()`, and
`ThemeFallbackTest` passes `oledIsStoredAsDark()`.

**Not:** The web build's earlier eight palettes (Skylight, Meadow, Rosewater, Ember): gone with the
web build.

**Since:** 2026-10-17 · unrecorded · migrated

### D-R241 · Palette values

**Rule:** Every colour of every palette is one row of `palettes`, as plain ARGB ints with no Compose
types.

**Why:** The widgets (R176) then read the same values the app draws with.

**Evidence:** `palettes` (`ThemeTokens.kt:57-68`).

**Acceptance:** `ThemeTokensIsComposeFreeTest` passes `noComposeTypesInTheTokenApi()`, and
`ThemeTokensTest` passes `widgetTokens()`.

**Since:** 2026-10-17 · unrecorded · migrated

### D-R242 · Theme picker swatch

**Rule:** The theme picker's swatch for each skin is that skin's `primary` in the active mode, which
clears 7:1 on that mode's backgrounds.

**Evidence:** `swatch()`, `ThemeTokens.kt:91`.

**Acceptance:** `ThemeTokensTest` passes `swatchIsPrimaryInActiveMode()` and
`textAndPrimaryClear7OnBgAndSurface()`.

**Since:** 2026-10-17 · unrecorded · migrated

### D-R243 · One place that changes theme

**Rule:** `ForgetmenotTheme(skin, mode)` takes the two stored strings and is the only thing that
changes theme: it resolves them to a palette, maps it onto a Material 3 `ColorScheme` with every
role pinned to a token (no baseline purple, no tonal-elevation tint), and re-applies the system bars
(R253). Every component reads the same roles, so nothing else branches on theme, and adding a skin
means one `Skin` entry and two palette rows.

**Evidence:** `ForgetmenotTheme(skin, mode)` (`Theme.kt:53`); `surfaceTint` is `surface`, `Color.kt:71`.

**Acceptance:** `PaletteScreenshotTest` passes `palette()`, which draws each palette through
`ForgetmenotTheme`; no composable outside `ui/theme/` chooses a colour by skin or mode.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R244 · Mode and first frame

**Rule:** The app's own mode, not the system's, picks Light or OLED. The defaults are
`blue`/`light`, and until the stored choice is read, the window behind the first frame is Cyanotype
light's `bg`, never the theme last used (R316).

**Evidence:** `values/colors.xml:5`.

**Acceptance:** `ThemeFallbackTest` passes `defaultIsBlueLight()`; with the system in dark theme
and the stored mode `light`, the app draws Light; the window background colour resource is
Cyanotype light's `bg`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R245 · Token roles

**Rule:** Every colour is one of the thirteen roles below. Each palette was solved lightness-only,
at fixed OKLCH hue and chroma, to the contrast floors below.

**Why:** Body copy owes AAA because phones are read outdoors, and muted copy because it is small
text, read outdoors like the rest. In OLED, brighter light text halates on near-black,
hence the 15:1 ceiling. `primary` clears 7:1 on both backgrounds so that it works as text (Save),
as a fill, and as the 2 dp border that marks the chosen theme and mode button.

**Values:**

| Role | Is | Contrast |
|---|---|---|
| `bg` | the page | the ground the others are measured on |
| `surface` | the cards on the page | the ground the others are measured on |
| `text` | body copy | 7:1 on `bg` and `surface`; in OLED under 15:1 |
| `textMuted` | secondary copy (R247) | 7:1 on `bg` and `surface` |
| `primary` | the accent and the primary action: text, fill, and the 2 dp border of the chosen theme and mode button | 7:1 on `bg` and `surface` |
| `onPrimary` | what sits on a `primary` fill | 7:1 on `primary` |
| `decorative` | the soft chip and avatar fill | 7:1 with `onDecorative` |
| `onDecorative` | what sits on `decorative` | 7:1 on `decorative` |
| `border` | decorative hairlines; visible, but not a control boundary | about 1.6:1 |
| `borderStrong` | the whole boundary of chips, inputs and the switch track | 3:1 (WCAG 1.4.11) |
| `press` | the pressed background | `text` over it at 7:1 |
| `warnBg` | the sync-conflict banner's ground | 7:1 with `warnText` |
| `warnText` | the sync-conflict banner's text | 7:1 on `warnBg` |

**Evidence:** `ThemeTokensTest` checks every floor in all ten palettes.

**Acceptance:** `ThemeTokensTest` passes `textAndPrimaryClear7OnBgAndSurface()`,
`mutedClears7OnBgAndSurface()`, `oledTextStaysUnder15()`, `labelsOnFillsClear7()` and
`boundariesClear3()`.

**Since:** 2026-11-26 · unrecorded · migrated

### O-R246 · Light and OLED grounds

**Rule:** In Light, `bg` and `surface` are never `#FFFFFF`. In OLED, `bg` sits at 3–6% lightness
with a hue tint, never `#000000`.

**Why:** In OLED most pixels are then nearly off, without the smearing and vibration of pure black.

**Acceptance:** `ThemeTokensTest` passes `noPureBlackOrWhite()` and `oledGroundIsNearBlack()`.

**Since:** 2026-12-12 · owner · agreed rewording

### D-R247 · Muted text and its step from body text

**Rule:** `textMuted` is a solved colour, not `text` at an opacity. In Light, `text` is deepened,
scaled toward black so its hue holds, to keep the step between `text` and `textMuted` about as wide
as it was with `textMuted` at 4.5:1; Celadon's Light `text` is the pinned sanggam ink (R249) and
stays. In OLED, `text` can rise only to the 15:1 band, so there the step is narrower.

**Why:** Muted copy is small text, read outdoors like the rest, so it owes 7:1 (R245).

**Evidence:** `textMuted` was raised from 4.5:1 on 2026-11-26, lightness-only (hue and chroma kept), and `text` was deepened in the same pass.

**Acceptance:** `ThemeTokensTest` passes `mutedClears7OnBgAndSurface()`,
`oledTextStaysUnder15()` and `valuesMatchTheSolvedPalettes()`.

**Not:** `textMuted` at 4.5:1: muted copy is small text, read outdoors like the rest.

**Since:** 2026-11-26 · unrecorded · migrated

### O-R248 · No red, and pink only on fills

**Rule:** No role is red, and no ink role (`text`, `textMuted`, `primary`, the warn pair) is pink.
Pink appears only in the `decorative`/`onDecorative` pair and in `press`: never as text, never on a
warning. The warn pair runs straw to citron in every palette, never red.

**Why:** The app's register: it avoids conveying alarm or urgency.

**Evidence:** The test checks both by OKLCH hue.

**Acceptance:** `ThemeTokensTest` passes `noRedOrPinkInk()`.

**Since:** 2026-12-12 · owner · agreed rewording

### O-R249 · One harmony template per palette

**Rule:** Every role's hue in a palette is placed on one Matsuda harmony template, measured over all
thirteen roles, the warn pair included, which is tuned per palette to sit on it. The pinned identity
colours below hold their two palettes at a lower harmony score (template fit 0.90–0.92) than the
others (1.00).

**Why:** A palette reads as one family.

**Values:**

| Palette | Pinned colour | Value |
|---|---|---|
| Celadon | bisaek glaze | `#A2CDC5` |
| Celadon | sanggam ink | `#202726` |
| Dusk | blush | `#F4C6D6`, `#E9AFC4` |

**Evidence:** `ThemeTokensTest` checks the harmony score in all ten palettes.

**Acceptance:** `ThemeTokensTest` passes `everyTokenSitsOnOneHarmonyTemplate()` and
`valuesMatchTheSolvedPalettes()`.

**Since:** 2026-12-12 · owner · agreed rewording

### D-R250 · Type and corner radii

**Rule:** The non-colour tokens are the type and the corner radii below. Both fonts are self-hosted
in `res/font` with their OFL licences in `assets/licenses`. The type scale steps by a 1.25 ratio
from a 16 sp body, the ratio of the size tiers (R272), with line heights on the 4 dp grid.

**Values:**

| Token | Value |
|---|---|
| Display type | Fredoka, 600 |
| Body type | Nunito Sans, 400 |
| Label type | Nunito Sans, 700 |
| Type scale | 13, 16, 20 and 25 sp |
| Corner radii | 12, 14 and 16 dp |

**Evidence:** `TypeScale`, `Type.kt:33-39`.

**Acceptance:** `SizesTest` passes `typeScaleIsFourSteps()`, and the app's shapes use only 12, 14
and 16 dp corners.

**Since:** 2026-10-22 · unrecorded · migrated

Widget text is a separate problem with a separate answer: R188 and R190.

### D-R251 · Unrecognised theme keys

**Rule:** A skin or mode key this build lacks never gives a mix of two palettes: the palette lookup
matches keys exactly and gives the whole of blue/light when the skin is unknown, the mode is
anything other than `light` or `dark`, or both. Backup import coerces each unknown key on its own
(R79).

**Why:** A hand-edited settings file or a backup from a newer build can name a skin or mode this
build lacks.

**Evidence:** `resolveKeys()` (`ThemeTokens.kt:78-82`).

**Acceptance:** `ThemeFallbackTest` passes `unknownSkinIsWholeDefault()`,
`unknownModeIsWholeDefault()`, `missingKeysAreDefault()` and `keysAreCaseSensitive()`.

**Since:** 2026-10-22 · unrecorded · migrated

### I-R252 · Light-colour test

**Rule:** Whether a colour counts as light is WCAG's relative-luminance curve, thresholded at 0.4,
as the web build did it.

**Evidence:** `isLightColor()` (`ThemeTokens.kt:116`); `SystemBarsTest` passes `lightnessThreshold()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R253 · System bars

**Rule:** Both system bars are transparent and show `bg` through them, with the system's contrast
scrims turned off and the icon colour set from `bg` (R252), as below. This is the only place
native chrome follows the in-app theme, and it runs again on every theme change.

**Values:**

| Mode | Bar icons |
|---|---|
| Light, every palette | dark |
| OLED, every palette | light |

**Evidence:** `enableEdgeToEdge()` in `MainActivity.kt`, then `SystemBars()` (`Theme.kt:84-96`), which sets the icon colour from `statusBarDarkIcons()`, `ThemeTokens.kt:95`. Android 15 and up was seen on an Android 16 phone (R317).

**Acceptance:** `SystemBarsTest` passes `lightModesGetDarkIcons()` and `oledModesGetLightIcons()`;
after a change of mode, the bar icons follow it.

**Since:** 2026-12-12 · builder · migrated

### D-R254 · Window insets

**Rule:** The app frame paints `bg` behind both bars, pads its content below the status bar and
any cutout and clear of the side insets (cutouts, the 3-button bar in landscape), and stands above
the keyboard, consuming all of them so a `Scaffold` inside does not pad twice. The activity asks
for `adjustResize`, so Android reports the keyboard as an inset instead of panning the window;
the frame pads by it, shrinks, and a scrolling screen brings its focused field into view. The
navigation bar is left to each screen, so lists scroll under the gesture bar: a screen pads its
last element, or a lazy list's content, with `bottomInsets`, which is the navigation bar while
the keyboard is down and nothing while it is up.

**Evidence:** `AppFrame()` (`Theme.kt:114-122`); `bottomInsets` (`Theme.kt:127-128`);
`adjustResize` at `AndroidManifest.xml:83`. Seen with the 1.0.0 release build on an Android 14
phone (3-button bar) and an Android 16 phone (gesture bar), 2026-12-12: the add form's top bar
stays on screen with the keyboard up, its last field rises above the keyboard, and Home's search
results sit above it. On the Android 11 test phone (3-button bar), installed over the earlier
build, 2026-12-12: the add form held the same, and Home with the search field focused kept its
list above the keyboard; no query was typed there. Sheets are their own windows, which Material
pads for the keyboard (R317).

**Acceptance:** On every screen the content starts below the status bar, list content scrolls under
the gesture bar, and the last element clears the navigation bar. With the keyboard up, the top bar
stays on screen and the focused field sits above the keyboard.

**Not:** A `--primary` strip behind the status bar, as the web build drew: retired with the
palettes it was solved for. Panning for the keyboard (`adjustPan`, what Android picks when the
manifest names no mode): the whole window slides up, so the top bar and its "Save" leave the screen
and content runs under the status bar.

**Since:** 2026-12-13 · builder · migrated

### D-R255 · Questions are the app's own sheet

**Rule:** No question is asked through a system dialog. The app's own question, `AskState`, is
drawn by `AskHost()` as one more sheet. Each screen keeps one and draws its `AskHost` after its
other sheets, and a sheet opened later is a newer window, so the question stacks above any sheet it
is asked from.

**Why:** The system's dialogs ignore the skin and stack a second kind of modal on a sheet.

**Evidence:** `AskState` (`AskSheet.kt:48`); `AskHost()` (`AskSheet.kt:79`).

**Acceptance:** The app's code has no `AlertDialog`, and a question asked from an open sheet shows
above that sheet.

**Since:** 2026-12-11 · unrecorded · migrated

### D-R256 · Question answers

**Rule:** The two questions resolve as below. Either resolves to no however else its sheet closes
(Cancel, Close, back, a scrim tap), and a second question replaces an unanswered first, which
resolves to no. A prompt focuses its field as it opens, so the keyboard comes up.

**Values:**

| Question | On confirm | Any other close |
|---|---|---|
| `confirm()` | true | no |
| `prompt()` | the trimmed, non-empty text | no |

**Evidence:** `confirm()` (`AskSheet.kt:64`); `prompt()` (`AskSheet.kt:68`); the replacement at `AskSheet.kt:54`; the field's focus at `AskSheet.kt:101`.

**Acceptance:** `AskSheetTest` passes `confirmResolvesTrueAndCancelFalse()`,
`theCloseButtonAnswersNo()`, `promptReturnsTrimmedTextAndIgnoresAnEmptyConfirm()` and
`aSecondQuestionReplacesTheFirstWhichAnswersNo()`, and `SheetAccessibilityTest` passes
`aPromptFocusesItsFieldNotItsTitle()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R257 · What each question is for

**Rule:** `confirm()` asks before each action R15 marks "asks first"; deleting a group asks the same
way and reads the group again after the answer. `prompt()` takes the short one-line free text
below. Everything reversible acts at once, as R15 says.

**Why:** The group may have changed or gone while the question was up.

**Values:**

| Prompt | Takes |
|---|---|
| New tag | the tag's name |
| "Next time, ask about" | what to ask |
| Gift idea | the idea |

**Evidence:** Deleting a group, `GroupDetailScreen.kt:146-156`.

**Acceptance:** `GroupDetailScreenTest` passes `deleteAsksFirstThenDeletesAndLeavesMembersAlone()`,
`AddScreenTest` passes `newTagAsksForANameAndSelectsTheTag()` and `aCancelledNewTagSavesNothing()`,
and `DetailScreenTest` passes `askAboutSavesThroughThePrompt()` and
`giftIdeasAddAndRemoveWithUndo()`.

**Since:** 2026-12-11 · unrecorded · migrated

### D-R258 · Modal sheets

**Rule:** All sixteen sheets are Material `ModalBottomSheet`s: thirteen through `AppSheet()`, and
the three group sheets through `GroupSheet()`, since they live with the groups screen (R26). A modal
sheet is its own window over a scrim: taps, keys and back go to it, not to the screen behind, and
back closes only the topmost sheet.

**Evidence:** `AppSheet()` (`SheetCore.kt:106-156`); `GroupSheet()` (`GroupSheets.kt:68`). The web build's `inert` had to add the same by hand.

**Acceptance:** With two sheets open, back closes only the top one, and a tap on a sheet's scrim
never reaches the screen behind it.

**Since:** 2026-10-22 · unrecorded · migrated

`AppSheet()` does three things, each load-bearing: R259, R260 and R261.

### D-R259 · Sheet pane name and heading

**Rule:** A sheet drawn by `AppSheet()` names its pane from the live title and marks the title row
as a heading. A group sheet marks its title as a heading but sets no pane title.

**Why:** Several titles change at runtime (the onboarding steps), so the name follows the title it
is drawn with rather than a label wired up separately.

**Evidence:** `paneTitle = title`, `SheetCore.kt:146`; `SheetTitle()`, `SheetCore.kt:195`.

**Acceptance:** `SheetAccessibilityTest` passes `aSheetFocusesItsTitleNotAControl()`, whose title
is a heading.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R260 · What a sheet does as it opens

**Rule:** A sheet says its title as it opens, and again when the title changes, and moves focus to
the title. TalkBack starts inside the sheet: the sheet is ordered before the scrim behind it, and
its handle is drawn as decoration, not as Material's "Drag handle" stop. The title is a heading,
not a control, so no sheet opens with a ring around its first control, which is usually the
dismissive one ("Not now"); the group sheets do the same, and only a prompt gives focus to its text
field instead, so the keyboard comes up.

**Why:** The TalkBack walk of 2026-11-01 found every sheet opening silent: TalkBack starts a new
sheet's window on a node of its own choosing and reads neither the pane title nor the window's
title, so the name is announced outright, though API 36 deprecates that call in favour of pane
titles.

**Evidence:** `AnnounceSheet()`, `SheetCore.kt:188`; `sheetHeading()`, `ScreenHeading.kt:35`; `SheetBeforeScrim`, `SheetCore.kt:162`; `SheetHandle()`, `SheetCore.kt:170`; the prompt's field, `focusTitle = r.input == null`, `AskSheet.kt:85`. The pane title and the window's title were both tried on the emulator. TalkBack follows the focus move only when the move reaches it first, so it starts on the title or on Close (about half each in repeated runs on the emulator).

**Acceptance:** `SheetAccessibilityTest` passes `aSheetFocusesItsTitleNotAControl()`,
`theHandleIsNotATalkBackStopAndTheSheetComesBeforeTheScrim()`, `aNewTitleIsFocusedAgain()` and
`aPromptFocusesItsFieldNotItsTitle()`.

**Not:** Naming a sheet by its pane title or window title alone: TalkBack reads neither from a
sheet's window.

**Since:** 2026-11-01 · unrecorded · migrated

### D-R261 · How a sheet closes

**Rule:** Every way a sheet closes (Close, back, a scrim tap, a swipe, or the content's own
`close()`) ends in its `onDismiss`, exactly once, so the per-sheet hooks below run however the
sheet is closed. `close()` animates the sheet away first and calls `onDismiss` when the hide
finishes; with reduced motion (R276) it calls it at once.

**Values:**

| Sheet | Hook on dismiss |
|---|---|
| Group members | pays the group-member reschedule |
| Onboarding step | marks the step seen |

**Evidence:** A `closing` flag guards the two routes, `SheetCore.kt:117-129`; the reschedule at `GroupDetailScreen.kt:179-180`; `dismiss()`, `Onboarding.kt:73-77`; reduced motion at `SheetCore.kt:121`.

**Acceptance:** `GroupDetailScreenTest` passes
`membersPickerTogglesActiveFriendsAndReschedulesOnceOnClose()`, and `HomeModelTest` passes
`onboardingMarksEachStepSeenHoweverItEnds()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R262 · Focus while a sheet is open

**Rule:** Nothing records and restores focus by hand: a sheet is a separate window, so the screen's
own focus is never moved, and nothing behind it is destroyed by a re-render while it is open. A
closed sheet is not composed at all, so it cannot linger in the focus order. The theme picker saves
in place and its buttons recompose with the new selection under the finger, so focus stays on the
button just pressed, with no refocusing.

**Acceptance:** `SheetsUiTest` passes `themeSavesSkinAndModeAndStaysOpen()`; after a sheet closes,
focus on the screen is where it was before the sheet opened.

**Not:** Closed dialogs left merely transparent, as the web build had: they lingered in the focus
order.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R263 · Toast

**Rule:** The toast is drawn only by the topmost open sheet, and it is a polite live region.

**Why:** A sheet's window would otherwise cover the screen's toast.

**Evidence:** `SheetStack` (`SheetCore.kt:84-92`) tracks the open sheets bottom to top; `ToastHost()`, `Feedback.kt:142-148`; `liveRegion = LiveRegionMode.Polite`, `Feedback.kt:160`.

**Acceptance:** A toast raised from an open sheet shows above that sheet, once, and TalkBack reads
it without focus moving.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R264 · Every control reachable without touch

**Rule:** Every interactive element is a Material control or carries Compose's `clickable`,
`toggleable` or `selectable` with a `Role`, which makes it focusable, activates it from the keyboard
and D-pad, and gives TalkBack its name and state. A tappable element is never written with a bare
`pointerInput` tap detector; the one `pointerInput` is the search bar's tap-to-focus, because the
field inside it is the real, focusable target. There is no app-wide key listener.

**Why:** A bare `pointerInput` tap detector is invisible to the keyboard and to TalkBack.

**Evidence:** The search bar's tap-to-focus, `HomeScreen.kt:438`.

**Acceptance:** No `pointerInput` tap detector exists in the app's code outside the search bar, and
every control can be reached and activated from a keyboard.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R265 · Where a control's role and state come from

**Rule:** Each kind of control below carries its role and state as its row says. Every clickable
row says "Button", including a clickable `Surface`, which sets no role of its own.

**Values:**

| Control | Carries |
|---|---|
| Theme and mode buttons | `selectable` |
| Chips | Material's `FilterChip` (R267) |
| Switch rows: smaller home, quiet mode, pause, group members | `toggleable` with `Role.Switch` |
| Contacts-import checklist rows | `toggleable` with `Role.Checkbox` |
| Group rows, member rows, "Add a photo" | `Role.Button` |

**Evidence:** `PickerButton()`, `ListSheets.kt:136-149`; `ChoiceChip()`, `SheetCore.kt:274`; the switch rows, `SwitchRow()`, `SettingsScreen.kt:391-406`; pause, `DetailScreen.kt:449`; the checklist rows, `ContactsImportSheet.kt:101`.

**Acceptance:** `GroupDetailScreenTest` passes `rowsAreButtonsAndThePlusIsNotRead()`, and each
control in the table reports its row's role to TalkBack.

**Since:** 2026-11-01 · unrecorded · migrated

### D-R266 · Switch rows

**Rule:** In every switch row the whole row is the toggle, and the painted `Switch` takes no input
of its own (`onCheckedChange = null`) and no name of its own, so there is one target per row and
its text is read once.

**Acceptance:** `DetailScreenTest` passes
`pauseSwitchTogglesFromTheWholeRowAndHidesPauseUntilAndNextNudge()`, and `SettingsScreenTest`
passes `theSwitchesSaveAndQuietModeReschedules()`.

**Since:** 2026-11-01 · unrecorded · migrated

### D-R267 · Chip roles

**Rule:** A chip in a set where several can be chosen (tags) is announced as a checkbox, as
Material's `FilterChip` is. A chip that is one choice of a set is a pick-one `ChoiceChip`, which
sets `Role.RadioButton` outside the chip's own `selectable`, so that role is the one TalkBack
hears; the pick-one sets are below.

**Values:**

| Pick-one set |
|---|
| cadence presets, in the cadence sheet and tag defaults |
| the reach-out kinds |
| the note filters |
| "Message via" |
| the group event's recurrence |

**Evidence:** `ChoiceChip(pickOne = true)`; the group event's recurrence, `GroupSheets.kt:225`.

**Acceptance:** `SheetAccessibilityTest` passes `pickOneChipsAreRadioButtonsAndTheRestCheckboxes()`.

**Since:** 2026-11-01 · unrecorded · migrated

### O-R268 · Home row targets

**Rule:** A home row is two sibling targets, open and Log, never one nested in the other.

**Why:** A screen reader then announces both, rather than treating the inner one as part of the
outer.

**Evidence:** `FriendRow()`, `HomeRow.kt:86`. The owner chose the softened home, which split the row into these side-by-side targets, on scored mockups, 2026-10-14 (appendix A.3).

**Acceptance:** `HomeScreenTest` passes `headingSectionsAndRows()`, which finds a row's open
target and Log target as separate nodes.

**Since:** 2026-12-12 · owner · agreed rewording

### D-R269 · What TalkBack reads

**Rule:** What TalkBack reads follows the four rules below.

**Why:** Each came from the TalkBack walk of 2026-11-01. A hold is offered as the "Pick a date"
action, so a control's name does not describe the hold as well. The date button beside a hidden
label reads it. Merging a label and its value makes a swipe move through facts rather than halves
of them, and reads a group event before its Edit and Delete rather than split by them. The avatar's
name is beside it, and TalkBack read the initial as "capital P".

**Values:**

| Rule | Applies to |
|---|---|
| One name per control: a control named in `contentDescription` hides the text drawn inside it | the home row's Log reads "Log that you reached out to Ana", not that and then "Log"; a date button reads "Birthday, Pick a date" once |
| A label beside a control that already says it is not a stop of its own | the add form's Birthday and Anniversary labels; "Or pause until" on a friend |
| A label and its value are one stop (`semantics(mergeDescendants = true)`) | "How you met" and its text; Settings' "Version" and the number; a group event's title and date |
| Decoration is not read | the avatar's initial; the "+ " drawn before "Manage members" and "Add event" |

**Evidence:** The Log's name, `HomeRow.kt:141`; `DateField()`, `SheetCore.kt:304`; `PauseUntilField()`, `DetailUi.kt:217`; the avatar's initial, `AvatarRing.kt:45-48`; `SectionTextButton()`, `GroupsUi.kt:114`.

**Acceptance:** `HomeScreenTest` passes `headingSectionsAndRows()`, `SheetAccessibilityTest`
passes `aDateFieldSaysItsLabelAndDateOnce()`, `DetailScreenTest` passes
`clearItRemovesWhatToAskAndUndoes()`, `SettingsScreenTest` passes `everyRowShowsItsValue()`, and
`GroupDetailScreenTest` passes `eventsSortByNextDateWithWasAndRepeatLabels()` and
`rowsAreButtonsAndThePlusIsNotRead()`.

**Since:** 2026-11-01 · unrecorded · migrated

### D-R270 · Focus order

**Rule:** The only interactive element kept out of the focus order is the search-clear button.

**Why:** It duplicates selecting and deleting the field's text.

**Evidence:** `canFocus = false`, `HomeScreen.kt:463`.

**Acceptance:** Moving focus through home with a keyboard reaches every control except the
search-clear button.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R271 · Focus indication

**Rule:** The app draws no focus ring of its own: keyboard focus shows as Material's focus state
layer on its controls and as the ripple indication's focus highlight on the `clickable` rows.
Neither appears for a tap.

**Acceptance:** Moving focus with a keyboard highlights each control and row in turn, and a tap
shows no focus highlight.

**Not:** A hand-drawn focus ring, as the web build had: it has no native counterpart (appendix A.3,
2026-10-22).

**Since:** 2026-10-22 · unrecorded · migrated

### O-R272 · Size tiers

**Rule:** A control's drawn size follows its function, in the three tiers below, not one minimum
for everything. The tiers step by one ratio, 1.25, both ways, the ratio of the type scale (R250).
Inline text buttons are `labelSmall` with 4 dp vertical padding, and inside a card row a T3 control
does not make its row taller than the rows around it.

**Why:** The three values are the knee of a Pareto front over four measured objectives: density
(height of a representative screen inventory), legibility (each tier's label fitting at 100% and
130% font scale), glance (a perceptible step between tiers, T1 quick to find) and harmony (a 4 dp
grid and one geometric step), scored exhaustively over every triple on a 2 dp grid on 2026-10-17.
Material's default 8 dp padding and 16 sp clip in 32 dp.

**Values:**

| Tier | Drawn size | For |
|---|---|---|
| T1 | 50 dp | the actions a screen exists for: empty Home's "Add a friend", Log today, the home rows' Log, the add form's Save, the sheet Save buttons, the log-date picks, and Message, Plan something and Share beside Log today; also a screen's own content, Settings rows and text fields |
| T2 | 40 dp | choices: theme and mode buttons, chips and filter pills, the inline date field |
| T3 | 32 dp | supporting controls: icon buttons (Home's Add friend beside Groups and Settings, New group on Groups), the switch, search clear, avatar remove, inline text buttons such as Clear, How? and Restore |

**Evidence:** `Sizes`, `Sizes.kt:20-39`.

**Acceptance:** `SizesTest` passes `threeTiers()`, `tiersStepByOneRatio()`, `noFlatMinimum()` and
`labelsFitAtLargeFontScale()`.

**Not:** The earlier 56/48/36/32/20 dp inventory: dominated on all four objectives, and its 56/48
step read as nearly one size.

**Since:** 2026-12-12 · owner · agreed rewording

### D-R273 · Emphasis among equals

**Rule:** Weight, not size, marks the one action worth taking among equals: primary colour and bold,
for a set kind and for Mark as wished on a birthday.

**Acceptance:** A set reach-out kind and Mark as wished are drawn in `primary` and bold, at the same
size as the controls beside them.

**Since:** 2026-10-16 · unrecorded · migrated

### O-R274 · Hit areas

**Rule:** The hit area is a separate decision from the drawn size, and each target's is as below.
The theme turns off Material's own 48 dp layout padding.

**Why:** Capped at a row's height, a hit area never reaches the next row; the chip gap keeps
neighbouring hit areas from overlapping.

**Values:**

| Target | Hit area |
|---|---|
| Every target | at least 24 dp (WCAG 2.5.8) |
| A pointer target under 48 dp, where no neighbour is hit directly | enlarged invisibly to 48 dp by Compose |
| Inside a card row, and around inline text buttons | capped at 40 dp, a row's height |
| A chip in a chip row | 12 dp from its neighbours |
| A switch | its whole row |
| The search bar | the whole bar: a tap anywhere focuses its field |

**Evidence:** `LocalMinimumInteractiveComponentSize`, `Theme.kt:74`; `RowHitArea()` (`Sizes.kt:58-65`); `chipGap`, `Sizes.kt:38`. Compose's invisible enlargement is the native form of the web build's centred `::before`.

**Acceptance:** `SizesTest` passes `hitAreas()`.

**Not:** Material's own 48 dp layout padding: it would grow what is drawn.

**Since:** 2026-12-12 · owner · agreed rewording

### D-R275 · Focus on a screen change

**Rule:** A screen change moves focus to that screen's level-1 heading, on Home, a friend, the add
form, Groups and a group, and Settings. Going back to a screen counts, since Navigation disposes a
screen's composition when it leaves the top of the back stack.

**Why:** Otherwise focus stays on a control of the screen just left, and a keyboard or TalkBack user
has nowhere sensible to continue from.

**Evidence:** `screenHeading()`, `ScreenHeading.kt:24`, `ScreenHeading.kt:38-44`.

**Acceptance:** `ScreenHeadingTest` passes `aScreenChangeMovesFocusToTheNewHeading()` and
`comingBackToAScreenFocusesItsHeadingAgain()`; `HomeScreenTest.headingSectionsAndRows()`,
`DetailScreenTest.headerShowsNameAsFocusedHeadingLastInTouchAndTags()`,
`AddScreenTest.theHeadingIsALevelOneHeadingAndTakesFocus()`, `GroupsScreenTest.theTitleTakesFocus()`
and `SettingsScreenTest.theHeadingTakesFocus()` pass.

**Since:** 2026-10-14 · unrecorded · migrated

### D-R276 · Reduced motion

**Rule:** Reduced motion is the system's "Remove animations" (animator duration scale 0), read into
`AppTheme.reducedMotion`. When it is on, every animation collapses and end states are kept: the
pull-to-refresh spinner still shows, unrotated, and a sheet closes without sliding away.

**Why:** This is vestibular safety, not taste.

**Evidence:** `reducedMotion()` (`Theme.kt:38-39`).

**Acceptance:** With "Remove animations" on, a sheet closes at once and the pull-to-refresh spinner
shows without turning.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R277 · Text grows, containers follow

**Rule:** Every size is in sp and no text container has a fixed height, so larger text makes
layouts taller rather than clipping. A control drawn at a tier takes the tier as its minimum
height, not a fixed one, and the tiers were chosen so every label still fits at 130%. The one
deliberate truncation is a home row's name, ellipsised on one line.

**Evidence:** The inline date field, `DateField()`, `SheetCore.kt:316`. The layout critique of 2026-11-21, on a phone whose largest font scale is 1.78, found the date field clipping its text; the minimum heights answer it.

**Acceptance:** `SizesTest` passes `labelsFitAtLargeFontScale()`, and `SheetAccessibilityTest`
passes `aDateFieldGrowsWithLargeText()`.

**Since:** 2026-11-21 · unrecorded · migrated

### D-R278 · Rows that share by weight

**Rule:** A word never breaks across lines. Controls that share a row by weight, the rows below, sit
in a word-safe row, which stacks them full width once any one's longest word would not fit its
share. Earlier… has 12 dp sides rather than Material's 24, so at 130% it still sits beside Log
today.

**Values:**

| Where | Controls sharing the row |
|---|---|
| Friend screen | Log today and Earlier… |
| Friend screen | Message, Plan something and Share |
| Log-date sheet | the three log-date picks |
| Cadence sheet | days, months and years |

**Evidence:** `WordSafeRow()` (`WordSafeRow.kt:16`); the log-date picks, `FriendSheets.kt:199`; the cadence units, `FriendSheets.kt:81`. The walk of 2026-11-01 found "Earlier…" clipped at 130% and "Plan somethin / g" at 200%; on the emulator after this change both hold at both sizes, and 100% looks as before. The layout critique of 2026-11-21 found "Yesterd / ay" and "mont / hs"; the stacking answers them.

**Acceptance:** `SheetAccessibilityTest` passes `itemsThatFitSitSideBySideByWeight()` and
`anItemWiderThanItsShareStacksTheRow()`.

**Since:** 2026-11-21 · unrecorded · migrated

### D-R279 · Settings row label and value

**Rule:** A Settings row's value takes at most half the row and wraps there, so a long one ("May
delay — tap to fix") cannot squeeze its label. Once the label's longest word would not fit beside
it, the value goes under the label.

**Evidence:** `LabelValue()`, `SettingsScreen.kt:336`. The walk of 2026-11-01 found "Batt / ery" at 200%, and the layout critique of 2026-11-21 found "Notification / s"; on the emulator after the walk's change "Battery" holds at both sizes.

**Acceptance:** `SettingsScreenTest` passes `aLabelThatWouldBreakGoesAboveItsValueAtLargeText()` and
`aLabelThatFitsSitsBesideItsValue()`.

**Since:** 2026-11-21 · unrecorded · migrated

Two gestures share Home's friend list, R280 and R281, and they must stay compatible (R282).

### D-R280 · Pull to refresh

**Rule:** Pull to refresh is Material's `PullToRefreshBox` around home's friend list, and only on
home; it works through nested scrolling, so it starts only when the list is scrolled to its top,
and fires at Material's default threshold. Release refreshes from disk: `refreshFromDisk()` waits
for in-flight writes, reloads, re-pushes widgets and reminders, then scans. The indicator is the
app's own pill, a spinner and the text below, and whatever the outcome it is sent back up
explicitly.

**Why:** A refresh that returns within one frame never flips the box's `isRefreshing`. Why this is
a gesture and not something resume does: R112.

**Values:**

| Case | Result |
|---|---|
| indicator text | "Pull to refresh", "Release to refresh", "Refreshing…" |
| a failed read | toasts "Couldn’t read the sync folder — try again in a moment"; the session does not become read-only |
| a read-only session (R66) | the refresh is skipped |

**Evidence:** `PullToRefreshBox` around the list (`HomeScreen.kt:318-323`); `RefreshIndicator()`, `HomeScreen.kt:522-551`; `refreshFromDisk()` (`HomeScreen.kt:278-292`); the failure toast at `HomeScreen.kt:283-284`.

**Acceptance:** `HomeScreenTest` passes `pullToRefreshReadsTheFolderAgain()`,
`pullToRefreshFailureToasts()` and `readOnlySessionNeitherRefreshesNorWrites()`, and
`MissingFolderTest` passes `refreshWhileTheFolderIsGoneKeepsTheCache()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R281 · Back-dating a reach-out

**Rule:** On the home row's Log (R03), a tap logs today, and holding it for the system's
touch-and-hold delay opens the date sheet instead; the hold is also offered to TalkBack as a named
action, "Pick a date". The hold is a shortcut, not the only way: the friend screen's "Earlier…"
opens the same sheet, so a keyboard or switch user can back-date too.

**Evidence:** `combinedClickable()`, `HomeRow.kt:134-139`; `LogActions()`, `DetailScreen.kt:320-337`.

**Acceptance:** `HomeScreenTest` passes `logTapLogsTodayWithUndo()`,
`logLongPressOpensTheDateSheetAndDoesNotLog()` and `headingSectionsAndRows()`, and
`DetailScreenTest` passes `earlierOpensTheLogDateSheet()`.

**Since:** 2026-10-14 · unrecorded · migrated

### D-R282 · A drag is not a long press

**Rule:** On home's friend list, a hold that turns into a drag is not a long press: once the finger
moves past touch slop, the list's scroll, and so the pull, consumes the pointer, and
`combinedClickable` gives up on a consumed pointer, so neither the tap nor the long press fires.
Any future gesture on this list is built on Compose's gesture detectors, which respect consumption
the same way.

**Why:** It keeps the pull (R280) and the long press (R281) compatible.

**Acceptance:** A drag that starts on a row's Log neither logs nor opens the date sheet, and no
gesture on the list reads raw pointer events.

**Not:** Raw pointer events: they ignore consumption.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R283 · Log-date picks

**Rule:** The log-date sheet leads with the one-tap picks below, above the date field for anything
else.

**Values:**

| Pick |
|---|
| yesterday |
| two days ago |
| the Saturday of the last weekend that is over |

**Evidence:** `LogDateSheet()`, `FriendSheets.kt:180`; `logDatePicks()`, `FriendSheets.kt:160`.

**Acceptance:** `SheetLogicTest` passes
`logDatePicksAreYesterdayTwoDaysAgoAndTheLastSaturdayThatIsOver()`, and `SheetsUiTest` passes
`aQuickPickLogsAtNoonWithTheChosenKind()`.

**Since:** 2026-10-14 · unrecorded · migrated

### D-R284 · Add form draft

**Rule:** Leaving the add form keeps what was typed: Cancel and the back button leave the same way,
and the draft then follows the rows below. It lives in memory only, beside the per-visit form of
R25.

**Values:**

| When | The draft |
|---|---|
| Leaving an untouched form | none: the form is simply left |
| Leaving a changed form | kept in memory |
| The form opens again for the same friend, or for a new one after a new one's draft | filled back in, with a toast "Picked up where you left off" and a "Start over with an empty form" button |
| The form opens for anyone else | dropped |
| Save | cleared |
| The process ends | gone |

**Evidence:** `BackHandler`, `AddScreen.kt:131`; `leave()` (`AddForm.kt:153-156`); the start-over button, `AddScreen.kt:162`; dropped at `AddForm.kt:94-103`; `AddDrafts`, `AddForm.kt:54`.

**Acceptance:** `AddFormModelTest` passes `anUntouchedFormLeavesNoDraft()`,
`aChangedFormIsPickedUpWhereItWasLeft()`, `startOverEmptiesTheForm()`,
`aNewFriendsDraftIsNotOfferedWhenEditingAndIsThenGone()`, `anEditDraftComesBackOnlyForThatFriend()`
and `savingClearsTheDraft()`, and `AddScreenTest` passes `cancelKeepsAChangedFormForNextTime()`,
`theBackButtonLeavesTheSameWay()` and `aRestoredFormOffersStartOver()`.

**Since:** 2026-10-14 · unrecorded · migrated

### D-R322 · Recent changes

**Rule:** Undo keeps the last five changes, in memory only, each with the function that reverses
it, and closing the app clears the list. Settings, "Recent changes", lists all five, any of them
undoable in any order, so each reverser works by id and does nothing if a later change already
took its record away. The toast's Undo reverses the change it was shown for and stays 10 seconds.

**Values:**

| Change | On the list |
|---|---|
| Logging a reach-out, from Home, the detail screen, the log-date sheet or a reminder's action | yes |
| Adding a note or a date | yes |
| Adding or removing a gift idea | yes |
| Clearing what to ask next time | yes |
| Removing a date or a reach-out | yes |
| Archiving a friend | yes |
| Deleting a tag or a group event | yes |
| Editing a friend's fields | no |
| Deleting a group | no: it stays irreversible, behind a question that says so |
| Deleting a friend for good | no: it stays irreversible, behind a question that says so |

**Evidence:** `RecentChanges.record()` (`Feedback.kt:91-93`); `RecentChanges.MAX`, `Feedback.kt:84`; `ACTION_MS`, `Feedback.kt:50`; `RecentChanges.undo()`, `Feedback.kt:95-100`. The owner chose the list on scored mockups, 2026-10-14 (appendix A.3); R15 says which actions ask first and which act at once.

**Acceptance:** `SheetLogicTest` passes `recentChangesKeepTheLastFiveAndUndoByIdInAnyOrder()`,
`theUndoToastUndoesTheChangeItWasRaisedFor()` and `undoingAnAddedEntryDoesNothingOnceItIsGone()`,
and `ReminderActionsTest` passes `loggedItCanBeUndoneFromRecentChanges()`.

**Since:** 2026-12-12 · owner · migrated

## 8. Building, signing and releasing

R13 makes the app one Gradle build: the one module, `:app`, under `android/`. There is no web
layer, no Node and no copy step: what is committed in `android/` is what Gradle compiles, and
Gradle is the only tool needed to build, test or release it. R285 to R287 hold the versions
that have to line up, read from the build files. The first build also downloads the
AGP/AndroidX/Robolectric dependency graph, which takes several minutes.

### D-R285 · Build JDK and bytecode level

**Rule:** The build runs on JDK 21 and compiles to bytecode 17, as below. A `JavaVersion.current()`
floor fails configuration on an older JDK with the instruction to use 21. The daemon runs on 21
by R13's pin: Gradle picks an installed JDK 21 whatever `JAVA_HOME` says, and stops with
"Unable to download toolchain" when none is installed, since no download repository is
configured; the floor stays for a Gradle or IDE that ignores the pin.

**Why:** Nothing in the app needs a newer language or library level, and keeping the target below
the build JDK means a JDK bump never changes the bytecode. The build itself needs JDK 21 because
the unit tests run Robolectric at SDK 35, whose `android-all` jar is Java 21 bytecode. The floor is
there because AGP 8.13 only enforces 17, so a 17–20 daemon would build and then fail every
Robolectric test with an unsupported class version that names neither the requirement nor this
spec.

**Values:**

| Setting | Value |
|---|---|
| JDK the build runs on | 21 |
| `compileOptions` target | `JavaVersion.VERSION_17` |
| Kotlin `jvmTarget` | `JVM_17` |

**Evidence:** `compileOptions` targets `JavaVersion.VERSION_17` (`app/build.gradle:101-104`) and Kotlin's `jvmTarget` is `JVM_17` (`app/build.gradle:142-146`); the `JavaVersion.current()` floor (`app/build.gradle:29-39`); the daemon pin, the JDK CI runs (`gradle/gradle-daemon-jvm.properties:2`).

**Acceptance:** Configuring the build on a JDK older than 21 fails at once with the floor's message
naming Java 21; `app/build.gradle` sets `JavaVersion.VERSION_17` and `JVM_17`; CI's Temurin JDK 21
run passes `testDebugUnitTest`.

**Since:** 2026-12-11 · unrecorded · migrated

### D-R286 · Android SDK location

**Rule:** The build needs Android SDK platform 36, at the levels R14 sets. Gradle finds the SDK
through `ANDROID_HOME` or `android/local.properties` (`sdk.dir=...`, backslashes doubled), which
is gitignored by both the root `.gitignore` and `android/.gitignore` and recreated per machine.
Android Studio writes it on first open; on the command line, `ANDROID_HOME` is enough.

**Evidence:** The levels, set once in `android/variables.gradle` (`android/variables.gradle:4-6`) and read by `app/build.gradle:11-16`.

**Acceptance:** On a machine with `ANDROID_HOME` set and no `android/local.properties`,
`./gradlew assembleDebug` builds; `git status` never lists `android/local.properties`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R287 · Gradle and library versions

**Rule:** The wrapper downloads the Gradle below, the pins that matter are in
`android/build.gradle`, and the other library versions and the SDK levels are in
`android/variables.gradle`, with the values below. `gradle-wrapper.properties` is committed and
hand-owned like every other file in `android/`; nothing but the build itself checks that the
wrapper is new enough for the AGP, and an AGP bump that outgrows it fails at configuration with
AGP's own message.

**Why:** AGP 8.13.0 needs Gradle 8.13 or later, and the wrapper pins 8.14.3. The Roborazzi version
is set once so the plugin and the test libraries cannot drift apart.

**Values:**

| Pin | Version |
|---|---|
| Gradle | 8.14.3 |
| Kotlin | 2.2.21 |
| AGP | 8.13.0 |
| Compose compiler plugin | locked to the Kotlin version |
| kotlinx.serialization plugin | the Kotlin version |
| Roborazzi Gradle plugin | the version set once in `buildscript`, which the test libraries share |
| `androidx.glance:glance-appwidget` | 1.2.0 |

**Evidence:** Gradle (`gradle-wrapper.properties:3`); Kotlin (`android/build.gradle:4`); AGP (`android/build.gradle:13-15`, with its reason); the Compose compiler plugin (`android/build.gradle:17-18`); the kotlinx.serialization plugin (`android/build.gradle:19-20`); the Roborazzi Gradle plugin (`android/build.gradle:21-22`) at the version set once in `buildscript` (`android/build.gradle:6`); Glance (1.2.0, `glanceVersion`, `android/variables.gradle:15`).

**Acceptance:** `gradle-wrapper.properties`, `android/build.gradle` and `android/variables.gradle`
hold the versions in the table, and the Compose compiler and serialization plugins take the Kotlin
version rather than one of their own.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R288 · Compiler plugins of the app module

**Rule:** The app module applies the plugins below, each for its row's job, with
`buildFeatures { compose = true }`. Both `kotlin-android` and the Compose compiler plugin are
needed: since Kotlin 2.0 that compiler ships as `org.jetbrains.kotlin.plugin.compose`, and without
it nothing in `ui/` or `widget/` compiles.

**Why:** The Compose compiler plugin is load-bearing: every screen is Compose, and the widgets use
`androidx.glance:glance-appwidget`, whose content functions are real `@Composable`s too.

**Values:**

| Plugin | Job |
|---|---|
| `kotlin-android` | the Kotlin plugin the Compose compiler plugin is applied on top of |
| `org.jetbrains.kotlin.plugin.compose` | compiles the screens and the widgets' Glance content functions |
| kotlinx.serialization | generates the serializers for the type-safe navigation routes and the sync-folder JSON |
| Roborazzi | adds the screenshot tasks (R291) |

**Evidence:** The Compose compiler plugin applied at `app/build.gradle:5` on top of `kotlin-android` at `app/build.gradle:4`; `buildFeatures { compose = true }` (`app/build.gradle:106-108`); the serialization plugin (`app/build.gradle:6`); the Roborazzi plugin (`app/build.gradle:7`).

**Acceptance:** `app/build.gradle` applies the four plugins and sets
`buildFeatures { compose = true }`, and `./gradlew assembleDebug` compiles `ui/` and `widget/`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R289 · What the android folder commits

**Rule:** `android/` is hand-written and committed in full, as below. Apart from the tool-drawn
inputs R13 lists, nothing in it is generated from anything else, so a fresh checkout builds with
Gradle alone and an edit is made where the file lives. `android/gradlew` is tracked mode `100755`,
so a POSIX clone gets its execute bit.

**Values:**

| Part | Files |
|---|---|
| Gradle wrapper | `gradlew`, `gradlew.bat`, `gradle-wrapper.jar`, `gradle-wrapper.properties` |
| Daemon JDK pin | `gradle/gradle-daemon-jvm.properties` |
| Settings | `settings.gradle`, one line, `include ':app'` |
| Build configuration | the two top-level build scripts, `gradle.properties`, `variables.gradle` |
| The app | everything under `android/app/`: sources, resources, manifest, keep rules, the JVM tests and their committed screenshot goldens |

**Acceptance:** `git ls-files android` lists every row's files, `git ls-files -s android/gradlew`
shows mode `100755`, and a fresh clone builds with `./gradlew assembleDebug` and nothing else.

**Since:** 2026-12-11 · unrecorded · migrated

### D-R290 · What a clean checkout lacks

**Rule:** The root `.gitignore` and `android/.gitignore` ignore the files below, so a clean
checkout has none of them.

**Values:**

| Ignored | What it is |
|---|---|
| `android/build/`, `android/app/build/`, `*.apk`, `*.aab` | build output: the APKs, the R8 mapping, the Roborazzi renders and diffs |
| `android/.gradle/`, `android/.kotlin/` | Gradle and Kotlin state |
| `android/local.properties` | the SDK path, per machine (R286) |
| `android/keystore.properties`, every `*.keystore` and `*.jks`, `android/keystores/` with the shared debug key | the signing material (R298, R300) |

**Evidence:** The root `.gitignore` and `android/.gitignore`, cited by name only.

**Acceptance:** `git check-ignore -v` names one of the two `.gitignore` files for a path from each
row of the table.

**Since:** 2026-12-09 · unrecorded · migrated

### D-R291 · Gradle tasks

**Rule:** The tasks below are the ones that matter. All run from `android/` as `./gradlew <task>`
(`gradlew.bat` on Windows), and each does what its row says.

**Values:**

| Task | What it does | Notes |
|---|---|---|
| `assembleDebug` | builds `app/build/outputs/apk/debug/app-debug.apk` | signed with the debug key R298 gives, not minified |
| `testDebugUnitTest` | runs every JVM test in `app/src/test/` | Robolectric for the Compose and Glance tests; includes `SpecCitationsTest` and `BuildHygieneTest`; without `-Proborazzi.test.verify=true` the palette screenshot tests run but compare nothing |
| `testDebugUnitTest -Proborazzi.test.verify=true` | the same, with the palette screenshots compared against the committed PNGs | what CI runs; a mismatch past the tolerance fails the test and leaves the renders and diffs under `app/build/outputs/roborazzi/` |
| `recordRoborazziDebug` | re-renders the palette screenshots and overwrites the goldens in `app/src/test/screenshots/theme/` | run after a deliberate palette or component change, then review and commit the PNGs |
| `assembleRelease` | builds `app/build/outputs/apk/release/app-release.apk` through R8, with resource shrinking | refuses to start without `keystore.properties` (R300) |

**Acceptance:** CI's `android` job runs `assembleDebug`, `testDebugUnitTest
-Proborazzi.test.verify=true` and `assembleRelease`, each producing what its row says;
`recordRoborazziDebug` changes only files under `app/src/test/screenshots/theme/`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R292 · Palette screenshots

**Rule:** `PaletteScreenshotTest` draws one PNG per palette, five skins in Light and OLED, ten
files, each drawing every token role on the component that carries it. Verify mode compares them
against the goldens with a tolerance of 1%.

**Why:** The tolerance absorbs font antialiasing between machines: the goldens were recorded on
Windows and CI renders on Linux.

**Evidence:** The compare tolerance (`PaletteScreenshotTest.kt:57-59`).

**Acceptance:** `PaletteScreenshotTest` passes `palette()` for all ten skin and mode pairs with
`-Proborazzi.test.verify=true`, and `app/src/test/screenshots/theme/` holds ten PNGs.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R293 · Test task inputs

**Rule:** The test task declares the three extra inputs below, so a change to any of them re-runs
the tests instead of leaving them up to date or restoring them from the build cache.

**Why:** Without the repository input, an edit to SPEC.md alone, or to a cited file outside
`app/src/`, would leave `testDebugUnitTest` "up to date" and the check would never run.

**Values:**

| Input | Read by |
|---|---|
| the release build's merged manifest, which AGP hands over through its variant API, so the tests merge it first; merging needs no signing key | `ReleaseManifestTest`, which gets its path |
| the goldens directory | the palette screenshots, so a changed golden re-runs them |
| the whole repository, minus `.git`, build output, Gradle/Kotlin/IDE state, other worktrees and `node_modules` | `SpecCitationsTest`, which reads SPEC.md and every file it cites, and `BuildHygieneTest`, which scans the tree |

**Evidence:** The merged manifest (`app/build.gradle:129-140`); the goldens and the repository (`app/build.gradle:117-127`).

**Acceptance:** After an edit to SPEC.md alone, or to one golden, `./gradlew testDebugUnitTest`
runs the tests rather than reporting them up to date; `ReleaseManifestTest` passes with no
`keystore.properties`, as in CI's test step.

**Since:** 2026-12-11 · unrecorded · migrated

The JVM tests live in `app/src/test/`, package by package next to the code they test (R27):
`domain/` (dates, classification, reminders timing, cadence encoding, and `JsParityTest`, which
pins values the web build computed — notification ids and the per-friend spread — so they do
not change by accident; R129, R151),
`data/` (the storage layer and conflict scan against `FakeFolder`, an in-memory folder that keeps
the folder's methods and error codes (R207), and
`FileFolder`, a real directory for the round trip), `reminders/`, `integrations/`, `widget/` (the
Glance layouts composed per size bucket), `ui/` (each screen and sheet), `ui/theme/` and `spec/`.
There is no lint.

### D-R294 · CI job

**Rule:** CI, `.github/workflows/test.yml`, runs on Ubuntu for every pull request and every push
to `main`, as a single `android` job with the steps below, in order, and needs no secrets. When
Linux rendering differs past the tolerance, the `roborazzi-diffs` artifact holds the runner's own
renders, and committing them re-baselines.

**Why:** Only a release build shrinks, so a broken keep rule shows up nowhere else: a keep rule
that breaks the R8 step fails the pull request. The job needs no secrets because the runner image
supplies the Android SDK through `ANDROID_HOME`, and its debug build signs with AGP's own
per-machine key.

**Values:**

| Step | What it does |
|---|---|
| 1 | sets up Temurin JDK 21 |
| 2 | runs Gradle's own setup action |
| 3 | runs `./gradlew assembleDebug testDebugUnitTest -Proborazzi.test.verify=true` from `android/` |
| 4 | builds a release through R8, signed with a throwaway key the runner makes with `keytool` and writes into a fresh `keystore.properties` |
| if any step fails | uploads `app/build/outputs/roborazzi/` as the `roborazzi-diffs` artifact |

**Evidence:** The workflow, `.github/workflows/test.yml`, cited by name.

**Acceptance:** Every pull request runs the `android` job with these steps and no repository
secret, and a failed run carries the `roborazzi-diffs` artifact.

**Since:** 2026-12-10 · unrecorded · migrated

### D-R295 · Citation check

**Rule:** `SpecCitationsTest` runs the checker against the real tree on every `testDebugUnitTest`,
and fails when a citation above the first `# Appendix` heading fails a check below, or when the
run found 150 citations or fewer, or anchored 30 or fewer. Everything from that heading on is
exempt.

**Why:** Everything above the appendix cites the code by `path:line`, and an insertion near the top
of a cited file slides every later citation silently while the document goes on reading as
authoritative; the spec's preamble says the code wins when the two disagree, and the check makes
the disagreement something you can run. A checker pointed at the wrong root, or one whose pattern
stopped matching, would otherwise pass on nothing. The appendix is a dated record, so a citation
there may point at code that has since moved. Paths match by exact case so that a citation that
resolves on Windows also resolves on Linux, and build output and other worktrees stay out of the
index or every basename would be ambiguous. A bare line number could never be checked, and such
citations went stale unnoticed. The anchor check is narrow about what may separate symbol and
citation: guessing which of a sentence's backticked names is the subject would cry wolf, and a
checker that cries wolf gets turned off.

**Values:**

| Check | What it requires | Evidence |
|---|---|---|
| Cited files | every citation of a `.html`, `.css`, `.kts`, `.kt`, `.mjs`, `.js`, `.gradle`, `.pro`, `.xml`, `.json`, `.properties`, `.md`, `.java`, `.yml`, `.py` or `.toml` file, or of a `.gitignore`, is checked, and each problem is named | `SpecCitations.kt:44-47` |
| Index | build output, `.gradle`, `.kotlin`, `.idea`, `node_modules` and other sessions' worktrees are not indexed; test sources are, so they count for ambiguity too | `SpecCitations.kt:39-42` |
| Resolves | the path, repo-relative or the shortest unambiguous tail (`SettingsPlatform.kt:74`), names a file by exact case against the walked tree, not by `File.exists()` | `SpecCitations.kt:84-90` |
| Ambiguous or elided path | `AMBIGUOUS PATH` when a tail has come to match two files, which is why this file writes `app/build.gradle`, `values/styles.xml` and `android/.gitignore` in full; `ELIDED PATH` when a path is written with `...` | `SpecCitations.kt:110-116` |
| In range | the line is inside the file and not 0, and a range does not run backwards, including a range written as two backticked halves (`SpecCitations.kt:48-50`) | `SpecCitations.kt:122-124` |
| Bare citation | a line number given with only a colon and no path fails outright | `SpecCitations.kt:102-106` |
| Moved | where the prose names a symbol immediately before a citation, as in ``​`classify()` (`Classify.kt:51`)``, that symbol still owns the cited lines: all of them fall inside one of its declarations, at any depth (a class member as much as a top-level function, an extension on a nullable receiver too), or its name is written as a whole word on one of them; no nearby line counts. This is what catches a slide | `SpecCitations.kt:129-145` |
| Moved: a declaration's lines | from its leading comment and annotations, so a citation that slides into that comment still passes, since SPEC cites comments on purpose, to its end, found by indentation; a closing line that opens again, such as `) {` or a signature's `): T = xs.filter { x ->`, carries on | `declarationSpans()`, `SpecCitations.kt:160-190`; `opensAgain()`, `SpecCitations.kt:192-202` |
| Moved: which files | `.html`, `.js`, `.mjs`, `.kt` and `.kts` only | `SpecCitations.kt:57` |
| Moved: which names | six characters or more | `SpecCitations.kt:58` |
| Moved: what separates symbol and citation | nothing but punctuation, or "at"/"in"; for a call, the subject is the callee | `SpecCitations.kt:54`; `anchorFor()`, `SpecCitations.kt:204-219` |

**Evidence:** `SpecCitations` (`SpecCitations.kt:5-35`) is the checker, and `SpecCitationsTest` runs it on every `testDebugUnitTest` (the test is `SpecCitationsTest.kt:15-25`), finding the repository as the first directory above the test's working directory that holds SPEC.md (`SpecCitationsTest.kt:11-13`); the two floors (`SpecCitationsTest.kt:21-24`); the appendix exemption (`SpecCitations.kt:92-94`).

**Acceptance:** `SpecCitationsTest` passes `everyCitationAboveTheAppendixHolds()`.

**Not:** Letting the name count within three lines of the cited ones: it let a three-line slide in
`CachedStore.kt` through.

**Since:** 2026-12-12 · builder · migrated

When an edit slides the numbers, `git diff -U0` gives the hunks, and every citation below a hunk
moves by that hunk's delta.

### D-R296 · Citation checker self-test

**Rule:** `SpecCitationsSelfTest` builds a small fixture repository, which must pass clean with
exactly fourteen citations checked and eight anchored; then each test applies one known fault to
a fresh copy and requires the right problem by name. The same breakage inside the appendix must
not fail, and a fault whose text is not in the fixture throws rather than passing.

**Why:** A checker that has only ever printed green against the real tree has not been shown to
work: the web build's copy-over checker once reported "in sync: 0 file(s)" on a directory it had
never opened, and what caught it was someone noticing the zero. The throw means an edit to the
fixture cannot quietly turn a fault into a no-op.

**Values:**

| Fault applied to a fresh copy | Problem required | Test |
|---|---|---|
| a `.kt` citation past the end of its file | `PAST END OF FILE` | `pastEndOfFile()` |
| a resource-file citation past the end of its file | `PAST END OF FILE` | `pastEndOfFileInAResourceFile()` |
| a backwards range | `BACKWARDS RANGE` | `backwardsRange()` |
| a backwards range written as two backticked halves | `BACKWARDS RANGE` | `backwardsRangeSplitForm()` |
| an elided path | `ELIDED PATH` | `elidedPath()` |
| a missing file | `NO SUCH FILE` | `noSuchFile()` |
| a wrong-case path | `NO SUCH FILE` | `noSuchFileWrongCase()` |
| an ambiguous tail, created by a same-named test source | `AMBIGUOUS PATH` | `ambiguousPath()` |
| a slide of thirty lines | `MOVED` | `movedAnchoredSymbol()` |
| a slide of thirty lines in a second file | `MOVED` | `movedSymbolInAnotherFile()` |
| a slide of three lines under a class member, which the check before it let through | `MOVED` for the member, none for its class | `movedMemberThreeLines()` |
| a range left half inside its declaration | `MOVED` | `rangeHalfOutOfItsDeclaration()` |
| a bare citation | `BARE CITATION` | `bareCitation()` |
| line zero | `LINE ZERO` | `lineZero()` |
| a missing file and an elided path, inside the appendix | none | `appendixLeftAlone()` |

**Evidence:** `SpecCitationsSelfTest`, in the same file (`SpecCitationsTest.kt:28-236`), builds the fixture repository in a JUnit `TemporaryFolder`: a SPEC.md with one citation of every shape the checker resolves, a `Classify.kt`, a `Dates.kt`, a `Foo.kt`, a `Store.kt` with class members, a constructor over three lines, a signature whose closing line opens a lambda and an extension on a nullable receiver, and a `values/styles.xml` (`SpecCitationsTest.kt:38-122`). The clean fixture's two counts are required at (`SpecCitationsTest.kt:142-147`), and the fixture carries copies of `Foo.kt` under `build/` and `.claude/worktrees/` that would make it ambiguous if those were indexed (`SpecCitationsTest.kt:119-121`). The faults are at `SpecCitationsTest.kt:149-228`, the appendix negative at `SpecCitationsTest.kt:230-235`, and the throw for a fault whose text is not in the fixture at `SpecCitationsTest.kt:130-135`.

**Acceptance:** `SpecCitationsSelfTest` passes every test, `cleanFixturePasses()` through
`appendixLeftAlone()`.

**Since:** 2026-12-12 · builder · migrated

### D-R297 · Build hygiene test

**Rule:** `BuildHygieneTest` holds the build-level invariants below, which the code alone cannot
show.

**Why:** Launchers persist widgets by receiver name, so a rename drops every placed widget.

**Values:**

| Invariant | Checked by |
|---|---|
| the manifest declares no INTERNET permission (R11) | `noInternetPermission()` |
| the manifest keeps `allowBackup="false"` (R239) | `backupIsOff()` |
| the three widget receivers keep their class names (R168) | `widgetReceiversKeepTheirNames()` |
| none of the web build's files is back | `theWebBuildIsGone()` |
| no file outside `port/` and SPEC.md names the old runtime, and SPEC.md above its appendix names it on one line in total, the sentence that says where the app came from | `nothingNamesTheOldRuntime()` |

**Evidence:** `BuildHygieneTest` (`BuildHygieneTest.kt:9-65`); the manifest (`BuildHygieneTest.kt:17-20`); the receivers (`BuildHygieneTest.kt:22-27`); the web build's files (`BuildHygieneTest.kt:29-33`); the old runtime's name (`BuildHygieneTest.kt:35-64`).

**Acceptance:** `BuildHygieneTest` passes the five tests in the table.

**Since:** 2026-12-12 · builder · migrated

There are two keystores, with opposite rules: the shared debug keystore (R298) and the release
keystore (R300).

### D-R298 · Shared debug keystore

**Rule:** The shared debug keystore is optional and never committed: `.gitignore` ignores
`android/keystores/`, and it is copied onto each development machine by hand. Debug builds are
signed as the row for the machine says, so debug APKs from any machine that has the shared
keystore install over each other.

**Values:**

| Machine | Debug builds are signed with |
|---|---|
| has `android/keystores/my-shared-debug.keystore` | that keystore as the debug `signingConfig`, password `android`, alias `androiddebugkey` |
| has none | AGP's per-machine `~/.android/debug.keystore`; `adb install -r` of a build from another machine fails with `INSTALL_FAILED_UPDATE_INCOMPATIBLE` |

**Evidence:** The debug `signingConfig` (`app/build.gradle:64-72`), which the debug build type uses (`app/build.gradle:94-96`).

**Acceptance:** `git ls-files android/keystores` lists nothing; with the shared keystore on two
machines, a debug APK from one installs with `adb install -r` over one from the other.

**Since:** 2026-12-09 · unrecorded · migrated

### D-R299 · Shared release key

**Rule:** A proper shared release key, not the debug key, will be created. It will be shared
across all the owner's projects and fully replace the debug key that releases are signed with
(R302).

**Evidence:** Not checked: the key does not exist yet, and `keystore.properties` stays on the
developer's machine.

**Acceptance:** none: `keystore.properties` is git-ignored and stays on the developer's machine,
so nothing in the repository can check which key it names.

**Not:** The debug key signing releases for good: its password is public, so the signature
attests to nothing.

**Since:** 2026-12-12 · owner · agreed rewording

### D-R300 · Release signing guard

**Rule:** The release keystore is never committed: `android/keystore.properties` is ignored by the
root `.gitignore`, so a clean checkout has none, and a release build stops immediately. Once the
task graph is ready, any `:app` task whose name ends in `Release` throws a `GradleException`
pointing at the spec when there is no properties file, `gradlew build` included; only the
four tasks that merge the release manifest (`mergesOnly`) pass. CI makes a throwaway key for its
R8 release build (R294) and discards the APK.

**Why:** The hard failure is deliberate: a release build without a keystore refuses to run rather
than produce an APK signed with a key Android would treat as a different app. An unsigned or
differently-signed "release" would fail later, confusingly, at `adb install`, and a key change
forces an uninstall that loses local state.
The merge tasks pass because the unit tests read that manifest and CI's test job has no key. The
list names what may pass rather than what must stop, so a release task a newer AGP adds stops
too, and a newer AGP whose manifest merge needs another task fails the tests loudly instead.

**Evidence:** The `GradleException` and `mergesOnly` (`app/build.gradle:41-62`); the stop at `app/build.gradle:53-61`.

**Acceptance:** In a checkout with no `keystore.properties`, `./gradlew assembleRelease`,
`./gradlew build` and `./gradlew packageRelease` each stop with the `GradleException`, while
`./gradlew testDebugUnitTest` passes, as CI's test step shows.

**Not:** Checking the command line rather than the task graph: `gradlew build`, or a bare
`packageRelease`, would not stop.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R301 · Release keystore paths

**Rule:** `keystore.properties` holds `storeFile`, `storePassword`, `keyAlias` and `keyPassword`,
and `storeFile` is resolved with `rootProject.file(...)`, so paths are relative to `android/`,
where the properties file itself lives. CI writes exactly this file, pointing at its throwaway
key.

**Evidence:** `rootProject.file(...)` (`app/build.gradle:75-77`).

**Acceptance:** With `storeFile=forgetmenot-release.keystore` and the keystore and
`keystore.properties` both in `android/`, `./gradlew assembleRelease` signs `app-release.apk`;
CI's release step does the same with its throwaway key.

**Not:** Bare `file()`: it would resolve against `android/app/` and fail with a confusing
missing-keystore error.

**Since:** 2026-09-01 · unrecorded · migrated

To create a release keystore, from `android/`:

1. Generate it:

   ```
   keytool -genkeypair -v -keystore forgetmenot-release.keystore -alias forgetmenot -keyalg RSA -keysize 2048 -validity 10000
   ```

2. Write `android/keystore.properties`:

   ```properties
   storeFile=forgetmenot-release.keystore
   storePassword=<the password you set>
   keyAlias=forgetmenot
   keyPassword=<same, unless you set a separate key password>
   ```

Use `gradlew assembleDebug` when you just want something on a device.

### O-R302 · Release key on the developer's machine

**Rule:** Until the shared release key of R299 exists, the developer's own machine points
`keystore.properties` at the shared debug key, so release and debug APKs install over each other.
That is wrong for anything distributed: the
password is public, so the signature attests to nothing. Switching to a distinct key later forces
a full uninstall on every device that has the app.

**Why:** It is defensible for a personal sideloaded app: debug and release APKs are
interchangeable on the device. The owner chose it knowing the cost and reaffirmed it on 2026-09-01
(appendix A.1).

**Evidence:** Not checked: which key a machine's `keystore.properties` names, since that file stays on the machine. R299 plans the key that replaces it.

**Acceptance:** none: `keystore.properties` is git-ignored and stays on the developer's machine,
so nothing in the repository can check which key it names.

**Since:** 2026-12-12 · owner · agreed rewording

### D-R303 · R8 and the keep rules

**Rule:** Release turns on `minifyEnabled` and `shrinkResources` over
`proguard-android-optimize.txt` plus `proguard-rules.pro`; debug leaves minification off (AGP's
default). `app/proguard-rules.pro` holds only the rules below, each for its row's reason; the
kotlinx.serialization serializers have no rule in it.

**Why:** With no reflection-driven bridge left, the file is short, and every rule in it earns its
place. The three receivers are named in the manifest and instantiated by the system, and their
names must never change. The widget's tap action is reached only by class name, so R8 sees no
constructor call, and Glance's own resolution is not statically traceable either: keeping the
widget package and all of Glance is blunt, but correct.

**Values:**

| Rules | Keep | For |
|---|---|---|
| `-keepattributes *Annotation*, InnerClasses, Signature, EnclosingMethod` and `-keep class kotlin.Metadata { *; }` | Kotlin metadata and generic signatures | libraries that read Kotlin class information reflectively at runtime |
| `-keep class com.hazia.forgetmenot.widget.** { *; }` and `-keep class androidx.glance.** { *; }` | the receiver classes and the Compose runtime, as the file's own comment gives it | the widget receivers, the widget's tap action and Glance's own resolution |

**Evidence:** The release switches (`app/build.gradle:86-89`); the receiver names (`BuildHygieneTest.kt:22-27`), R168; the tap action: `actionRunCallback<LogReachOutAction>()` (`widget/SpotlightWidget.kt:103`) records the class, and Glance instantiates `LogReachOutAction` (`widget/LogReachOutAction.kt:101`) from that name when the tap arrives. `app/proguard-rules.pro` is cited by name only. Not checked: CI builds a minified release on every run but does not install or run that APK, so a class R8 renamed or stripped that is only reached reflectively would still build; the on-device check of a minified release recorded in appendix A.1 was of the web build. The native 1.0.0 release, minified, ran on the Android 11, 14 and 16 test phones on 2026-12-12 and 13 through its screens, sheets and folder access, but that check placed and tapped no widget, so the reflective paths these rules keep were not reached.

**Acceptance:** CI's R8 release step passes on every pull request, and `app/proguard-rules.pro`
holds exactly the rules in the table.

**Since:** 2026-12-13 · unrecorded · migrated

### D-R304 · App version

**Rule:** `versionCode` and `versionName` in `app/build.gradle` are the app's only version, with no
second copy to keep in step; the Settings screen's Version row reads it back at runtime from
`PackageInfo` (the installed package's `versionName`, or "?" if the package manager cannot answer).
A release bumps both values in `app/build.gradle`, and `versionCode` never goes down. Each release
is tagged `v<versionName>`, an annotated tag on the `main` commit the release build came from; if
that tag already exists, the release needs a `versionName` and `versionCode` bump first.

**Why:** Android refuses to install a lower `versionCode` over a higher one as an update.

**Evidence:** `app/build.gradle` (`app/build.gradle:17-18`); `appVersion` (`SettingsPlatform.kt:74-76`) returns the installed package's `versionName`, and the row shows it (`SettingsScreen.kt:247`).

**Acceptance:** `SettingsScreenTest` passes `everyRowShowsItsValue()`, whose Version row shows the
version the platform reports; each release's `versionCode` is higher than the one before, and
`git tag -n` shows an annotated `v<versionName>` tag on the `main` commit of each release.

**Since:** 2026-12-12 · owner · agreed rewording

### D-R305 · Gradle daemon settings

**Rule:** `android/gradle.properties` sets the build options below.

**Why:** Parallel builds are deliberately off: on a 16 GB machine parallel Kotlin daemons can run
out of memory, and running out does not produce a clean error — the daemon dies, and if it dies
mid dependency-transform every later build fails with a misleading "failed to transform
&lt;some&gt;.aar" until `~/.gradle/caches/<ver>/transforms` is deleted by hand. Caching is on
since it costs disk rather than memory and keeps an edit to one file from recompiling the whole of
Kotlin and Compose. The heap is raised since Kotlin plus the Compose compiler needs more than the
stock 1536m.

**Values:**

| Setting | Value |
|---|---|
| `org.gradle.parallel` | off |
| `org.gradle.caching` | `true` |
| daemon heap | 2 GB (`-Xmx2048m`) |

**Evidence:** `android/gradle.properties`, which records both failure modes.

**Acceptance:** `android/gradle.properties` does not turn on `org.gradle.parallel`, sets
`org.gradle.caching=true`, and has `-Xmx2048m` in `org.gradle.jvmargs`.

**Since:** 2026-10-22 · unrecorded · migrated

Two failure modes are environmental rather than code: the daemon that runs out of memory
(R305), and daemons that interrupted builds leave resident. When a build starts failing for no
apparent reason, `gradlew --stop` is the fix, not a code change.

From a clean checkout to an installed APK:

1. `cd android`
2. `./gradlew assembleDebug` (`gradlew.bat` on Windows)
3. `adb install -r app/build/outputs/apk/debug/app-debug.apk`

The release equivalent, after creating `keystore.properties`, is `./gradlew assembleRelease` and
`app/build/outputs/apk/release/app-release.apk`. Opening `android/` in Android Studio works the
same way; it writes `local.properties` for you.

### D-R323 · Where the tests stop

**Rule:** Tests stop at the platform: `testDebugUnitTest` runs each kind of code as its row below
says, and CI runs it with `assembleDebug` and `-Proborazzi.test.verify=true`, then an R8
`assembleRelease`. The fakes are only as true as the folder contract, so `SafFolder` itself (the
atomic swap through `DocumentsContract`, SAF naming, the grant), real alarm delivery and a widget
on a launcher are not exercised; behaviour is still verified by install-and-look on a real device.

**Values:**

| Code | Run against |
|---|---|
| The domain code | itself |
| The storage layer and conflict scan | fake folders: `FakeFolder.kt`, and `FileFolder.kt`, a real directory that copies the `.tmp`-and-rename swap |
| The scheduler | Robolectric's `AlarmManager` |
| The screens and sheets | Compose's test rules |
| The palettes | Roborazzi screenshots |
| The widgets | their Glance layouts and resources |

**Evidence:** The folder contract: R207; the tasks and CI: R291 and R294; R27. What the tests do not reach was verified on a device (appendix A.3).

**Acceptance:** none: it says where the tests stop; R27's check covers what they run.

**Since:** 2026-12-12 · builder · migrated

## 9. Known limitations and deliberate non-goals

Everything here is working as designed or is a known open item. What is listed is what a
maintainer coming back in a year is likely to mistake for a defect, with the reason it is the way
it is.

### I-R306 · Widget row floor on the test phone's launcher

**Rule:** The Android 11 test phone's launcher never offers a widget a one-row size: no widget on
the device, this app's included, shrinks below two rows, whatever floor it declares (R189 and
R196). That phone ignores `targetCellWidth` and `targetCellHeight`, so placement and resize there
are the launcher's choice alone.

**Evidence:** Each declared value reached the system (`dumpsys appwidget`), and no other widget on the device, including 44 that declare both resize directions, shrinks below two rows either. Re-observed on 2026-10-12 with the release build: the test phone placed Spotlight at two rows and its resize handle would not go lower.

**Not:** Lower floors or a lower `minHeight` to reach one row: floors of 90, 40 and 32 dp and
`minHeight` of 96 and 40 dp were all tried, and the launcher still gave two rows.

**Since:** 2026-10-12 · unrecorded · migrated

### I-R307 · Splash screen on Android 12 and up

**Rule:** Android 12 and up shows a splash screen whether the app wants one or not, with no
opt-out, so the app brands it and keeps it up until the cold-start load is done (R20). At minSdk
30 the launch theme is a plain alias of the app theme: the same build opens instantly on
Android 11 and shows a brief splash on 13, and that is the OS.

**Evidence:** `values-v31/styles.xml` brands it; `installSplashScreen()` (`MainActivity.kt:54-56`) runs on API 31+ only; the launch theme at `values/styles.xml:19`.

**Since:** 2026-10-22 · unrecorded · migrated

### I-R308 · Exact alarms on a build that hides their screen

**Rule:** Exact alarms are denied by default and reached only through the "Alarms & reminders"
screen (R159). On an OEM build that hides that screen, the Settings row's request fails quietly
(R160), and reminders may arrive late until the user finds the setting.

**Evidence:** `openExactAlarmSettings()`, `SettingsPlatform.kt:60-64`, whose `start()` swallows a missing screen, `SettingsPlatform.kt:80-81`.

**Since:** 2026-10-22 · unrecorded · migrated

### A-R309 · Widget font

**Rule:** Widget text uses Glance's platform default font, not the app's own fonts, and that
default is assumed to be Roboto. On a device whose default differs, the widget picker's preview
images look slightly off from the live widget; the live widget itself is unaffected.

**Evidence:** None of the three widget composables sets a custom `FontFamily` (appendix A.1). The previews are drawn in Roboto (R202). Not checked: that the default is Roboto on every device and launcher.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R310 · Nothing server-side

**Rule:** With no network (R11) there is no server-side anything: no cloud backup, remote fonts or
update checks, ever; R28 rules out accounts and R29 crash reporting and analytics. Backup is a
file in the user's own folder.

**Evidence:** The backup file: R12; R74.

**Acceptance:** none: it follows from R11, whose checks cover it.

**Since:** 2026-12-12 · builder · migrated

### D-R311 · Uninstalling

**Rule:** Uninstalling the app does not delete the user's data, because it was never in
app-private storage.

**Evidence:** The data lives in the user's folder: R12.

**Acceptance:** After an uninstall, every file the app wrote to the sync folder is still there.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R312 · Cost of an overwrite

**Rule:** `writeFile` replaces a file by write-then-rename, so an overwrite costs two extra file
operations, a create and a delete, which the external-storage provider turns into media-store
work. Writes are queued off the UI, so only bulk overwrites (a backup imported over existing data)
are noticeably slower. The swap leaves a few milliseconds in which `<name>` is absent; a Syncthing
scan that lands there sees a delete followed by a re-create, which the next scan undoes.

**Why:** A sync app or a killed process never sees a truncated record.

**Values:**

| Write, on the Android 11 test phone | Time |
|---|---|
| overwrite, write-then-rename | ~350 ms |
| overwrite, the old truncate-and-write | ~50 ms |
| new file | ~125 ms |

**Evidence:** `replaceAtomically()`, `SafFolder.kt:190-213`; R212. The times were measured with the web build, which used the same sequence. Not checked: the times natively; they were not re-measured (appendix A.3, 2026-10-22).

**Acceptance:** none: the swap through `DocumentsContract` runs only on a device, and the JVM
tests do not reach it (R323); it was verified on the Android 11 test phone by planting each crash
state by hand (appendix A.3, 2026-10-12).

**Not:** The old truncate-and-write: faster, but a sync app or a killed process could see a
truncated record.

**Since:** 2026-10-12 · unrecorded · migrated

### D-R313 · The swap's leftovers

**Rule:** `<name>.tmp` and `<name>.bak` exist only during a write or after a crash, and no listing
in the app matches them, but Syncthing carries them like any other file. A `.stignore` with
`*.tmp` and `*.bak` in the sync folder keeps them local; the app does not write one.

**Evidence:** The listings match `.json` only, `CachedStore.kt:324`, and `.json`/`.b64` for conflict copies.

**Acceptance:** No code in the app writes a `.stignore`, and no listing in the app returns a
`.tmp` or `.bak` name.

**Since:** 2026-10-12 · unrecorded · migrated

### D-R314 · Conflict naming

**Rule:** Conflict handling understands only Syncthing's naming. A sync tool that names conflicts
differently, or silently picks a winner, is invisible to this app.

**Evidence:** `CONFLICT_RE`, `Conflicts.kt:54`; R97.

**Acceptance:** `StorageTest` passes
`conflictTheNewerConflictCopyWinsAndTheOlderRecordIsKeptAsLost()` on a copy named as Syncthing
names it; a copy named any other way is not scanned.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R315 · Widgets show a snapshot

**Rule:** Widgets never compute a date: a summary pushed on an earlier local day waits for the
rebuild of R183. A skin change reaches them only through this device's copy of the settings, so
one made on another device shows on this one's widgets after this device next reads the folder:
a cold start, a pull-to-refresh, or that day-change rebuild.

**Evidence:** `refreshIfStale()`, `WidgetPusher.kt:68-75`; R182.

**Acceptance:** `WidgetDataPathTest` passes `aSkinOrModeChangePushesOtherSettingsDoNot()`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R316 · Theme at cold start on Android 11

**Rule:** On Android 11 a non-default theme flashes blue and light at cold start: the saved theme
sits behind the cold-start load, and below API 31 no splash covers it, so the window shows
Cyanotype light's `bg` until the load is done. On Android 12 and up the splash is kept up for the
load (R307), so the saved theme is the first thing drawn.

**Evidence:** R244.

**Acceptance:** On Android 11 a cold start with a saved non-default theme shows Cyanotype light's
`bg` until the load is done; on Android 12 and up the first frame after the splash is the saved
theme.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R317 · Edge-to-edge on Android 15 and up

**Rule:** Edge-to-edge draws the same way on every version from Android 11 up, so Android 15 and
up, where it is enforced, gets the layout the older phones get. The bottom edge is left to the
insets as the rows below say.

**Values:**

| Element | At the bottom edge |
|---|---|
| The last element of each screen | pads by `bottomInsets` |
| Sheets | pad by the navigation bar |
| List content | scrolls behind the navigation bar, which is transparent over the page rather than black |
| A text field with the keyboard up | sits above the keyboard, the top bar still on screen (R254) |

**Evidence:** `enableEdgeToEdge()` (`MainActivity.kt:58`); R253 and R254. Seen with the 1.0.0
release build on an Android 16 phone (gesture bar) and an Android 14 phone (3-button bar),
2026-12-12: home, friend detail, settings, groups, the add form, the theme sheet and the folder
ask, each row above holding; with the keyboard up, the "Next time, ask about" and "New group"
sheets sit above it, as Material pads a sheet's own window for it. The same pass found the
keyboard panning the window, fixed under R254. On the Android 11 test phone (3-button bar),
2026-12-12 and 13: home with the search field focused and the keyboard up, the add form with the
keyboard down and up, groups with the "New group" sheet and the keyboard up, settings to its end
and the theme sheet, each row above holding.

**Acceptance:** On a phone running Android 15 or later, every row above holds on home scrolled to
its end, friend detail, settings, groups, the add form and a sheet, with the keyboard down and up.

**Since:** 2026-12-13 · builder · migrated

## 10. Structure and navigation

### D-R18 · Package layout

**Rule:** All source is in the one module, `:app`, under `android/app/src/main/java/com/hazia/forgetmenot/`, split into the packages below by what may depend on what. `domain/` is pure Kotlin with no Android imports.

**Values:**

| Package | Holds |
|---|---|
| `domain/` | the record models (`Models.kt`), the constants (`Config.kt`), `classify()`, dates, merging, reminder arithmetic, text (ids, vCard, iCalendar), share text, backup validation |
| `data/` | `CachedStore.kt`, `SafFolder.kt`, `FolderFs.kt`, `StoragePaths.kt`, `Records.kt`, `Conflicts.kt`, `SyncSession.kt`, `Backup.kt` |
| `reminders/` | the scheduler, the exact-alarm check, the notification receiver and its buttons, the boot receiver |
| `integrations/` | the contacts provider, the Photo Picker and avatar decoding, message links, the share and calendar intents |
| `widget/` | the three Glance home-screen widgets and the summary they read |
| `ui/theme/` | colours, sizes, type and the theme tokens |
| `ui/screens/<name>/` | one package per screen: `home`, `detail`, `add`, `settings`, `groups` (with group detail and its three sheets) |
| `ui/sheets/` | the shared sheets and their machinery, including `ConflictsSheet.kt`, which is not `data/Conflicts.kt` |

**Evidence:** `android/settings.gradle:1`.

**Acceptance:** No file under `domain/` imports from `android.` or `androidx.`.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R19 · Dependency wiring

**Rule:** Wiring is manual dependency injection. One `AppContainer` per process holds the store, records, reminder scheduler, widget pusher, conflicts, backup and sync session as lazy members, reached through `AppContainer.from()` rather than a custom Application class, so receivers and widgets that run without the activity get the same objects. Its `started` is the cold-start load, run once per process, and the conflict scan follows it in the background.

**Evidence:** `AppContainer` (`AppContainer.kt:23-31`); `AppContainer.from()` (`AppContainer.kt:65-68`); `started` (`AppContainer.kt:53-60`).

**Acceptance:** The manifest names no custom `Application` class, and nothing outside `AppContainer` constructs the members it holds.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R20 · Single activity

**Rule:** `MainActivity` is a plain `ComponentActivity`, the only activity, with `launchMode="singleTask"`. It holds the system splash until the cold-start load is done, then sets the Compose content: the theme, the navigation host and the one app-wide toast. Every `onResume()` reschedules the reminders and pushes the widgets, and `onNewIntent()` takes a widget's `forgetmenot://friend/<id>` while the app is running.

**Evidence:** `MainActivity` (`MainActivity.kt:38`); `installSplashScreen()` (`MainActivity.kt:54-56`); `onResume()` (`MainActivity.kt:114-123`); `onNewIntent()` (`MainActivity.kt:126-130`).

**Acceptance:** The manifest declares one activity, and tapping a widget row while the app is open shows that friend without a second activity instance.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R21 · Navigation graph

**Rule:** `ui/AppNavHost.kt` is the navigation graph, built with Navigation Compose and typed routes (kotlinx.serialization): one route class and one `composable<…>` line per screen, each reserved for its screen, so a change to one screen edits only its own line. `friendIdFromUrl()` checks a deep link's id before the graph navigates to it.

**Why:** Changes to two screens, made in parallel sessions, never touch adjacent lines.

**Evidence:** The route classes at `AppNavHost.kt:27-33` and the `composable<…>` lines at `AppNavHost.kt:66-74`; `friendIdFromUrl()` (`AppNavHost.kt:43-48`). `CLAUDE.md` gives the same rule to sessions, under "Avoiding conflicts between parallel sessions".

**Acceptance:** `DeepLinkTest.kt` passes, and a change to one screen's navigation edits only that screen's route class and `composable<…>` line.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R22 · Screens

**Rule:** The app has the six screens below, one route each; home is the start destination.

**Values:**

| Route | Shows |
|---|---|
| `HomeRoute` | search; the three sections, or with Smaller home on, the three people most worth a hello and "Show everyone"; a Log button per row; Add friend, Groups and Settings in the top bar; a full-width "Add a friend" while the list is empty; the no-folder, read-only, sync-conflict and reminders-off banners; pull-to-refresh |
| `FriendRoute(id)` | avatar ring; last in touch and where the friend stands against their cadence ("Due 9 days ago", "Due in 5 days", from `dueStatus()`); tags; "Log today" and "Earlier…"; Message, Plan something and Share; what to ask next time; how you met; birthday with "Mark as wished", anniversary and the friend's own dates; gift ideas; cadence; the pause switch and pause-until date; any snooze; the reach-out history; notes with their filter chips; Archive |
| `AddRoute(editId)` | adding and editing; a non-null `editId` is the friend being edited |
| `SettingsRoute` | theme; Smaller home; recent changes; archived friends; quiet mode; notification, exact-alarm and battery status, with a state that holds reminders back drawn in the warn colour and "tap to fix"; tag check-in defaults; sync folder and conflicts; backup export and import; version |
| `GroupsRoute` | the list of groups, each with a one-line next-event teaser |
| `GroupDetailRoute(id)` | members, events, rename, delete |

**Evidence:** The route classes at `AppNavHost.kt:27-33`.

**Acceptance:** `HomeScreenTest.kt`, `DetailScreenTest.kt`, `AddScreenTest.kt`, `SettingsScreenTest.kt`, `GroupsScreenTest.kt` and `GroupDetailScreenTest.kt` pass, each driving its screen's row.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R23 · Add friend placement

**Rule:** Add friend is a button in the home top bar.

**Evidence:** The layout critique of 2026-11-21 moved it there.

**Acceptance:** Home has no floating button, and with the keyboard up during a search every result's Log button can be tapped.

**Not:** A floating action button: it sat on the Log column, over the lowest row's Log at rest and, with the keyboard up during a search, over most of a result's Log.

**Since:** 2026-11-21 · unrecorded · migrated

### D-R24 · Back stack

**Rule:** The back stack is the navigation library's: each forward move is a `navigate()`, and back, from the system gesture or a screen's own back button, pops it; from home it leaves the app. Back and save from each screen go where the row below says.

**Values:**

| Screen | Back or save goes to |
|---|---|
| Groups | home, the only way in |
| Group detail | groups, the only way in |
| Add, for a new friend | home, on back or save |
| Add, editing a friend | that friend, on back or save |
| A friend opened from a group's member list | that group |
| A friend opened from a widget | the friend is shown with `launchSingleTop`, so a second tap does not stack it twice |

**Evidence:** `AddDestination.kt:18-22`, `GroupsDestinations.kt:15-17`; `FriendDestination()` (`FriendDestination.kt:16-27`); `AppNavHost()` (`AppNavHost.kt:60-64`).

**Acceptance:** `AddDestinationTest.kt` and `DeepLinkTest.kt` pass, and back from each row's screen lands where the row says.

**Not:** A hand-wired back map, as the web build had: the stack reproduces it by construction and does better on the friend screen.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R25 · Add form state

**Rule:** The add form is seeded once per visit and kept in a ViewModel scoped to that back-stack entry, so recomposition, rotation, a resume or a resolved conflict never clobber half-typed fields. A new visit is a new entry with a freshly seeded form.

**Evidence:** `AddVisit`, `AddDestination.kt:15-16`.

**Acceptance:** A name typed on the add form survives a rotation and a resume; leaving the add screen and opening it again starts from a freshly seeded form.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R26 · Overlay sheets

**Rule:** Everything else that looks like a screen is an overlay sheet drawn over the current one, and none is a route. Each is a Material modal bottom sheet with a heading and a Close button, framed by `AppSheet()`, except the three group sheets, which `GroupSheet()` frames. A sheet lives in `ui/sheets/` unless only one screen opens it; then it lives with that screen, as the rows below say.

**Values:**

| Sheets | Live in |
|---|---|
| cadence picker, log-date picker, add a date, reach-out kind, add-note, theme, tag defaults, archived friends, recent changes, sync conflicts, contacts import, the question sheet | `ui/sheets/` |
| onboarding prompt | home |
| group edit, group members, group event | the groups screens |

**Evidence:** `AppSheet()` (`SheetCore.kt:106-128`); the group sheets at `GroupSheets.kt:60-63`.

**Acceptance:** `SheetsUiTest.kt` and `SheetAccessibilityTest.kt` pass, and no sheet has a route in `AppNavHost.kt`.

**Since:** 2026-12-12 · builder · own words

### D-R27 · Tests

**Rule:** The tests are JVM unit tests under `android/app/src/test/`, mirroring the main packages and run by `testDebugUnitTest`. Each kind of code is tested as its row says.

**Values:**

| Code | Tested by |
|---|---|
| pure logic | direct unit tests |
| screens, sheets, widgets, the scheduler | Robolectric |
| the palette screenshots in `ui/theme` | Roborazzi, against the PNGs committed under `src/test/screenshots/` |
| this spec's citations | `SpecCitationsTest`, every `file:line` above the appendix |
| the manifest, and nothing of the web build left | `BuildHygieneTest` |
| the release build's merged manifest, backup and cleartext rules | `ReleaseManifestTest` |

**Evidence:** `nothingNamesTheOldRuntime()` (`BuildHygieneTest.kt:43-64`).

**Acceptance:** `./gradlew testDebugUnitTest -Proborazzi.test.verify=true` passes in CI.

**Since:** 2026-12-11 · builder · migrated

## Acceptance list

- R01 · Jobs: Each job can be done from the screens in R22, and its row's result holds.
- R31 · Where each job is done: `HomeScreenTest` passes `logTapLogsTodayWithUndo()`, and `ReminderActionsTest` passes `loggedItAddsAReachOutNowAndWritesItToTheFolder()`.
- R02 · Cadence: A friend saved with no `cadenceDays`, or with 0 or a negative value, classifies and schedules as a 90-day friend; the cadence sheet offers exactly the six presets.
- R03 · Reach-out log: Each row's control adds or removes exactly one entry in `contacts`; adding a friend with a first note, or adding a note later, leaves `contacts` unchanged.
- R04 · Notes: The detail screen shows the three chips with "All time" selected on opening, and each chip shows the notes its row names.
- R05 · Classification: With a 30-day cadence, a friend with no reach-out is `RECENT` with code `new`, and last reach-outs 9, 10, 29 and 30 days back give `RECENT`, `COMING`, `COMING` and `THINKING`; a paused friend 60 days past due is `RECENT`.
- R06 · Home section titles: Home shows these exact titles, in this order, over the matching sections, and no title over an empty section.
- R07 · Tags as cadence presets: On a form with cadence 90, picking "Family" sets it to 30 and dropping "Family" leaves 30; deleting a tag two friends wear leaves both cadences unchanged, and its Undo puts the tag back on both.
- R08 · Starter tags: A new, empty folder gets exactly these three tags; a folder whose tag index exists but lists no tags gets none.
- R09 · Groups: Deleting a group with two members leaves both members' records unchanged on disk.
- R10 · Archiving: An archived friend is in no home section, search result, widget or scheduled reminder, and is listed under "Archived friends" with restore and delete.
- R11 · No network: `BuildHygieneTest` passes `noInternetPermission()` and `backupIsOff()`, and `ReleaseManifestTest` passes: the release build's merged manifest has no `INTERNET` and no permission the test does not list, backup is off, cleartext is blocked, and cloud backup and device transfer each exclude every domain.
- R12 · User-owned data folder: With a folder picked, saving a friend writes `friends/<id>.json` in it; with none picked, no record is written anywhere, including the app's private storage; `DeviceStateTest` passes, so every preferences file the code opens and every other local storage it uses is a row of the device table.
- R13 · One Gradle build: After a full build, `git status` shows no new untracked files, and `BuildHygieneTest` passes `theWebBuildIsGone()`.
- R14 · Android API levels: `android/variables.gradle` holds these three values and `android/app/build.gradle` sets none of its own.
- R15 · Confirmations and undo: Each "asks first" action shows the question and changes nothing when it is cancelled; each "acts at once" action shows no question, shows a toast with Undo, and can be undone from Settings, "Recent changes".
- R16 · First-run permission asks: On a fresh install with both permissions missing, home shows the folder step and then the notifications step, once each; a step that was dismissed does not come back after a restart; no first-run step asks for exact alarms; closing the notification dialog with Back opens no settings screen.
- R17 · No-folder banner: With no folder the banner shows and a tap on it opens the picker; once a folder is picked the banner goes; if the grant is then lost, the banner is back on the next resume.
- R33 · Record types: No model in `domain/Models.kt` holds another record type as a field; a friend's tags and a group's members are lists of ids.
- R34 · On-disk format of the web build: `RoundTripTest` passes `everyRecordWrittenBackUnchangedIsByteIdentical()`, and `JsParityTest` passes `modelsRoundTripSpecFieldNames()`.
- R35 · Decoding a record: `JsParityTest` passes `modelsRoundTripSpecFieldNames()`, which reads a friend with a field the models do not know; a friend whose `contacts` is missing or `null` decodes with an empty list.
- R36 · Saves merge over the stored record: `RoundTripTest` passes `anEditKeepsFieldsTheModelsDoNotKnowAndTheAvatarStaysASidecar()`.
- R37 · Friend record: `JsParityTest` passes `modelsRoundTripSpecFieldNames()`, which round-trips every field above; `AddFormModelTest` passes `aBlankNameSavesNothing()`; `LibTest` passes `birthdayToIsoUses1900ForAnUnknownYear()`.
- R38 · Cadence on disk: `CadenceEncodingTest` passes `aNullCadenceIsLeftOutAndASetOneIsWritten()` and `aBackupOfAFriendWithoutCadenceValidates()`; `JsParityTest` passes `modelsRoundTripSpecFieldNames()`, which reads a quoted cadence.
- R39 · Friend timestamps: `BackupAndRecordsTest` passes `savingStampsAndDeletingAFriendLeavesNoDanglingMembers()`, and `RoundTripTest` passes `aGiftStampedInMillisecondsStillLoads()`.
- R40 · A record that cannot be decoded: A friend file with a non-numeric `updatedAt` loads without an error, is in no list, and its file is unchanged on disk.
- R41 · Order of reach-outs: `LibTest` passes `latestContactPicksTheNewestDateNotTheFirstEntry()`.
- R42 · Day of a back-dated reach-out: `SheetLogicTest` passes `aBackDatedLogIsNoonLocalTime()`, `SheetsUiTest` passes `saveLogsThePickedDateWhichDefaultsToToday()`, and `LibTest` passes `localDateIsoIsTheLocalCalendarDay()`.
- R43 · Reach-out kind: `LibTest` passes `addContactKeepsAKnownKindAndIgnoresAnythingElse()` and `mergeFriendLogsKeepsBothSidesEntriesTheWinnersFieldsAndAddsNothingTwice()`; `SheetsUiTest` passes `aQuickPickLogsAtNoonWithTheChosenKind()` and `kindSetsAndClearsTheLoggedReachOutsKind()`; `DetailScreenTest` passes `messageThenReturnOffersToLogItOnceAndLogItLogsAText()`; `DetailFormatTest` passes `lastInTouchNamesTheKindOfTheNewestReachOut()`.
- R44 · Tag record: `AddFormModelTest` passes `aTagDeletedWhileTheFormIsOpenIsDroppedOnSave()` and `pickingATagCopiesItsCadenceAndDroppingItKeepsTheCadence()`.
- R45 · Group record: `BackupAndRecordsTest` passes `savingStampsAndDeletingAFriendLeavesNoDanglingMembers()`, and `GroupDetailScreenTest` passes `addingAnEventSavesTitleDateAndRepeat()`.
- R46 · Settings record: With no settings stored, `getSettings()` returns the four defaults; `RoundTripTest` passes `settingsCarryTheLavenderSkinAndOledMode()`.
- R47 · Seen first-run steps: `HomeModelTest` passes `aSeenStepOutlivesSettingsThatWereNeverSaved()`, and `HomeScreenTest` passes `dismissedStepsStayDismissedAfterARestartWithNoFolder()`.
- R48 · Id generation: `JsParityTest` passes `modelsRoundTripSpecFieldNames()`, which checks that a new id passes `isValidId()`.
- R49 · Id validation: `LibTest` passes `isValidIdRejectsAnythingThatCouldSteerAPath()`, `StorageTest` passes `loadInvalidIdsInAnIndexAreDropped()`, and `DeepLinkTest` passes `invalidIdsGiveNothing()`.
- R50 · Storage keys: `Keys` defines exactly these keys and builders, each beginning `fm_`.
- R51 · The cache is the only store: `DeviceStateTest` passes `theCodeKeepsOnlyWhatR12Lists()`, and `RoundTripTest` passes `anEditKeepsFieldsTheModelsDoNotKnowAndTheAvatarStaysASidecar()`.
- R52 · Store calls: `read()` of a key never written returns `null` and `key in store` is false; a `write()` is readable at once, before its file lands; each change raises `revision`.
- R53 · Write queue: `StorageTest` passes `twoQuickWritesOfOneKeyLandInOrderEvenWhenTheFirstIsSlower()`.
- R54 · Waiting for queued writes: `StorageTest` passes `aWriteMadeDuringAPickIsOnDiskWhenItsFlushReturns()`; `ReminderActionsTest` passes `loggedItAddsAReachOutNowAndWritesItToTheFolder()`; `WidgetDataPathTest` passes `theTickWritesTheReachOutToTheFolder()`.
- R55 · A write that fails: `NoFolderLogTest` passes `aWriteThatFailsInAPickedFolderIsStillLogged()` and `aWriteWithNoFolderPickedIsNotLogged()`; `StorageTest` passes `aWriteTheFolderRefusesIsNotedAsUnsaved()`.
- R56 · One thread for folder calls: Every `FolderFs` call in `CachedStore` runs inside `withContext(io)`, and `io` is limited to one thread.
- R57 · Key to path: `StorageTest` passes `keyToPathRecordsGoInTheirDirectoryIndexesAtTheRootBadIdsThrow()`.
- R58 · Folder interface: `CachedStore` reaches the folder through no other type than `FolderFs`.
- R59 · Folder implementations: `StorageTest`, `MissingFolderTest`, `BackupAndRecordsTest` and `RoundTripTest` run against `FakeFolder` or `FileFolder` and pass.
- R60 · Before a folder is picked: `NoFolderLogTest` passes `aWriteWithNoFolderPickedIsNotLogged()`; `MissingFolderTest` passes `noFolderPickedYetIsStillAbsentNotFailed()`; `StorageTest` passes `adoptAnEmptyFolderReceivesEverythingInMemory()` and `adoptAFolderWithDataWinsAndFriendsMadeBeforeThePickAreAddedToIt()`; `BackupAndRecordsTest` passes `exportRefusesWithoutAFolder()`; `WidgetDataPathTest` passes `withNoFolderTheSummaryHoldsNoOne()` and `aRevokedGrantEmptiesTheSummary()`; `ReminderSchedulerTest` passes `withNoFolderNothingIsArmedOrKept()` and `aRevokedGrantCancelsTheOldPlan()`; `HomeScreenTest` passes `dismissedStepsStayDismissedAfterARestartWithNoFolder()`.
- R61 · Sync folder layout: `StorageTest` passes `loadIndexesRecordsSettingsAndAvatarSidecarsComeBackIntoMemory()`, and `RoundTripTest` passes `everyRecordWrittenBackUnchangedIsByteIdentical()` on a folder in this layout.
- R62 · When the folder is loaded: `MissingFolderTest` passes `aPresentFolderLoadsAsBefore()`, and `HomeScreenTest` passes `pullToRefreshReadsTheFolderAgain()`.
- R63 · Reading the folder in batches: `StorageTest` passes `loadIndexesRecordsSettingsAndAvatarSidecarsComeBackIntoMemory()`; `READ_BATCH` is 100, and `fsReadMany()` passes no more than that many paths to one `readFiles()` call.
- R64 · What counts as absent: `StorageTest` passes `readFileStrictOnlyNotFoundAndNoFolderSelectedAreAbsent()` and `loadAnAbsentIndexLeavesItsKeyOutSoSeedingCanTellANewInstall()`.
- R65 · An index that cannot be read: `StorageTest` passes `loadATruncatedIndexIsRebuiltFromItsDirectoryAndWrittenBack()` and `loadAnUnreadableIndexWhoseDirectoryCannotBeListedEitherThrows()`; `BackupAndRecordsTest` passes `seedingPlantsTheStarterTagsOnlyWhenThereIsNoTagIndex()`.
- R66 · Read-only session: `MissingFolderTest` passes `aVanishedFolderMakesTheSessionReadOnly()`; `StorageTest` passes `aReadOnlySessionPushesNothingToTheWidgetsAndLeavesTheRemindersAlone()`; `ReminderSchedulerTest` passes `aReadOnlySessionLeavesTheScheduleAsItWas()`; `WidgetDataPathTest` passes `readOnlyKeepsTheLastGoodSummary()` and `theTickWritesNothingInAReadOnlySession()`; `ReminderActionsTest` passes `aReadOnlySessionRefusesTheEdit()`; `HomeScreenTest` passes `readOnlySessionNeitherRefreshesNorWrites()`; `AddFormModelTest` passes `aReadOnlySessionKeepsTheSaveInMemoryOnly()`; `GroupDetailScreenTest` passes `aReadOnlySessionWritesNothingToTheFolder()`; `SheetsUiTest` passes `aReadOnlySessionSaysWhyAConflictCannotBeResolved()`; `BackupAndRecordsTest` passes `seedingPlantsTheStarterTagsOnlyWhenThereIsNoTagIndex()`.
- R67 · Read-only notices: `ReadOnlyNoticeTest` passes `aReadOnlyStartSaysItOncePerProcess()` and `aWritableStartSaysNothing()`; `HomeScreenTest` passes `readOnlySessionSaysTheFolderIsUnreadableAndSkipsOnboarding()`.
- R68 · Leaving a read-only session: `StorageTest` passes `adoptALoadThatFailsPartwayLeavesTheSessionAsItWasFromAReadOnlyOne()`, `adoptAReadOnlySessionRefusesToCopyItsPartialCacheIntoAnEmptyFolder()` and `anAdoptionThatFailsAfterItsLoadLeavesTheSessionReadOnly()`; `SettingsActionsTest` passes `aReadOnlySessionWhosePickFailsStaysReadOnly()`; a read-only session that picks a folder with data that loads cleanly is writable again.
- R69 · A record file that is missing: `StorageTest` passes `loadAnIndexIdWithNoRecordLeavesNoKeyNotANull()`.
- R70 · A picked folder that is gone: `MissingFolderTest` passes `aVanishedFolderMakesTheSessionReadOnly()`, `anEditAfterTheFolderComesBackDoesNotOverwriteIt()` and `noFolderPickedYetIsStillAbsentNotFailed()`; `HomeScreenTest` passes `readOnlySessionSaysTheFolderIsUnreadableAndSkipsOnboarding()`.
- R71 · Group files of the older layout: `StorageTest` passes `loadAGroupMissingFromGroupsIsFoundAtItsOldRootLocation()`.
- R72 · Avatar sidecar file: `StorageTest` passes `persistAnAvatarGoesToItsSidecarAndTheRecordKeepsOnlyTheMarker()`, `persistClearingAnAvatarDeletesItsSidecar()` and `persistDeletingAFriendDeletesTheRecordAndItsSidecar()`.
- R73 · Avatar marker decoding: `StorageTest` passes `loadAnUnreadableAvatarSidecarReadsAsNoAvatar()` and `loadIndexesRecordsSettingsAndAvatarSidecarsComeBackIntoMemory()`; no friend file the conflict paths write holds a `data:` URI.
- R74 · Backup file: `BackupAndRecordsTest` passes `exportWritesEveryRecordAsAJsonStringUnderTheLocalDateAndInstallTag()` and `exportRefusesWithoutAFolder()`.
- R75 · Backup file name: `BackupAndRecordsTest` passes `exportWritesEveryRecordAsAJsonStringUnderTheLocalDateAndInstallTag()`.
- R76 · Backup version: `BackupAndRecordsTest` passes `importRefusesNewerEmptyCorruptAndUnreadableFiles()`.
- R77 · Backup in a read-only session: `SettingsActionsTest` passes `aReadOnlySessionNeitherExportsNorImports()` and `exportWithoutAFolderSaysWhereToPickOne()`.
- R78 · Backup that is refused: `LibTest` passes `validateBackupDataRejectsMalformedRecords()` and `validateBackupDataAcceptsAWellFormedBackup()`; `BackupAndRecordsTest` passes `importRefusesNewerEmptyCorruptAndUnreadableFiles()`; `SettingsActionsTest` passes `importRefusesWhatItCannotUse()`.
- R79 · Backup values that are repaired: `LibTest` passes `validateBackupDataSkipsNullRecordsFromOlderExportsInsteadOfRefusingTheFile()`, `isValidAvatarAcceptsOnlyBase64PngJpegDataUris()`, `validateBackupDataDropsMalformedNewFriendFieldsButKeepsTheFriend()`, `validateBackupDataDropsAMalformedPauseOrSnoozeDateButKeepsTheFriend()`, `giftIdeasMergeByIdAndMalformedOnesAreDroppedFromABackup()` and `validateBackupDataDropsAnUnknownKindButKeepsTheReachOut()`; `BackupAndRecordsTest` passes `importAcceptsTheLavenderSkinAndCoercesAnUnknownOne()`.
- R80 · Import replaces: `BackupAndRecordsTest` passes `importWritesFirstThenPrunesWhatTheBackupLacked()`; `SettingsActionsTest` passes `importAsksAndADeclineChangesNothing()` and `anAcceptedImportReplacesTheDataAndGoesHome()`.
- R81 · Sync hint in Settings: `SettingsScreenTest` passes `everyRowShowsItsValue()`, which finds the hint under the folder row.
- R82 · Folder picker: `HomeScreenTest` passes `noFolderBannerOpensThePicker()` and `onboardingFolderStepLaunchesThePicker()`; a folder picked after a rotation with the picker open is still adopted.
- R83 · Folder pointer names: `SafFolderGrantTest` passes `aGrantTheWebBuildStoredIsFound()`.
- R84 · A pick refused or cancelled: `SettingsActionsTest` passes `aCancelledPickChoosesNothing()`; a provider that refuses a lasting write grant gives the same toast and leaves the current folder in place.
- R85 · Provisional grant: `SafFolderGrantTest` passes `keepReleasesTheOldGrant()`, `revertGoesBackToTheOldFolderAndLetsTheNewGrantGo()` and `revertWithNoEarlierFolderForgetsThePick()`.
- R86 · Grant checked on every call: `SafFolderGrantTest` passes `nothingStoredMeansNoFolder()` and `aStoredUriWhoseGrantIsGoneMeansNoFolder()`.
- R87 · A grant lost mid-session: `StorageTest` passes `anEditMadeWhileTheGrantWasLostReachesTheFolderWhenItIsPickedAgain()`; `NoFolderLogTest` passes `aWriteWithNoFolderPickedIsNotLogged()`; `SettingsScreenTest` passes `withoutAFolderTheRowAndNoteSayNothingIsSaved()`; `BackupAndRecordsTest` passes `exportRefusesWithoutAFolder()`.
- R88 · Adopting a picked folder: `StorageTest` passes `adoptAnEmptyFolderReceivesEverythingInMemory()`, `adoptAFolderWithDataWinsAndFriendsMadeBeforeThePickAreAddedToIt()` and `adoptAReadOnlySessionRefusesToCopyItsPartialCacheIntoAnEmptyFolder()`; `SettingsActionsTest` passes `aPickedFolderIsAdoptedNamedAndKept()`.
- R89 · Changes the folder did not get: `StorageTest` passes `adoptAnEmptyFolderReceivesEverythingInMemory()`, `adoptAFolderWithDataWinsAndFriendsMadeBeforeThePickAreAddedToIt()`, `anEditMadeWhileTheGrantWasLostReachesTheFolderWhenItIsPickedAgain()`, `anEditMadeHereThatIsLaterThanOneFromElsewhereWinsAndKeepsBothSidesNotes()`, `anEditFromElsewhereThatIsLaterWinsAndThisDevicesCopyIsKeptBesideIt()`, `aDeleteMadeWhileTheGrantWasLostReachesTheFolderUnlessItsCopyChangedSince()`, `aFriendWhoseDeleteDoesNotGoThroughKeepsTheirGroup()`, `settingsChangedWhileTheGrantWasLostWinButFirstRunSettingsDoNot()`, `aWriteTheFolderRefusesIsNotedAsUnsaved()`, `aDeleteTheFolderRefusesIsNotedAsUnsaved()` and `theLosingCopyKeepsItsPhotoInASidecarOfItsOwn()`.
- R90 · Records a same-address folder lacks: `SafFolderGrantTest` passes `aPickOfTheStoredAddressIsTheSameFolderAndAnyOtherIsNot()`; `StorageTest` passes `aFriendDeletedElsewhereStaysDeletedWhenTheSameFolderIsPickedAgain()`, `aFriendAnotherFolderLacksIsCopiedIntoIt()`, `aFriendWhoseIndexTheFolderRefusedStaysWhenTheSameFolderIsPickedAgain()` and `aTagDeletedHereDoesNotBringBackAFriendDeletedElsewhere()`.
- R91 · A pick whose folder cannot be read: `SettingsActionsTest` passes `aFolderThatCannotBeReadIsReportedNothingWrittenAndTheGrantReverted()`, `aFolderWhoseLoadFailsIsRevertedAndTheSessionGoesOnAsItWas()` and `aReadOnlySessionWhosePickFailsStaysReadOnly()`; `StorageTest` passes `adoptALoadThatFailsPartwayLeavesTheSessionAsItWasFromAReadOnlyOne()`, `aLoadThatFailsDuringAnAdoptionKeepsTheChangesWaitingInMemory()` and `anAdoptionThatFailsAfterItsLoadLeavesTheSessionReadOnly()`.
- R92 · Writes held during an adoption: `StorageTest` passes `aWriteQueuedBeforeAPickLandsBeforeTheGrantChanges()`, `aSaveMadeWhileAFolderIsAdoptedIsHeldThenSettledOnTheAdoptedData()`, `aSaveMadeWhileAnAdoptionFailsIsKeptAndWritten()`, `aFriendCreatedAsAnAdoptionStartsIsCopiedOnce()` and `aFriendDeletedMidLoadButChangedElsewhereIsKept()`.
- R93 · Settling held writes: `StorageTest` passes `aSaveMadeWhileAFolderIsAdoptedIsHeldThenSettledOnTheAdoptedData()`, `aTagDeletedAsAPickStartsLeavesNoLostCopies()`, `aTagDeletedAsAPickStartsDoesNotBringBackAFriendDeletedElsewhere()` and `aFriendDeletedAsAPickStartsButChangedElsewhereKeepsTheirGroup()`.
- R94 · Flushing during a hold: `StorageTest` passes `aWriteMadeDuringAPickIsOnDiskWhenItsFlushReturns()`.
- R95 · Widgets and reminders during an adoption: `StorageTest` passes `widgetsAndRemindersWaitForAPickEvenOneThatFails()`.
- R96 · One pick at a time: `StorageTest` passes `twoPicksRunOneAfterTheOther()` and `aPickWhoseScreenGoesMidwayStillFinishes()`.
- R97 · Conflict copy pattern: `StorageTest` passes `conflictAnUnreadableCopyOrOneWithAForeignIdIsDeleted()`; a copy named with no device suffix is scanned as one with it is.
- R98 · Conflict treatment by content: Each row's rule passes its own Acceptance.
- R99 · Index conflicts: `StorageTest` passes `conflictIndexCopiesAreMergedAndRecordsTheyBringInAreLoaded()`.
- R100 · Settings and avatar conflicts: `StorageTest` passes `conflictSettingsAndAvatarCopiesAreDroppedWithoutAsking()`.
- R101 · Record conflicts with differing stamps: `StorageTest` passes `conflictTheNewerConflictCopyWinsAndTheOlderRecordIsKeptAsLost()` and `conflictAnOlderConflictCopyLosesAndTheRecordIsUntouched()`.
- R102 · A friend's logs in a conflict: `StorageTest` passes `conflictAFriendKeepsBothSidesReachOutsAndNotesWhicheverCopyWins()` and `conflictANewerCopyThatLacksTheOlderOnesNoteStillEndsUpWithIt()`; `LibTest` passes `mergeFriendLogsKeepsBothSidesEntriesTheWinnersFieldsAndAddsNothingTwice()`; `BackupAndRecordsTest` passes `resolvingKeepsTheCanonicalSideOnlyIfItHasNotChangedSince()`, in which the other side's notes survive.
- R103 · Record conflicts the user settles: `StorageTest` passes `conflictAnUnreadableCopyOrOneWithAForeignIdIsDeleted()`, `conflictWithNoCurrentRecordTheConflictCopyIsAdoptedAndIndexed()` and `conflictEqualOrMissingStampsAreLeftForTheUser()`.
- R104 · Record kinds in the scan: Every entry in `StoragePaths.RECORD_DIRS` and every index in `INDEX_FILES` has a `RecordKind` constant.
- R105 · Derived surfaces after a scan: `StorageTest` passes `conflictTheNewerConflictCopyWinsAndTheOlderRecordIsKeptAsLost()`, whose touched set holds the friend kind, and `conflictAnOlderConflictCopyLosesAndTheRecordIsUntouched()`, whose set is empty; a touched friend re-pushes the widgets and the reminders, a group only the reminders, a tag neither.
- R106 · Conflict resolution surfaces: `HomeScreenTest` passes `conflictBannerOpensTheConflictsSheet()`; `SettingsScreenTest` passes `theConflictsRowShowsOnlyWithConflictsAndOpensTheSheet()`; `SheetLogicTest` passes `conflictChoicesSummariseWhatEachVersionHolds()`; `SheetsUiTest` passes `aConflictIsKeptOnlyAfterAskingAndTheSheetClosesWhenNoneAreLeft()`.
- R107 · A stale resolution: `BackupAndRecordsTest` passes `resolvingKeepsTheCanonicalSideOnlyIfItHasNotChangedSince()`.
- R108 · Resolution feedback in the sheet: `SheetsUiTest` passes `aConflictIsKeptOnlyAfterAskingAndTheSheetClosesWhenNoneAreLeft()`.
- R109 · Conflicts in a read-only session: `SheetsUiTest` passes `aReadOnlySessionSaysWhyAConflictCannotBeResolved()`; with writes blocked, `check()` returns no pending conflict and touches no file.
- R110 · When the scan runs: `HomeScreenTest` passes `autoResolvedScanToastsOnce()`; after a cold-start load that fails, no scan runs.
- R111 · Auto-resolved toast: `HomeModelTest` passes `autoResolvedToastText()`, and `HomeScreenTest` passes `autoResolvedScanToastsOnce()`.
- R112 · No scan on resume: Resuming the app runs no conflict scan and no reload of the folder, and `HomeScreenTest` passes `pullToRefreshReadsTheFolderAgain()`.
- R113 · Last reach-out and days since: `LibTest` passes `latestContactPicksTheNewestDateNotTheFirstEntry()` and `classifyANeverLoggedFriendIsNewNotOverdue()`; a reach-out logged at 23:00 reads `1d` one minute after midnight, also across a daylight-saving change.
- R114 · Fill fraction and its clamp: `LibTest` passes `classifyAFriendWithNoCadenceIsJudgedOnThe90DayDefaultNotAsOverdue()`; a friend at twice their cadence has `pct` 1 and a full ring, while their widget `weight` is 2.
- R115 · Paused: `RemindersTest` passes `isPausedCoversBothKindsOfPauseAndEndsOnTheDate()`.
- R116 · Day code: `HomeScreenTest` passes `headingSectionsAndRows()`, which reads `1m` for 40 days and `20d` for 20, and `logTapLogsTodayWithUndo()`, which reads `today` after a log.
- R117 · Order within a home section: `HomeModelTest` passes `sectionsUseTheWidgetsOrder()`, where a weekly friend a month out comes before a yearly one at 400 days, and `threeSectionsInFixedOrderAndEmptyOnesLeftOut()`.
- R118 · Paused row mark: `HomeModelTest` passes `pausedFriendIsRecentAndMarked()`; the paused row shows the moon and TalkBack reads "Paused" on its open target.
- R119 · Smaller home: `HomeModelTest` passes `smallerHomeShowsTheFirstThreeOfBeenAWhileThenInBetween()` and `smallerHomeWithNobodyDueIsEmptyButCountsEveryone()`; `HomeScreenTest` passes `smallerHomeWithNobodyDue()`.
- R120 · Show everyone: `HomeScreenTest` passes `smallerHomeShowsMaybeTodayThenEveryone()`.
- R121 · Next-nudge readback: `DetailScreenTest` passes `cadenceRowShowsLabelAndNextNudgeAndSavesAtOnce()`.
- R122 · Home search: `LibTest` passes `foldTextMatchesAcrossCaseAndAccents()`, `HomeModelTest` passes `searchFoldsCaseAndAccentsOverNamesNotesAndTags()`, and `HomeScreenTest` passes `searchFiltersByFoldedNameNoteAndTag()`.
- R123 · Offer after Message: `HomeModelTest` passes `afterMessageOffersOnceWithinTwelveHours()` and `afterMessageLapsesOrSkipsWhenAlreadyLogged()`; `HomeScreenTest` passes `afterMessageOfferShowsOnResume()`; `DetailScreenTest` passes `messageThenReturnOffersToLogItOnceAndLogItLogsAText()`.
- R124 · Reminder time of day: `DatesTest` passes `yearlyDatesNeverPastNeverMoreThanAYearOutAlwaysNineClampedToARealDay()` and `RemindersTest` passes `aCheckInDueAheadFiresOnItsDayAt9am()`.
- R125 · Full rebuild of the plan: `ReminderSchedulerTest` passes `everyPassCancelsWhatThePreviousOneArmed()`, `aReadOnlySessionLeavesTheScheduleAsItWas()` and `withNotificationsOffNothingIsCancelledOrArmed()`.
- R126 · One bad date skips one reminder: `ReminderPlanTest` passes `oneBadRecordSkipsOnlyItsOwnReminder()`.
- R127 · Saved plan: `ReminderSchedulerTest` passes `everyPassCancelsWhatThePreviousOneArmed()`, `afterABootTheSavedPlanIsReArmedFutureOnly()` and `awaitQueuedReturnsOnlyOnceTheQueuedPassHasArmed()`.
- R128 · Check-in date: `RemindersTest` passes `aCheckInDueAheadFiresOnItsDayAt9am()` and `pausedOutrightNoCheckInAtAll()`; `ReminderPlanTest` passes `archivedFriendsAreOutOfEveryKind()` and `aSingleCheckInIsTheDomainsNextCheckInAtNineWithTwoButtons()`.
- R129 · Check-in adjustments: `RemindersTest` passes `friendsImportedTogetherAreSpreadOverUpToAWeek()`, `anUnansweredCheckInComesBackAStepLaterNotEveryMorning()`, `theStepGrowsWithTheCadence()` and `aSnoozeOrAPauseDateHoldsTheNudgeUntilThatMorning()`; `JsParityTest` passes `spreadMatchesJsAcrossTheMarchDstChange()`.
- R130 · Check-ins grouped into one notification: `RemindersTest` passes `checkInsWithinFiveHoursOfTheFirstShareANotification()` and `namesReadNaturallyAtEveryCount()`; `ReminderPlanTest` passes `checkInsDueTheSameMorningShareOneNotificationWithOnlyNextWeek()`.
- R131 · Check-in body: `ReminderPlanTest` passes `somethingToAskAboutReplacesTheGenericLine()`.
- R132 · Birthdays and anniversaries: `DatesTest` passes `aFeb29BirthdayIsFeb29InALeapYearAndFeb28Otherwise()` and `yearlyDatesNeverPastNeverMoreThanAYearOutAlwaysNineClampedToARealDay()`.
- R133 · Gift ideas in the birthday nudge: `RemindersTest` passes `theBirthdayNudgeNamesTheGiftIdeasWhenThereAreAny()`.
- R134 · A friend's own dates: `ReminderPlanTest` passes `aFriendsOwnDatesRecurOrFireOnceAndAPastOneOffIsSkipped()`.
- R135 · Pause and dated reminders: `ReminderPlanTest` passes `pausingDropsTheCheckInButKeepsBirthdayAndAnniversary()`, `aFriendsOwnDatesRecurOrFireOnceAndAPastOneOffIsSkipped()` (on a paused friend) and `archivedFriendsAreOutOfEveryKind()`; `HomeModelTest` passes `pausedFriendIsRecentAndMarked()`.
- R136 · Group events: `DatesTest` passes `monthlyEventsNeverPastAtMostAMonthOutDayClampedToTheMonth()` and `yearlyGroupEventsDelegateToTheBirthdayRuleOnceEventsReturnTheirLiteralDayAtNine()`; `LibTest` passes `aMonthlyOrYearlySeriesThatHasNotStartedYetReturnsItsStartDate()`; `ReminderPlanTest` passes `groupEventsNameLiveMembersAndSkipAPastOneOff()`.
- R137 · Past one-off event in the interface: `GroupsFormatTest` passes `eventLineSaysWasForAPastOneOffAndNamesARepeat()` and `teaserCountsPeopleAndNamesTheSoonestUpcomingEvent()`.
- R138 · Overdue anchor: `RemindersTest` passes `rebuildingTheScheduleLandsOnTheSameInstant()` and `anUnansweredCheckInComesBackAStepLaterNotEveryMorning()`.
- R139 · Minute of slack: `DatesTest` passes `yearlyDatesNeverPastNeverMoreThanAYearOutAlwaysNineClampedToARealDay()`.
- R140 · Reminders already shown: `ReminderCatchUpTest` passes `aDeliveredReminderIsNotArmedAgainByARebuildInsideTheMinuteOfSlack()`.
- R141 · Delivery and channel: `ReminderSchedulerTest` passes `aFiredAlarmPostsTheNudgeWithItsButtonsOnTheRemindersChannel()`; with notifications turned off after arming, a fired alarm posts nothing.
- R142 · Notification icon and colour: A posted nudge has `ic_stat_forgetmenot` as its small icon and `#0A5188` as its colour.
- R143 · Nightly heartbeat: `ReminderCatchUpTest` passes `everyPassArmsOneInexactHeartbeatForTheComingNight()`.
- R144 · Reboot, update and exact-alarm grant: `ReminderSchedulerTest` passes `afterABootTheSavedPlanIsReArmedFutureOnly()`; `ReminderCatchUpTest` passes `aReminderDueWhileThePhoneWasOffIsPostedAtBootOnce()` and `aReminderMissedOnAnEarlierDayIsDropped()`; an update or an exact-alarm grant rebuilds the plan from the folder.
- R145 · Receivers wait for their pass: `ReminderSchedulerTest` passes `awaitQueuedReturnsOnlyOnceTheQueuedPassHasArmed()`.
- R146 · Nudge buttons: `ReminderPlanTest` passes `aSingleCheckInIsTheDomainsNextCheckInAtNineWithTwoButtons()`, `checkInsDueTheSameMorningShareOneNotificationWithOnlyNextWeek()` and `pausingDropsTheCheckInButKeepsBirthdayAndAnniversary()`; `ReminderSchedulerTest` passes `aBirthdayNudgeHasOnlyWishedThem()`; `DetailScreenTest` passes `markAsWishedShowsOnTheDayAndLogs()`.
- R147 · A press stays in the background: `ReminderActionsTest` passes `nothingIsEditedBeforeTheColdStartLoadCompletes()`; pressing a button in the shade leaves the app in the background.
- R148 · What each button does: `ReminderActionsTest` passes `loggedItAddsAReachOutNowAndWritesItToTheFolder()`, `loggedItCanBeUndoneFromRecentChanges()`, `wishedThemLogsExactlyAsLoggedItDoes()` and `nextWeekSnoozesEveryNamedFriendAndReschedulesOnce()`.
- R149 · After a press: `ReminderActionsTest` passes `idsThatAreNoLongerAFriendAreSkipped()` and `aReadOnlySessionRefusesTheEdit()`.
- R150 · Tapping a nudge: `ReminderPlanTest` passes `aFriendsOwnDatesRecurOrFireOnceAndAPastOneOffIsSkipped()` and `pausingDropsTheCheckInButKeepsBirthdayAndAnniversary()`, which check which reminders carry a friend to open; tapping each kind opens the screen its row names.
- R151 · Notification ids: `LibTest` passes `hashToIdIsStableAndInThePluginIdRange()`, `JsParityTest` passes `hashToIdMatchesJs()`, and `ReminderPlanTest` passes `idsAreStableAcrossRebuilds()`.
- R152 · Pending-alarm cap: `ReminderPlanTest` passes `overTheCapTheSoonestFourHundredAreKept()`.
- R153 · Quiet mode: `ReminderSchedulerTest` passes `quietModeTearsDownEveryPendingAlarm()`, `ReminderPlanTest` passes `quietModeSchedulesNothing()`, and `SettingsScreenTest` passes `theSwitchesSaveAndQuietModeReschedules()`.
- R154 · Notification ask: `SettingsScreenTest` passes `grantedNotificationsReschedule()`; `HomeScreenTest` passes `onboardingAsksForTheFolderThenNotificationsOnce()` and `remindersOffBannerOnceTheAskWasSeen()`.
- R155 · Reading the notification answer: `NotificationAskTest` passes `aRefusalWithNoRationaleEitherSideIsPermanent()`, `aDialogTheUserTurnedDownIsNotTreatedAsBlocked()` and `eachAnswerIsReadFromTheRationales()`.
- R156 · Where a refused notification ask leads: `HomeScreenTest` passes `theBannerAskOpensSettingsWhenNoDialogShows()` and `aFirstRunAskLeftWithBackOpensNoSettings()`; `SettingsScreenTest` passes `statusRowsOpenWhereTheyAreFixed()`.
- R157 · Notification toasts: `NotificationAskTest` passes `onlyAnAskThatOpenedTheSettingsSaysBlocked()`; `SettingsScreenTest` passes `grantedNotificationsReschedule()` and `statusRowsOpenWhereTheyAreFixed()`.
- R158 · Exact-alarm check: `canScheduleExactAlarms()` is called nowhere but `ExactAlarms.granted()`; `ReminderSchedulerTest` passes `withoutTheExactGrantRemindersStillScheduleInexactly()`.
- R160 · Exact reminders row: `SettingsScreenTest` passes `statusRowsOpenWhereTheyAreFixed()`, `aSystemScreenIsExplainedFirstAndCancelOpensNothing()` and `aGrantedStatusOpensItsScreenWithoutAsking()`.
- R162 · Alarm permissions declared: `ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`, whose list of the release build's permissions holds no `USE_EXACT_ALARM`.
- R163 · Inexact fallback: `ReminderSchedulerTest` passes `aRebuildArmsOneExactAllowWhileIdleWakeupPerReminder()` and `withoutTheExactGrantRemindersStillScheduleInexactly()`.
- R164 · When rescheduling runs: `SettingsScreenTest` passes `theSwitchesSaveAndQuietModeReschedules()`, `grantedNotificationsReschedule()` and `aReadOnlySessionDoesNotReschedule()`; `ReminderSchedulerTest` passes `aReadOnlySessionLeavesTheScheduleAsItWas()`; each other trigger leaves the plan rebuilt.
- R165 · Bulk callers: `ReminderActionsTest` passes `nextWeekSnoozesEveryNamedFriendAndReschedulesOnce()`; each other caller runs one pass for the whole edit.
- R166 · Scheduling failures: A pass that throws while the app is in front shows that toast; one that throws in the background shows none, and the next resume runs the pass again.
- R167 · Widgets: The launcher's widget picker offers exactly these three labels, and each places the widget its row names.
- R168 · Widget receiver class names: `BuildHygieneTest` passes `widgetReceiversKeepTheirNames()`, and `WidgetResourcesTest` passes `receiverClassNamesAreKept()`.
- R169 · Widget friend link: `WidgetResourcesTest` passes `aTapOpensTheFriend()`; `DeepLinkTest` passes `otherSchemesAndHostsGiveNothing()` and `invalidIdsGiveNothing()`; `DetailScreenTest` passes `unknownIdLeaves()` and `archivedIdLeavesUnlessReachedFromAGroup()`.
- R170 · What a widget tap opens: `WidgetLayoutTest` passes `smallCardTapOpensTheFriend()` and `topThreeRegularShowsNamesAndCodes()`; with no friends, a tap on any widget starts the app.
- R171 · Widgets draw a stored summary: No widget's content function reads `Records` or formats a date; each draws from the Glance state of R180.
- R172 · Friend summary: `WidgetSummaryTest` passes `summaryHasTheFiveFieldsOfSyncWidgetsNative()`, `neverLoggedIsNewWithWeightZero()` and `loggedTodayReadsToday()`; `WidgetDataPathTest` passes `archivedFriendsLeaveTheSummary()`.
- R173 · Summary weight: `WidgetSummaryTest` passes `weightIsDaysOverCadenceUncapped()` and `noCadenceUsesTheDefaultOf90()`.
- R174 · Widget store: `WidgetDataPathTest` passes `aFriendSavePushesSummaryThemeAndDay()`.
- R175 · Summary encoding: `WidgetSummaryTest` passes `encodeDecodeRoundTrip()` and `decodeIsLenient()`.
- R176 · Widget colours: `WidgetDataPathTest` passes `theSettingsSkinIsWhatTheWidgetsWear()`, and `WidgetSummaryTest` passes `everyPaletteGivesItsWidgetTokens()` and `defaultIsCyanotypeLight()`.
- R177 · Default widget theme: `WidgetSummaryTest` passes `defaultIsCyanotypeLight()` and `anUnreadableColourFallsBackToTheWholeDefault()`, and `ThemeTokensTest` passes `defaultWidgetIsCyanotypeLight()`.
- R178 · Widget contrast: `ThemeTokensTest` passes `widgetTokens()`.
- R179 · Day and night colours: With the app in Light and the system in dark mode, a placed widget draws the app's Light colours.
- R180 · Widgets read the store as Glance state: With a widget placed, two pushes less than 45 seconds apart each repaint it with their own summary.
- R181 · Glance state file: With two widgets placed, removing one leaves the other showing its friends.
- R182 · When the widgets are pushed: `WidgetDataPathTest` passes `aFriendSavePushesSummaryThemeAndDay()` and `aSkinOrModeChangePushesOtherSettingsDoNot()`; `MissingFolderTest` passes `aPresentFolderLoadsAsBefore()`; `HomeScreenTest` passes `pullToRefreshReadsTheFolderAgain()`; `StorageTest` passes `widgetsAndRemindersWaitForAPickEvenOneThatFails()`; `BackupAndRecordsTest` passes `importWritesFirstThenPrunesWhatTheBackupLacked()`; `SheetsUiTest` passes `contactsImportSelectsUnderTheSearchAndImportsTheChosen()`.
- R183 · Day-change refresh: `WidgetSummaryTest` passes `summaryFromAnotherDayIsStale()`; a widget whose summary was pushed the day before shows codes for the new day once its session next starts.
- R184 · Updating the three widgets: With only Thinking of placed, a push repaints it.
- R185 · Spotlight and Top 3 pick: `WidgetSummaryTest` passes `topByWeightDropsPausedAndSortsDescending()`.
- R186 · Thinking-of pick: `WidgetSummaryTest` passes `weightedRandomKeepsEveryoneReachable()` and `weightedRandomIsNullWhenEveryoneIsPaused()`.
- R187 · Thinking-of seed: `WidgetSummaryTest` passes `seededRollIsStablePerSummary()`.
- R188 · Responsive size buckets: `WidgetLayoutTest` composes each widget in each of its buckets and passes, including `smallCardTinyIsTheNameAlone()` and `topThreeCompactDropsTheCodes()`; `WidgetResourcesTest` passes `spotlightProvider()`, `randomProvider()`, `topThreeProvider()` and `layoutBucketsMatchTheProviders()`.
- R189 · Provider sizes: `WidgetResourcesTest` passes `spotlightProvider()`, `randomProvider()`, `topThreeProvider()` and `layoutBucketsMatchTheProviders()`.
- R190 · Font-scale headroom: `WidgetResourcesTest` passes `spotlightProvider()` and `randomProvider()`, which hold `minHeight` at 68dp.
- R191 · Card background: On the Android 11 test phone a placed widget's corners are rounded.
- R192 · Widget labels: `WidgetLayoutTest` passes `smallCardRegularHasLabelNameAndTick()` and `topThreeRegularShowsNamesAndCodes()`.
- R193 · Empty widget wording: `WidgetSummaryTest` passes `emptyLabelsSayWhy()`, and `WidgetLayoutTest` passes `smallCardSaysWhyWhenNobodyIsNamed()`, `smallCardEveryonePaused()` and `topThreeEmpty()`.
- R194 · Small card layouts: `WidgetLayoutTest` passes `smallCardRegularHasLabelNameAndTick()` and `smallCardTinyIsTheNameAlone()`.
- R195 · Top 3 compact layout: `WidgetLayoutTest` passes `topThreeCompactDropsTheCodes()` and `topThreeNamesStayOnOneLine()`.
- R197 · Log tick: `WidgetLayoutTest` passes `smallCardRegularHasLabelNameAndTick()` and `smallCardTinyIsTheNameAlone()`.
- R198 · Logging from the tick: `WidgetDataPathTest` passes `theTickWritesTheReachOutToTheFolder()`, `theTickWaitsForTheColdStartLoad()`, `aLoadThatNeverEndsTimesOutWithoutWriting()`, `markTodayRepaintsOneFriend()` and `theTapRepaintsAtOnceAndAFailureRestores()`.
- R199 · Tick outcomes: `WidgetDataPathTest` passes `theTickWritesTheReachOutToTheFolder()`, `theTickWritesNothingInAReadOnlySession()`, `theTickIgnoresUnknownAndArchivedIds()`, `aSecondTapWithinAMinuteIsNotLoggedAgain()`, `aLoadThatNeverEndsTimesOutWithoutWriting()` and `aRestoreNeverClobbersANewerPush()`.
- R200 · Tick friend id: `WidgetLayoutTest` passes `smallCardRegularHasLabelNameAndTick()`, whose tick carries the id as a string.
- R201 · Initial layout: `WidgetResourcesTest` passes `spotlightProvider()`, `randomProvider()` and `topThreeProvider()`, which check `initialLayout`.
- R202 · Picker previews: `WidgetResourcesTest` passes `spotlightProvider()`, `randomProvider()` and `topThreeProvider()`, which check each preview at five densities, and no Gradle task runs `tools/widget-previews.py`.
- R203 · Platform interfaces: `DetailScreenTest` passes `integrationsRowIsHiddenByDefault()`: under the default `NoDetailIntegrations` the detail screen shows no integrations row and does not fail.
- R204 · Real integrations: `MainActivity` constructs one `DeviceIntegrations`, provides it to both screens, and creates its `ActivityResultsBridge` in a field initialiser rather than in a method.
- R205 · Platform services used: Each row's API is what the code in its "Where" column calls for that need.
- R206 · Failure reporting: `StorageTest` passes `readFileStrictOnlyNotFoundAndNoFolderSelectedAreAbsent()`, and `DeviceIntegrationsTest` passes `anUnreadablePhotoIsToasted()`, `aFailedBulkReadIsToasted()`, `messageWithNoAppToTakeItIsToasted()` and `planWithNothingToTakeItIsToasted()`.
- R207 · Sync folder methods: `SafFolderGrantTest` passes `nothingStoredMeansNoFolder()` and `aStoredUriWhoseGrantIsGoneMeansNoFolder()`; `ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`, whose list of the release app's permissions holds no storage permission; the rest of the table is checked on a device, since the JVM tests drive `FakeFolder` and `FileFolder` under the same contract, not `SafFolder` (R323).
- R208 · Name lookup in a directory: Every lookup by name in `SafFolder.kt` goes through `children()`, and none calls `findFile()` or `listFiles()`; no JVM test exercises `SafFolder` (R323).
- R209 · Batch reads: A cold start reads the indexed records through `readFiles()` batches, not one `readFile()` per record; no JVM test exercises `SafFolder` (R323).
- R210 · Listing lifetime: No listing outlives the `readFiles()` call that built it; `SafFolder` keeps none between calls.
- R211 · Mime type of a written file: `mimeFor()` gives `application/json` for a `.json` name and octet-stream for any other, `.b64` included.
- R212 · Atomic replace: On a device, an overwritten record leaves only `<name>` in its directory, and a second rename that fails leaves the old file in place and throws `WRITE_FAILED`; no JVM test exercises `SafFolder` (R323).
- R213 · Recovery of an interrupted replace: On a device, each crash state planted by hand (a lone `.bak`; `.tmp` and `.bak` beside a live file; a `.bak` beside a file being deleted; a `.bak` seen only by `readdir`) reads back as the old complete copy, and a deleted record does not come back; no JVM test exercises `SafFolder` (R323).
- R214 · Missing directories and files: Writing `friends/<id>.json` into an empty folder creates `friends/`, deleting a file that is already gone throws nothing, and listing a missing directory gives an empty list.
- R215 · Reminder platform calls: `ReminderSchedulerTest` passes `aRebuildArmsOneExactAllowWhileIdleWakeupPerReminder()`, `withoutTheExactGrantRemindersStillScheduleInexactly()` and `aFiredAlarmPostsTheNudgeWithItsButtonsOnTheRemindersChannel()`.
- R216 · Battery limits row: `SettingsScreenTest` passes `statusRowsOpenWhereTheyAreFixed()`, `aSystemScreenIsExplainedFirstAndCancelOpensNothing()` and `aGrantedStatusOpensItsScreenWithoutAsking()`; which screen opens in each row's case is checked on a device, since those tests stand in for `SettingsPlatform`.
- R217 · Exact-alarm settings hand-off: On a device, granting exact alarms on the system screen and coming back makes the reminders exact without a restart, and on a build without that screen the row's tap does not crash.
- R218 · Share outcome: No share path waits for, or reads, a result from the chooser.
- R219 · Friend card share: `DeviceIntegrationsTest` passes `shareSendsTheVCardAsText()`.
- R220 · Invite file share: `DeviceIntegrationsTest` passes `planWithoutACalendarSharesAnIcsFile()` and `shareFolderIsClearedAndNamesCannotEscapeIt()`, and `MessageLinksTest` passes `icsFileNameIsSanitisedThenFallsBack()`.
- R221 · Plan something: `DeviceIntegrationsTest` passes `planOpensTheCalendarsNewEventScreen()`, `planWithoutACalendarSharesAnIcsFile()` and `planWithNothingToTakeItIsToasted()`, and `MessageLinksTest` passes `planIsNextWeekAtSixForAnHour()`.
- R222 · Message link per channel: `MessageLinksTest` passes `everyChannelBuildsTheJsLink()`, `aChannelWithoutItsFieldGivesNothing()` and `preferredThenSmsThenEmail()`.
- R223 · Message hand-off: `DeviceIntegrationsTest` passes `messageOpensThePreferredChannel()`, `messageWithoutPhoneOrEmailIsToasted()` and `messageWithNoAppToTakeItIsToasted()`, and `DetailScreenTest` passes `messageThenReturnOffersToLogItOnceAndLogItLogsAText()` and `messageThatOpensNothingIsNotAsked()`.
- R224 · Contacts permission: `DeviceIntegrationsTest` passes `pickContactAsksForThePermissionAndMapsTheFields()` and `deniedContactsPermissionIsToastedAndNothingIsRead()`.
- R225 · Contact import paths: `DeviceIntegrationsTest` passes `pickContactAsksForThePermissionAndMapsTheFields()`, `aContactWithoutAPhotoKeepsNone()`, `aFailedPickedContactReadIsSilentAsInTheJs()`, `readContactsMapsEveryContact()` and `aFailedBulkReadIsToasted()`.
- R226 · Contact assembly: `ContactRowsTest` passes `oneEntryPerContactInProviderOrder()`, `nameFallsBackToGivenFamilyThenTheContactName()`, `primaryPhoneAndEmailWinElseTheFirst()` and `onlyBirthdayEventsCount()`.
- R227 · Contact birthday formats: `ContactRowsTest` passes `birthdayFormats()`.
- R228 · Avatar photo source: `DeviceIntegrationsTest` passes `pickedPhotoBecomesAnAvatar()` and `backingOutOfThePhotoPickerDoesNothing()`, and `ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`, whose list holds no gallery or storage permission.
- R229 · Avatar image processing: `AvatarsTest` passes `centreCropTo128Jpeg()`, `portraitCropsTopAndBottom()`, `sampleSizeKeepsTheShortSideAt128()` and `decoderReadsBytesAndSubsamples()`, and `DeviceIntegrationsTest` passes `pickedPhotoBecomesAnAvatar()` and `anUnreadablePhotoIsToasted()`.
- R230 · One system dialog at a time: The three launchers in `DeviceBridge.kt` run under one mutex, and nothing waits on a result across a process death.
- R231 · Declared permissions: The source manifest holds exactly these five `uses-permission` entries, and `ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`.
- R232 · Merged permissions: `ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`.
- R234 · Merged permissions kept: No `tools:node="remove"` rule in the manifest touches a merged permission, and `ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`: the release build's merged manifest lists `ACCESS_NETWORK_STATE` and no `INTERNET`.
- R235 · Package visibility queries: The manifest's `<queries>` holds exactly these three intents.
- R236 · Share FileProvider: The manifest's one provider has these attributes, and `file_paths.xml` holds only the `shared/` cache path.
- R237 · Receivers: In the manifest `ReminderReceiver` is `exported="false"`, `BootReceiver` is exported, and each widget receiver is exported with `android:permission="android.permission.BIND_APPWIDGET"`.
- R238 · Activity intent filters: The manifest's activity has the launcher intent filter and no other, and `WidgetResourcesTest` passes `aTapOpensTheFriend()`.
- R239 · Backup and device transfer: `ReleaseManifestTest` passes `backupIsOffAndCleartextIsBlocked()` and `noBackupOrTransferTakesAnything()`.
- R240 · Skins and modes: `ThemeTokensTest` passes `fivePalettesInTwoModes()` and `names()`, and `ThemeFallbackTest` passes `oledIsStoredAsDark()`.
- R241 · Palette values: `ThemeTokensIsComposeFreeTest` passes `noComposeTypesInTheTokenApi()`, and `ThemeTokensTest` passes `widgetTokens()`.
- R242 · Theme picker swatch: `ThemeTokensTest` passes `swatchIsPrimaryInActiveMode()` and `textAndPrimaryClear7OnBgAndSurface()`.
- R243 · One place that changes theme: `PaletteScreenshotTest` passes `palette()`, which draws each palette through `ForgetmenotTheme`; no composable outside `ui/theme/` chooses a colour by skin or mode.
- R244 · Mode and first frame: `ThemeFallbackTest` passes `defaultIsBlueLight()`; with the system in dark theme and the stored mode `light`, the app draws Light; the window background colour resource is Cyanotype light's `bg`.
- R245 · Token roles: `ThemeTokensTest` passes `textAndPrimaryClear7OnBgAndSurface()`, `mutedClears7OnBgAndSurface()`, `oledTextStaysUnder15()`, `labelsOnFillsClear7()` and `boundariesClear3()`.
- R246 · Light and OLED grounds: `ThemeTokensTest` passes `noPureBlackOrWhite()` and `oledGroundIsNearBlack()`.
- R247 · Muted text and its step from body text: `ThemeTokensTest` passes `mutedClears7OnBgAndSurface()`, `oledTextStaysUnder15()` and `valuesMatchTheSolvedPalettes()`.
- R248 · No red, and pink only on fills: `ThemeTokensTest` passes `noRedOrPinkInk()`.
- R249 · One harmony template per palette: `ThemeTokensTest` passes `everyTokenSitsOnOneHarmonyTemplate()` and `valuesMatchTheSolvedPalettes()`.
- R250 · Type and corner radii: `SizesTest` passes `typeScaleIsFourSteps()`, and the app's shapes use only 12, 14 and 16 dp corners.
- R251 · Unrecognised theme keys: `ThemeFallbackTest` passes `unknownSkinIsWholeDefault()`, `unknownModeIsWholeDefault()`, `missingKeysAreDefault()` and `keysAreCaseSensitive()`.
- R253 · System bars: `SystemBarsTest` passes `lightModesGetDarkIcons()` and `oledModesGetLightIcons()`; after a change of mode, the bar icons follow it.
- R254 · Window insets: On every screen the content starts below the status bar, list content scrolls under the gesture bar, and the last element clears the navigation bar. With the keyboard up, the top bar stays on screen and the focused field sits above the keyboard.
- R255 · Questions are the app's own sheet: The app's code has no `AlertDialog`, and a question asked from an open sheet shows above that sheet.
- R256 · Question answers: `AskSheetTest` passes `confirmResolvesTrueAndCancelFalse()`, `theCloseButtonAnswersNo()`, `promptReturnsTrimmedTextAndIgnoresAnEmptyConfirm()` and `aSecondQuestionReplacesTheFirstWhichAnswersNo()`, and `SheetAccessibilityTest` passes `aPromptFocusesItsFieldNotItsTitle()`.
- R257 · What each question is for: `GroupDetailScreenTest` passes `deleteAsksFirstThenDeletesAndLeavesMembersAlone()`, `AddScreenTest` passes `newTagAsksForANameAndSelectsTheTag()` and `aCancelledNewTagSavesNothing()`, and `DetailScreenTest` passes `askAboutSavesThroughThePrompt()` and `giftIdeasAddAndRemoveWithUndo()`.
- R258 · Modal sheets: With two sheets open, back closes only the top one, and a tap on a sheet's scrim never reaches the screen behind it.
- R259 · Sheet pane name and heading: `SheetAccessibilityTest` passes `aSheetFocusesItsTitleNotAControl()`, whose title is a heading.
- R260 · What a sheet does as it opens: `SheetAccessibilityTest` passes `aSheetFocusesItsTitleNotAControl()`, `theHandleIsNotATalkBackStopAndTheSheetComesBeforeTheScrim()`, `aNewTitleIsFocusedAgain()` and `aPromptFocusesItsFieldNotItsTitle()`.
- R261 · How a sheet closes: `GroupDetailScreenTest` passes `membersPickerTogglesActiveFriendsAndReschedulesOnceOnClose()`, and `HomeModelTest` passes `onboardingMarksEachStepSeenHoweverItEnds()`.
- R262 · Focus while a sheet is open: `SheetsUiTest` passes `themeSavesSkinAndModeAndStaysOpen()`; after a sheet closes, focus on the screen is where it was before the sheet opened.
- R263 · Toast: A toast raised from an open sheet shows above that sheet, once, and TalkBack reads it without focus moving.
- R264 · Every control reachable without touch: No `pointerInput` tap detector exists in the app's code outside the search bar, and every control can be reached and activated from a keyboard.
- R265 · Where a control's role and state come from: `GroupDetailScreenTest` passes `rowsAreButtonsAndThePlusIsNotRead()`, and each control in the table reports its row's role to TalkBack.
- R266 · Switch rows: `DetailScreenTest` passes `pauseSwitchTogglesFromTheWholeRowAndHidesPauseUntilAndNextNudge()`, and `SettingsScreenTest` passes `theSwitchesSaveAndQuietModeReschedules()`.
- R267 · Chip roles: `SheetAccessibilityTest` passes `pickOneChipsAreRadioButtonsAndTheRestCheckboxes()`.
- R268 · Home row targets: `HomeScreenTest` passes `headingSectionsAndRows()`, which finds a row's open target and Log target as separate nodes.
- R269 · What TalkBack reads: `HomeScreenTest` passes `headingSectionsAndRows()`, `SheetAccessibilityTest` passes `aDateFieldSaysItsLabelAndDateOnce()`, `DetailScreenTest` passes `clearItRemovesWhatToAskAndUndoes()`, `SettingsScreenTest` passes `everyRowShowsItsValue()`, and `GroupDetailScreenTest` passes `eventsSortByNextDateWithWasAndRepeatLabels()` and `rowsAreButtonsAndThePlusIsNotRead()`.
- R270 · Focus order: Moving focus through home with a keyboard reaches every control except the search-clear button.
- R271 · Focus indication: Moving focus with a keyboard highlights each control and row in turn, and a tap shows no focus highlight.
- R272 · Size tiers: `SizesTest` passes `threeTiers()`, `tiersStepByOneRatio()`, `noFlatMinimum()` and `labelsFitAtLargeFontScale()`.
- R273 · Emphasis among equals: A set reach-out kind and Mark as wished are drawn in `primary` and bold, at the same size as the controls beside them.
- R274 · Hit areas: `SizesTest` passes `hitAreas()`.
- R275 · Focus on a screen change: `ScreenHeadingTest` passes `aScreenChangeMovesFocusToTheNewHeading()` and `comingBackToAScreenFocusesItsHeadingAgain()`; `HomeScreenTest.headingSectionsAndRows()`, `DetailScreenTest.headerShowsNameAsFocusedHeadingLastInTouchAndTags()`, `AddScreenTest.theHeadingIsALevelOneHeadingAndTakesFocus()`, `GroupsScreenTest.theTitleTakesFocus()` and `SettingsScreenTest.theHeadingTakesFocus()` pass.
- R276 · Reduced motion: With "Remove animations" on, a sheet closes at once and the pull-to-refresh spinner shows without turning.
- R277 · Text grows, containers follow: `SizesTest` passes `labelsFitAtLargeFontScale()`, and `SheetAccessibilityTest` passes `aDateFieldGrowsWithLargeText()`.
- R278 · Rows that share by weight: `SheetAccessibilityTest` passes `itemsThatFitSitSideBySideByWeight()` and `anItemWiderThanItsShareStacksTheRow()`.
- R279 · Settings row label and value: `SettingsScreenTest` passes `aLabelThatWouldBreakGoesAboveItsValueAtLargeText()` and `aLabelThatFitsSitsBesideItsValue()`.
- R280 · Pull to refresh: `HomeScreenTest` passes `pullToRefreshReadsTheFolderAgain()`, `pullToRefreshFailureToasts()` and `readOnlySessionNeitherRefreshesNorWrites()`, and `MissingFolderTest` passes `refreshWhileTheFolderIsGoneKeepsTheCache()`.
- R281 · Back-dating a reach-out: `HomeScreenTest` passes `logTapLogsTodayWithUndo()`, `logLongPressOpensTheDateSheetAndDoesNotLog()` and `headingSectionsAndRows()`, and `DetailScreenTest` passes `earlierOpensTheLogDateSheet()`.
- R282 · A drag is not a long press: A drag that starts on a row's Log neither logs nor opens the date sheet, and no gesture on the list reads raw pointer events.
- R283 · Log-date picks: `SheetLogicTest` passes `logDatePicksAreYesterdayTwoDaysAgoAndTheLastSaturdayThatIsOver()`, and `SheetsUiTest` passes `aQuickPickLogsAtNoonWithTheChosenKind()`.
- R284 · Add form draft: `AddFormModelTest` passes `anUntouchedFormLeavesNoDraft()`, `aChangedFormIsPickedUpWhereItWasLeft()`, `startOverEmptiesTheForm()`, `aNewFriendsDraftIsNotOfferedWhenEditingAndIsThenGone()`, `anEditDraftComesBackOnlyForThatFriend()` and `savingClearsTheDraft()`, and `AddScreenTest` passes `cancelKeepsAChangedFormForNextTime()`, `theBackButtonLeavesTheSameWay()` and `aRestoredFormOffersStartOver()`.
- R322 · Recent changes: `SheetLogicTest` passes `recentChangesKeepTheLastFiveAndUndoByIdInAnyOrder()`, `theUndoToastUndoesTheChangeItWasRaisedFor()` and `undoingAnAddedEntryDoesNothingOnceItIsGone()`, and `ReminderActionsTest` passes `loggedItCanBeUndoneFromRecentChanges()`.
- R285 · Build JDK and bytecode level: Configuring the build on a JDK older than 21 fails at once with the floor's message naming Java 21; `app/build.gradle` sets `JavaVersion.VERSION_17` and `JVM_17`; CI's Temurin JDK 21 run passes `testDebugUnitTest`.
- R286 · Android SDK location: On a machine with `ANDROID_HOME` set and no `android/local.properties`, `./gradlew assembleDebug` builds; `git status` never lists `android/local.properties`.
- R287 · Gradle and library versions: `gradle-wrapper.properties`, `android/build.gradle` and `android/variables.gradle` hold the versions in the table, and the Compose compiler and serialization plugins take the Kotlin version rather than one of their own.
- R288 · Compiler plugins of the app module: `app/build.gradle` applies the four plugins and sets `buildFeatures { compose = true }`, and `./gradlew assembleDebug` compiles `ui/` and `widget/`.
- R289 · What the android folder commits: `git ls-files android` lists every row's files, `git ls-files -s android/gradlew` shows mode `100755`, and a fresh clone builds with `./gradlew assembleDebug` and nothing else.
- R290 · What a clean checkout lacks: `git check-ignore -v` names one of the two `.gitignore` files for a path from each row of the table.
- R291 · Gradle tasks: CI's `android` job runs `assembleDebug`, `testDebugUnitTest -Proborazzi.test.verify=true` and `assembleRelease`, each producing what its row says; `recordRoborazziDebug` changes only files under `app/src/test/screenshots/theme/`.
- R292 · Palette screenshots: `PaletteScreenshotTest` passes `palette()` for all ten skin and mode pairs with `-Proborazzi.test.verify=true`, and `app/src/test/screenshots/theme/` holds ten PNGs.
- R293 · Test task inputs: After an edit to SPEC.md alone, or to one golden, `./gradlew testDebugUnitTest` runs the tests rather than reporting them up to date; `ReleaseManifestTest` passes with no `keystore.properties`, as in CI's test step.
- R294 · CI job: Every pull request runs the `android` job with these steps and no repository secret, and a failed run carries the `roborazzi-diffs` artifact.
- R295 · Citation check: `SpecCitationsTest` passes `everyCitationAboveTheAppendixHolds()`.
- R296 · Citation checker self-test: `SpecCitationsSelfTest` passes every test, `cleanFixturePasses()` through `appendixLeftAlone()`.
- R297 · Build hygiene test: `BuildHygieneTest` passes the five tests in the table.
- R298 · Shared debug keystore: `git ls-files android/keystores` lists nothing; with the shared keystore on two machines, a debug APK from one installs with `adb install -r` over one from the other.
- R300 · Release signing guard: In a checkout with no `keystore.properties`, `./gradlew assembleRelease`, `./gradlew build` and `./gradlew packageRelease` each stop with the `GradleException`, while `./gradlew testDebugUnitTest` passes, as CI's test step shows.
- R301 · Release keystore paths: With `storeFile=forgetmenot-release.keystore` and the keystore and `keystore.properties` both in `android/`, `./gradlew assembleRelease` signs `app-release.apk`; CI's release step does the same with its throwaway key.
- R303 · R8 and the keep rules: CI's R8 release step passes on every pull request, and `app/proguard-rules.pro` holds exactly the rules in the table.
- R304 · App version: `SettingsScreenTest` passes `everyRowShowsItsValue()`, whose Version row shows the version the platform reports; each release's `versionCode` is higher than the one before, and `git tag -n` shows an annotated `v<versionName>` tag on the `main` commit of each release.
- R305 · Gradle daemon settings: `android/gradle.properties` does not turn on `org.gradle.parallel`, sets `org.gradle.caching=true`, and has `-Xmx2048m` in `org.gradle.jvmargs`.
- R311 · Uninstalling: After an uninstall, every file the app wrote to the sync folder is still there.
- R313 · The swap's leftovers: No code in the app writes a `.stignore`, and no listing in the app returns a `.tmp` or `.bak` name.
- R314 · Conflict naming: `StorageTest` passes `conflictTheNewerConflictCopyWinsAndTheOlderRecordIsKeptAsLost()` on a copy named as Syncthing names it; a copy named any other way is not scanned.
- R315 · Widgets show a snapshot: `WidgetDataPathTest` passes `aSkinOrModeChangePushesOtherSettingsDoNot()`.
- R316 · Theme at cold start on Android 11: On Android 11 a cold start with a saved non-default theme shows Cyanotype light's `bg` until the load is done; on Android 12 and up the first frame after the splash is the saved theme.
- R317 · Edge-to-edge on Android 15 and up: On a phone running Android 15 or later, every row above holds on home scrolled to its end, friend detail, settings, groups, the add form and a sheet, with the keyboard down and up.
- R18 · Package layout: No file under `domain/` imports from `android.` or `androidx.`.
- R19 · Dependency wiring: The manifest names no custom `Application` class, and nothing outside `AppContainer` constructs the members it holds.
- R20 · Single activity: The manifest declares one activity, and tapping a widget row while the app is open shows that friend without a second activity instance.
- R21 · Navigation graph: `DeepLinkTest.kt` passes, and a change to one screen's navigation edits only that screen's route class and `composable<…>` line.
- R22 · Screens: `HomeScreenTest.kt`, `DetailScreenTest.kt`, `AddScreenTest.kt`, `SettingsScreenTest.kt`, `GroupsScreenTest.kt` and `GroupDetailScreenTest.kt` pass, each driving its screen's row.
- R23 · Add friend placement: Home has no floating button, and with the keyboard up during a search every result's Log button can be tapped.
- R24 · Back stack: `AddDestinationTest.kt` and `DeepLinkTest.kt` pass, and back from each row's screen lands where the row says.
- R25 · Add form state: A name typed on the add form survives a rotation and a resume; leaving the add screen and opening it again starts from a freshly seeded form.
- R26 · Overlay sheets: `SheetsUiTest.kt` and `SheetAccessibilityTest.kt` pass, and no sheet has a route in `AppNavHost.kt`.
- R27 · Tests: `./gradlew testDebugUnitTest -Proborazzi.test.verify=true` passes in CI.
- R319 · Telling that a reach-out happened: `ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`, whose list of permissions holds no call-log or SMS permission.
- R320 · Calendar, contacts and message hand-offs: The source manifest declares no `READ_CALENDAR`, `WRITE_CALENDAR` or `WRITE_CONTACTS`, and no code inserts, updates or deletes through a `ContentResolver` outside the sync folder (R207).
- R321 · Languages: `android/app/src/main/res/` holds no `values-<locale>` directory.

## Out of scope

### D-R28 · Accounts and servers

**Rule:** There is no account, no sign-in and no server; nothing in the code has a concept of a user identity.

**Why:** The app has no network (R11), and the user's own sync tool moves their files (R30).

**Acceptance:** none: a scope boundary; R11's checks cover the network side.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R29 · Analytics and telemetry

**Rule:** There is no analytics, telemetry, crash reporting or remote configuration.

**Why:** The missing `INTERNET` permission (R11) makes all of it unimplementable rather than merely absent.

**Acceptance:** none: it follows from R11, whose checks cover it.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R30 · Sync of its own

**Rule:** The app has no sync of its own: syncing is left to whatever the user already runs over the folder they picked.

**Why:** The data lives in the user's own folder (R12).

**Acceptance:** none: a scope boundary.

**Since:** 2026-09-02 · unrecorded · migrated

### D-R318 · One user per friend list

**Rule:** There is no multi-user anything: two people cannot share a friend list. Sync is the
user's own tool moving files between their own devices.

**Evidence:** No account or server: R28; no sync of the app's own: R30.

**Acceptance:** none: a scope boundary.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R319 · Telling that a reach-out happened

**Rule:** The app cannot tell that the user actually contacted someone: logging is a manual tap.
No call-log or SMS permission is declared, and none will be.

**Evidence:** `logToday()`, `Feedback.kt:180-186`.

**Acceptance:** `ReleaseManifestTest` passes `noInternetAndNoPermissionNobodyKnowsAbout()`, whose
list of permissions holds no call-log or SMS permission.

**Not:** Guessing from message history: declined, not deferred.

**Since:** 2026-10-22 · unrecorded · migrated

### D-R320 · Calendar, contacts and message hand-offs

**Rule:** The app never writes to the calendar or contacts providers, and has no idea what happened
after it hands an action to another app. "Plan something" and "Message" are hand-offs (R221,
R223), and contacts are only read (R224).

**Why:** Handing the event to the calendar app needs no calendar permission and lets that app pick
its own account; the web build's direct write failed, silently, on a phone with no calendar
account (appendix A.1).

**Evidence:** `plan()`, `DeviceIntegrations.kt:110-127`; `message()`, `DeviceIntegrations.kt:99-108`. The manifest declares no calendar permission and no `WRITE_CONTACTS` (R231).

**Acceptance:** The source manifest declares no `READ_CALENDAR`, `WRITE_CALENDAR` or
`WRITE_CONTACTS`, and no code inserts, updates or deletes through a `ContentResolver` outside the
sync folder (R207).

**Since:** 2026-12-12 · builder · migrated

### D-R321 · Languages

**Rule:** The app is in English only. Its strings live in `res/values/strings.xml` (the app name
and the widget-picker labels) and as literals in the composables, and there is no
`values-<locale>` directory. `supportsRtl="true"` is declared, but no RTL locale exercises it.

**Acceptance:** `android/app/src/main/res/` holds no `values-<locale>` directory.

**Since:** 2026-10-22 · unrecorded · migrated

---

# Appendix: decisions and their history

Everything below is the record from the two documents this file replaces, preserved rather
than summarised. Only one thing was changed: `##` headings were demoted to `###` so they
nest under this appendix. No wording was altered, including the superseded markers and the
entries that later turned out to be wrong — those are the point.

Read anything here as true **on its date**, not necessarily now. Sections 1–9 above are the
current truth.

A.1 and A.2 are never edited, so anything recorded there that later changed is superseded in
A.3 rather than marked in place. That keeps the two preserved records verifiable as a unit:
their bytes have not moved since the consolidation, and can be diffed against it to prove it.

A note worth keeping in view: the audit record below opens by explaining that it, too,
consolidated its own predecessors because their update blocks "were getting hard to follow as
a single source of truth". This file will drift the same way. The appendix is where that
drift is recorded instead of hidden.

## A.1 — Audit record

> **Updated 2026-09-01 (tenth update):** widget type proportions assessed
> against the declared cell sizes, and three fixes applied.
> - **[Accessibility] Top-3's muted colour failed WCAG AA.** `MutedCol`
>   `#7A93A6` on the `#F7FAFC` card is 3.06:1, below the 4.5:1 AA floor for
>   normal text — and neither string it carries ("THINKING OF YOU" at 10sp,
>   the trailing code at 12sp) is large enough to qualify for the large-text
>   threshold, which needs 18.66sp bold or 24sp. Changed to `#5A7285`: 4.79:1,
>   the nearest tone to the original that clears AA, still clearly subordinate
>   to `TextCol` (delta-E 8.3). Verified by sampling the rendered pixels on
>   device before and after, not just by rebuilding.
>   **[2026-09-01: superseded]** `#5A7285` shipped only briefly. The later
>   eight-theme token-coherence pass moved `MutedCol` again, to `#4F6C81`
>   (5.28:1 on the same `#F7FAFC` card), which is what the widget carries now.
>   The reasoning above still stands — this bullet records the pass that first
>   cleared AA, not the current value. Left here for history rather than
>   deleted.
> - **`sp` scales with the user's font setting; the `dp` widget box does not.**
>   At the declared minimums the type stack overflowed at roughly 1.24x for the
>   2x1 pair and 1.16x for Top-3 — both inside the range Android offers.
>   `minHeight` raised 64->68dp (Spotlight, Random) and 110->120dp (Top-3),
>   which carries each stack to 1.3x. Note this only affects new placements and
>   the resize floor; widgets already on a home screen keep their current cell.
> - **2x1 type sizing** changed to label 10sp / name 18sp from an optimizer run
>   over legibility, one-line name capacity, font-scale headroom and label/name
>   hierarchy (fitness 0.907 vs 0.871 for the shipping 11/16). The trade is
>   deliberate: names gain size and lose about 1.5 characters before ellipsis
>   (13.9 -> 12.4 as actually placed).
>
> Two latent workflow bugs surfaced while doing this, both in code that had
> never been executed rather than in anything users could hit: `npm run build`
> and `build:debug` invoked `gradlew.bat` after a `cd`, which npm's shell does
> not resolve from the changed directory — now `.\gradlew.bat`. (The other,
> the release `storeFile` path, is in the ninth update above.) Both are the
> same lesson as that entry: a script nobody has run is not a working script.

> **Updated 2026-09-01 (ninth update):** the release build path was exercised
> for the first time. Every prior verification in this document — including the
> 2026-08-30 on-device runtime pass — was `assembleDebug`, i.e. `minifyEnabled
> false`. R8 and `shrinkResources` had never run on this app, which mattered
> because its four custom plugins are dispatched from JS purely by reflection
> and its widgets go through Glance; both are exactly what an unguarded R8 pass
> breaks. Results:
> - **One latent bug found, in code no one had ever executed.** The release
>   `signingConfig` read `storeFile file(keystoreProperties['storeFile'])`.
>   Inside the app module, bare `file()` resolves against `android/app/`, while
>   BUILD.md section 5 tells you to generate the keystore in `android/` — so
>   following BUILD.md exactly would have failed with a confusing
>   missing-keystore error on the first release build anyone ever attempted.
>   Fixed to `rootProject.file(...)`, matching how `keystore.properties` itself
>   is located two lines above.
> - **The R8 keep rules hold.** All ten JS-facing `@PluginMethod` methods
>   (`readFile`, `readdir`, `writeFile`, `deleteFile`, `pickFolder`, `share`,
>   `shareFile`, `saveWidgetData`, `status`, `request`) appear in
>   `mapping.txt` mapped to their own names, unrenamed — verified by
>   enumerating the annotated methods from source and checking each against the
>   mapping, rather than spot-checking one. All eight widget drawables and
>   label strings survived `shrinkResources`.
> - **Verified at runtime, not just statically.** APK is 6.75MB (from 21.5MB
>   debug). It installed over the debug build with `adb install -r` and no
>   uninstall — see the signing note below — launched clean with no
>   `ClassNotFoundException`/`NoSuchMethodError`, and loaded real friend
>   records out of the SAF sync folder, which is the reflection bridge working
>   minified rather than merely the app starting. All three widgets were then
>   placed: `dumpsys appwidget` shows three instances bound to
>   the phone maker's launcher with live `RemoteViews`, and each renders its own
>   composable's unique strings with the right card colour, so item 14's
>   label/content swap has not regressed. Corners are rounded, which is the
>   load-bearing detail: `cornerRadius(16.dp)` no-ops on this API 30 device, so
>   rounded corners prove the `widget_card_bg_*` shape drawables survived
>   resource shrinking intact rather than being stubbed out.
> - **Release is signed with the shared debug key** in
>   `android/keystores/my-shared-debug.keystore`, a deliberate choice for a
>   personal sideloaded app, recorded in BUILD.md section 5. Upside: debug and
>   release APKs are interchangeable on device. Cost: the key's password is the
>   public `android` convention, so the signature attests to nothing. If this
>   app is ever given to anyone else, it needs a distinct key — and that swap
>   forces a full uninstall on every device that already has it.
>
>   **[2026-09-01] Settled by decision — not an open finding. Do not re-raise.**
>   Any tool that reads the certificate rather than this file will rate it HIGH
>   and be technically right: both halves of the key (the keystore and its
>   password) are in the repository, and Android accepts a same-signature APK
>   as an in-place update, which inherits the app's data directory, its granted
>   runtime permissions, and its persisted SAF grant to the sync folder. That
>   is the whole exposure, and it is accepted knowingly: it needs an attacker
>   who already has this repository and physical access to the device, which is
>   the owner. The condition that would change the answer is the one this
>   bullet already names — the app being given to someone else — not the
>   severity a scanner assigns. A 2026-09-01 audit pass raised it as HIGH; the
>   owner reaffirmed the choice, so it is recorded here as decided rather than
>   left to be rediscovered and re-argued on every future pass.
> - **Workflow, not code:** the project is now a git repository, and
>   `overlay/` ↔ `android/` drift — the 2026-07-27 regression that cost a whole
>   audit pass to find — is now a single command, `npm run overlay:check`,
>   which fails on files that differ, are missing from `android/`, or exist as
>   custom source in `android/` and were never carried back to `overlay/`.
>
> One cosmetic nitpick, not a defect: the Top-3 widget occupies a taller cell
> than three rows of content need, leaving dead space below the last name. It
> fills in as friends are added, and resizing is a launcher gesture, not a code
> change.

> **Updated 2026-08-26 (eighth update):** an independent full-app functional
> audit of `www/index.html` and every native Kotlin file (not just the
> build/manifest/permission surface covered by the previous seven passes),
> scoped, scored, and fixed. Six real issues found, all fixed:
> - **[High] Resolving a sync conflict could silently discard an edit made
>   after the conflict was detected.** `resolveSyncConflict()` wrote the
>   `canonical`/`conflicting` snapshot captured at scan time, with nothing
>   re-reading the record first — if the user edited that same friend/tag
>   (e.g. added a note) between the conflict banner appearing and them
>   tapping "keep this version," the edit was overwritten with no warning.
>   Fixed: it now re-reads the current on-disk copy before writing and, if
>   "keep canonical" was chosen but the on-disk copy no longer matches the
>   snapshot, aborts with a toast and re-scans instead of silently
>   overwriting.
> - **[Medium-high] The unawaited startup conflict scan could race a
>   concurrent index write.** The root-level index merge in
>   `checkSyncConflicts()` read the current index, merged, then awaited a
>   disk write — if a friend was added during that single-await window, the
>   merge's write could land after (and clobber) the newer index on disk,
>   orphaning the new friend's own file from every index-based read after a
>   restart. Fixed by re-checking the index immediately after the write and
>   merging in anything that changed during the write itself.
> - **[Medium] Backup import validated friend/tag data but accepted group
>   data (`fm_group_index`/`fm_group:*`) completely unchecked**, contradicting
>   the function's own stated invariant. A tampered/corrupted backup with a
>   non-array `memberIds` would import successfully and then throw when
>   `renderGroupDetail()` ran `.map()` on it. Fixed: groups now go through
>   the same id validation as friends/tags, plus a shape check on
>   `memberIds`.
> - **[Medium] Removing a friend's photo (without deleting the friend) never
>   deleted the old avatar file** — only full friend deletion cleaned it up.
>   The stale `.b64` file lingered in the sync folder and kept propagating to
>   every other synced device indefinitely. Fixed: `persistKeyNative()` now
>   deletes the avatar file when a friend record is saved with `avatar`
>   explicitly cleared.
> - **[Low-medium] Deleting a friend left them as a phantom member in every
>   group they belonged to** — `deleteTagRecord()` already had the
>   equivalent cleanup for tags, but `deleteFriendRecord()` had no
>   counterpart for `g.memberIds`. Fixed to match the existing tag-deletion
>   pattern.
> - **[Low] The shared vCard declared `VERSION:3.0` but emitted a
>   `BDAY:--MMDD` partial date for anyone with an unknown birth year** — that
>   partial-date form is RFC 6350 (vCard 4.0) syntax, invalid under RFC 2426
>   (vCard 3.0), and would be rejected or mis-parsed by strict 3.0 importers.
>   Fixed by declaring `VERSION:4.0` instead (a full ISO date, the
>   known-year case, is valid under both, so this is the minimal correct
>   fix).
>
> One nitpick noted but not changed as a functional bug: the Spotlight
> widget always surfaces the single highest-weight friend with no
> minimum-weight/overdue threshold, so it can frame someone as "worth
> thinking of" even when everyone was contacted recently — a design nuance,
> not a wiring defect.
>
> Everything from the previous seven passes (build/Gradle/AGP config,
> manifest permissions, overlay/android sync, plugin signatures, widget
> Glance API usage) was re-spot-checked rather than re-derived from scratch,
> and still holds — this pass's new ground was full-file functional/data-
> integrity review of `index.html` and the native plugins, not the
> build pipeline.

> **Updated 2026-07-27 (seventh update):** `npm install` flagged 2
> vulnerabilities (`brace-expansion`, high; `tar`, moderate) via `npm audit`.
> Traced with `npm ls --all`: both come exclusively from `@capacitor/cli`
> (a `devDependency` — `rimraf` → `glob` → `minimatch` → `brace-expansion`
> for the first, direct for the second), not from anything in the `dependencies`
> block or from `www/`, so neither package is ever bundled into the shipped
> APK or reachable through the app itself — worst case is a crash of the
> `npx cap ...` Node process on a machine that already fed it a specifically
> crafted glob pattern or a crafted long-path tar archive, not an app-level
> exposure. Still fixed, since it's a one-command, zero-risk fix: `npm audit
> fix` (no `--force`) bumped `brace-expansion` 5.0.7→5.0.8 and `tar`
> 7.5.20→7.5.22 in `package-lock.json` only — confirmed `package.json` is
> byte-identical after the fix (neither package is depended on directly) and
> `@capacitor/cli` itself stayed at 7.6.8, so this doesn't touch any CLI
> behavior this document's build steps rely on. `npm audit` now reports 0
> vulnerabilities.

> **Updated 2026-07-27 (sixth update):** an independent code-review pass
> (`code-reviewer` + `code-verification-core`'s verification gate), covering
> every file in the project rather than just the two features added since
> item 17. One real, concrete bug found and fixed, plus several stale
> comments/claims corrected:
> - **`overlay/` had drifted out of sync with the delivered `android/`
>   tree.** The 2026-07-21 work that added `ExactAlarmPlugin` (closing the
>   "exact-alarm never requested" gap noted in Known limitations below) and
>   `SharePlugin.shareFile()`'s `FileProvider`-backed `.ics` fallback in
>   `planWithFriend()` was applied directly to `android/` and never carried
>   back into `overlay/` — the supposed source of truth for regenerating the
>   native project from scratch. `overlay/` was missing `ExactAlarmPlugin.kt`
>   entirely; the `registerPlugin(ExactAlarmPlugin::class.java)` line in
>   `MainActivity.kt`; `SharePlugin.kt`'s `shareFile()` method; the
>   `<provider>` block and `text/calendar` `<queries>` entry in
>   `AndroidManifest.xml` (whose overlay copy still declared
>   `READ_CALENDAR`/`WRITE_CALENDAR`, which the real manifest had by this
>   point dropped entirely — see the correction below); `res/xml/file_paths.xml`;
>   and the `androidx.core:core` line in `app/build.gradle`. This is a real
>   regression against this project's own reproducibility guarantee (BUILD.md:
>   "reliably produce the same tree every time") — following BUILD.md's steps
>   2–3 as written would have produced a tree missing the exact-alarm settings
>   toggle and with a `shareFile()` call that always fails (no `FileProvider`
>   declared to back it). Fixed by copying the six affected files from
>   `android/` into `overlay/`, then verified with a full recursive byte-diff
>   of `overlay/android/` against `android/`, confirming every remaining
>   difference is stock Capacitor scaffolding that was never part of the
>   overlay by design (gradle wrapper, `capacitor.build.gradle`, splash
>   drawables, etc.) — not a leftover custom-file mismatch. BUILD.md's own
>   "delete `file_paths.xml`" cleanup step (written when that file really was
>   dead stock scaffolding) has also been corrected, since it now describes
>   deleting a file the app legitimately needs.
> - **Two "Verified correct" bullets below are now stale** and are corrected
>   in place rather than left to contradict the current manifest: "no
>   `FileProvider` declared" (there now is one, narrowly scoped to
>   `cache/shared/`, backing `shareFile()`) and the `READ_CALENDAR` bullet
>   (moot — `READ_CALENDAR`/`WRITE_CALENDAR` are no longer declared at all,
>   apparently acted on from item 16's note that `WRITE_CALENDAR` "has no
>   remaining call site" without a matching audit note at the time).
> - **The Known limitations bullet about exact-alarm access is resolved**,
>   not still open — `ExactAlarmPlugin.kt` plus its onboarding-step and
>   Settings-row wiring in `www/index.html` now do what that bullet asked
>   for, just via a purpose-built `AlarmManager.canScheduleExactAlarms()`
>   plugin rather than `@capacitor/local-notifications`'s own
>   `changeExactNotificationSetting()`/`checkExactNotificationSetting()`.
>   Marked resolved below instead of removed outright, so the history of why
>   it existed isn't lost.
> - `@capacitor/camera`'s avatar-picking call (`source: 'PHOTOS'`,
>   `resultType: 'uri'`) was never covered by any previous pass's plugin
>   checklist — checked now against the actual installed package
>   (`CameraSource`/`CameraResultType` string values, and the native
>   `CameraPlugin.java`'s permission handling for the gallery-only path):
>   correct, and needs no manifest permission for this app's photos-only
>   usage.
> - **Minor:** `syncWidgetsNative()` in `www/index.html` called
>   `WidgetData.saveWidgetData()` without `await` inside a `try/catch` — a
>   rejection from that call would have been an unhandled promise rejection
>   the `catch` block could never actually see, since `try/catch` only
>   catches synchronous throws or awaited rejections. Low real-world impact
>   (`WidgetDataPlugin.saveWidgetData()` always resolves, never rejects,
>   today), but fixed with a `.catch(() => {})` on the un-awaited promise so
>   the existing defensive intent actually works.
> - **Stale doc comments corrected**, no behavior change: `WidgetDataPlugin.kt`
>   and `widget/WidgetData.kt` both referenced a nonexistent `app.js` (this
>   project has always kept everything in `www/index.html`) and the latter
>   named a phantom `buildWidgetSummary()` function that doesn't exist — both
>   now point at `syncWidgetsNative()`, the actual call site. `proguard-rules.pro`'s
>   comment listed only two of the four custom plugins its wildcard keep-rule
>   actually covers. `shareFriendCard()`'s comment in `www/index.html` claimed
>   file-attachment sharing "would need a FileProvider... for not much
>   practical gain here", which stopped being true the moment `shareFile()`
>   was added for the `.ics` case — reworded to scope that reasoning to the
>   vCard case specifically.

> **Updated 2026-07-19 (fifth update):** a full re-audit against the app's own
> complete permission/manifest/build checklist, requested specifically to
> catch anything still out of place after items 15 and 16. Found one new,
> real issue — see item 17 below — and re-verified everything else in this
> document still holds. Nothing else changed.

> **Updated 2026-07-18 (fourth update, same day):** a live install reported
> "Contacts permission denied" persisting even after explicitly granting the
> permission dialog. Root cause found and fixed — see item 15 below. This is
> a correction to this document's own prior claim, not a new regression: the
> "Verified correct" section below had listed Contacts permission
> declarations as checked and fine, which was wrong in a way that only
> shows up at runtime on a real device, not from reading the manifest and
> the plugin's JS↔native method signatures alone (which is as far as that
> earlier pass went for this specific item).

**Last full pass: 2026-07-18**, updated twice more the same day after real
build attempts on an actual machine caught two more things this sandbox's
static verification couldn't have (see items 3 and 14 below). This document
replaces all earlier audit write-ups rather than layering another update
note on top of them — the previous versions accumulated several rounds of
"update" blocks that were getting hard to follow as a single source of
truth, and this pass changed enough (including one build-breaking fix) that
a clean rewrite is more useful than another patch.

### Methodology

Nothing in this pass was taken on trust from earlier audits, including this
project's own prior write-ups. For every claim below, the same evidence
standard was applied:

- **The whole native pipeline was regenerated from scratch, independently,
  multiple times** — `npm install` → `npx cap add android` → apply
  `overlay/android/` → delete the two stale stock files → `npx cap sync
  android` — and diffed byte-for-byte against the delivered `android/`
  folder after every batch of fixes. Every regeneration matched exactly
  (aside from one harmless `build/.npmkeep` placeholder Gradle creates).
- **Every JS→native plugin call was checked against the actual installed
  npm package**, not against documentation or memory — the real
  `dist/esm/definitions.d.ts` (or equivalent) for
  `@capacitor/local-notifications`, `@capacitor/status-bar`, `@capacitor/app`,
  `@capacitor-community/contacts`, and `@ebarooni/capacitor-calendar`, all
  fetched live from the npm registry.
- **Every source file was read in full**, not sampled: the manifest, every
  Gradle file, all seven Kotlin files, all resource XML, all ~2,000 lines of
  `www/index.html`, `sw.js`, `manifest.json`, the icon SVG, ProGuard rules,
  and both `.gitignore` files.
- **External/version-compatibility claims were checked against current
  official sources** (Android's own AGP release notes, Google's Glance/
  Compose setup docs), not asserted from general knowledge, since those
  facts change over time and this app is being built well after most
  training data would reliably know current version compatibility.
- **Icon/asset claims were checked by pixel analysis** (alpha channel
  presence, safe-zone geometry, exact sampled colors), not by looking at a
  thumbnail and assuming it's fine.
- One honest limit that applies to everything below marked "not yet run
  through a real compiler": this sandbox has no Android SDK, and its
  network allowlist doesn't include Google's Maven repo or
  `services.gradle.org` (confirmed directly — the Gradle wrapper's own
  download attempt returns HTTP 403). Every fix here is as verified as
  static inspection and cross-referencing real installed packages can make
  it, but the first actual `gradlew assembleRelease` on a real machine is
  still the first true compile-test this project has had.

### Fixed this pass

1. **Compose Compiler Gradle plugin was missing — likely build-breaking.**
   `SpotlightWidget.kt`, `TopThreeWidget.kt`, and `RandomWidget.kt` all use
   `androidx.glance:glance-appwidget`, built on real `@Composable`
   functions. Neither `build.gradle` file had `buildFeatures.compose`, a
   Compose compiler classpath, or the compiler plugin applied — without
   this, Kotlin has no way to process `@Composable` annotations, and
   nothing in the widget module could have compiled. Fixed by adding
   `org.jetbrains.kotlin.plugin.compose` (version-locked to `kotlin_version`,
   the correct approach for Kotlin 2.0+) to both the top-level classpath and
   `app/build.gradle`, plus `buildFeatures { compose true }`.

2. **Calendar integration never actually worked.** `planWithFriend()` called
   `CapacitorCalendar.requestWriteOnlyCalendarPermission()` — confirmed
   against the real installed package that this method doesn't exist; the
   real one is `requestWriteOnlyCalendarAccess()`. Every tap threw, was
   swallowed by the surrounding try/catch, and silently fell back to the
   Google Calendar web link. Fixed, and the fix now also checks the
   returned permission result before calling `createEvent()` rather than
   relying on that call to fail on denial.

3. **AGP too old for the declared compileSdk/targetSdk (36).** Confirmed
   against Android's own AGP release notes: 8.7.x–8.9.0 cap out at API 35;
   8.9.1+ supports 36. The project pinned 8.7.2.

   First attempt at a fix (same day, superseded below): bumped to 8.11.1 on
   the reasoning that it would pair with the Gradle wrapper version already
   pinned (8.11.1) since the numbers matched — this reasoning was never
   checked against Google's actual AGP-to-Gradle compatibility table, and
   was wrong.

   **Corrected after a real build attempt** returned: `Minimum supported
   Gradle version is 8.13. Current version is 8.11.1.` Checked against
   Google's real table (developer.android.com/build/releases/about-agp)
   this time: AGP 8.11 genuinely requires Gradle 8.13 minimum. AGP 8.10
   requires only Gradle 8.11.1 (already pinned, no wrapper change needed)
   and still comfortably covers compileSdk 36 (Google's own "minimum AGP
   per API level" table puts the actual floor at 8.9.1). Now pinned at
   8.10.0. This is the first fix in this whole audit that a real build
   attempt — not sandbox verification — actually caught and corrected;
   recorded here rather than quietly folded in, since it's a useful data
   point on the limits of static verification.

4. **ProGuard rules for the custom plugins were subtly dead code.** The
   rule meant to protect `@PluginMethod`-annotated methods matched
   `@CapacitorPlugin` (a class-level annotation) against `<methods>`, which
   can never match anything. Note on real severity, found by checking
   whether `@capacitor/android`'s own bundled `consumerProguardFiles`
   already covered this: it does, with the fully correct version of this
   exact rule, automatically merged into every Capacitor app's build — so
   this was never actually a live risk of breaking a release build, just
   dead/misleading code sitting next to what was really doing the work.
   Replaced with the correct, explicit, non-redundant rule anyway, so the
   app's own file is accurate rather than relying silently on inherited
   framework behavior.

5. **"Export backup" silently did nothing on the native build, while
   reporting success.** It used `Blob` + `URL.createObjectURL` + `<a
   download>` — confirmed by grepping the actual installed
   `@capacitor/android` source that there is no `DownloadListener` or any
   blob-handling code anywhere in it, a known open limitation of Capacitor
   core. Fixed to write the backup JSON into the already-chosen sync folder
   instead (via the existing `SyncFolderPlugin`), in its own `backups/`
   subfolder so snapshots don't mix into the live synced files. If no sync
   folder has been chosen yet, it now says so instead of claiming success.

6. **Spotlight/Random widgets' declared `minHeight` couldn't fit their own
   content.** Both stack two text lines (an 11sp label + a 16sp name) inside
   12dp top+bottom padding — about 58dp of real content height — but
   declared `minHeight="40dp"` (the bare Android 2×1-cell-formula floor).
   Resizing either widget down to that floor would clip the second line,
   since neither composable sets `maxLines`/overflow handling. Raised to
   64dp so the OS can't offer a resize state that clips.

7. **PWA icon was an unrelated leftover design.** `icon.svg`/`icon-192.png`/
   `icon-512.png` still showed an old "two figures on a bench" mark on an
   indigo background, unconnected to the flower motif used on the native
   launcher/notification icon. Replaced with the same flower geometry
   (exact circle coordinates scaled from the real vector source, colors
   sampled directly from the actual rendered launcher PNG rather than
   redrawn from memory), verified to sit safely within the standard
   maskable-icon zone.

8. **Widget preview images were missing entirely.** None of the three
   `widget_*_info.xml` files set `android:previewImage`, so Android's
   widget picker would show a generic gray box. Built real static previews
   at all 5 density buckets, replicating each widget's actual real colors,
   corner radius, padding, and font sizes/weights from the composables
   directly (rendered in Roboto — Glance's actual default text font, since
   none of the three composables set a custom `FontFamily`).

9. **`FileProvider`/`file_paths.xml` removed.** Stock Capacitor scaffolding,
   present in every `cap add android` output regardless of whether an app
   uses it — nothing in this app's JS or Kotlin ever called it, and it
   exposed the entire internal files directory (`path="."`) for no reason.
   Removing it surfaced a real gap in the documented overlay workflow
   itself: since `overlay/` is copy-only, deleting a file from it doesn't
   stop `cap add android` from regenerating that same stock file on the
   next fresh setup. `BUILD.md` now has an explicit second cleanup step for
   this, mirroring the existing `MainActivity.java` one.

   **[2026-07-27: superseded]** Both halves of this item have since reversed.
   `file_paths.xml` is back as a real, narrowly-scoped overlay file backing
   `SharePlugin.shareFile()`, and BUILD.md now says deleting it "is now actively
   wrong and would break calendar-invite sharing" — so the second cleanup step
   described here no longer exists. Left for history rather than deleted.

10. **Dead code from a removed feature.** An unused `.notif-banner` CSS
    class and an `fm_notif_dismissed` storage key (loaded, synced, and
    conflict-merged, but never actually read or written by anything) —
    leftovers from what looks like a removed "enable notifications" prompt
    banner. Removed cleanly, including from the sync-conflict merge config
    and the file-list comment that referenced it.

11. **Unused Google Services/Firebase Gradle wiring removed.** The build
    carried an unconditional `com.google.gms:google-services` classpath and
    a conditional `apply plugin` block gated on a `google-services.json`
    that doesn't exist. No Firebase/FCM code exists anywhere in the app,
    and the app deliberately has no `INTERNET` permission — this was inert
    scaffolding that only added an unnecessary Google Maven fetch at build
    time. Removed both the classpath and the conditional block.

12. **Unused `androidx.glance:glance-material3` dependency removed.**
    Declared but never imported anywhere — no `GlanceTheme`, no
    `androidx.glance.material3` reference in any of the widget files.

13. **A real escaping bug caught by this pass's own re-check.** While adding
    the `scheduleNativeReminders()` failure toast (see below), the first
    version had doubled backslashes before its unicode escapes
    (`\\u2019`/`\\u2014`), which would have rendered as literal
    `couldn\u2019t` text instead of a proper apostrophe/em dash. Caught by
    re-parsing the actual string with a real JS engine rather than trusting
    the edit, and fixed — worth recording since it's a reminder that this
    pass's own edits got the same scrutiny as the original code, not a pass.

14. **Two real Glance API mistakes, caught only by a real build.** A build
    attempt on an actual machine got past the AGP/Gradle issue (item 3) and
    reached genuine Kotlin compilation, surfacing 14 errors — all in the
    three widget files, and both mistakes were already present in the
    original widget code, not introduced by this audit:
    - `ColorProvider(color)` isn't a valid call — confirmed against real
      Glance documentation/source, the actual function requires both `day`
      and `night` colors with no default for either. All 13 call sites
      across the three widget files were passing only one. Fixed by passing
      the same color for both (`ColorProvider(day = X, night = X)`), since
      these widgets intentionally use a fixed palette regardless of system
      theme — not a design change, just satisfying the real signature.
    - `import androidx.glance.layout.defaultWeight` doesn't exist —
      `defaultWeight()` is a `RowScope`/`ColumnScope` member extension, not
      a top-level function; it's implicitly available inside a `Row{}` or
      `Column{}` lambda without any import. Removed the bad import; the one
      real usage needed no other change.

    Recorded as its own item rather than folded into item 3's fix, since
    it's a second, independent instance of the same lesson: this project is
    now two-for-two on real build attempts catching something the sandbox's
    static verification — reading every file carefully, cross-referencing
    real installed npm packages — still could not have caught, because
    neither the AGP/Gradle pairing nor these Kotlin/Glance signatures could
    be exercised without an actual compiler.

15. **"Contacts permission denied" no matter what the user granted — `AndroidManifest.xml`
    was missing `WRITE_CONTACTS`.** `importFromContacts()` in `index.html` calls
    `Contacts.requestPermissions()`, then checks `permission.contacts !== 'granted'`. That
    single `"contacts"` result is not tied to `READ_CONTACTS` alone: the installed
    `@capacitor-community/contacts` native plugin declares its permission alias as
    `@Permission(strings = { Manifest.permission.READ_CONTACTS, Manifest.permission.WRITE_CONTACTS },
    alias = "contacts")` (confirmed by fetching and reading the actual
    `ContactsPlugin.java` from the installed package, not from memory or the README).
    Capacitor's own core (`Bridge.getPermissionStates()` in `@capacitor/android`) resolves
    an alias to `"granted"` only if every permission string behind it is individually
    granted — read directly from its source, which comments this exact rule as
    "multiple permissions with the same alias must all be true, otherwise all false." The
    manifest only declared `READ_CONTACTS`. An app can never be granted a dangerous
    permission Android doesn't know it's allowed to ask for, regardless of what the user
    taps in any dialog, so `WRITE_CONTACTS` was permanently stuck denied and the
    `"contacts"` alias could never resolve to `"granted"` — not a race condition, not a
    device quirk, not something re-granting in Settings could ever fix. This is also a
    known, previously reported issue against this exact plugin (its GitHub issue tracker
    has a request to make `WRITE_CONTACTS` optional, confirming the requirement is real
    and has bitten other apps). Fixed by declaring `WRITE_CONTACTS` alongside
    `READ_CONTACTS` in the manifest, matching the plugin's own README setup
    instructions — the app still never writes a contact, the extra permission exists only
    so the OS will let the alias resolve at all.

16. **"Plan something" always opened the Google Calendar web link instead of the local
    calendar app, even though the calendar permission dialog itself worked fine.**
    `planWithFriend()` was calling `CapacitorCalendar.createEvent()` — a silent, direct
    write via `ContentResolver.insert()` on `CalendarContract.Events.CONTENT_URI` — after
    requesting the `writeCalendar` alias. That alias request genuinely worked (unlike item
    15, `@ebarooni/capacitor-calendar` doesn't bundle `READ_CALENDAR`/`WRITE_CALENDAR` into
    one alias, and both are declared in the manifest), which is why the permission step
    looked fine. The failure was one layer downstream: the JS call never passes a
    `calendarId`, so the native side has to look one up itself
    (`ImplementationHelper.getDefaultCalendarId()`, confirmed by reading the plugin's
    installed `CapacitorCalendar.kt`), and it throws `PluginError.NoCalendarsAvailable` if
    the device has zero rows in `CalendarContract.Calendars` — no Google/Exchange account
    added, or calendar sync turned off, both realistic on a privacy-conscious user's phone
    or a bare test device. `planWithFriend()`'s `catch` swallowed that (and would have
    swallowed any other native failure the same way) and fell straight through to the web
    link with no toast, no log, nothing to distinguish "no calendar on this device" from
    any other cause — which is why this looked like it "just always" happens with no
    visible reason. Fixed two ways: (1) switched to `CapacitorCalendar.createEventWithPrompt()`,
    which hands the whole insert off to whichever calendar app is installed via an
    `ACTION_INSERT` intent — Android's own calendar-provider docs confirm this path needs
    no `WRITE_CALENDAR` permission at all and sidesteps the calendarId lookup entirely,
    since the calendar app resolves its own default account — which is also a closer match
    for what "opening the local phone calendar app" actually asked for than a silent write
    ever was; (2) declared a `<queries>` block for `ACTION_INSERT` +
    `vnd.android.cursor.item/event` in the manifest, since `minSdk` is 30 and Android 11+'s
    package-visibility filtering can otherwise keep this exact implicit intent from
    resolving to the installed calendar app (confirmed against a documented case of another
    Android calendar-insert plugin needing the identical `<queries>` entry). The remaining
    `catch` now logs via `console.warn` before falling back to the web link, so a future
    failure (no calendar app installed at all, or the user backing out of the prompt) is
    at least visible in logcat instead of silent.

    **[2026-07-27: fallback since changed]** The "falls back to the web link" behavior
    described just above is no longer what happens — as of 2026-07-21, the fallback shares
    a real `.ics` file via `SharePlugin.shareFile()` instead (see that date's changes and
    this document's 2026-07-27 update note at the top), and the `catch` no longer calls
    `console.warn`. Left as-is here since it accurately describes the fix *at the time this
    item was written*; the newer behavior is a feature addition on top of it, not a
    regression of it.

    `READ_CALENDAR`/`WRITE_CALENDAR` are left declared in the manifest since the comment
    above them says calendar reading is planned; `WRITE_CALENDAR` in particular has no
    remaining call site after this fix, so it's a candidate for removal if that reading
    feature doesn't end up needing it — not removed here since that's a product decision
    outside the scope of this bug.

17. **Every Capacitor/Cordova library module this app depends on quietly compiled one
    SDK level behind the app module itself — `android/variables.gradle` was never added
    to the overlay.** `app/build.gradle` hardcodes `minSdkVersion 30` /
    `compileSdk 36` / `targetSdkVersion 36` directly in its own `defaultConfig`, so the
    app module itself was never the problem. But `npx cap add android` regenerates
    `android/variables.gradle` fresh every time from Capacitor's own template, which (as
    of this writing) sets `ext.minSdkVersion = 23`, `ext.compileSdkVersion = 35`,
    `ext.targetSdkVersion = 35` — and that file was never part of `overlay/`, so it kept
    resetting to those stock values on every regeneration. That would be harmless if
    nothing read it, but every single Android library module this project depends on
    does: `capacitor-android`, `capacitor-app`, `capacitor-status-bar`,
    `capacitor-local-notifications`, `capacitor-community-contacts`,
    `ebarooni-capacitor-calendar`, and `capacitor-cordova-android-plugins` all resolve
    their own `compileSdk`/`minSdkVersion`/`targetSdkVersion` with the identical pattern
    — `project.hasProperty('compileSdkVersion') ? rootProject.ext.compileSdkVersion :
    35` — confirmed by downloading and reading each package's own installed
    `build.gradle`, not assumed from one of them. `rootProject.ext` only exists because
    the root `android/build.gradle` does `apply from: "variables.gradle"`, so all seven
    of those modules were quietly compiling against SDK 35 while the app module compiled
    against 36 — a real, live mismatch on every build, not a one-time artifact of this
    zip. Fixed by adding `variables.gradle` to the overlay with the three SDK values
    corrected to match `app/build.gradle` (30/36/36), keeping every other pinned
    dependency version in the file unchanged. See BUILD.md's "Apply the overlay" section
    and the comment at the top of `overlay/android/variables.gradle` itself for the full
    reasoning — this follows the exact same pattern already established there for why
    `android/build.gradle` had to join the overlay for Kotlin support.

### Smaller robustness fixes

- `scheduleNativeReminders()` now shows a toast if scheduling genuinely
  fails (e.g. exact-alarm permission revoked after being granted), while
  leaving the normal "notifications not granted yet" path silent, since
  that's an expected, common, non-error state — not something to nag about
  on every app open.
- `planWithFriend()` now checks the calendar permission result before
  attempting to create the event, instead of relying on `createEvent()`
  itself to fail on denial (it still worked before this, just via one
  extra unnecessary native round-trip).
  **[2026-07-19: superseded by item 16]** There is no permission check here any
  more, and no calendar permission to check — `planWithFriend()` hands the insert
  to whatever calendar app is installed via `createEventWithPrompt()`.

### Verified correct — no action needed

- Every plugin JS↔native call (`LocalNotifications`, `StatusBar`, `App`,
  `Contacts`, `CapacitorCalendar`) — method names and payload shapes all
  matched the real installed packages exactly. (This check alone wasn't
  enough to catch item 15 above — matching method names says nothing about
  whether every permission string behind a plugin's alias is declared.)
- `exported` flags on every manifest component (`MainActivity` and all
  three widget receivers correctly `true` — required for the launcher and
  for the widget host process to reach them at all), network security
  config, `allowBackup="false"`.
- Calendar *permissions* specifically: `@ebarooni/capacitor-calendar` (unlike
  Contacts) splits `READ_CALENDAR` and `WRITE_CALENDAR` into separate
  `readCalendar` / `writeCalendar` aliases rather than bundling them, so the
  alias resolution itself doesn't have a version of item 15's bug. (The
  *feature* built on top of that permission still had its own bug — see
  item 16.)
- The two custom Kotlin plugins (`SyncFolderPlugin`, `WidgetDataPlugin`)
  need no `<uses-permission>` at all: Storage Access Framework grants
  folder access directly through the system picker rather than through a
  manifest-declared permission, and widget updates only touch this app's
  own `SharedPreferences`.
- `RECEIVE_BOOT_COMPLETED` and `POST_NOTIFICATIONS` are
  redundantly re-declared in the app's own manifest even though
  `@capacitor/local-notifications` already bundles both in its own
  `AndroidManifest.xml` (merged in automatically by the Android Gradle
  manifest merger) — harmless duplication, not a bug.
- Launcher/adaptive icon: real alpha channel confirmed at all 5 densities,
  content sits at ~82% of the safe-zone radius, monochrome themed-icon
  layer present, all legacy + adaptive PNG sizes exactly correct at every
  density.
- MainActivity plugin registration order (`registerPlugin()` before
  `super.onCreate()`), splash-screen API-level branching (genuinely no
  splash on API 30, OS-mandated brief splash on 31+ that this app can only
  brand, not remove).
- `@capacitor/local-notifications` silently brings its own `WAKE_LOCK`
  permission (normal-level, auto-granted, expected for scheduled
  notifications) — not declared explicitly by the app, inherited from the
  plugin. No action needed, noted for completeness.
- Root-level `.gitignore` correctly excludes `*.keystore`, `*.jks`, and
  `keystore.properties` at any depth — the signing credentials are actually
  protected, contrary to an initial concern raised and then retracted after
  double-checking the file directly.
- XSS/injection hygiene in `index.html`: every user-controlled string
  (friend names, tags, notes) is passed through `esc()` before any
  `innerHTML` use; backup-import validates ids via a strict alphanumeric
  regex before they're used to construct storage paths; avatar data is
  validated as a real data URI before being written into an `<image>` href.
- Full syntax/structure re-check after every edit this pass: both inline
  `<script>` blocks still parse as valid JS, `<div>`/`<span>`/`<button>` tag
  counts balance, and a full sweep for backslash-escape irregularities
  across the entire file came back clean.
- **This pass, run against the full permission/manifest-security/build
  checklist** (not just the two specific bugs reported): `minifyEnabled` /
  `shrinkResources` / ProGuard rules all present and correct for release
  (the existing `proguard-rules.pro` already had the exact `@CapacitorPlugin`
  keep rules a minified build needs); AGP 8.10.0 cross-checked against the
  actual pinned Gradle wrapper version (8.11.1, confirmed by reading
  `gradle-wrapper.properties` directly rather than trusting the comment that
  cites it); no dynamic (`+`) dependency versions in any editable
  `build.gradle`; no `mavenLocal()`; **[2026-07-27: stale — see that date's
  update note above]** ~~no `FileProvider` declared (so no exported-provider
  risk)~~ — a `FileProvider` now exists (added for `SharePlugin.shareFile()`),
  scoped narrowly to `cache/shared/` only via `res/xml/file_paths.xml` (not
  the stock `path="."` config item 9 originally removed), so the
  no-exported-provider conclusion still holds, just not because the
  provider is absent; `capacitor.config.json` sets `androidScheme:
  "https"` and declares no `allowNavigation` at all, which defaults to the
  safest option rather than a permissive wildcard; `debuggable` /
  `usesCleartextTraffic` / `testOnly` / `requestLegacyExternalStorage` are
  all correctly absent from the manifest.
- The three widget receivers are `exported="true"` with no
  `android:permission` guard, which a mechanical permission check would
  flag — but `AppWidgetProvider` receivers structurally can't be gated
  behind a custom permission without breaking their ability to receive
  legitimate updates from the system's widget host, since the host doesn't
  hold any permission the app could define and check for. Every published
  Android home-screen widget looks like this; worst case here is a forced
  UI refresh from a spoofed broadcast, and these receivers only ever
  re-read the app's own `SharedPreferences` to redraw — not a real
  exposure. Not a finding.
- **[2026-07-27: superseded]** `READ_CALENDAR` has no call site anywhere in
  `index.html` — same situation as `WRITE_CALENDAR` after item 16, and
  already covered by the same manifest comment ("create (and later read)
  calendar events"). This bullet is now moot rather than a live finding:
  `READ_CALENDAR`/`WRITE_CALENDAR` are no longer declared in the manifest at
  all, so there's no permission left to flag as unused. Left here for
  history rather than deleted.
- Widget provider XML (`widget_*_info.xml`, all three): no `android:configure`
  pointing at a non-existent activity, and every `previewImage` drawable
  referenced actually exists at all five densities — confirmed by listing
  the `res/drawable-*/` directories directly rather than assuming the
  reference resolves.


### Known limitations

- **Widgets cannot be resized below two grid rows on the test phone's
  launcher (Android 11, API 30) — this is a launcher limitation, not an app
  one.** Chasing a one-row size cost several build/install cycles and four
  wrong theories, so the evidence is recorded here to stop anyone repeating
  it. What was tried, all ineffective: `minResizeHeight` at 90dp, 40dp and
  32dp; `minHeight` temporarily dropped to 96dp and then to 40dp (the value
  every other one-cell widget on the test device declares, Fossify
  Calendar's Today widget included); a fresh uninstall/install so no launcher
  cached the old spans. `dumpsys appwidget` confirmed each declared value
  reached the system correctly every time, and the manifest receiver wiring
  was verified correct (exported, APPWIDGET_UPDATE, provider meta-data). The
  control experiment settled it: no other widget on the device — 44 of them
  declare `resizeMode=3`, horizontal|vertical — can be shrunk below two rows
  either. Note also that `targetCellWidth`/`targetCellHeight` are API 31+ and
  are ignored entirely on API 30, so on this device placement and resize come
  solely from `minWidth`/`minHeight`/`minResize*` with no system-level
  enforcement behind them — it is entirely the launcher's choice.

  What was kept, because it is correct on launchers that do honour it and
  costs nothing here: `minResizeHeight="40dp"` on the Spotlight and Random
  providers and `"32dp"` on Top-3 (none
  declared one before, so the floor silently fell back to `minHeight`), and
  Glance `SizeMode.Responsive` layouts — a name-only TINY bucket for
  Spotlight/Random, and a codes-dropped COMPACT bucket for Top-3. Defaults
  are unchanged from what is known good in use: 68dp for the 2x1 pair,
  120dp for Top-3. **The smaller buckets have never been seen rendering on a
  device** and cannot be, on this launcher.

- ~~**Exact-alarm special access is declared but never actually
  requested.**~~ **[2026-07-27: resolved]** `SCHEDULE_EXACT_ALARM` is in the
  manifest, and as of 2026-07-21 a purpose-built `ExactAlarmPlugin.kt` now
  exposes `status()`/`request()` to JS — `request()` deep-links straight to
  the OS "Alarms & reminders" screen via `ACTION_REQUEST_SCHEDULE_EXACT_ALARM`
  (a different mechanism than the `@capacitor/local-notifications`
  `changeExactNotificationSetting()` call this bullet originally suggested,
  but the same end result). It's wired into both the first-run onboarding
  queue and a tap-to-fix Settings row (`requestExactAlarmPermission()` /
  `exactAlarmStatus()` in `www/index.html`), matching the existing
  notification-permission row's pattern exactly as this bullet asked for.
  Left here (rather than deleted) as a record of the gap and its fix; see
  this date's update note at the top of this document for the overlay-sync
  bug found in the process of verifying this.

- ~~Two real build attempts have now happened on an actual Windows machine
  ... Those are now fixed but not yet re-verified by a third build.~~
  **[2026-08-30: re-verified]** `./gradlew clean assembleDebug` run on this
  machine — a genuine from-clean compile, not a cached/`UP-TO-DATE` result
  (`clean` first, then confirmed `app:compileDebugKotlin` and
  `app:compileDebugJavaWithJavac` actually executed rather than showing
  `UP-TO-DATE`). `BUILD SUCCESSFUL in 1m 23s`, 269 tasks (230 executed, 39
  up-to-date), producing a fresh `app/build/outputs/apk/debug/app-debug.apk`
  (21.5MB). This is the third build attempt promised above, and it confirms
  item 14's two Glance API fixes (`ColorProvider(day=, night=)`, the removed
  bad `defaultWeight` import) compile clean, alongside every other fix
  landed since the second attempt (items 15–17, and the "eighth update"
  functional fixes at the top of this document — `android/` was confirmed
  already in sync with `overlay/` for both the `WRITE_CONTACTS` manifest fix
  and `variables.gradle`'s corrected SDK versions before this build ran, so
  this result covers all of it, not just the widget files).

  **[2026-08-30, same day: installed and live-verified]** The APK was
  installed via `adb install -r` on a real device (Android
  11) and all three home-screen widgets were placed via the launcher's
  widget picker and screenshotted live: Spotlight, Thinking-of, and Top-3
  all render their empty-state text (no data on this fresh install) with
  correct, distinct colors and no clipping — confirming item 14's
  `ColorProvider(day=, night=)` fix renders correctly at runtime (not just
  compiles) and item 6's `minHeight` fix leaves room for Spotlight's
  two-line text. This closes out the last open item from this section —
  the project has now been build-verified and runtime-verified on real
  hardware, not just sandbox/static-checked.
- Widget content font is assumed to render as Roboto (Glance's actual
  platform default), since none of the three widget composables set a
  custom `FontFamily`. If that assumption is ever wrong on a specific
  device/launcher, the widget preview images would look very slightly off
  from the live widget, though the live widget's own appearance is
  unaffected either way.
- **[2026-08-30: fixed] Widget corners were square on pre-Android-12
  devices.** `GlanceModifier.cornerRadius(16.dp)` relies on
  `RemoteViews.setViewOutlinePreferredRadius`, an API 31+-only call — on
  this app's minSdk 30 (and the API 30 test device), it silently no-opped,
  so all three widgets rendered as sharp rectangles despite the code asking
  for rounded corners. Fixed by giving each widget card a `<shape>` drawable
  background (`widget_card_bg_blue.xml` for Spotlight/Top-3,
  `widget_card_bg_cream.xml` for Random, both 16dp radius, matching each
  widget's existing color) via `GlanceModifier.background(ImageProvider(...))`
  instead of a flat `ColorProvider` color — a plain drawable resource renders
  identically on every API level, so no SDK-version branching was needed.
  `cornerRadius(16.dp)` is left in place alongside it (harmless on 31+,
  still a no-op below it). Verified live on the API 30 device: rebuilt with
  `./gradlew clean assembleDebug`, reinstalled, and all three widgets now
  show visibly rounded corners in a fresh screenshot.
- **[2026-08-30: fixed] Widget picker labels didn't match their rendered
  content.** The picker cell labeled "forgetmenot — Spotlight" rendered
  `RandomWidget`'s content (cream card, "Add someone to think of") and the
  cell labeled "forgetmenot — Thinking of" rendered `SpotlightWidget`'s
  content ("All caught up", blue card). Initially suspected as leftover
  Glance widget-state from this session's repeated install/uninstall
  churn — ruled that out with a clean `adb uninstall` (confirmed via
  `run-as ... find files` that only Glance's own `datastore/` files existed,
  no user data, and six stale `appWidgetLayout-NN` files were present,
  which prompted the stale-state theory) followed by a fresh
  `adb install`: the mismatch reproduced identically on first placement, so
  it isn't state churn. The `AndroidManifest.xml` `<receiver>`/`info.xml`
  wiring was correct (`SpotlightWidgetReceiver` → `widget_spotlight_info.xml`
  → `android:label="@string/widget_spotlight_label"`, same pattern for the
  other two) — the actual bug was one level deeper, in `strings.xml`
  itself: `widget_spotlight_label` was defined as `"forgetmenot — Thinking
  of"` and `widget_random_label` as `"forgetmenot — Spotlight"`, i.e. the
  two string *values* were swapped relative to their names (and relative to
  the manifest's own explanatory comments — "Widget 1: single
  most-needs-attention friend" for Spotlight, "Widget 3: weighted-random
  spotlight" for Random). Fixed by swapping the two string values back.
  Verified with another clean uninstall/reinstall/single-widget-placement:
  the "Spotlight" picker cell now renders `SpotlightWidget`'s actual
  content ("All caught up", blue card).

(Section 9 above carries forward only the limitation that is still live; the two entries
marked fixed are kept here because that is the only place a superseded finding belongs.)

## A.2 — Build history

These are the dated notes from `BUILD.md`. The procedure they describe now lives in section 8;
what is kept here is the record of what broke and what was learned each time it was run.

> **Updated 2026-07-27:** an independent code-review pass found that
> `overlay/` had quietly drifted out of sync with the actual delivered
> `android/` tree — the two features added on 2026-07-21 (`ExactAlarmPlugin`
> and `SharePlugin.shareFile()`'s `.ics`-calendar-invite fallback, plus the
> `FileProvider` it needs) had been made directly against `android/` and
> never carried back into `overlay/`. Concretely, `overlay/` was missing:
> `ExactAlarmPlugin.kt` entirely; the `registerPlugin(ExactAlarmPlugin::class.java)`
> line in `MainActivity.kt`; `SharePlugin.kt`'s whole `shareFile()` method;
> the `<provider>` FileProvider block and `text/calendar` `<queries>` entry
> in `AndroidManifest.xml` (which still declared `READ_CALENDAR`/
> `WRITE_CALENDAR`, removed from the real manifest at some point after item
> 16 in `AUDIT.md` without a matching overlay update); `res/xml/file_paths.xml`
> itself; and the `androidx.core:core` dependency line in `app/build.gradle`.
> This is exactly the kind of drift this document's own reproducibility claim
> (steps 2–3 "reliably produce the same tree every time") depends on not
> happening — confirmed via a byte-for-byte re-diff of `overlay/android/`
> against `android/` after fixing it, the same verification method used
> throughout this document. Fixed by copying the six affected files from
> `android/` back into `overlay/`; see the "Apply the overlay" section below
> and `AUDIT.md`'s matching update note for the full list. The stale
> "delete `file_paths.xml`" cleanup step below (which predates the
> `shareFile()` feature) has also been corrected — that instruction is now
> actively wrong and would break calendar-invite sharing if followed — and
> step 8's permission list has been corrected to drop a stale mention of a
> calendar permission dialog that hasn't existed since item 16 in `AUDIT.md`.

> **Updated 2026-07-18 (third update, same day):** the build got past the
> Gradle/AGP version issue from the previous update and reached real Kotlin
> compilation — genuine progress, and it surfaced two real API mistakes in
> the original widget code that no amount of static reading had caught:
> ```
> e: .../widget/RandomWidget.kt:44:39 No value passed for parameter 'night'.
> e: .../widget/TopThreeWidget.kt:21:31 Unresolved reference 'defaultWeight'.
> (14 errors total, all in the 3 widget files)
> ```
> Both are real Glance API mismatches, confirmed against actual Glance
> documentation and source:
> - **`ColorProvider(color)` isn't a valid call** — the real
>   `androidx.glance.color.ColorProvider` function requires both `day` and
>   `night` colors with no default for either
>   (`ColorProvider(day: Color, night: Color)`). All 13 call sites across the
>   three widget files were passing only one color. Since these widgets
>   intentionally use a fixed palette regardless of system dark/light mode
>   (not a design goal to change), each is now fixed by passing the same
>   color for both: `ColorProvider(day = X, night = X)`.
> - **`import androidx.glance.layout.defaultWeight` doesn't exist** —
>   `defaultWeight()` is a member extension function scoped to `RowScope`/
>   `ColumnScope`, not a top-level import. It's automatically available
>   inside a `Row { ... }` or `Column { ... }` lambda without any import at
>   all; the bad import line has been removed and the one real usage (inside
>   a `Row` in `TopThreeWidget.kt`) needed no other change.
>
> These were errors in the *original* widget code (not something introduced
> during this audit) that only a real compiler could catch — this is worth
> noting plainly, since it's a second data point on the same theme as the
> AGP version mistake above: this project is now two-for-two on real build
> attempts surfacing something static verification missed. If you already
> had a build attempt fail on the Gradle/AGP error, delete `android/` and
> redo steps 2–3 from scratch with this corrected overlay.

> **Updated 2026-07-18 (second update, same day):** the first real build
> attempt on an actual Windows machine came back with:
> ```
> Minimum supported Gradle version is 8.13. Current version is 8.11.1.
> ```
> This is the first genuine compile-time signal this project has had — everything
> before this was sandbox-verified short of an actual Gradle run. The AGP version
> picked in the note just below (8.11.1) was wrong: checked against Google's
> actual AGP-to-Gradle compatibility table
> (developer.android.com/build/releases/about-agp), AGP 8.11 requires Gradle
> **8.13** minimum, not 8.11.1 — that assumption was never verified against the
> real table, only reasoned from the coincidence that the version numbers
> matched. **Fixed by using AGP 8.10.0 instead**, which the same table shows
> needs only Gradle 8.11.1 (already what's pinned — no wrapper change needed)
> and which Google's own "minimum AGP per API level" table confirms is enough
> for `compileSdk`/`targetSdk` 36 (that table lists 8.9.1 as the actual floor).
> If you already ran a build and hit the error above, delete `android/`
> and redo steps 2–3 from scratch with this corrected overlay rather than
> patching just the one line, in case anything else downstream cached against
> the old version.

> **Updated 2026-07-18:** a full independent re-audit this pass — starting
> from scratch rather than trusting the previous write-up — found and fixed
> several real issues, one of them build-breaking:
> - **The Compose Compiler Gradle plugin was missing entirely.** The three
>   widget files use `androidx.glance:glance-appwidget`, which is built on
>   real `@Composable` functions — without the compiler plugin that
>   processes that annotation, the project could not have compiled at all,
>   full stop. This is now fixed (see the note below step 3), but since this
>   sandbox still can't run an actual Gradle build (see below), it hasn't
>   been watched compile clean — that first real build is still the first
>   genuine test of this specific fix.
> - The calendar plugin call in `planWithFriend()` was using a method name
>   that doesn't exist on `@ebarooni/capacitor-calendar` — confirmed against
>   the actual installed package and fixed. Previously this silently fell
>   back to the web calendar link on every use, every time.
> - The AGP version pinned in `android/build.gradle` (8.7.2) doesn't
>   officially support this project's `compileSdk`/`targetSdk` (36) — Google's
>   own release notes cap AGP 8.7–8.9.0 at API 35. Bumped to 8.10.0 (see the
>   note above — the first version of this fix used 8.11.1, which turned out
>   to be wrong).
> - "Export backup" used a browser-only `Blob` + `<a download>` pattern that
>   silently does nothing in Capacitor's Android WebView (confirmed by
>   checking the actual installed `@capacitor/android` source — no
>   download-handling code exists in it at all), while still telling the
>   user it succeeded. Now writes into the chosen sync folder instead.
> - `FileProvider`/`file_paths.xml` (unused, over-broad scope) and dead
>   leftover code from a removed notification-prompt banner were removed.
> - The Spotlight/Random widgets' declared `minHeight` (40dp) couldn't
>   actually fit their real two-line content once padding is subtracted —
>   raised to 64dp so a user can't resize them into a state where text clips.
> - The PWA icon (`icon.svg`/`icon-192.png`/`icon-512.png`) still showed an
>   unrelated old design — replaced with the same flower mark used on the
>   native launcher icon, geometry and colors matched directly from the
>   actual asset rather than redrawn from scratch.
>
> **Splash screen — what "no splash screen" actually means:** on API 30
> (Android 11, this app's `minSdk`), there is truly no splash step at all —
> the launch theme is a plain alias of the real app theme, nothing extra
> renders. On API 31+ (Android 12 and up), the OS shows its own brief system
> splash on every cold start unconditionally — this is a platform mandate no
> app can opt out of, regardless of configuration. What this project controls
> on API 31+ is *which* splash you see: the real launcher icon and this app's
> own colors, instead of Capacitor's generic stock graphic. If your test
> device is Android 12+ (likely, for a phone bought recently), you'll still
> see a brief branded flash on cold start — that's the OS, not a leftover bug.

### If the first build fails

Most likely causes, roughly in order of probability for a project this
size on a first attempt:
- A version mismatch between AGP/Gradle/the Glance library versions
  pinned in the overlay files and what's current by the time you actually
  build this.
- A typo somewhere in the ~15 new files that only a real compiler would
  catch.

Paste me the actual Gradle error output when you hit one and I'll fix the
specific file — that's a much faster loop than me trying to preemptively
guess every possible failure from here.

---

## A.3 — Changes after consolidation

Entries added after this file replaced `AUDIT.md` and `BUILD.md`, newest first. Same rules as
above: true on their date, and superseded by later entries rather than rewritten.

> **Updated 2026-10-22 (ninth entry):** P7 removed the web build. `www/`, `overlay/`,
> `capacitor.config.json`, `package.json` and every Node tool but `tools/widget-previews.py` are
> deleted, and CI is one Gradle job. The citation checker and its fault fixture moved from
> `tools/spec.mjs` and `tools/selftest.mjs` to `spec/SpecCitations.kt`, run by `testDebugUnitTest`;
> `spec/BuildHygieneTest.kt` keeps the old runtime's name out of the tree. The
> `.claude/workflows` checks no longer run in CI. Sections 1-9 were rewritten from the Kotlin,
> not carried over, and where the native app differs from what they used to say, the text now
> describes the native app. The differences worth knowing:
> - Nudge buttons act in a background receiver, toast and dismiss; they no longer open the app.
>   One channel, `reminders`. `BootReceiver` replaces the plugin's restore receiver, and a
>   nightly 03:30 rebuild and a delivered-set guard are new (section 4).
> - Widgets write the record directly; there is no reach-out queue to drain (sections 2, 5, 6).
> - A read-only session also lifts when a folder with data is picked and loads; a failed
>   adoption reverts to the previous grant; the conflict scan and resolve refuse while read-only
>   (sections 2, 3); a resolve tapped there says the folder couldn’t be read.
> - The manifest declares four permissions; WRITE_CONTACTS is gone (section 6).
> - Back closes only the topmost sheet; Escape and the hand-drawn focus ring have no native
>   counterpart; deleting a group still asks through a stand-in `AlertDialog` (section 7).
> - A message link nothing can open now toasts "No app on this phone can open that" (section 9).
> - Dropped with no subject left: the overlay mirror and `overlay:check`, `version:check`,
>   `npm run serve`, the ES-module cycle check, the plugin reflection keep rules, and the
>   wrapper-pin guard. The tagline came from `package.json` and went with it.
> - Timings measured on the web build (the folder listing on the Android 14 test phone, the
>   overwrite sequence) are kept and labelled as such; they were not re-measured natively.

> **Updated 2026-10-16 (eighth entry):** a read-only session (the sync folder could not be read
> at start-up) no longer pushes to the widgets or reschedules reminders. `init()` already skipped
> both, but `applyTheme()` and every `saveFriendRecord()` called them too, so a theme change or an
> edit made in memory rebuilt the schedule from a partial cache, cancelling the reminders of every
> friend that had not loaded, and gave the widgets that partial list. Both now return early while
> `writesBlocked` is set; `tools/storage.test.mjs` covers it. The other open item from the
> consolidation run, message links on Android 11+, needs no change: Capacitor opens them with
> `startActivity`, which package visibility does not filter.

> **Updated 2026-10-16 (seventh entry):** sizes were audited on the 6T against the hierarchy,
> in dp. Fixed: the search bar took taps only on its 18 dp text line (the whole 38 dp bar does
> now); Message, Plan something and Share were 57 dp, taller than Log today, and are 48 dp;
> inline text buttons were 48 dp boxes that pushed their rows taller, and are 32 dp with a 40 dp
> hit area; Mark as wished was as faint as Clear it, and is primary and bold; Settings rows (40)
> and text fields (41-43) are 48 dp. Remove buttons in card rows made their rows 56 dp and the
> pause-until field its row 65 dp, against about 41 for the rows around them; both now add
> nothing to the row's height (41 and 49 dp). Section 7.

> **Updated 2026-10-16 (sixth entry):** a spec-consolidate run rebuilt sections 1-9 from the
> code and resolved 1,316 citations. The rebuilt sections were not adopted: they came out 42%
> longer and left out about thirty facts the code cannot show (device measurements, the merged
> manifest's permissions, recovery steps). What the run found wrong in the current text was fixed
> in place: sixteen sheets, not fifteen; 32 modules, with `merge.js` and `reminders.js` listed;
> `index.html`'s inline theme script; 66 tracked files under `android/`, 57 of them mirrors;
> legacy group files are rewritten under `groups/`, not moved. Section 7's touch-target rule now
> sizes controls by their place in the hierarchy, with the hit area kept separate, instead of a
> flat 48 px; the 40 px pause-until field is tertiary and stays. It also found a second Enter
> handler on the kind chips (removed; the
> delegated one in `main.js` covers them), and Kotlin and manifest comments still pointing at
> `www/index.html` and an onboarding exact-alarm step that no longer exists.

> **Updated 2026-10-16 (fifth entry):** a smaller home for low days: a `smallHome` setting under
> Settings, HOME, shows only "Maybe today" (the three most due), with "Show everyone (N)" for
> the rest until the app restarts. Search is unaffected. Sections 2 and 4.

> **Updated 2026-10-16 (fourth entry):** gift ideas: a card under a friend's dates lists them,
> "Add a gift idea" asks for one with `ask()`, and removing one can be undone. `gifts[]` merges
> by id like the other logs, and the backup validator drops an idea without an id or text. The
> birthday nudge names them. Sections 2, 3 and 4.

> **Updated 2026-10-16 (third entry):** a reach-out can say how it happened: call, met up or
> message. It is optional everywhere: chips on the Earlier… sheet, `text` from the offer after
> Message, and a "How?" button on each history row for the one-tap logs. The detail header names
> the latest one. Section 2.

> **Updated 2026-10-16 (second entry):** the widget picker's previews were redrawn by a new
> script, `tools/widget-previews.py`, at all five densities: the current labels ("Maybe say hi to",
> "Thinking of", "Maybe say hi"), the log tick, Skylight light's `--bg`, `--text`, `--text-muted`
> and `--primary`, and real day codes (the old Top 3 preview showed "3w", a code the app never
> writes). Section 5.

> **Updated 2026-10-16 (first entry):** a release check of #10 and #11, an Android 16 pass, and the review's
> visual leftovers.
>
> - **Release (R8) build** of `main` after #11 installed over the debug build on the 6T and
>   launched clean; the new ExactAlarm battery methods answer in release.
> - **API 36 emulator (Android 16):** home, the detail screen with the new cards, `ask()`'s sheet,
>   the toast (52 px from the bottom: 28 plus the 24 px inset) and Settings all draw clear of both
>   system bars. Capacitor's SystemBars logs one "Error injecting safe area CSS" at start-up, from
>   an inset callback that runs before the page exists; later callbacks set the values.
> - **Measured fixes:** the cadence ring's track is half `--border`, half `--bg`, so the fill
>   clears 3:1 against it everywhere (worst was 2.22, now 3.41); dark-mode swatches use each skin's
>   dark `--primary` (worst was 2.04, now 3.92); Meadow dark's `--decorative` is green `#b5c98a`
>   instead of peach (8.90:1 with its text).
> - **System:** ten font sizes folded into seven `--fs-*` tokens; 20 inline styles in rows built
>   by JavaScript became classes (the archived list's Restore button, 12 px before, is now a full
>   48 px text button); scrolling screens end clear of the navigation bar; Battery limits reads
>   "May delay — tap to fix" on one line.
>
> Verified: `npm test`; on the 6T, the ring in Ember dark, the swatches in a dark theme sheet,
> Meadow dark, and the last Settings row 59 px above the 48 px navigation bar.

> **Updated 2026-10-15 (third entry):** the review's data-model items.
>
> - **New friend fields:** `askNext` ("Next time, ask about…", also the check-in nudge's body
>   when set), `howWeMet`, and `dates[]`, each with its own reminder. Older builds ignore them;
>   backup import drops malformed values instead of refusing the file.
> - **"Mark as wished":** a "Wished them" button on the birthday nudge and on the detail screen on
>   the day, both logging a reach-out. The detail check compares month and day; a first version
>   compared against the next occurrence, which has already moved to next year once the day's
>   09:00 has passed, and never showed the button after the morning.
> - **Sync conflicts keep both sides' logs.** Reach-outs, notes and dates from the losing copy are
>   merged into the winner by id (section 3), which used to drop them into a `.lost-` file.
>
> Verified: `npm test` (merge, validation and two conflict cases are new) and the detail screen,
> the add-a-date sheet and the form in a browser preview. On the Android 11 test phone (2026-10-16), with a
> throwaway friend in memory only: the scheduler queued the birthday, "Interview · Ana" and a check-in
> reading "Maybe ask about the new flat.", and skipped a one-off date already past; a birthday nudge
> showed "Wished them", and tapping it in the shade logged a reach-out. Test data was cleared.

> **Updated 2026-10-15 (second entry):** a release check, then the review's remaining small items.
>
> - **Release build verified.** The R8 build of everything through #9 installed over the debug
>   one on the Android 11 test phone, launched clean (empty crash buffer) and rendered a placed Thinking of
>   widget in Rosewater dark.
> - **Widgets:** labels 12 sp and one voice ("Maybe say hi to", "Thinking of", "Maybe say hi"),
>   "Everyone's paused" or "Add someone" in place of "All caught up", and a log tick on Thinking
>   of. On the phone the label wrapped beside the tick, so both small cards now put it on its own
>   line. The picker's preview images still show the old cards (section 9).
> - **`ask()` replaces `confirm()` and `prompt()`**, and a sync conflict's choice is asked twice.
> - **Skylight light's `--text` darkened** from `#3E5D74` to `#2A4356`: 8.70:1 on `--bg`, and
>   1.86:1 from `--text-muted` (was 1.26, the flattest of the eight palettes).
> - **"Talked to Ana? Log it"** after Message, **accent- and note-aware search**, **the next nudge's
>   day** on the detail screen, and **Settings → Battery limits**.
> - **The toast clears the navigation bar.** On the phone it sat on the system bar under
>   edge-to-edge; its bottom offset now adds the safe-area inset.
>
> Verified: `npm test`; in a browser preview the questions, search and readback; on the phone the
> offer on a real resume and its Log it, the Battery limits row (it reported optimised), and a
> placed Thinking of widget with the new label line, tick and "Everyone's paused". Test widgets
> were removed and the app data cleared.

> **Updated 2026-10-15 (first entry):** the widgets follow the app's skin and mode. The app sends the four
> tokens a widget uses with every summary push, and again on a theme change; the three cards
> share one white drawable tinted to `--bg` instead of a fixed blue and a fixed cream one. The
> hand-copied colours in each widget, and the limitation in section 9 about them, are gone. Thinking
> of, which was always amber, now matches the other two. Section 5.
>
> Verified: a debug build; on the Android 11 test phone a skin change to Rosewater dark wrote exactly that
> palette's `--bg`, `--text`, `--text-muted` and `--primary` to the widget store, and a placed
> Spotlight redrew in Rosewater dark and then Ember light with rounded, tinted cards on Android 11.
> Before the app first ran, it showed the Skylight light default.

> **Updated 2026-10-14 (third entry):** the two decisions the second entry left open, taken on
> scored mockups (home: today 25/40, softened 32, self-history 31; undo: a recent-changes list
> 30, one toast per action 29). The owner chose the softened home and the list.
>
> - **Home.** Sections are "Been a while", "In between" and "Recently in touch", sorted like the
>   widgets (`days / cadence`, "In between" soonest first) instead of by raw days. Each row is an
>   open button and a 48 px "Log" button side by side, no longer a button nested in a
>   `role="button"` row; the ring is 3 px; the search reads "Find someone". Section 4.
> - **Undo.** The last five changes, each undoable in any order from Settings → Recent changes,
>   replacing the one-deep undo. Archiving a friend, deleting a tag and deleting a group event no
>   longer ask first; they go on the list. Section 9 supersedes its earlier "one action deep".
>
> Verified: `npm test`, and in a browser preview the home order against the mockup, and four
> changes undone out of order from the list with no confirm dialog shown.

> **Updated 2026-10-14 (second entry):** gentler reminders and a friend screen that can log,
> after a review that scored every screen on register, glanceability, accessibility and visual
> coherence and compared the app with the owner's other projects and published keep-in-touch
> apps. The owner chose the scope; the home-list presentation and how deep undo goes were left
> for a decision on mockups, so the home sort and rows are unchanged here.
>
> - **Overdue nudges no longer repeat every morning.** Each resume used to re-anchor every overdue
>   check-in at the next 09:00, so opening the app daily without logging fired every overdue
>   friend at once, every day. Now one fires per step of a quarter cadence (at least a week),
>   imported friends are spread over up to a week, and nudges within five hours of each other
>   share one notification (the owner's rule). Section 4.
> - **Snooze and pause until a date.** "Next week" on a nudge, and an optional end date on the
>   detail screen's pause. Two new optional fields, `snoozedUntil` and `pausedUntil` (section 3);
>   an older build ignores them.
> - **The detail screen logs.** "Log today", "Earlier…" with one-tap picks, "Last in touch", and the
>   reach-out history with removal and undo. This also closes the keyboard and switch-access gap
>   section 7 recorded for back-dating.
> - **Exact alarms moved to Settings only**, out of the onboarding queue.
> - **Smaller fixes:** 48 px touch targets throughout, whole rows for switches, focus moved on
>   screen change, a 10-second Undo with a 48 px button, the add form's draft kept on Cancel and
>   Back, and a home banner while no sync folder is chosen.
>
> Verified: `npm test` (`tools/reminders.test.mjs` is new) and the screens in a browser preview.

> **Updated 2026-10-14 (first entry):** a dead-code sweep. No unreferenced function, import, local, CSS class,
> id, custom property, resource, Gradle pin or plugin method was found; what went:
>
> - **33 needless `export`s.** Names that no other module or test imports are now module-private
>   (`friendRowHTML`, `channelUrl`, `queueWrite`, the `wire*` functions in `main.js` and the
>   rest); the ones `storage.test.mjs` reaches through `store.` stay exported.
> - **Ten raster launcher icons.** With minSdk 30 every device resolves `mipmap-anydpi-v26`, so
>   the `ic_launcher.png` and `ic_launcher_round.png` at five densities never loaded. They are
>   gone from `overlay/` and `android/`, and added to `STOCK_LEFTOVERS` so a regenerated tree
>   cannot bring the template's back.
> - **A stale comment** in `app.css` still said the status-bar spacer was zero-height before
>   Android 15; under Capacitor 8 that holds only in a browser tab.
>
> Kept on purpose: the root-level `fm_group_<id>.json` fallback (section 3, still tested), and
> `StatusBar.setBackgroundColor`, which still paints the bar below Android 15.
> Verified: `npm test`; a debug build installed over the app on the Android 11 test phone, with all 29 modules
> linking, home and onboarding rendering and the theme picker working.

> **Updated 2026-10-12 (third entry):** Capacitor 8. Every package moved to its 8.x release
> (core, android and cli 8.5.3; all six plugins had one). The upgrade guide's Android steps were
> applied by hand to `overlay/`, because `npx cap migrate` stops at an interactive prompt and would
> have edited `android/`, which the overlay overwrites: AGP 8.13.0 (the 8.10.0 pin above is
> superseded), Gradle 8.14.3 with the wrapper regenerated, the guide's AndroidX versions in
> `variables.gradle`, `density` added to the activity's `configChanges`, and `=` assignments in
> `app/build.gradle` (`version.mjs` and its selftest fixture now accept them). Kotlin 2.2.21 already
> met the guide's 2.2.20, and minSdk stays 30.
>
> - **Edge-to-edge is now every version.** On the Android 11 phone the StatusBar plugin reports
>   `overlays: true` and a 28 px inset, so the spacer bar from the second entry is what draws the
>   status bar everywhere, not only from 15. The CSS reads SystemBars' `--safe-area-inset-*`
>   first. The navigation bar became transparent over the page.
> - **Verified:** debug and release (R8) builds; on the phone every plugin answered (App, Camera,
>   Contacts, Calendar, LocalNotifications, StatusBar and the four in-app ones), a folder pick,
>   save and overwrite, a reminder scheduled, a contact logged from the list, all three widget
>   receivers registered; on the API 36 emulator the bar and a scrolled list.
> - **`npm audit`:** the 8.x CLI pulls a `uuid` with a moderate advisory through its iOS `xcode`
>   dependency. An `overrides` entry pins `uuid` ^11.1.1; `cap sync` and `xcode` still work.

> **Updated 2026-10-12 (second entry):** the open items in section 9 were worked in dependency
> order — code changes first, then the release build that carries them, then the device. Commits
> `734e8d4` through this one.
>
> - **Writes are atomic** (`734e8d4`). `writeFile` replaces by write-then-rename and any listing
>   restores an orphaned `.bak`; section 6 has the mechanism. Verified on the Android 11 test phone by planting
>   each crash state by hand (a lone `.bak`; `.tmp` and `.bak` beside a live file; a `.bak` beside
>   a file being deleted; a `.bak` seen only by `readdir`), and by an app-level save and reload. The
>   cost was measured, not assumed: ~350 ms per overwrite against ~50 ms before, new files
>   unchanged at ~125 ms. Renames are ~10 ms; the create and delete each pay media-store work.
>   A first version also asked the provider for the renamed file's name, a query per rename; the
>   path-shaped document id answers that on external storage.
> - **Storage and the conflict scan have tests** (`c45ed7a`), against a fake `SyncFolder`. Each of
>   six planted bugs was caught before the file was trusted.
> - **Capacitor 7.6.9** (`dd435cd`) closes GHSA-rvm3-566m-v7fv in `@capacitor/android`, which is in
>   the APK; the other two audit findings were in the CLI's own dependencies.
> - **The first release build since the Kotlin 2.2 / Glance 1.2 bump** (an entry below says it had
>   none) built, installed over the debug build, loaded the sync folder, saved through the new
>   write path, and rendered and logged from the Spotlight widget — so R8 kept the plugins and the
>   widget receivers. It also found a bug no test had: a friend with no `cadenceDays`, which the
>   backup validator allows, classified as overdue and read "every NaN years" (`3ecb12d`).
> - **Android 15+ edge-to-edge**, on an API 36 emulator: the status bar came out unpainted, white
>   icons on the light page. The spacer now draws the bar itself (section 7). A first attempt with
>   `position: sticky` scrolled away with the page; `#screen-home` clips overflow.
> - **Section 9 was wrong about the test phone.** It said the older test phone "now runs Android 14";
>   `getprop` says 11. The two-row widget floor was re-observed there with the release build.
> - Not done: Capacitor 8, which section 9 keeps as a separate change.

> **Updated 2026-10-12:** CI was added (`015c24e`): `.github/workflows/test.yml` runs `npm test`
> on every pull request and push to `main`. Sections 8 and 9 said "there is no CI" until this
> entry; both now describe the workflow and its limit (Node only, no APK build).

> **Updated 2026-10-10:** the storage layer's data-loss paths were closed, the web layer was
> split into modules, an Android audit's findings were fixed, and sections 1–9 were re-read
> against the result and rewritten. Commits `a1b0b66` through `7b79e6a`.
>
> - **Storage stopped mistaking failure for absence** (`a1b0b66`). Picking a sync folder used
>   to neither load what was in it nor write memory out to it; it now adopts the folder's data
>   and merges anything created before the pick, or fills an empty folder. Only `NOT_FOUND` now
>   counts as an absent file: an index that exists but cannot be read is rebuilt from its
>   directory listing, `seedIfEmpty()` no longer writes the friend index at all, and if the
>   folder cannot be read at start-up the session is read-only rather than writing a half-loaded
>   cache over good files. A missing record is left out of memory instead of stored as `null`,
>   which had made every later backup unimportable; import skips such nulls and now checks
>   field types and that each record's id matches its key. Writes to one key run in order, and
>   pull-to-refresh waits for them. Reminders are built before the old ones are cancelled, a bad
>   date skips one reminder rather than all, and a never-logged friend's first nudge counts from
>   a new `createdAt` field instead of from "now", which had pushed it out on every resume.
>   Monthly and yearly events no longer fire before their start date; an index merge loads the
>   records it brings in; the conflict sheet awaits the resolution. Smaller: local dates for the
>   log picker and backup filename, pull-to-refresh checks the document's scroll, Enter on a
>   row's log button logs, contact photos are resized, the theme picker keeps focus, and a tag
>   deleted mid-edit is not saved onto the friend.
> - **`www/index.html` became markup only** (`084f939`): 29 ES modules under `www/js/` and
>   `www/css/app.css`, with no bundler, still served from `www` by Capacitor (over
>   `https://localhost`, so modules load). A desktop browser needs `npm run serve`. The tests
>   now import the shipped modules instead of slicing functions out of the HTML, and
>   `tools/modules.test.mjs` checks the import graph, because a bad import on device is a blank
>   screen with nothing to say why. `test:dates` became `test:unit`.
> - **Android audit fixes; Kotlin 2.2** (`df50f37`). Glance deletes its state file whenever any
>   widget instance is removed, and that file was the widget prefs — so removing one widget
>   could delete the queue of reach-outs logged from the others; the state definition now names
>   an unused file. Widget-prefs read-modify-writes share a lock. The Thinking-of widget seeds its
>   pick from the data, so every size bucket shows the same friend. `SyncFolderPlugin` lists a
>   directory with one `DocumentsContract` query instead of a query per child, and `pickFolder`
>   moved to `startActivityForResult` with an `@ActivityCallback`, rejects a superseded pick and
>   releases older tree grants. Every `reject()` now passes `(message, code)`, so JS sees the
>   code in `e.code` — the storage fix above depends on it. The share cache is cleared before
>   each write, and the release-signing guard reads the task graph, so `gradlew build` without
>   a keystore fails too. Kotlin 2.0.21 → 2.2.21, Glance 1.1.1 → 1.2.0, plus documentfile,
>   core-splashscreen and coroutines bumps. Not yet verified with a release build on a device.
> - **The checkers** (`df50f37`, `c75e27d`, `9ea17b6`). `spec.mjs` now checks `.css`
>   citations, fails on a bare `:123` citation instead of counting it, matches anchors as whole
>   words and paths by exact case, and flags line 0; the self-test grew from eighteen faults to
>   23. `overlay.mjs` reads the AGP version and looks up the Gradle floor from it rather than
>   hard-coding 8.11.1.
> - **The modules were simplified** (`7b79e6a`): repeated patterns became single helpers
>   (`plugin(name)`, `addContact`, `plural`, `clampedNineAm`, one conflict regex where there
>   were two, one `RECORD_SPECS` table), `render()` and the back button dispatch from maps, and
>   comments lost their history. Output strings are unchanged.
>
> Reading A.1 and A.2 after this: a function they place "in `www/index.html`" now lives in a
> module under `www/js/` (section 1 has the map), and their `index.html:N` line numbers no longer
> point at the code they name. Sections 1–9 were rewritten against the new code rather than patched; among the
> claims that changed are the conflict regexes (one now, not two), the notification-action
> listener (there is one), what `npm test` runs, and how `SyncFolder` looks up a file.
>
> Found while re-reading the code for this entry, and fixed the same day: `adoptPickedFolder()`
> cleared the cache and `writesBlocked` *before* loading the new folder, so a load that failed
> partway left a writable session over a partly loaded cache — the state the read-only rule
> exists to prevent — and then pushed that cache to the widgets and reminders. A failed load
> there now makes the session read-only again and leaves widgets and reminders alone. And in a
> session already read-only, picking an empty folder wrote nothing while the toast said "Sync
> folder set"; it now refuses, since the cache it would copy is the partial one.

> **Updated 2026-09-13:** four sibling projects in the same `Builds` folder were read for
> anything worth carrying over. Three parallel read-only surveys, one per project, each briefed
> with this app's feature set and repo discipline; every claim they made about *this* app was
> re-checked against the source before anything was planned. What was taken, and from where:
>
> - **A checker that has never failed is not known to work** (Tarot's `build.py` self-test and
>   its spec's line "a check never seen to fail is not known to work"). `tools/selftest.mjs`
>   now injects eighteen faults into a fixture tree and requires each to be named. The first
>   run was green on every fault — which is the one result that rule says not to trust — so
>   `spec.mjs`'s anchored check was disabled by hand and the self-test was watched to fail on
>   exactly that case before the green was believed. Same for the date sweep: the Feb 29 clamp
>   was removed and two of six tests went red.
> - **One version, declared once** (Tarot's `check_manifest.py`). The app already disagreed
>   with itself — `1.0.0` in `package.json` and Settings, `"1.0"` in `versionName` — and
>   nothing had compared them. `tools/version.mjs` does; `versionName` is now `1.0.0`.
> - **Sweep the calendar rules across every year** (Old Year Almanac's `tools/datecheck.py`).
>   The two date helpers gained a defaulted `now` parameter and `tools/dates.test.mjs`
>   drives them through 2027 and 2028 at 08:00 and 10:00.
> - **A backup carries its version and an import never leaves the device empty** (Equipoise's
>   `Snapshot.kt` / `Transfer.kt`). `version: 1` in every export, refuse-if-newer on import,
>   and the replace now writes before it prunes.
> - **Newest edit wins, the loser is kept** (Tendril's per-record merge, which reaches the same
>   `.sync-conflict` fallback this app had but only *after* a timestamp merge, and preserves
>   the losing copy under a name its own sweep will not eat). Record conflicts with two
>   differing `updatedAt` stamps resolve without the user; the other copy is written beside
>   the record as `<id>.lost-<ts>.json`. Ties and missing stamps still ask.
> - **The widget opens the friend it names, and can log without opening anything** (Tendril's
>   "the widget goes through the same use case as the app"; Equipoise's whole low-capacity
>   path is a Glance widget whose tap writes one row, and its finding that a `Float` through
>   Glance `ActionParameters` comes out as 0.15000000596). Every widget tap now carries
>   `forgetmenot://friend/<id>` on an explicit intent; Spotlight's REGULAR layout has a tick
>   that queues `{ id, date }` in SharedPreferences for the app to drain. Reading Capacitor's
>   `BridgeActivity.load()` showed it replays the launching intent through `onNewIntent` and
>   the App plugin retains the resulting `appUrlOpen`, so the plan's manifest intent-filter
>   and `getLaunchUrl()` call were both dropped: the explicit intent needs neither, and the
>   second would have delivered the same URL twice.
> - **"Logged it" on the nudge** (Tendril's inline notification actions). Check-in nudges only.
> - **Found while testing the tick, and older than it: widget updates inside a live Glance
>   session did nothing.** The three widgets read SharedPreferences from `provideGlance()`,
>   which a session's update event does not re-run, so a push within 45 seconds of the
>   previous one left the launcher holding the old RemoteViews — open the app, log someone,
>   and the widget stayed put until a later push. Reproduced as "every push lands one behind"
>   three times in a row before the cause was clear. Fixed by making the summaries the
>   widgets' Glance state (`widget/FriendSummaryState.kt`) and reading them through
>   `currentState()`; section 5 has the mechanics. Same session also found the Spotlight
>   name wrapping to three lines and clipping once the tick took its width: now 16 sp, two
>   lines.
> - `.semgrep/` is ignored: the file in it is a Semgrep Guardian OAuth session record, not
>   configuration, which the sibling repos had already worked out.
>
> Read and deliberately not taken: an on-device LLM (5.8 MB of native code, a 1 GiB model and
> +1.1 GB of PSS in the sibling that ships one, for what is a template with a name in it, in an
> app that has no INTERNET permission by design); FTS5 search over a few dozen in-memory
> records; an RFC 5545 recurrence parser for a once/monthly/yearly field; KMP, Compose, Room and
> a shared desktop core; AES-GCM encryption of the sync folder; a top-of-file Revision Log,
> because this appendix already is one; and atomic tmp→`.bak`→rename SAF writes, which are
> the one sync-hardening item from Tendril still worth doing and are noted in section 9.

> **Updated 2026-09-03:** the build workflow was made cross-platform, and the two blind spots
> section 8 documented but did not cover were closed.
>
> - **Supersedes the `.\gradlew.bat` fix in A.1's tenth update.** That entry diagnosed the
>   cause correctly — a bare `gradlew.bat` after a `cd` is not resolved from the changed
>   directory by npm's shell — but fixed it in a way that only works on Windows, which left
>   the documented clean-checkout path unusable on Linux and macOS. Both build scripts now go
>   through `tools/gradle.mjs`, which resolves `android/` to an absolute path and picks the
>   wrapper by platform. Separately, `android/gradlew` was tracked mode `100644`, so a POSIX
>   clone received it without its execute bit and failed with an unexplained "Permission
>   denied"; it is now `100755`, content untouched. Neither half is worth anything without
>   the other, which is why they landed in the same commit.
> - **The wrapper pin is now checked.** Section 8 recorded that the AGP 8.10.0 / Gradle
>   8.11.1 pairing "depends on that template continuing to pin 8.11.1 or higher, and
>   `overlay:check` cannot see a change there". It can now: `check` parses the version out of
>   `distributionUrl` and fails below `MIN_GRADLE`. The comparison is numeric rather than
>   lexical because the case that matters — 8.9.1 against 8.11.1 — is precisely the one a
>   string comparison gets backwards, i.e. the guard would have passed the broken pin it
>   exists to catch. Verified by downgrading the pin to 8.9.1 and watching it fail, bumping
>   it to 8.13 and watching it pass, and mangling `distributionUrl` to check the unparseable
>   path.
> - **Reverse drift now covers `res/`.** It previously walked only the Kotlin package, so an
>   edit to an existing overlaid resource was caught as `DIFFERS` while a brand-new file
>   dropped into `res/` was invisible. `res/xml/config.xml` is allowlisted as the one
>   generated file under that root. Verified by planting a rogue file in each root in turn.
> - **The drift check moved from `presync` to `postsync`.** It now runs after `cap sync`
>   instead of before it. Worth being accurate about the reason: `cap sync` was tested on
>   this tree and does *not* touch overlay files, so this fixed no observed bug. It moved
>   because `cap sync` is the step most able to overwrite a native file, and a check that
>   only ever ran before it could not see that happen. The check still verifies the result of
>   the apply, since nothing between the two touches `overlay/`.
>
> One reference in section 8 was wrong on arrival and is noted here rather than silently
> fixed: the new `overlay.mjs` comment first cited the AGP classpath as
> `overlay/android/build.gradle:29`, which is a comment line; the classpath is at `:32`.
> Caught by re-reading every line reference against the file rather than trusting the text —
> the same check that retired the previous two documents.

