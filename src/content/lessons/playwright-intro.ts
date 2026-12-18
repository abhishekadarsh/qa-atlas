import type { Language, LessonContent } from "../../types/content";

export const playwrightIntro: Record<Language, LessonContent> = {
    en: {
    ui: {
      learningPaths: "Learning paths", schoolLabel: "AUTOMATION TESTING", lessonLabel: "LESSON", beginner: "BEGINNER",
      breadcrumbCategory: "Automation", breadcrumbSection: "Getting started", learningOutcomeTitle: "In this lesson",
      learningOutcome: "Understand what Playwright is, why teams use it, and how to think about your first end-to-end test.",
      diagramLabel: "THE TESTING LOOP", arrange: "Arrange", arrangeDescription: "Set the starting state",
      act: "Act", actDescription: "Perform user action", assert: "Assert", assertDescription: "Verify the outcome",
      codeWalkthrough: "CODE WALKTHROUGH", practice: "PRACTICE", tryItYourself: "TRY IT YOURSELF",
      expectedOutcome: "Expected outcome", quickCheck: "QUICK KNOWLEDGE CHECK", checkAnswer: "Check answer",
      correct: "Correct!", incorrect: "Not quite.", finished: "Finished this lesson?", lessonCompleted: "Lesson completed",
      progressSaved: "Your progress is saved on this device.", markComplete: "Mark as complete", completed: "Completed",
      readSuffix: "read", progressStarted: "Start your learning path", progressDone: "1 of 1 lesson completed"
    },
    title: "Meet Playwright",
    subtitle: "A modern browser automation tool for reliable end-to-end testing.",
    estimatedTime: "12 min",
    sections: [
      { heading: "What is Playwright?", body: "Playwright is an open-source browser automation framework. It lets you write tests that interact with web applications the way a user would—opening pages, clicking controls, filling forms and checking results." },
      { heading: "Why do QA engineers use it?", body: "It supports Chromium, Firefox and WebKit, includes auto-waiting and web-first assertions, and provides tools for debugging tests. These capabilities help teams build reliable end-to-end coverage." },
      { heading: "Your first mental model", body: "A test describes a user journey: arrange the starting state, perform an action, then assert the expected outcome. Keep each test focused on behavior that matters to a user. Prefer user-facing locators such as getByRole over brittle selectors tied to page structure." }
    ],
    codeExample: {
      title: "A tiny browser test",
      language: "typescript",
      code: `import { test, expect } from "@playwright/test";

test("the example page has a visible heading", async ({ page }) => {
  await page.goto("https://example.com");

  await expect(
    page.getByRole("heading", { name: "Example Domain" })
  ).toBeVisible();
});`,
      explanation: "The test opens a page, finds its heading by the role a user would perceive, and checks that it is visible. Playwright's web-first assertion waits for the expected state instead of requiring a fixed sleep."
    },
    assignment: {
      title: "Your first testing task",
      scenario: "Use the public Example Domain page as a small practice target. The goal is to verify something a visitor can actually see.",
      tasks: [
        "Create a test using the test and expect imports from @playwright/test.",
        "Navigate to https://example.com with page.goto().",
        'Locate the main heading with getByRole("heading", { name: "Example Domain" }).',
        "Assert that the heading is visible with toBeVisible()."
      ],
      expectedOutcome: "The test passes when the Example Domain heading is visible. Try changing the expected heading text and observe the assertion fail."
    },
    quiz: { question: "Which statement best describes Playwright?", options: ["A programming language", "A browser automation framework", "A database", "A CI server"], answer: 1, explanation: "Playwright is a browser automation framework used for end-to-end testing and browser control." }
  },
    hi: {
    ui: {
      learningPaths: "लर्निंग पाथ", schoolLabel: "ऑटोमेशन टेस्टिंग", lessonLabel: "लेसन", beginner: "शुरुआती",
      breadcrumbCategory: "ऑटोमेशन", breadcrumbSection: "शुरुआत करें", learningOutcomeTitle: "इस लेसन में",
      learningOutcome: "जानें कि Playwright क्या है, टीमें इसका उपयोग क्यों करती हैं और अपना पहला एंड-टू-एंड टेस्ट कैसे सोचें।",
      diagramLabel: "टेस्टिंग का क्रम", arrange: "तैयारी", arrangeDescription: "शुरुआती स्थिति सेट करें",
      act: "एक्शन", actDescription: "यूज़र की तरह एक्शन करें", assert: "जाँच", assertDescription: "परिणाम verify करें",
      codeWalkthrough: "कोड समझें", practice: "अभ्यास", tryItYourself: "खुद करके देखें",
      expectedOutcome: "अपेक्षित परिणाम", quickCheck: "ज्ञान की जाँच", checkAnswer: "जवाब जाँचें",
      correct: "सही जवाब!", incorrect: "यह सही नहीं है।", finished: "क्या आपने यह लेसन पूरा किया?", lessonCompleted: "लेसन पूरा हुआ",
      progressSaved: "आपकी प्रोग्रेस इस डिवाइस पर सेव होती है।", markComplete: "पूरा हुआ मार्क करें", completed: "पूरा हुआ",
      readSuffix: "पढ़ने का समय", progressStarted: "अपनी लर्निंग शुरू करें", progressDone: "1 में से 1 लेसन पूरा"
    },
    title: "Playwright से परिचय",
    subtitle: "विश्वसनीय एंड-टू-एंड टेस्टिंग के लिए एक आधुनिक ब्राउज़र ऑटोमेशन टूल।",
    estimatedTime: "12 मिनट",
    sections: [
      { heading: "Playwright क्या है?", body: "Playwright एक ओपन-सोर्स ब्राउज़र ऑटोमेशन फ्रेमवर्क है। इससे आप ऐसे टेस्ट लिख सकते हैं जो वेब एप्लिकेशन के साथ यूज़र की तरह इंटरैक्ट करते हैं—पेज खोलना, बटन क्लिक करना, फ़ॉर्म भरना और परिणाम जाँचना।" },
      { heading: "QA इंजीनियर इसका उपयोग क्यों करते हैं?", body: "यह Chromium, Firefox और WebKit को सपोर्ट करता है। इसमें auto-waiting, web-first assertions और टेस्ट डिबग करने के टूल मिलते हैं। इन सुविधाओं से भरोसेमंद एंड-टू-एंड टेस्ट बनाए जा सकते हैं।" },
      { heading: "शुरुआती समझ", body: "एक टेस्ट यूज़र की यात्रा बताता है: शुरुआती स्थिति तैयार करें, कोई एक्शन करें और फिर अपेक्षित परिणाम को assert करें। हर टेस्ट को एक महत्वपूर्ण व्यवहार पर केंद्रित रखें। ऐसे locators चुनें जो यूज़र को दिखने वाले एलिमेंट की पहचान करें, जैसे getByRole।" }
    ],
    codeExample: {
      title: "एक छोटा browser test",
      language: "typescript",
      code: `import { test, expect } from "@playwright/test";

test("example page par heading visible hai", async ({ page }) => {
  await page.goto("https://example.com");

  await expect(
    page.getByRole("heading", { name: "Example Domain" })
  ).toBeVisible();
});`,
      explanation: "यह टेस्ट पेज खोलता है, यूज़र को दिखने वाली heading को उसके role से ढूँढता है और जाँचता है कि वह visible है। Playwright assertion अपने आप सही स्थिति का इंतज़ार करता है; fixed sleep लगाने की ज़रूरत नहीं होती।"
    },
    assignment: {
      title: "आपका पहला testing task",
      scenario: "Practice के लिए public Example Domain page का उपयोग करें। हमारा लक्ष्य उस चीज़ को verify करना है जो visitor को वास्तव में दिखाई देती है।",
      tasks: [
        "@playwright/test से test और expect imports के साथ एक टेस्ट बनाएँ।",
        "page.goto() से https://example.com खोलें।",
        'getByRole("heading", { name: "Example Domain" }) से main heading खोजें।',
        "toBeVisible() से जाँचें कि heading दिखाई दे रही है।"
      ],
      expectedOutcome: "जब Example Domain heading दिखाई देगी, तब टेस्ट pass होगा। Expected heading का text बदलकर देखें और समझें कि assertion कैसे fail होता है।"
    },
    quiz: { question: "Playwright का सबसे सही परिचय क्या है?", options: ["एक प्रोग्रामिंग भाषा", "एक ब्राउज़र ऑटोमेशन फ्रेमवर्क", "एक डेटाबेस", "एक CI सर्वर"], answer: 1, explanation: "Playwright एक ब्राउज़र ऑटोमेशन फ्रेमवर्क है, जिसका उपयोग एंड-टू-एंड टेस्टिंग और ब्राउज़र कंट्रोल के लिए होता है।" }
  },
    hing: {
    ui: {
      learningPaths: "Learning paths", schoolLabel: "AUTOMATION TESTING", lessonLabel: "LESSON", beginner: "BEGINNER",
      breadcrumbCategory: "Automation", breadcrumbSection: "Getting started", learningOutcomeTitle: "Is lesson mein",
      learningOutcome: "Samjho Playwright kya hai, teams ise kyun use karti hain aur apna first end-to-end test kaise sochna hai.",
      diagramLabel: "TESTING KA FLOW", arrange: "Arrange", arrangeDescription: "Starting state set karo",
      act: "Act", actDescription: "User action perform karo", assert: "Assert", assertDescription: "Expected result verify karo",
      codeWalkthrough: "CODE WALKTHROUGH", practice: "PRACTICE", tryItYourself: "KHUD TRY KARO",
      expectedOutcome: "Expected outcome", quickCheck: "QUICK KNOWLEDGE CHECK", checkAnswer: "Answer check karo",
      correct: "Bilkul sahi!", incorrect: "Ye answer sahi nahi hai.", finished: "Lesson complete kar liya?", lessonCompleted: "Lesson complete ho gaya",
      progressSaved: "Aapki progress isi device par save hoti hai.", markComplete: "Complete mark karo", completed: "Completed",
      readSuffix: "read", progressStarted: "Learning path shuru karein", progressDone: "1 mein se 1 lesson complete"
    },
    title: "Playwright se milte hain",
    subtitle: "Reliable end-to-end testing ke liye ek modern browser automation tool.",
    estimatedTime: "12 min",
    sections: [
      { heading: "Playwright kya hai?", body: "Playwright ek open-source browser automation framework hai. Isse aap aise tests likh sakte hain jo web application ke saath user ki tarah interact karte hain—pages open karna, buttons click karna, forms fill karna aur results check karna." },
      { heading: "QA engineers ise kyun use karte hain?", body: "Ye Chromium, Firefox aur WebKit support karta hai. Isme auto-waiting, web-first assertions aur tests debug karne ke tools milte hain. In features se reliable end-to-end coverage banana easier hota hai." },
      { heading: "Basic mental model", body: "Ek test user journey describe karta hai: starting state ready karo, action perform karo, phir expected outcome assert karo. Har test ko ek important user behavior par focused rakho. Page structure par dependent brittle selectors ke bajay getByRole jaise user-facing locators prefer karo." }
    ],
    codeExample: {
      title: "Ek chhota browser test",
      language: "typescript",
      code: `import { test, expect } from "@playwright/test";

test("example page par heading visible hai", async ({ page }) => {
  await page.goto("https://example.com");

  await expect(
    page.getByRole("heading", { name: "Example Domain" })
  ).toBeVisible();
});`,
      explanation: "Test page open karta hai, user ko dikhne wali heading ko uske role se locate karta hai aur check karta hai ki woh visible hai. Playwright ki web-first assertion expected state ka wait karti hai; fixed sleep ki zaroorat nahi hoti."
    },
    assignment: {
      title: "Aapka first testing task",
      scenario: "Practice ke liye public Example Domain page use karo. Goal hai kisi aisi cheez ko verify karna jo visitor ko clearly dikhti hai.",
      tasks: [
        "@playwright/test se test aur expect imports ke saath ek test banao.",
        "page.goto() se https://example.com open karo.",
        'getByRole("heading", { name: "Example Domain" }) se main heading locate karo.',
        "toBeVisible() se assert karo ki heading visible hai."
      ],
      expectedOutcome: "Jab Example Domain heading visible hogi, test pass hoga. Expected heading ka text change karke dekho aur observe karo ki assertion kaise fail hoti hai."
    },
    quiz: { question: "Playwright ko sabse achhe tareeke se kaise describe karenge?", options: ["Ek programming language", "Ek browser automation framework", "Ek database", "Ek CI server"], answer: 1, explanation: "Playwright ek browser automation framework hai jo end-to-end testing aur browser control ke liye use hota hai." }
  }
};


