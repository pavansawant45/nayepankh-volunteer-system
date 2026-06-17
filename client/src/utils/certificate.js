import { jsPDF } from 'jspdf';

// Generates and downloads a volunteer certificate as a PDF
export const generateCertificate = (volunteer) => {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Background
  doc.setFillColor('#F7F5EF');
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Outer border
  doc.setDrawColor('#2E7D5B');
  doc.setLineWidth(4);
  doc.rect(24, 24, pageWidth - 48, pageHeight - 48);

  // Inner border
  doc.setDrawColor('#E8A33D');
  doc.setLineWidth(1.2);
  doc.rect(40, 40, pageWidth - 80, pageHeight - 80);

  // Heading
  doc.setTextColor('#1F5C42');
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.text('NAYEPANKH FOUNDATION', pageWidth / 2, 90, { align: 'center' });

  doc.setFontSize(30);
  doc.text('Certificate of Appreciation', pageWidth / 2, 130, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.setTextColor('#6B6B66');
  doc.text('This certificate is proudly presented to', pageWidth / 2, 165, { align: 'center' });

  // Name
  doc.setFont('times', 'bolditalic');
  doc.setFontSize(28);
  doc.setTextColor('#20231F');
  doc.text(volunteer.name, pageWidth / 2, 205, { align: 'center' });

  // Body text
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12.5);
  doc.setTextColor('#2A2A28');
  const bodyText = `In recognition of dedicated volunteer service in ${volunteer.interestArea} with NayePankh`;
  const bodyText2 = `Foundation. Your time, effort, and commitment to community impact are sincerely valued.`;
  doc.text(bodyText, pageWidth / 2, 235, { align: 'center' });
  doc.text(bodyText2, pageWidth / 2, 252, { align: 'center' });

  // Footer: date and signature line
  const issueDate = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  doc.setFontSize(10.5);
  doc.setTextColor('#6B6B66');
  doc.text(`Issued on: ${issueDate}`, 90, pageHeight - 80);

  doc.setDrawColor('#2A2A28');
  doc.setLineWidth(0.8);
  doc.line(pageWidth - 250, pageHeight - 95, pageWidth - 90, pageHeight - 95);
  doc.text('Authorized Signatory', pageWidth - 170, pageHeight - 78);
  doc.text('NayePankh Foundation', pageWidth - 175, pageHeight - 64);

  doc.save(`NayePankh_Certificate_${volunteer.name.replace(/\s+/g, '_')}.pdf`);
};
