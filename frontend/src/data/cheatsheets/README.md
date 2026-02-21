# Cheat Sheets

Comprehensive one-page references covering every topic and subtopic from the curriculum.

## Structure

- One JavaScript file per topic (e.g. `java.js`, `python.js`)
- Each file exports an array of cheat sheet objects: `{ id, title, topic, content }`
- `index.js` merges all and exports `CHEATSHEETS`, `getCheatsheetById`, `getTopics`

## Adding a New Cheat Sheet

1. Open the topic file (e.g. `java.js`)
2. Add a new object to the array:

```js
{
  id: 'java-new-topic',
  title: 'New Topic',
  topic: 'Java',
  content: `# New Topic

## Section
\`\`\`java
code here
\`\`\`
`
}
```

3. If adding a new topic (e.g. Rust), create `rust.js` and add it to `index.js`
4. Update `lessonCheatsheetMap.js` so lessons link to relevant sheets

## Content Guidelines

- **Comprehensive**: Cover every subtopic, not just snippets
- **Tables**: Use markdown tables for comparisons (operations, types, etc.)
- **Code**: Include runnable examples with context
- **References**: Add explanatory text; link patterns from official docs
- **Grow**: Add new sheets as curriculum expands
