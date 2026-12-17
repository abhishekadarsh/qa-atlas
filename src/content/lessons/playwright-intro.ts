import type { Language, LessonContent } from "../../types/content";

export const playwrightIntro: Record<Language, LessonContent> = {
  en: {
    title: "Meet Playwright",
    subtitle: "A modern browser automation tool for reliable end-to-end testing.",
    estimatedTime: "8 min",
    sections: [
      { heading: "What is Playwright?", body: "Playwright is an open-source browser automation framework. It lets you write tests that interact with web applications the way a user would—opening pages, clicking controls, filling forms and checking results." },
      { heading: "Why do QA engineers use it?", body: "It supports Chromium, Firefox and WebKit, includes auto-waiting and web-first assertions, and provides tools for debugging tests. These capabilities help teams build reliable end-to-end coverage." },
      { heading: "Your first mental model", body: "A test describes a user journey: arrange the starting state, perform an action, then assert the expected outcome. Keep each test focused on behavior that matters to a user." }
    ],
    quiz: { question: "Which statement best describes Playwright?", options: ["A programming language", "A browser automation framework", "A database", "A CI server"], answer: 1, explanation: "Playwright is a browser automation framework used for end-to-end testing and browser control." }
  },
  hi: {
    title: "Playwright से परिचय",
    subtitle: "विश्वसनीय एंड-टू-एंड टेस्टिंग के लिए एक आधुनिक ब्राउज़र ऑटोमेशन टूल।",
    estimatedTime: "8 मिनट",
    sections: [
      { heading: "Playwright क्या है?", body: "Playwright एक ओपन-सोर्स ब्राउज़र ऑटोमेशन फ्रेमवर्क है। इससे आप ऐसे टेस्ट लिख सकते हैं जो वेब एप्लिकेशन के साथ यूज़र की तरह इंटरैक्ट करते हैं—पेज खोलना, बटन क्लिक करना, फ़ॉर्म भरना और परिणाम जाँचना।" },
      { heading: "QA इंजीनियर इसका उपयोग क्यों करते हैं?", body: "यह Chromium, Firefox और WebKit को सपोर्ट करता है। इसमें auto-waiting, web-first assertions और टेस्ट डिबग करने के टूल मिलते हैं।" },
      { heading: "शुरुआती समझ", body: "एक टेस्ट यूज़र की यात्रा बताता है: शुरुआती स्थिति तैयार करें, कोई एक्शन करें और फिर अपेक्षित परिणाम को assert करें। हर टेस्ट को एक महत्वपूर्ण व्यवहार पर केंद्रित रखें।" }
    ],
    quiz: { question: "Playwright का सबसे सही परिचय क्या है?", options: ["एक प्रोग्रामिंग भाषा", "एक ब्राउज़र ऑटोमेशन फ्रेमवर्क", "एक डेटाबेस", "एक CI सर्वर"], answer: 1, explanation: "Playwright एक ब्राउज़र ऑटोमेशन फ्रेमवर्क है, जिसका उपयोग एंड-टू-एंड टेस्टिंग और ब्राउज़र कंट्रोल के लिए होता है।" }
  },
  hing: {
    title: "Playwright se milte hain",
    subtitle: "Reliable end-to-end testing ke liye ek modern browser automation tool.",
    estimatedTime: "8 min",
    sections: [
      { heading: "Playwright kya hai?", body: "Playwright ek open-source browser automation framework hai. Isse aap aise tests likh sakte hain jo web application ke saath user ki tarah interact karte hain—pages open karna, buttons click karna, forms fill karna aur results check karna." },
      { heading: "QA engineers ise kyun use karte hain?", body: "Ye Chromium, Firefox aur WebKit support karta hai. Isme auto-waiting, web-first assertions aur tests debug karne ke tools milte hain." },
      { heading: "Basic mental model", body: "Ek test user journey describe karta hai: starting state ready karo, action perform karo, phir expected outcome assert karo. Har test ko ek important user behavior par focused rakho." }
    ],
    quiz: { question: "Playwright ko sabse achhe tareeke se kaise describe karenge?", options: ["Ek programming language", "Ek browser automation framework", "Ek database", "Ek CI server"], answer: 1, explanation: "Playwright ek browser automation framework hai jo end-to-end testing aur browser control ke liye use hota hai." }
  }
};