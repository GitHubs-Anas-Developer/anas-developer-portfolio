import { NextResponse } from "next/server";

function escapePdfText(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildMinimalPdf(lines) {
  const ops = [];
  let y = 760;

  for (const line of lines) {
    const font = line.bold ? "/F2" : "/F1";
    ops.push("BT");
    ops.push(`${font} ${line.size} Tf`);
    ops.push(`54 ${y} Td`);
    ops.push(`(${escapePdfText(line.text)}) Tj`);
    ops.push("ET");
    y -= line.size + 8;
  }

  const streamContent = ops.join("\n");
  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
    `6 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }

  const xrefStart = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return Buffer.from(pdf, "utf8");
}

export async function GET() {
  const emailLine = process.env.NEXT_PUBLIC_CONTACT_EMAIL
    ? `Email: ${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`
    : "Email username: anasfsdeveloper";

  const pdfBuffer = buildMinimalPdf([
    { text: "ANAS DEVELOPER (Anas K)", size: 20, bold: true },
    {
      text: "Freelance Full-Stack Web Developer | India",
      size: 11,
    },
    {
      text: `WhatsApp: +91 8137059625 | ${emailLine}`,
      size: 9,
    },
    {
      text: "GitHub: github.com/GitHubs-Anas-Developer/anas-developer-portfolio",
      size: 9,
    },
    { text: " ", size: 8 },
    { text: "PROFILE", size: 13, bold: true },
    {
      text: "Independent Full-Stack Web Developer specializing in e-commerce platforms,",
      size: 10,
    },
    {
      text: "custom admin dashboards, REST APIs, and modern business websites.",
      size: 10,
    },
    { text: " ", size: 8 },
    { text: "TECHNICAL SKILLS", size: 13, bold: true },
    {
      text: "Frontend: React.js, Next.js, JavaScript, HTML5, CSS3, Tailwind CSS",
      size: 10,
    },
    {
      text: "Backend: Node.js, Express.js, REST APIs, MongoDB, Mongoose",
      size: 10,
    },
    {
      text: "Tools: Git, GitHub, Postman, Cloudinary, Vercel",
      size: 10,
    },
    { text: " ", size: 8 },
    {
      text: "FEATURED PROJECT — ELEZIO (https://elenzo.in)",
      size: 13,
      bold: true,
    },
    {
      text: "Full-stack e-commerce platform with customer storefront and admin dashboard.",
      size: 10,
    },
    {
      text: "- Storefront: catalogue, product details, cart, checkout, accounts, order tracking",
      size: 10,
    },
    {
      text: "- Admin: overview, products, categories, brands, orders, inventory, coupons, banners",
      size: 10,
    },
    {
      text: "- Stack: Next.js, React.js, JavaScript, Tailwind CSS, Node.js, Express.js, MongoDB",
      size: 10,
    },
  ]);

  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Anas-Developer-CV.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
