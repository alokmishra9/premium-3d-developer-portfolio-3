import { writeFileSync, mkdirSync } from "node:fs";

/** Minimal, valid single-page PDF resume built from real portfolio data. */

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

let content = "";
const text = (x, y, size, font, color, str) => {
  content += `BT ${color} /${font} ${size} Tf 1 0 0 1 ${x} ${y} Tm (${esc(str)}) Tj ET\n`;
};
const line = (x1, y, x2, color, w = 1) => {
  content += `${color} ${w} w ${x1} ${y} m ${x2} ${y} l S\n`;
};

const INK = "0.96 0.96 0.97 rg";
const MUTED = "0.57 0.58 0.63 rg";
const VIOLET = "0.545 0.361 0.965 rg";
const CYAN = "0 0.831 1 rg";
const DARK_LINE = "0.545 0.361 0.965 RG";

// header band
content += "0.031 0.035 0.051 rg 0 742 612 100 re f\n";
content += "0.545 0.361 0.965 rg 0 740 612 2 re f\n";

text(48, 800, 27, "F2", INK, "ALOK MISHRA");
text(48, 778, 11.5, "F1", CYAN, "Creative Developer  |  Frontend Developer  |  Java Developer  |  AI Enthusiast");
text(48, 760, 9.5, "F1", MUTED, "India  ·  github.com/alokmishra9  ·  linkedin.com/in/alok-mishra09");

let y = 712;
const heading = (title) => {
  text(48, y, 12, "F2", VIOLET, title);
  line(48, y - 6, 564, DARK_LINE, 0.75);
  y -= 24;
};
const body = (str, size = 9.8) => {
  text(48, y, size, "F1", "0.85 0.85 0.88 rg", str);
  y -= 15;
};
const wrapBody = (str) => {
  const words = str.split(" ");
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 96) {
      body(cur.trim());
      cur = w;
    } else cur += " " + w;
  }
  if (cur.trim()) body(cur.trim());
  y -= 4;
};
const item = (title, sub) => {
  text(48, y, 10.5, "F2", INK, title);
  y -= 14;
  text(48, y, 9.3, "F1", MUTED, sub);
  y -= 20;
};

heading("PROFILE");
wrapBody(
  "Developer passionate about building immersive digital experiences and intelligent applications. I combine frontend engineering, backend development, modern UI/UX and AI technologies to turn ideas into functional digital products."
);

heading("EDUCATION");
item("BCA - Bachelor of Computer Applications", "Axis Institute of Higher Education, CSJMU");

heading("EXPERIENCE & CERTIFICATIONS");
item("Web Development Intern - Prodesk IT & Engineering Services", "Industry experience building web interfaces in a professional engineering environment.");
item("Data Analytics Certificate - TCS", "Certified learning in data analytics.");

heading("TECHNICAL SKILLS");
body("Frontend:  HTML5, CSS3, JavaScript, React, Tailwind CSS");
body("Backend:  Java, C#, ASP.NET Core, Spring Boot");
body("Database:  MySQL, SQL Server");
body("Tools:  Git, GitHub, VS Code, Figma");
body("AI & Emerging Tech:  AI Integration, Prompt Engineering, Google AI Studio, AI-assisted development");
y -= 6;

heading("FEATURED PROJECTS");
item("QuickBite - College Cafeteria Ordering System", "HTML, CSS, JavaScript - cafeteria listings, interactive menu, ordering, checkout, login/signup.");
item("MediKit - Medicine Delivery & AI Pharmacist Concept", "HTML, CSS, JavaScript, Tailwind CSS, AI integration concepts - medicine discovery and delivery UX.");
item("Hindustan Ayurvedic Commodities - EmployeeHub", "ASP.NET Core MVC, C#, MySQL - HR dashboard, employee management, database integration.");
item("Banda Mart - Multi-Role E-Commerce Platform", "Java, Spring Boot, MySQL - admin, agency holder, retailer and customer workflows.");

text(48, 54, 8.5, "F1", MUTED, "Portfolio and project work: github.com/alokmishra9  ·  Connect: linkedin.com/in/alok-mishra09");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>`,
  `<< /Length ${content.length} >>\nstream\n${content}endstream`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
];

let pdf = "%PDF-1.4\n";
const offsets = [];
objects.forEach((obj, i) => {
  offsets.push(pdf.length);
  pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
});
const xrefStart = pdf.length;
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
offsets.forEach((off) => {
  pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
});
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

mkdirSync("public", { recursive: true });
writeFileSync("public/resume.pdf", pdf, "binary");
console.log("resume.pdf written,", pdf.length, "bytes");
