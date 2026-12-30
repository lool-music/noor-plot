# NOOR Plot · نور

Lighting plot, paperwork and 3D visualizer for events, theatre and broadcast: the toolkit of the lighting designer, the programmer and the technician.
مخطط الإضاءة والوثائق الفنية والمحاكي ثلاثي الأبعاد للفعاليات والمسرح والبث: عدة مصمم الإضاءة والمبرمج والفني.

Author / المؤلف: Dr. Mohammad Loay Alshawaheen

## Download · التحميل

Open **Releases** on the right of this page and download the file for your system:
افتح **Releases** على يمين هذه الصفحة وحمّل الملف المناسب لنظامك:

| System · النظام | File · الملف |
|---|---|
| Windows (installer · مثبّت) | `NOOR-Plot-x.y.z-Windows-Setup.exe` |
| Windows (portable, no install · محمول بلا تثبيت) | `NOOR-Plot-x.y.z-Windows-Portable.exe` |
| macOS Apple silicon (M1–M4) | `NOOR-Plot-x.y.z-macOS-arm64.dmg` |
| macOS Intel | `NOOR-Plot-x.y.z-macOS-x64.dmg` |
| Linux (any distribution · أي توزيعة) | `NOOR-Plot-x.y.z-linux-x86_64.AppImage` |
| Linux (Debian / Ubuntu) | `NOOR-Plot-x.y.z-linux-amd64.deb` |

### First launch · أول تشغيل

The builds are not code-signed yet, so the system asks once before the first launch.
النسخ غير موقّعة رقمياً بعد، لذلك يسأل النظام مرة واحدة قبل أول تشغيل.

- **Windows:** if SmartScreen appears, choose *More info* → *Run anyway*. إذا ظهرت رسالة SmartScreen اختر «مزيد من المعلومات» ثم «تشغيل على أي حال».
- **macOS:** right-click the app → *Open* → *Open*. If macOS says the app is damaged, run `xattr -cr "/Applications/NOOR Plot.app"` in Terminal. انقر بالزر الأيمن على التطبيق ثم «فتح». وإذا قال النظام إن التطبيق تالف شغّل الأمر أعلاه في الطرفية.
- **Linux AppImage:** `chmod +x NOOR-Plot-*.AppImage` then run it. اجعل الملف قابلاً للتنفيذ ثم شغّله.

The app works offline. Exports (PDF, Word, CSV, MVR, video clips) open a Save dialog. Google web fonts load when the computer is online; without internet the system font is used.
يعمل التطبيق دون إنترنت. وتفتح التصديرات نافذة الحفظ. تُحمَّل خطوط Google عند الاتصال بالإنترنت، وإلا يُستخدم خط النظام.

## MVR and GDTF · ملفات MVR وGDTF

The MVR export carries a GDTF profile for every fixture type in the plot, so the receiving app knows each mode and its channel count. These profiles are **not** manufacturer profiles:
يحمل ملف MVR تعريف GDTF لكل نوع جهاز في المخطط، فيعرف البرنامج المستقبِل كل وضع وعدد قنواته. وهذه التعريفات **ليست** من الشركات الصانعة:

- **Built-in types** use a generic channel order defined by NOOR Plot. الأنواع المدمجة تستخدم ترتيب قنوات عاماً وضعه نور.
- **Your own or renamed types** keep the channel count, with neutral names (Channel 1, Channel 2…). الأنواع التي تضيفها أو تعيد تسميتها تحتفظ بعدد القنوات بأسماء محايدة.

Before programming a show, replace each one with the real fixture's GDTF file. قبل برمجة العرض استبدل كل تعريف بملف GDTF للجهاز الحقيقي.

## Build from source · البناء من المصدر

```bash
npm install
npm start            # run · تشغيل
npm run dist:linux   # or dist:win / dist:mac
```

## Publish a new version · نشر إصدار جديد

1. Replace `app/index.html` with the new build of the app. استبدل `app/index.html` بالنسخة الجديدة.
2. Raise `version` in `package.json` (for example 1.0.1). ارفع رقم الإصدار في `package.json`.
3. Commit and push to `main`. ادفع التعديل إلى الفرع `main`.

GitHub Actions builds Windows, macOS and Linux and publishes them as release v1.0.1 in about 10–15 minutes. A push that keeps the same version builds the apps but changes no published release.
تبني GitHub Actions نسخ ويندوز وماك ولينكس وتنشرها إصداراً جديداً خلال 10–15 دقيقة تقريباً. والدفع دون تغيير رقم الإصدار يبني النسخ دون أن يغيّر إصداراً منشوراً.

## License · الرخصة

NOOR Plot is free software under the **GNU General Public License, version 3 or later** (`GPL-3.0-or-later`): you may use, study, share and change it, and any version you distribute must stay under the same license with its source. It comes without any warranty. See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
نور برنامج حر برخصة **GPL الإصدار 3 أو أحدث**: يحق لك استخدامه ودراسته ومشاركته وتعديله، وأي نسخة توزّعها تبقى بالرخصة نفسها مع كودها المصدري. ويُقدَّم دون أي ضمان.
