<div dir="rtl">

# איך מגישים פלאגין

[English](CONTRIBUTING.md)

תודה שאתם משתפים את העבודה שלכם עם Coders Clan. המדריך מסביר מה פלאגין צריך ואיך הוא מאושר.

## מה אפשר להגיש

כל רכיב של פלאגין ל-Claude Code:

- **Skills**: `skills/<skill-name>/SKILL.md`
- **Agents**: `agents/<agent-name>.md`
- **Commands**: `commands/<command-name>.md`
- **Hooks**: `hooks/hooks.json`
- **שרתי MCP**: `.mcp.json`
- **קבצי הרצה**: `bin/`

פלאגינים עם hooks, שרתי MCP, סקריפטים או גישה לרשת מתקבלים בשמחה. הם עוברים ביקורת מעמיקה יותר, אז תארו אותם במלואם ב-README.

## מבנה

</div>

```
plugins/<plugin-name>/
├── .claude-plugin/
│   └── plugin.json
├── README.md
├── skills/
│   └── <skill-name>/
│       └── SKILL.md
├── agents/
├── commands/
├── hooks/
│   └── hooks.json
└── .mcp.json
```

<div dir="rtl">

השאירו רק את התיקיות שהפלאגין משתמש בהן. אפשר להתחיל מהעתקה של [templates/plugin](templates/plugin), או להריץ `/plugin-starter:new-plugin`.

## דרישות

1. **שם**: kebab-case, אותיות קטנות, ספרות ומקפים. אסור שיתחיל ב-`claude-` או ב-`anthropic-`. שם התיקייה, ה-`name` ב-`plugin.json` והשם ברשומה במרקטפלייס זהים.
2. **plugin.json**: `name`, `version` (למשל `1.0.0`), `description`, `author.name` ו-`license`.
3. **README.md**: מה הפלאגין עושה, איך משתמשים בו, וטבלה של הרכיבים שלו.
4. **סעיף Security** ב-README כשיש hooks, סקריפטים, קבצי הרצה, שרתי MCP או קריאות רשת: מה רץ, מתי, ולאילו שרתים הוא פונה.
5. **רשומה במרקטפלייס** ב-`.claude-plugin/marketplace.json`, עם `source` שהוא `./plugins/<plugin-name>`. שמרו על המערך ממוין לפי שם.
6. **פלאגין אחד בכל Pull Request**, בלי שינויים בקבצים אחרים באותו PR.
7. **בלי סודות ובלי מידע אישי.** אם הפלאגין צריך טוקן, בקשו אותו דרך `userConfig` עם `"sensitive": true`.
8. **עבודה שלכם.** אל תעתיקו תוכן שאין לכם זכות לשתף. רוצים להציע פלאגין של מישהו אחר? ראו בחירות הקהילה בהמשך.

## בדיקה מקומית

</div>

```
claude plugin validate --strict ./plugins/<plugin-name>
claude plugin validate --strict .
claude plugin marketplace add ./
claude plugin install <plugin-name>@coders-clan
```

<div dir="rtl">

פתחו סשן חדש של Claude Code ונסו כל skill ו-command.

## ביקורת

1. **Validate** בודק את המבנה. תקנו כל מה שהוא מדווח.
2. **Claude Review** קורא כל קובץ שהשתנה ומשאיר הערות בשורות הקוד על אבטחה, prompt injection, התאמה לתיאור ואיכות. דחפו תיקונים לאותו branch ו-Claude יבדוק שוב.
3. אחרי ש-Claude מאשר, **אחד מצוות Coders Clan Founders** עובר וממזג. צריך את שני האישורים.

## בחירות הקהילה

המייסדים יכולים להוסיף גם פלאגין פופולרי של יוצר אחר. הוא לא מועתק לריפו: הרשומה שלו מפנה לריפו המקורי עם מקור `github` או `git-subdir`, נעולה ל-`sha` המלא של הקומיט שנבדק, ונותנת קרדיט ל-`author`, ל-`license` ול-`repository` המקוריים. רוצים להציע אחד? פתחו Issue עם לינק והסבר למה הוא שימושי. עדכון לקומיט חדש הוא Pull Request חדש ובדיקה חדשה של הקוד באותו קומיט.

## עדכון פלאגין

פתחו Pull Request חדש שמשנה רק את תיקיית הפלאגין שלכם ומעלה את ה-`version` ב-`plugin.json`. הוא עובר את אותה ביקורת.

</div>
