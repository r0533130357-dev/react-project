# מערכת ניהול פניות לקוחות (React + TypeScript + Vite)

יישום צד-לקוח לניהול פניות (Tickets) עם תפקידים והרשאות: Admin, Agent, Customer. המערכת כוללת ניהול משתמשים, פניות, תגובות, סטטוסים וקדימויות, עם אימות מבוסס Token, ניתוב מוגן, וקונטקסטים לניהול מצב גלובלי.

## תכולה עיקרית
- **אימות והרשאות**: התחברות/הרשמה, שמירת `token` ו-`user` ב-LocalStorage, שמירה על מצב התחברות, שמירה על הרשאות לפי תפקיד.
- **ניהול פניות**: צפייה, יצירה, מחיקה, עדכון, וצפייה בפרטי פנייה כולל תגובות.
- **תגובות לפניות**: הוספה ושליפה של תגובות לכל פנייה.
- **ניהול משתמשים**: צפייה, יצירה (Admin בלבד).
- **ניהול סטטוסים וקדימויות**: צפייה והוספה (Admin בלבד).
- **UI וניווט**: Layout מרכזי, דף נחיתה, דשבורד לפי תפקיד, עמודי 404 וטעינה.

## מחסנית טכנולוגית
- React 19, TypeScript, Vite 7
- React Router DOM 7
- React Hook Form
- Material UI (MUI), Emotion
- TailwindCSS + PostCSS + Autoprefixer
- axios לתקשורת HTTP
- sweetalert2 להודעות
- lucide-react לאייקונים, motion לאנימציות
- ESLint Flat Config

## דרישות מוקדמות
- Node.js 18+
- Backend פעיל על `http://localhost:4000` עם נקודות קצה:
  - `POST /auth/login`, `POST /auth/register`
  - `GET/POST /tickets`, `GET/PATCH/DELETE /tickets/:id`
  - `GET/POST /tickets/:id/comments`
  - `GET/POST /users`
  - `GET/POST /priorities`, `GET/POST /statuses`

הערה: כתובת ה-API מוגדרת בקוד בקובץ `src/services/Service.tsx` כ-`API_URL = "http://localhost:4000"`.

## הרצת השרת (Backend)
אם השרת הוא Node/Express על פורט 4000 (התאימו לפי הפרויקט בפועל):
1. עברו לתיקיית השרת.
2. התקנת תלויות:
   ```bash
   npm install
   ```
3. קובץ סביבת עבודה (.env): ודאו שהוגדרו משתני הסביבה הרלוונטיים (למשל `PORT=4000`, פרטי DB, `JWT_SECRET`).
4. הרצה בסביבת פיתוח:
   ```bash
   npm run dev
   ```
   או הרצה בפרודקשן:
   ```bash
   npm run build && npm run start
   ```
הערה: בצד הלקוח ניתן לקנפג את ה-API גם באמצעות משתנה סביבה (למשל `VITE_API_URL`) ולהשתמש בו בקריאות ה-axios.

## הרצת צד לקוח (Frontend)
1. התקנת תלויות:
   ```bash
   npm install
   ```
2. הרצה בסביבת פיתוח (HMR):
   ```bash
   npm run dev
   ```
3. בנייה להפקה:
   ```bash
   npm run build
   ```
4. תצוגה של גרסת ההפקה:
   ```bash
   npm run preview
   ```
5. בדיקות סטטיות (Lint):
   ```bash
   npm run lint
   ```

## סקריפטים (package.json)
- `dev`: הפעלת Vite במצב פיתוח
- `build`: קומפילציית TypeScript ובניית Vite
- `preview`: שרת תצוגה ל־dist
- `lint`: הרצת ESLint

## ארכיטקטורה ומבנה פרויקט
```
src/
  App.tsx                  # טעינת מערך הראוטרים
  main.tsx                 # עטיפת האפליקציה ב־BrowserRouter ו־Providers
  Index.css                # עיצובי בסיס + Tailwind
  authGuard.tsx            # מגן ראוטים לפי תפקידים והתחברות
  routers.tsx              # הגדרת הניווט והנתיבים המוגנים

  context/
    AuthContext.tsx        # ניהול user/token/loading + login/logout
    ticketContext.tsx      # ניהול מצב פניות ופעולות קשורות
    UsersContext.tsx       # ניהול מצב משתמשים

  services/
    Service.tsx            # קריאות axios לכל ה-API-ים (auth, tickets, comments, users, priorities, statuses)

  models/
    auth.ts                # טיפוסים: User, LoginFormData, NewUser, Ticket וכו'

  pages/
    LandingPage.tsx        # דף נחיתה
    LoginPage.tsx          # התחברות
    RegisterPage.tsx       # הרשמה
    DashboardPage.tsx      # דשבורד עם Outlet לראוטים פנימיים

  components/
    MainLayout.tsx         # Layout עוטף (Header/Sidebar/Content)
    tickets.tsx            # טבלת/רשימת פניות וניהולן
    addTicket.tsx          # יצירת פנייה (Customer)
    comments.tsx           # צפייה/הוספת תגובות לפנייה
    users.tsx              # ניהול משתמשים (Admin)
    addUser.tsx            # יצירת משתמש (Admin)
    prioritiesAndStatuses.tsx # ניהול קדימויות וסטטוסים (Admin)
    adminDashboard.tsx     # רכיבי דשבורד לאדמין
    agentDaxshboard.tsx    # רכיבי דשבורד לאייג'נט
    customerDashdoard.tsx  # רכיבי דשבורד ללקוח
    loading.tsx            # מסך טעינה
    notFound.tsx           # 404
```

