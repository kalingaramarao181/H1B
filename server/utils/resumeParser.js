const fs = require("fs");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const path = require("path");

exports.extractResumeText = async (filePath) => {
  const ext = path.extname(filePath).toLowerCase();

  // ===== PDF FILE =====
  if (ext === ".pdf") {
    const buffer = fs.readFileSync(filePath);
    const data = await pdfParse(buffer);
    return data.text;
  }

  // ===== DOCX FILE =====
  if (ext === ".docx") {
    const result = await mammoth.extractRawText({
      path: filePath
    });

    return result.value;
  }

  throw new Error("Unsupported file format");
};