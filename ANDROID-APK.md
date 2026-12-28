# ساخت نسخه اندروید Overlap Mobile

## ساخت APK آزمایشی
1. وارد تب Actions مخزن شوید.
2. گردش‌کار **Build Android APK** را انتخاب کنید.
3. روی **Run workflow** بزنید.
4. پس از پایان موفق، از بخش Artifacts فایل **Overlap-Mobile-Android-Debug** را دریافت کنید.

این APK بدون کلید اختصاصی هم ساخته می‌شود و برای نصب و آزمایش مناسب است.

## ساخت نسخه Release امضاشده (اختیاری)
یک keystore اختصاصی بسازید و آن را خارج از مخزن و در جای امن نگه دارید. سپس این چهار مقدار را در Settings → Secrets and variables → Actions مخزن ثبت کنید:

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

با وجود هر چهار Secret، گردش‌کار علاوه بر Debug، نسخه Release امضاشده را نیز تولید می‌کند. فایل keystore یا رمزهای آن را در مخزن یا گفتگو قرار ندهید.

شناسه برنامه اندروید: `com.mosayeb.overlapmobile`
