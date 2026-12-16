# Security policy

[עברית למטה](#מדיניות-אבטחה)

Plugins in this marketplace run inside Claude Code on members' machines, so we treat security reports as the top priority.

## Reporting a problem

Please report privately, never in a public issue or pull request.

1. **Preferred:** [report a vulnerability](https://github.com/coders-clan/marketplace/security/advisories/new) through GitHub. You can also open the **Security** tab of this repository and choose **Report a vulnerability**.
2. **If that button is not available:** message a maintainer privately through the Coders Clan community channels at https://linktr.ee/coders_clan. Say that you have a security report for the marketplace and leave the details for the private conversation.

Report anything like:

- A plugin that runs code, reads files or calls servers that its README does not describe
- A hook, script or MCP server that sends data out of the user's machine without saying so
- Text in a skill, agent or command that tries to make Claude ignore the user or its instructions
- A secret, token or personal data committed to the repository
- A weakness in the review workflows that would let a pull request merge without review

## What happens next

The maintainers confirm the report, and when a plugin is affected they remove its entry from `.claude-plugin/marketplace.json` first, so no new installs pick it up. Then they work with the plugin author on a fix. Members who already installed it get the removal the next time they run `/plugin marketplace update coders-clan`.

## Supported versions

Only the current `main` branch is supported. Each plugin is supported at the version listed in the marketplace.

<div dir="rtl">

## מדיניות אבטחה

הפלאגינים במרקטפלייס רצים בתוך Claude Code על המחשבים של חברי הקהילה, ולכן דיווח על בעיית אבטחה הוא בעדיפות הכי גבוהה.

### איך מדווחים

מדווחים באופן פרטי, אף פעם לא ב-issue או ב-PR ציבורי.

1. **הדרך המועדפת:** [דיווח על חולשה](https://github.com/coders-clan/marketplace/security/advisories/new) דרך GitHub, או בלשונית **Security** של הריפו, בכפתור **Report a vulnerability**.
2. **אם הכפתור לא זמין:** שלחו הודעה פרטית לאחד המנהלים דרך הערוצים של הקהילה ב-https://linktr.ee/coders_clan. כתבו שיש לכם דיווח אבטחה על המרקטפלייס, ואת הפרטים תנו רק בשיחה הפרטית.

על מה מדווחים, למשל:

- פלאגין שמריץ קוד, קורא קבצים או פונה לשרתים בלי שזה כתוב ב-README שלו
- hook, סקריפט או שרת MCP ששולחים מידע מהמחשב בלי להגיד
- טקסט בסקיל, ב-agent או בפקודה שמנסה לגרום ל-Claude להתעלם מהמשתמש או מההוראות שלו
- סוד, טוקן או מידע אישי שנכנסו לריפו
- חולשה ב-workflows של הביקורת שמאפשרת למזג PR בלי ביקורת

### מה קורה אחרי הדיווח

המנהלים מאמתים את הדיווח. אם פלאגין מושפע, קודם מוציאים אותו מ-`.claude-plugin/marketplace.json` כדי שלא יותקן יותר, ואז עובדים עם הכותב על תיקון. מי שכבר התקין אותו יקבל את ההסרה בפעם הבאה שיריץ `/plugin marketplace update coders-clan`.

</div>
