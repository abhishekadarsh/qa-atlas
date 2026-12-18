import { schools } from "../src/content/schools";
import { lessonRegistry, lessonSchoolBySlug } from "../src/content/lessons/playwright-intro";
import { supportedLanguages } from "../src/lib/i18n";

const errors: string[] = [];

for (const school of schools) {
  for (const lang of supportedLanguages) {
    if (!school.title[lang]?.trim()) errors.push(`${school.slug}: missing ${lang} title`);
    if (!school.description[lang]?.trim()) errors.push(`${school.slug}: missing ${lang} description`);
  }
}

for (const [slug, translations] of Object.entries(lessonRegistry)) {
  if (!lessonSchoolBySlug[slug]) errors.push(`${slug}: missing learning-school mapping`);
  for (const lang of supportedLanguages) {
    const lesson = translations[lang];
    if (!lesson?.title?.trim()) errors.push(`${slug}: missing ${lang} title`);
    if (!lesson?.ui || Object.entries(lesson.ui).some(([, value]) => !value?.trim())) errors.push(`${slug}: incomplete ${lang} interface translations`);
    if (!lesson?.sections?.length) errors.push(`${slug}: missing ${lang} sections`);
    if (!lesson?.codeExample?.code?.trim() || !lesson.codeExample.explanation?.trim()) errors.push(`${slug}: missing ${lang} code example or explanation`);
    if (!lesson?.assignment?.title?.trim() || !lesson.assignment.scenario?.trim() || !lesson.assignment.tasks?.length || !lesson.assignment.expectedOutcome?.trim()) errors.push(`${slug}: incomplete ${lang} assignment`);
    if (!lesson?.quiz?.options?.length || lesson.quiz.answer < 0 || lesson.quiz.answer >= lesson.quiz.options.length || !lesson.quiz.explanation?.trim()) errors.push(`${slug}: invalid ${lang} quiz`);
  }
}

for (const slug of Object.keys(lessonSchoolBySlug)) {
  if (!lessonRegistry[slug]) errors.push(`${slug}: school mapping references an unknown lesson`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Content validation passed for ${schools.length} schools, ${Object.keys(lessonRegistry).length} lessons and ${supportedLanguages.length} languages.`);
