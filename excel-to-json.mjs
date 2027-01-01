
import XLSX from "xlsx";
import fs from "fs";
import path from "path";

const excelPath =
  "C:/BSEF_Records/BSEF_Master_Records_Automatic_Numbering.xlsx";

const outputPath = path.join(
  process.cwd(),
  "public",
  "data",
  "certificates.json"
);

function formatDate(value) {
  if (value instanceof Date) {
    return `${String(value.getDate()).padStart(2, "0")}-${String(
      value.getMonth() + 1
    ).padStart(2, "0")}-${value.getFullYear()}`;
  }

  if (typeof value === "number") {
    const d = XLSX.SSF.parse_date_code(value);

    if (d) {
      return `${String(d.d).padStart(2, "0")}-${String(
        d.m
      ).padStart(2, "0")}-${d.y}`;
    }
  }

  return String(value ?? "").trim();
}

try {
  if (!fs.existsSync(excelPath)) {
    throw new Error("Excel file nahi mili: " + excelPath);
  }

  const workbook = XLSX.readFile(excelPath, {
    cellDates: true
  });

  const sheet = workbook.Sheets["Certificates"];

  if (!sheet) {
    throw new Error("Certificates sheet nahi mili.");
  }

  const rows = XLSX.utils.sheet_to_json(sheet, {
    range: 2,
    header: 0,
    defval: "",
    raw: false
  });

  const certificates = rows
    .filter(row =>
      String(row["Certificate No"] ?? "").trim() &&
      String(row["Student Name"] ?? "").trim()
    )
    .map(row => ({
      certificateNo: String(row["Certificate No"]).trim(),
      enrollmentNo: String(row["Enrollment No."] ?? "").trim(),
      studentName: String(row["Student Name"]).trim(),
      fatherName: String(row["Father's Name"] ?? "").trim(),
      course: String(row["Course"] ?? "").trim(),
      duration: String(row["Duration"] ?? "").trim(),
      issueDate: formatDate(row["Issue Date"]),
      result: String(row["Result"] ?? "").trim(),
      status: String(row["Status"] ?? "").trim()
    }));

  fs.writeFileSync(
    outputPath,
    JSON.stringify({ certificates }, null, 2),
    "utf8"
  );

  console.log("JSON successfully updated!");
  console.log("Total certificates:", certificates.length);
  console.log("Certificate Numbers:",
    certificates.map(c => c.certificateNo)
  );

} catch (error) {
  console.error("Error:", error.message);
  process.exitCode = 1;
}
