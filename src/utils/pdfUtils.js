import jsPDF from "jspdf";

export const generateCertificate = (credit) => {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text("🌱 Retirement Certificate", 20, 20);
  doc.setFontSize(12);
  doc.text(`UNIC ID: ${credit.unic_id}`, 20, 40);
  doc.text(`Project Name: ${credit.project_name}`, 20, 50);
  doc.text(`Vintage: ${credit.vintage}`, 20, 60);
  doc.text(`Status: ${credit.status}`, 20, 70);
  doc.text(`Timestamp: ${new Date().toLocaleString()}`, 20, 80);
  doc.text("Verified by Offset", 20, 100);
  doc.save(`${credit.unic_id}-certificate.pdf`);
};
