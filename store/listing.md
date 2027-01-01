# JobProof 商店材料包（草稿，未提交）

包名 `com.zuime.jobproof`，IAP `com.zuime.jobproof.unlock` $24.99 一次性。
只宣称已实现功能。未实现/禁止宣称：多人同步、客户门户、排班派单、
在线收款、云备份、自动 GPS（GPS 为可选开关、尽力而为）、法律效力保证
（报告是照片记录工具，不宣称具备法定证据效力）。

---

## English listing (primary)

**App name:** JobProof: Job Photo Reports
**Subtitle (iOS, ≤30 chars):** Before/after photo evidence
**Short description (Play, ≤80 chars):** Job-site photo evidence book with timestamped PDF reports. Offline, no subscription.

**Full description:**

Your photos are your proof. JobProof keeps them organized by job —
before, during and after — and turns them into a clean PDF report your
client can sign on the spot.

Built for solo tradespeople: remodelers, roofers, handymen, cleaners,
landscapers and anyone who works on a client's property.

HOW IT WORKS
• Create a job (client + site address)
• Photograph each stage: Before / During / After (rename groups or add your own)
• Every photo is stamped with date and time; optional GPS location
• Add notes ("existing crack on north wall") and draw arrows or circles
• Client signs on your phone
• Share a timestamped PDF report, or a ZIP with report + photos

WHY JOBPROOF
• Works fully offline — basements, roofs and rural sites included
• No account, no ads, no tracking; photos never leave your phone
• One-time unlock, no subscription: free for up to 3 jobs, then a single
  payment for unlimited jobs and your company name/logo on reports
• Full backup file export/import — switch phones without losing records

Team photo platforms charge per user, every month, and need a signal.
JobProof is one payment, on your phone, done.

**Keywords (iOS):** contractor, jobsite photos, before after, photo report, handyman, remodeler, roof inspection, work proof
**Category:** Business (Play) / Business (App Store)
**Age rating:** 4+ / Everyone

---

## 中文 listing（简体）

**应用名：** JobProof 工地照片证据本
**副标题：** 开工前/中/完工拍照留证
**简短描述：** 按工地整理照片，一键生成带时间戳的客户 PDF 报告。离线、无订阅。

**完整描述：**

照片就是证据。JobProof 按工地把照片整理成开工前、施工中、完工三组，
一键生成整洁的 PDF 报告，客户当场在手机上签字。

为单人从业者而做：装修、屋顶、维修、保洁、园艺，以及所有在客户
现场干活的人。

怎么用
• 新建工地（客户名 + 工地地址）
• 按阶段拍照：开工前 / 施工中 / 完工（分组可改名、可新增）
• 每张照片自动带日期时间戳，可选 GPS 位置
• 加备注（"开工前北墙已有裂缝"），画箭头或圈选标注
• 客户在手机上签字
• 分享带时间戳的 PDF 报告，或导出报告+照片 ZIP

为什么用 JobProof
• 完全离线：地下室、屋顶、偏远工地都能用
• 无账号、无广告、无追踪，照片只保存在本机
• 一次买断、无订阅：免费保留 3 个工地，一次付费解锁无限工地
  与报告公司抬头（公司名/Logo）
• 整库备份文件导出/导入，换手机不丢记录

**分类：** 商务。**年龄分级：** 4+ / 所有人。

---

## 隐私与数据安全（商店问卷口径）

- 数据收集：不收集任何数据（No data collected）。无账号、无分析 SDK、
  无广告 SDK、无第三方追踪。
- 照片、客户名、地址、签字、公司名/Logo：全部只存本机（IndexedDB），
  仅在用户主动分享/导出时离开设备。
- 位置：仅当用户在设置中开启 GPS 开关时，拍照时读取一次坐标并存入
  照片记录；默认关闭；不上传。
- 相机/相册：通过系统选择器，用户选哪张读哪张。
- IAP：由 Google Play / App Store 处理，App 只读取权益状态。
- 隐私政策 URL（部署后）：https://chat2build.cn/jobproof-privacy.html

## 审核备注草稿（Review Notes，防 Guideline 2.1）

