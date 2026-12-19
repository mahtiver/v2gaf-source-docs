# نصب دستی نسخهٔ ۲.۳.۰

برای آزمایش در یک حساب عادی لینوکس و پوشه‌ای خالی، از نسخهٔ ثابت تاریخچهٔ مخزن استفاده کنید. فایل خودکار «Source code» روی تگ خالی این انتشار، حاوی برنامه نیست.

## دریافت و کنترل فایل
```bash
curl -fSL 'https://raw.githubusercontent.com/mahtiver/V2Gaf-Source/4e57ce10f217a4604330d5b65387fe282aebfb8d/V2Gaf-2.3.0.zip' -o V2Gaf-2.3.0.zip
echo '13f0fad3573249c6e250c3bf6c990a6a7e707b447b4f0f8fce8773d61fae5b6c  V2Gaf-2.3.0.zip' | sha256sum -c -
```

فقط اگر نتیجه `OK` است ادامه دهید. بسته‌های `python3-venv`، `python3-pip`، `unzip`، `tzdata` و گواهی‌های سیستم لازم‌اند. برای QR از `libqrencode4` استفاده کنید.

## نصب و ساخت مدیر
```bash
umask 077
unzip V2Gaf-2.3.0.zip
cd V2Gaf-2.3.0
export V2_DATA="$HOME/.local/share/v2gaf"
bash install.sh
read -rp 'Telegram ID: ' uid
.venv/bin/python -m v2gaf admin --uid "$uid"
```

شناسهٔ واقعی و یک رمز جداگانه برای پنل وارد کنید. در نصب دستی فرمان سراسری `v2gaf` و سرویس‌های خودکار ایجاد نمی‌شوند.

## اجرای آزمایشی
در ترمینال اول وب را اجرا کنید. `V2_LOCAL=1` فقط برای HTTP روی خود میزبان است.

```bash
V2_LOCAL=1 .venv/bin/python -m v2gaf web
```

در ترمینال دوم از ریشهٔ همان کد، مسیر داده را یکسان تنظیم و یک Worker اجرا کنید.

```bash
export V2_DATA="$HOME/.local/share/v2gaf"
.venv/bin/python -m v2gaf worker
```

با بسته شدن این دو ترمینال، سرویس آزمایشی ممکن است متوقف شود. برای ورود از رایانه از [تونل SSH](#/setup) استفاده کنید.