## ניווט והרשאות
- `routers.tsx` מגדיר את מבנה הנתיבים:
  - `/` דף נחיתה
  - `/login`, `/register`
  - `/dashboard` מוגן באמצעות `AuthGuard` ופנימי לנתיבים:
    - `/dashboard/tickets` צפיית כל הפניות
    - `/dashboard/tickets/new` יצירת פנייה (Customer בלבד)
    - `/dashboard/tickets/:id` צפייה/תגובות לפנייה
    - `/dashboard/users` ניהול משתמשים (Admin), כולל `/dashboard/users/new`
    - `/dashboard/prioritiesAndStatuses` ניהול קדימויות/סטטוסים (Admin)

- `authGuard.tsx` מבצע:
  - המתנה ל־loading מתוך `AuthContext`
  - ניתוב ל־`/login` אם לא מחובר
  - ניתוב ל־`/dashboard` אם התפקיד אינו מורשה לנתיב המבוקש

## פעולות לפי תפקיד
- **מנהל מערכת (Admin)**
  - גישה מלאה ל־Dashboard ולכל מסכי הניהול.
  - צפייה, עדכון ומחיקה של פניות; צפייה בפרטים והוספת תגובות.
  - ניהול משתמשים: צפייה ברשימה, יצירה של משתמשים חדשים (`/dashboard/users`, `/dashboard/users/new`).
  - ניהול קדימויות וסטטוסים (`/dashboard/prioritiesAndStatuses`): צפייה והוספה.
  - גישה לכל הראוטים המוגנים של `/dashboard`.

- **סוכן תמיכה (Agent)**
  - טיפול בפניות: צפייה בכל הפניות, עדכון נתונים רלוונטיים (סטטוס/קדימות בהתאם להרשאות בצד השרת), הוספת תגובות.
  - צפייה בפרטי פנייה ודיון (`/dashboard/tickets/:id`).
  - אין הרשאה לניהול משתמשים או לניהול קדימויות/סטטוסים.
  - אין יצירת פנייה חדשה בנתיב `/dashboard/tickets/new`.

- **לקוח (Customer)**
  - יצירת פנייה חדשה (`/dashboard/tickets/new`).
  - צפייה בפניותיו ופרטיהן, והוספת תגובות.
  - אין הרשאה לניהול משתמשים או לניהול קדימויות/סטטוסים.
  - הגישה לראוטים מוגבלת לפי `AuthGuard` וההרשאות שמוגדרות.

## קונטקסטים עיקריים
- `AuthContext`
  - שדות: `user`, `token`, `isAuthenticated`, `loading`
  - פעולות: `login(user, token)`, `logout()`
  - אחסון מקומי: `localStorage` עבור `token` ו־`user`
- `TicketsContext`, `UsersContext`
  - ניהול רשימות, בחירות נוכחיות, וטריגר לקריאות שירות

## שירותי API (axios)
קובץ: `src/services/Service.tsx`, משתמש ב־`API_URL = http://localhost:4000` ושולח `Authorization: Bearer <token>` בראשים.
- Auth: `loginApi`, `registerApi`
- Tickets: `ticketApi`, `AddTicketApi`, `DeleteTicketApi`, `GetTicketByIdApi`, `PostTicketByIdApi`
- Comments: `CommentsApi`, `AddCommentsApi`
- Users: `GetUsersApi`, `AddUsersApi`
- Priorities/Statuses: `GetPrioritiesApi`, `PostPrioritiesApi`, `GetStatusesApi`, `PostStatusesApi`

## עיצוב ו־UI
- TailwindCSS מוגדר ב־`tailwind.config.js` ו־`postcss.config.js`
- שילוב עם MUI ו־Emotion לרכיבים מתקדמים
- אייקונים: `lucide-react`, אנימציות: `motion`

## קונפיגורציה ובנייה
- Vite מוגדר ב־`vite.config.ts`
- TypeScript מפוצל ל־`tsconfig.app.json` ו־`tsconfig.node.json`
- ESLint Flat Config ב־`eslint.config.js`

## הנחיות פיתוח
- שמירה על טיפוסים מחמירים (`strict: true`)
- שימוש ב־Contexts לניהול מצב גלובלי
- קריאות API מרוכזות בשכבת `services`
- שמירת Token ב־LocalStorage (אפשרי לשקול העברה ל־HttpOnly cookie בצד השרת לשיפור אבטחה)

## פתרון תקלות
- 401/403: ודא שה־`token` נשמר ושנשלח ב־Authorization Header. נסה להתחבר מחדש.
- CORS: ודא שהשרת מאפשר מקור `http://localhost:<vite_port>`.
- API_URL: אם השרת לא רץ על 4000, עדכן את `API_URL` ב־`src/services/Service.tsx` או בצעו ריפקטור לקריאה מתוך משתנה סביבה (`import.meta.env`).
- בנייה נכשלת: הרץ `npm run lint` ותקן אזהרות/שגיאות.

## רישיונות
הקוד משתמש בחבילות צד שלישי בהתאם לרישיונותיהן. בדוק רישיונות במאגרי החבילות הרלוונטיים.