export const typescriptFundamentals: Record<Language, LessonContent> = {
  en: {
    ui: { ...playwrightIntro.en.ui, breadcrumbSection: "TypeScript foundations" },
    title: "TypeScript essentials for test automation",
    subtitle: "Learn the small set of TypeScript concepts you will use in everyday Playwright tests.",
    estimatedTime: "18 min",
    sections: [
      { heading: "Why TypeScript with Playwright?", body: "TypeScript adds static type checking to JavaScript. It helps your editor catch mistakes while you write tests, makes function inputs and return values clearer, and makes larger automation projects easier to maintain. You can still use JavaScript with Playwright; TypeScript is a useful choice when a team wants stronger feedback from its tooling." },
      { heading: "Variables, types and inference", body: "Use const for values that should not be reassigned and let when reassignment is needed. TypeScript can infer common types from assigned values, but explicit types make function contracts and shared test data easier to understand. Common types include string, number, boolean and arrays such as string[]." },
      { heading: "Functions and async tests", body: "A function can accept typed parameters and declare the kind of value it returns. Browser interactions are asynchronous, so Playwright tests commonly use async functions and await. Awaiting an action or assertion makes the test wait for that operation to settle before moving on." }
    ],
    codeExample: {
      title: "Typed test data and an async test",
      language: "typescript",
      code: `import { test, expect } from "@playwright/test";

type User = {
  email: string;
  isActive: boolean;
};

const user: User = {
  email: "qa@example.com",
  isActive: true,
};

test("shows the sign-in page", async ({ page }) => {
  await page.goto("https://example.com");
  await expect(page).toHaveTitle("Example Domain");
  console.log(user.email);
});`,
      explanation: "The User type describes the shape of our test data. The user constant must contain a string email and a boolean isActive value. The test callback is async, and await keeps each browser operation in the intended order."
    },
    assignment: {
      title: "Create a typed test profile",
      scenario: "You are preparing reusable test data for a sign-in test. Define a small TypeScript type and use it from an asynchronous Playwright test.",
      tasks: [
        "Create a type named TestProfile with username: string and enabled: boolean.",
        "Create a const named profile that satisfies TestProfile.",
        "Write an async Playwright test callback and navigate to https://example.com with page.goto().",
        "Add an assertion that the page title is Example Domain, using await and toHaveTitle()."
      ],
      expectedOutcome: "TypeScript should accept the profile when both properties have the declared types. The browser test should pass when the Example Domain title is visible in the page title."
    },
    quiz: { question: "Why do Playwright tests commonly use await?", options: ["To convert TypeScript into JavaScript", "To wait for an asynchronous operation before continuing", "To create a browser context", "To skip an assertion"], answer: 1, explanation: "Browser actions and many assertions are asynchronous. Await ensures the test waits for the operation before executing the next statement." }
  },
  hi: {
    ui: { ...playwrightIntro.hi.ui, breadcrumbSection: "TypeScript की बुनियाद" },
    title: "Test automation के लिए TypeScript की ज़रूरी बातें",
    subtitle: "Playwright tests में रोज़ इस्तेमाल होने वाले TypeScript concepts सीखें।",
    estimatedTime: "18 मिनट",
    sections: [
      { heading: "Playwright के साथ TypeScript क्यों?", body: "TypeScript, JavaScript में static type checking जोड़ता है। Test लिखते समय editor कई गलतियाँ पहले ही दिखा सकता है, function के inputs और outputs स्पष्ट रहते हैं और बड़े automation projects को maintain करना आसान होता है। Playwright के साथ JavaScript भी इस्तेमाल कर सकते हैं; लेकिन team को बेहतर tooling feedback चाहिए तो TypeScript उपयोगी है।" },
      { heading: "Variables, types और inference", body: "ऐसी value के लिए const इस्तेमाल करें जिसे दोबारा assign नहीं करना है और reassignment की ज़रूरत हो तो let इस्तेमाल करें। TypeScript कई बार value से type खुद समझ लेता है। फिर भी functions और shared test data में explicit types code को समझना आसान बनाते हैं। आम types हैं string, number, boolean और string[] जैसी arrays।" },
      { heading: "Functions और async tests", body: "Function typed parameters ले सकता है और return होने वाली value का type बता सकता है। Browser interactions asynchronous होते हैं, इसलिए Playwright tests में async functions और await आम हैं। await किसी action या assertion के पूरा होने तक test को अगले statement पर जाने से रोकता है।" }
    ],
    codeExample: {
      title: "Typed test data और async test",
      language: "typescript",
      code: `import { test, expect } from "@playwright/test";

type User = {
  email: string;
  isActive: boolean;
};

const user: User = {
  email: "qa@example.com",
  isActive: true,
};

test("sign-in page दिखाई देता है", async ({ page }) => {
  await page.goto("https://example.com");
  await expect(page).toHaveTitle("Example Domain");
  console.log(user.email);
});`,
      explanation: "User type हमारे test data का structure बताता है। user constant में email string और isActive boolean होना चाहिए। Test callback async है और await browser operations को सही क्रम में पूरा होने देता है।"
    },
    assignment: {
      title: "Typed test profile बनाएँ",
      scenario: "आप sign-in test के लिए reusable test data तैयार कर रहे हैं। एक छोटा TypeScript type बनाएँ और उसे asynchronous Playwright test में इस्तेमाल करें।",
      tasks: [
        "TestProfile नाम का type बनाएँ जिसमें username: string और enabled: boolean हों।",
        "TestProfile के अनुसार profile नाम का const बनाएँ।",
        "Async Playwright test callback लिखें और page.goto() से https://example.com खोलें।",
        "await और toHaveTitle() से जाँचें कि page title Example Domain है।"
      ],
      expectedOutcome: "दोनों properties के सही types होने पर TypeScript profile को स्वीकार करेगा। Browser test तब pass होना चाहिए जब page title Example Domain हो।"
    },
    quiz: { question: "Playwright tests में await का इस्तेमाल आम तौर पर क्यों होता है?", options: ["TypeScript को JavaScript में बदलने के लिए", "अगले step से पहले asynchronous operation का इंतज़ार करने के लिए", "Browser context बनाने के लिए", "Assertion को skip करने के लिए"], answer: 1, explanation: "Browser actions और कई assertions asynchronous होते हैं। await operation पूरा होने तक test को अगले statement पर जाने से रोकता है।" }
  },
  hing: {
    ui: { ...playwrightIntro.hing.ui, breadcrumbSection: "TypeScript ki basics" },
    title: "Test automation ke liye TypeScript essentials",
    subtitle: "Playwright tests mein daily use hone wale TypeScript concepts seekho.",
    estimatedTime: "18 min",
    sections: [
      { heading: "Playwright ke saath TypeScript kyun?", body: "TypeScript, JavaScript mein static type checking add karta hai. Test likhte waqt editor mistakes pehle hi catch kar sakta hai, function inputs aur return values clear rehte hain, aur bade automation projects maintain karna easier hota hai. Playwright ke saath JavaScript bhi use kar sakte ho; TypeScript tab useful hai jab team ko tooling se stronger feedback chahiye." },
      { heading: "Variables, types aur inference", body: "Jo value reassign nahi karni uske liye const use karo; reassignment chahiye to let use karo. TypeScript assigned value se common types infer kar sakta hai. Functions aur shared test data mein explicit types code ko samajhna easier banate hain. Common types hain string, number, boolean aur string[] jaisi arrays." },
      { heading: "Functions aur async tests", body: "Function typed parameters accept kar sakta hai aur return value ka type declare kar sakta hai. Browser interactions asynchronous hote hain, isliye Playwright tests mein async functions aur await common hain. Await kisi action ya assertion ke settle hone tak test ko next statement par jaane se rokta hai." }
    ],
    codeExample: {
      title: "Typed test data aur async test",
      language: "typescript",
      code: `import { test, expect } from "@playwright/test";

type User = {
  email: string;
  isActive: boolean;
};

const user: User = {
  email: "qa@example.com",
  isActive: true,
};

test("sign-in page visible hai", async ({ page }) => {
  await page.goto("https://example.com");
  await expect(page).toHaveTitle("Example Domain");
  console.log(user.email);
});`,
      explanation: "User type hamare test data ka structure define karta hai. user constant mein email string aur isActive boolean hona chahiye. Test callback async hai aur await browser operations ko correct order mein complete hone deta hai."
    },
    assignment: {
      title: "Typed test profile banao",
      scenario: "Aap sign-in test ke liye reusable test data prepare kar rahe ho. Ek chhota TypeScript type define karo aur use asynchronous Playwright test mein use karo.",
      tasks: [
        "TestProfile naam ka type banao jisme username: string aur enabled: boolean ho.",
        "TestProfile ko follow karta hua profile naam ka const banao.",
        "Async Playwright test callback likho aur page.goto() se https://example.com open karo.",
        "await aur toHaveTitle() se assert karo ki page title Example Domain hai."
      ],
      expectedOutcome: "Dono properties ke declared types sahi honge to TypeScript profile accept karega. Browser test tab pass hona chahiye jab page title Example Domain ho."
    },
    quiz: { question: "Playwright tests mein await ka use usually kyun hota hai?", options: ["TypeScript ko JavaScript mein convert karne ke liye", "Next step se pehle asynchronous operation ka wait karne ke liye", "Browser context create karne ke liye", "Assertion skip karne ke liye"], answer: 1, explanation: "Browser actions aur kaafi assertions asynchronous hote hain. await operation complete hone tak test ko next statement par jaane se rokta hai." }
  }
};

// Central registry: new lessons can be added here without adding a dedicated route.
export const lessonRegistry: Record<string, Record<Language, LessonContent>> = {
  "playwright-intro": playwrightIntro,
  "typescript-fundamentals": typescriptFundamentals,
};

// School ownership prevents a valid lesson slug from appearing under the wrong learning path.
export const lessonSchoolBySlug: Record<string, string> = {
  "playwright-intro": "automation",
  "typescript-fundamentals": "automation",
};
