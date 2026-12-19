# کنترل دامنهٔ مرجع

فایل Faoxima-1.3.5.zip به‌عنوان دادهٔ خواندنی بررسی شد. هیچ PHP، اسکریپت نصب یا کد آن اجرا نشد. SHA-256 فایل ورودی برابر `b42d9d202ddc50c374f34eb890216029bbb7f56be6fea5a3e878a77f32d92593` است. شناسهٔ توضیح ZIP برابر `4da35560d5f3796b930b1344238236b27e5d34aa` است. این مقدار شواهد منشأ آرشیو است و به‌تنهایی گواه اصالت نیست. فایل version در صفحهٔ عمومی main و فایل داخل آرشیو 1.3.5 را نشان دادند. دریافت شناسهٔ معتبر HEAD و کد مبنای متفاوت سند موفق نشد.

## نتیجهٔ مقایسه

| فهرست | شاهد | نتیجه |
|---|---|---|
| مسیرهای مینی‌اپ | src/Api/Runtime/MiniApp.php و ۴۸ کلاس Handler | ۶۷ سه‌تایی کلید، کلاس و mode مطابق پیوست |
| کارهای پس‌زمینه | src/Cron/Jobs | ۳۶ مسیر موجود، به همراه ردیف‌های JOB |
| فایل‌های انتهای پیوست | از src/Telegram/Handlers تا src/Api/Endpoints | ۲۹۱ مسیر از ۲۹۱ مسیر پیدا شد |
| پنل | panel و src/Admin/Web | ۵۶ فایل PHP پنل، ۱۰۴ فایل وب مدیریتی و ۱۶ فایل JavaScript پنل |
| نمایندگی | src/Api/Management/AgentBotManagement.php | شش روش فعال‌سازی، حذف، قیمت حجم و زمان، نمایش پنل و محدودیت مکان شناسایی شدند. معادل مستقل مدیریت فروشگاه در builder و commerce محدودتر است |
| ورودی‌ها | index، admin، keyboard، webhooks، table، install، api، app، cron، cronbot، sub، vpnbot | در SOURCE_INDEX مسیر، هش متن UTF-8 نرمال‌شده و نمادهای قابل استخراج ثبت شدند |

فهرست‌برداری با tools/reference.py از روی آرشیو بیرونی تکرارپذیر است. حین بازتولید، CSVهای قبلی بازنویسی می‌شوند. استخراج ورودی و نام احتمالی جدول بر پایهٔ الگوهای متنی است. وجود کامنت، SQL پویا، قالب چندخطی، include و رندر شرطی می‌تواند نتیجه را کم یا زیاد کند. ستون possible_tables فهرست قطعی جداول تغییرکرده نیست. مرجع اجراییِ ادعای آزمون فقط تست متناظر در docs/TEST_RESULTS.csv است.

برای نمونه، PurchaseHandler در مبدأ از چند مسیر سفارش و مانده استفاده می‌کند. مسیر Python تنها انبار دستی و پرداخت‌های مشخص را پوشش می‌دهد. ReportsRequest درخواست آمار گروهی و تخفیف دارد. report در commerce گزارش بازه‌ای محدود ارائه می‌کند. نام مشابه مسیرها به معنی سازگاری پروتکل PHP نیست. سمت مشتری از POST /api/{op} استفاده می‌شود.

## قراردادهای عمومی

- [صفحهٔ مخزن Faoxima](https://github.com/Mmd-Amir/Faoxima)
- [قرارداد پرداخت Stars](https://core.telegram.org/bots/payments-stars)
- [رابط Bot API و دکمه‌ها](https://core.telegram.org/bots/api)
- [اعتبارسنجی مینی‌اپ](https://core.telegram.org/bots/webapps)
- [مدیریت ربات](https://core.telegram.org/api/bots/managed-bots)
- [نقش‌های PasarGuard](https://docs.pasarguard.org/en/panel/admin_roles/)
- [مدیران PasarGuard](https://docs.pasarguard.org/en/panel/admins/)
- [اطلاعات مخزن GitHub](https://docs.github.com/en/rest/repos/repos#get-a-repository)

نسخه و مجوزهای OpenAPI مقصد پیش از فروش باید مستقل بررسی شوند. آمار ستاره‌ها در غیاب دریافت معتبر به صورت ناموجود ذخیره شده است.
