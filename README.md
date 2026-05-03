# דיווה דלוקס · Diva Deluxe

אתר תדמית למרכז קוסמטיקה והסרת שיער בלייזר. RTL, מובייל-ראשון, נגיש, אנימציות עדינות, אופטימיזציה ל-SEO.

## הפעלה מקומית
פתחי את `index.html` בדפדפן, או הריצי שרת סטטי:
```
npx serve .
```

## פריסה ל-GitHub Pages
1. בריפו ב-GitHub: Settings → Pages → Source = `Deploy from a branch` → Branch = `main` / root.
2. כתובת ברירת המחדל תיהיה `https://<user>.github.io/DivaDeluxe/`.
3. אם רוצים דומיין מותאם — להוסיף קובץ `CNAME` עם הדומיין (למשל `divadeluxe.co.il`).

## עריכת פרטי העסק
כל הפרטים שניתן לערוך נמצאים ב-`index.html`:
- מספר טלפון: חיפוש `tel:+972500000000` ו-`wa.me/972500000000`
- כתובת: חיפוש `רחוב הראשי 1`
- קישורי רשתות חברתיות: חיפוש `instagram.com/divadeluxe` וכו'
- שעות פעילות: באזור Schema (JSON-LD) בראש הקובץ ובסקשן צרי קשר.
- אימייל: `hello@divadeluxe.co.il`

## מבנה
```
.
├── index.html
├── css/styles.css
├── js/main.js
├── robots.txt
├── sitemap.xml
├── site.webmanifest
└── README.md
```

## טכנולוגיות
- HTML סמנטי + RTL מלא
- CSS מודרני (custom properties, container-aware breakpoints, logical properties)
- JS וניל (IntersectionObserver, smooth scroll, lightbox, counters, parallax)
- Google Fonts: Frank Ruhl Libre, Heebo, Cormorant Garamond
- ללא תלויות חיצוניות — טוען מהר.
