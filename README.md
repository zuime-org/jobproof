# JobProof — Contractor Photo Reports

Offline job photo evidence book for solo tradespeople (remodelers, roofers,
handymen, cleaners, landscapers). Photograph a job before / during / after,
add notes and arrows, get the client to sign on the phone, and share a
timestamped PDF report. No account, no subscription, no cloud.

- Package / bundle ID: `com.zuime.jobproof` (HarmonyOS reserved: `com.zuime.jobproof.hm`)
- Free: up to 3 jobs. One-time unlock IAP `com.zuime.jobproof.unlock` ($24.99):
  unlimited jobs + company name/logo on PDF reports.
- Explicitly NOT included: multi-user sync, client portal, scheduling,
  payments, cloud backup. Sharing uses the system share sheet only.

## Architecture

Capacitor shell + single-page web app (`www/index.html` + `www/app.js`),
same pattern as Fillable PDF / Seal & Sign:

- Photos downscaled to max 1600px JPEG, stored locally (IndexedDB,
  localStorage fallback). Originals retained; annotations are flattened copies.
- PDF reports generated on-device with vendored `pdf-lib`
  (`www/vendor/`, no CDN — fully offline). Non-Latin text (e.g. Chinese
  client names) is rendered via canvas to PNG and embedded, because
  pdf-lib standard fonts are Latin-only.
- ZIP export is a store-only ZIP writer in `app.js` (photos are already JPEG).
- Signature pad adapted from Seal & Sign stroke capture.
- IAP via `@capgo/native-purchases`, lazy-initialized with failure
  fallbacks (Fillable PDF cold-start lesson): first screen renders from
  local state, entitlement re-check is delayed 3s and guarded, price loads
  only when the paywall opens.
- Camera/gallery via system file picker (`capture="environment"`), so no
  Android CAMERA permission. GPS stamping is opt-in (Settings, off by
  default), best-effort with timeout, never blocks saving a photo.
- UI: English default, 中文 toggle. English is the store-facing language.

## CI

`ci-templates/*.yml.txt` — four split workflows copied from Seal & Sign
(android-build / android-release / ios-build / ios-release), renamed to
jobproof, plus: iOS Info.plist camera/photo/location usage descriptions,
Android coarse/fine location permissions, Play Billing permission when the
IAP plugin is present. Android `versionCode` = CI `run_number` (monotonic),
`versionName` from tag `android-v*`; iOS build number = run number, tag `ios-v*`.
Signing/store secrets are zuime-org organization secrets (names only in
templates). Workflow files must be copied into `.github/workflows/` via the
Actions-only PAT route (connector cannot write workflow files).

## Local checks

```
node --check www/app.js
node test/run.js        # CRC32/ZIP, PDF (Latin/CJK/empty), backup shape
unzip -t test/out.zip
```

Headless checks do NOT cover camera, GPS, IAP, share sheet or real-device
UI. Real-device test is required before submission (see `store/listing.md`
for the shot list and test steps).

## Store materials

`store/listing.md` — EN + 中文 listing copy (implemented features only),
review notes draft, screenshot shot list, owner to-do list.
Privacy policy draft: `~/workspace/sites/chat2build.cn/jobproof-privacy.html`
(not deployed until confirmed).

## Next: catering inspection evidence book

The restaurant temperature/inspection evidence book (next in queue) reuses
this engine: groups → checklist groups, photos → temperature readings +
photos, PDF report + signature unchanged. Estimated reuse ~70% of app.js;
new work is the reading-entry UI, out-of-range highlighting and inspector
report layout.