Purpose & audience: JobProof is an offline photo evidence book for solo
tradespeople (remodelers, roofers, handymen). Users photograph a job
before/during/after work, annotate photos, collect a client signature
on-device, and export a timestamped PDF report via the system share sheet.

How to access every feature (no account needed):
1. Tap "+ New job", enter any client name/address, Save.
2. In the "Before" group tap "Take photo" (camera permission prompt) or
   "Add from gallery". Photos appear with a timestamp.
3. Tap a photo to add a note or annotate (arrow/circle).
4. Scroll down, tap "Client signature", sign with finger, Save.
5. Tap "Client PDF report" to generate and share the PDF; "Export ZIP"
   exports report + photos.
6. Settings: optional GPS stamping (off by default), backup export/import,
   language toggle (EN/中文).

In-app purchase: one non-consumable, com.zuime.jobproof.unlock ($24.99).
Free version keeps up to 3 jobs; the unlock removes the job limit and
enables a custom company name/logo header on PDF reports. The paywall
appears when creating a 4th job, or via Settings > Unlock. Restore is on
the paywall and in Settings. No subscription, no consumables.

External services: none. The app works fully offline; the only network
use is the store's own purchase flow. No analytics, no ads, no accounts.

Permissions: Camera/photo library only via the system picker when the user
adds photos. Location only if the user enables "Record GPS location" in
Settings (off by default); used solely to stamp coordinates onto the
user's own photo records, stored on-device.

Regional differences: none. Regulated industry: none — the app is a
record-keeping tool and makes no legal-evidence claims.

（提交前附真机录屏：冷启动→建工地→拍照→标注→签字→生成 PDF→付费墙/恢复，
含权限弹窗。截图必须为真机真实界面，见下方清单。）

## 截图拍摄清单（真机真实界面，禁止营销图）

拍摄步骤（用户真机，Android 与 iPhone 各一套；先造一个示例工地：
客户 "Smith Residence"，地址任意，Before/During/After 各放 2 张真实
工地/房间照片，其中一张加备注、一张画箭头，再签一个名）：

1. 工地列表（有 1–2 个工地、状态徽章可见）
2. 工地详情（Before 分组照片网格+时间戳可见）
3. 照片详情/标注界面（箭头标注中）
4. 客户签字界面（签字板上有签名）
5. 生成的 PDF 报告第一页（在系统 PDF 预览里截）
6. 付费墙（显示 $24.99 与恢复购买按钮）— 可选第 6 张

Play 需 2–8 张手机截图；App Store 需 6.5" 一套（5 张左右）。
图标 512×512 与 Play 特色图 1024×500 待制作（本地生成，不冒充界面截图）。

## 用户待办清单（一次性汇总）

1. 建 GitHub 仓库 `zuime-org/jobproof`（空仓即可，推送由 Muse 安排；
   workflow 模板在 ci-templates/，经 Actions-only PAT 拷入 .github/workflows/）。
2. Google Play Console 建应用：包名 `com.zuime.jobproof`，免费，
   类别 Business；建一次性内购产品 `com.zuime.jobproof.unlock`，
   定价 $24.99 并激活；内部测试轨道加测试账号。
3. App Store Connect 建应用：Bundle ID `com.zuime.jobproof`，
   SKU `jobproof`，免费；建非消耗型 IAP `com.zuime.jobproof.unlock`
   $24.99（含审核截图，用付费墙真机截图）。
4. 真机测试（拿到内部测试包后）：冷启动（断网）→ 建工地 → 拍照/选图
   → 备注/箭头标注 → 签字 → 生成 PDF 并分享 → 导出 ZIP → 导出备份再导入
   → 建第 4 个工地触发付费墙 → 购买/恢复购买 → 开 GPS 开关拍照看坐标。
   把问题截图发回。
5. 按上方清单拍真机截图 + 1–2 分钟录屏（提交审核用）。
6. 确认隐私政策页部署（草稿已备，确认后 Muse 部署 chat2build.cn）。

Muse 不自行推送 GitHub、不注册账号、不提交商店。
