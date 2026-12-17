import { schools } from "../src/content/schools";
import { playwrightIntro } from "../src/content/lessons/playwright-intro";
import { supportedLanguages } from "../src/lib/i18n";
const errors: string[] = [];
for (const school of schools) for (const lang of supportedLanguages) {
  if (!school.title[lang]?.trim()) errors.push(`${school.slug}: missing ${lang} title`);
  if (!school.description[lang]?.trim()) errors.push(`${school.slug}: missing ${lang} description`);
}
for (const lang of supportedLanguages) {
  const lesson = playwrightIntro[lang];
  if (!lesson?.title?.trim()) errors.push(`playwright-intro: missing ${lang} title`);
  if (!lesson?.sections?.length) errors.push(`playwright-intro: missing ${lang} sections`);
  if (!lesson?.quiz?.options?.length || lesson.quiz.answer < 0 || lesson.quiz.answer >= lesson.quiz.options.length) errors.push(`playwright-intro: invalid ${lang} quiz`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`Content validation passed for ${schools.length} schools and ${supportedLanguages.length} languages.`);