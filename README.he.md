<div dir="rtl">

# Coders Clan Marketplace

[English](README.md)

פלאגינים ל-Claude Code שנבנו על ידי קהילת המפתחים Coders Clan. כל פלאגין כאן עבר ביקורת של Claude ואישור של מנהל לפני שנכנס.

## איך משתמשים

ב-Claude Code:

</div>

```
/plugin marketplace add coders-clan/marketplace
```

<div dir="rtl">

לראות מה יש:

</div>

```
/plugin
```

<div dir="rtl">

להתקין פלאגין:

</div>

```
/plugin install <plugin-name>@coders-clan
```

<div dir="rtl">

לקבל עדכונים:

</div>

```
/plugin marketplace update coders-clan
```

<div dir="rtl">

## פלאגינים

| פלאגין | מה הוא עושה |
| - | - |
| [plugin-starter](plugins/plugin-starter) | יוצר שלד לפלאגין חדש למרקטפלייס |

## להעלות פלאגין משלכם

Skills, agents, commands, hooks ושרתי MCP, הכל מתקבל. קראו את [CONTRIBUTING.he.md](CONTRIBUTING.he.md) ופתחו Pull Request. בקצרה:

1. עושים Fork לריפו ויוצרים תיקייה תחת `plugins/<your-plugin>/`.
2. מוסיפים רשומה ל-`.claude-plugin/marketplace.json`.
3. פותחים Pull Request לפי התבנית.

הדרך הכי מהירה להתחיל היא פלאגין ה-starter:

</div>

```
/plugin install plugin-starter@coders-clan
/plugin-starter:new-plugin
```

<div dir="rtl">

## איך עובד האישור

1. **בדיקות אוטומטיות** מוודאות את המבנה עם `claude plugin validate --strict`.
2. **Claude עושה ביקורת** לכל Pull Request: אבטחה, prompt injection, התאמה בין התיאור למה שהקוד עושה, ואיכות. הוא משאיר הערות בשורות הקוד כמו code review.
3. **מייסד מאשר.** אחרי ש-Claude מאשר, אחד מצוות Coders Clan Founders עובר וממזג. שום פלאגין לא נכנס בלי שני האישורים.

פלאגינים רצים על המחשב שלכם עם ההרשאות שלכם. קראו את ה-README ואת סעיף ה-Security של כל פלאגין לפני שמתקינים.

## הקהילה

כל הפלטפורמות של Coders Clan: https://linktr.ee/coders_clan

## רישיון

לכל פלאגין יש רישיון משלו ב-`plugin.json`. כל השאר בריפו תחת [MIT](LICENSE).

</div>

<div dir="rtl">

## קהילה

- [קוד התנהגות](CODE_OF_CONDUCT.md)
- [מדיניות אבטחה](SECURITY.md)

</div>
