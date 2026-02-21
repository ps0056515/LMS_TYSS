#!/usr/bin/env node
/**
 * Creates a formatted Word document template for the training platform.
 * Format matches parser expectations: Heading 1 = Day, Heading 2 = Lesson,
 * Bold labels (Duration, Difficulty, etc.), bullet lists for Key points/Quiz.
 *
 * Run: node scripts/create-word-template.js
 * Output: content-inbox/Java-Full-Stack/Java-Full-Stack-React-Template.docx
 */

const fs = require('fs');
const path = require('path');

const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType
} = require('docx');

const OUT_DIR = path.resolve(__dirname, '..', '..', 'content-inbox', 'Java-Full-Stack');
const OUT_FILE = path.join(OUT_DIR, 'Java-Full-Stack-React-Template.docx');

function para(text, opts = {}) {
  return new Paragraph({ text, ...opts });
}

function boldPara(label, value) {
  return new Paragraph({
    children: [
      new TextRun({ text: label, bold: true }),
      new TextRun({ text: value ? ` ${value}` : '' })
    ]
  });
}

function bullet(text) {
  return new Paragraph({ text: `- ${text}`, bullet: { level: 0 } });
}

async function main() {
  const doc = new Document({
    sections: [
      {
        children: [
          para('Day 1: Java Full Stack - React Integration', { heading: HeadingLevel.HEADING_1 }),
          para('Lesson: React with Spring Boot', { heading: HeadingLevel.HEADING_2 }),
          para(''),
          boldPara('Duration:', '50 min'),
          boldPara('Difficulty:', 'intermediate'),
          para(''),
          para('---'),
          para(''),
          boldPara('Description:', ''),
          para('Build a React frontend that consumes a Spring Boot REST API. Learn to configure CORS, handle authentication, and structure a full-stack Java + React application.'),
          para(''),
          para('---'),
          para(''),
          boldPara('Key points:', ''),
          bullet('Create React app with Vite or Create React App'),
          bullet('Fetch data from Spring Boot API using fetch or axios'),
          bullet('Configure CORS on the Spring Boot backend'),
          bullet('Handle loading and error states in React'),
          bullet('Use environment variables for API base URL'),
          para(''),
          para('---'),
          para(''),
          boldPara('Summary:', ''),
          para('React runs in the browser and communicates with Spring Boot via HTTP. The backend must enable CORS for the frontend origin. Use REST endpoints and JSON for data exchange.'),
          para(''),
          para('---'),
          para(''),
          boldPara('Pitfalls to avoid:', ''),
          bullet('Forgetting CORS configuration—browser blocks cross-origin requests'),
          bullet('Hardcoding API URLs—use env variables'),
          bullet('Not handling 401/403 in the frontend'),
          para(''),
          para('---'),
          para(''),
          boldPara('Code example:', ''),
          para('// Spring Boot - enable CORS'),
          para('@Configuration'),
          para('public class CorsConfig implements WebMvcConfigurer {'),
          para('  @Override'),
          para('  public void addCorsMappings(CorsRegistry registry) {'),
          para('    registry.addMapping("/api/**").allowedOrigins("http://localhost:3000");'),
          para('  }'),
          para('}'),
          para(''),
          para('// React - fetch from API'),
          para('const [data, setData] = useState([]);'),
          para('useEffect(() => {'),
          para('  fetch("/api/products").then(r => r.json()).then(setData);'),
          para('}, []);'),
          para(''),
          para('---'),
          para(''),
          boldPara('Exercise:', ''),
          para('Build a React form that POSTs a new product to your Spring Boot API. Add validation and display success/error messages.'),
          para(''),
          para('---'),
          para(''),
          boldPara('Starter code:', ''),
          para('// TODO: Add fetch setup and useState for form fields'),
          para('// TODO: Implement handleSubmit to POST to /api/products'),
          para(''),
          para('---'),
          para(''),
          boldPara('Solution:', ''),
          para('// Full solution - see lesson-template.md for complete example'),
          para(''),
          para('---'),
          para(''),
          boldPara('Hints:', ''),
          bullet('Use fetch with method: "POST" and body: JSON.stringify(product)'),
          bullet('Set Content-Type: application/json header'),
          bullet('Handle response.status to show success or error'),
          para(''),
          para('---'),
          para(''),
          boldPara('Quiz:', ''),
          bullet('Q: What does CORS stand for? | Cross-Origin Resource Sharing* | Cross-Origin Request Service | Cookie Origin Resource Sharing'),
          bullet('Q: Where does React run? | In the browser* | On the server | Both'),
          bullet('Q: Which HTTP method typically creates a resource? | POST* | GET | PUT'),
          bullet('Q: axios is used for what? | HTTP requests in JavaScript* | State management | Routing'),
          para(''),
          para('---'),
          para(''),
          boldPara('Resources (optional):'),
          bullet('https://react.dev/'),
          bullet('https://spring.io/guides/tutorials/react-and-spring-data-rest/'),
          bullet('https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS')
        ]
      }
    ]
  });

  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(OUT_FILE, buffer);
  console.log('Created:', OUT_FILE);
  console.log('');
  console.log('Next steps:');
  console.log('1. Open the file in Word and edit the content as needed');
  console.log('2. Keep the structure: Heading 1 for Day, Heading 2 for Lesson, Bold for labels');
  console.log('3. Run: npm run parse-inbox (from backend folder)');
  console.log('4. Start the app to see the content in the curriculum');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
