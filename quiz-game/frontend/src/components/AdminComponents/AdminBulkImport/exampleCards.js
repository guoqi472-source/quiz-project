const cards = [
  {
    header: "1. Drop Your Questions In",
    subtext: "Paste JSON into the editor. Every question must include:",
    list: [ "questionText", "category name", "4 unique answerOptions", "correctAnswer" ],
  },
  {
    header: null,
    subtext: null,
    list: null,
    code: `[
  {
    "questionText": "...",
    "category": "...",
    "answerOptions": [
      "Answer Option 1",
      "Answer Option 2",
      "Answer Option 3",
      "Answer Option 4"
    ],
    "correctAnswer": "Answer Option 1",
    "isActive": true
  }
]`,
tip: '💡 TIP: Keep it clean, structured, and valid JSON'
  },
  {
    header: "3. Cleaning your Entry",
    subtext: "Click FORMAT button",
    list: [ "Auto-indents JSON", "Adds structure helpers", "Keeps everything readable" ]
  },
  {
    header: "4. Validate your data",
    subtext: "The system will catch issues like:",
    list: [ "Missing fields", "Wrong data types", "Broken answer structures" ]
  },
  {
    header: "5. Import it",
    subtext: "This process will:",
    list: [ "Transform data for storage", "Upload all questions in one go" ]
  }
];

export default cards;