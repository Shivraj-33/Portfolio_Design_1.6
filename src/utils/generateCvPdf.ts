import { jsPDF } from 'jspdf';
import { profileData } from '../data/profile';
import { educationTimeline } from '../data/education';
import { leadershipExperience, phdGuidanceRecords } from '../data/experience';
import { publicationsCatalog } from '../data/publications';

const PRUSSIAN: [number, number, number] = [18, 38, 63];
const PRUSSIAN_MID: [number, number, number] = [29, 53, 84];
const COPPER: [number, number, number] = [152, 82, 46];
const INK: [number, number, number] = [26, 32, 44];
const SLATE: [number, number, number] = [85, 98, 114];
const BORDER: [number, number, number] = [205, 214, 224];

export function generateAndDownloadCvPdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 54;
  let y = 48;

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = 48;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(34);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...PRUSSIAN);
    doc.text(title.toUpperCase(), marginX, y);
    y += 5;
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.75);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 14;
  };

  // Header Banner
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COPPER);
  doc.text('CURRICULUM VITAE  ·  ACADEMIC LEADERSHIP PROFILE', marginX, y);
  y += 22;

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...PRUSSIAN);
  doc.text(profileData.fullName, marginX, y);
  y += 16;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...PRUSSIAN_MID);
  const designationLines = doc.splitTextToSize(
    `${profileData.primaryDesignation} — ${profileData.primaryInstitution}`,
    contentWidth
  );
  doc.text(designationLines, marginX, y);
  y += designationLines.length * 13;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...SLATE);
  const contactLine = `${profileData.institutionLocation}  ·  ${profileData.contact.officialEmail.value}  ·  ${profileData.contact.officePhone.value}`;
  const contactLines = doc.splitTextToSize(contactLine, contentWidth);
  doc.text(contactLines, marginX, y);
  y += contactLines.length * 12 + 6;

  doc.setDrawColor(...PRUSSIAN);
  doc.setLineWidth(1.5);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 12;

  // Profile Summary
  doc.setFont('times', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...INK);
  const summaryLines = doc.splitTextToSize(profileData.heroSummary, contentWidth);
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 13 + 4;

  // Academic Qualifications
  drawSectionHeading('Academic Qualifications');
  educationTimeline.forEach((edu) => {
    const titleLines = doc.splitTextToSize(
      `${edu.degree} (${edu.specialization})`,
      contentWidth - 85
    );
    const instLines = doc.splitTextToSize(edu.institution, contentWidth - 85);
    ensureSpace(titleLines.length * 13 + instLines.length * 12 + 10);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...PRUSSIAN);
    doc.text(titleLines, marginX, y);

    doc.setFont('courier', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...COPPER);
    doc.text(edu.period, pageWidth - marginX, y, { align: 'right' });

    y += titleLines.length * 13;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...SLATE);
    doc.text(instLines, marginX, y);
    y += instLines.length * 12 + 7;
  });

  // Institutional Leadership & Experience
  drawSectionHeading('Institutional Leadership & Experience');
  leadershipExperience.forEach((role) => {
    const posLines = doc.splitTextToSize(role.position, contentWidth - 95);
    const orgLine = `${role.organization} · ${role.location}`;
    ensureSpace(posLines.length * 13 + 38);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...PRUSSIAN);
    doc.text(posLines, marginX, y);

    doc.setFont('courier', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...COPPER);
    doc.text(role.duration, pageWidth - marginX, y, { align: 'right' });

    y += posLines.length * 13;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...SLATE);
    doc.text(orgLine, marginX, y);
    y += 13;

    role.contributions.forEach((contrib) => {
      const bulletLines = doc.splitTextToSize(`• ${contrib}`, contentWidth - 10);
      ensureSpace(bulletLines.length * 12 + 2);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(...INK);
      doc.text(bulletLines, marginX + 8, y);
      y += bulletLines.length * 12;
    });
    y += 6;
  });

  // Selected Publications
  drawSectionHeading('Selected Publications');
  publicationsCatalog.forEach((pub) => {
    const pubText = `${pub.title} (${pub.year}) — ${pub.authors}. ${pub.venue}. ${pub.identifierLabel}: ${pub.identifierValue}`;
    const pubLines = doc.splitTextToSize(`• ${pubText}`, contentWidth);
    ensureSpace(pubLines.length * 12.5 + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    doc.text(pubLines, marginX, y);
    y += pubLines.length * 12.5 + 4;
  });

  // Doctoral Research Supervision
  drawSectionHeading('Doctoral Research Supervision');
  phdGuidanceRecords.forEach((scholar) => {
    const lineText = `${scholar.scholarName} — ${scholar.topic}`;
    const topicLines = doc.splitTextToSize(lineText, contentWidth - 115);
    ensureSpace(topicLines.length * 12.5 + 8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    doc.text(topicLines, marginX, y);

    doc.setFont('courier', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COPPER);
    doc.text(`${scholar.status} · ${scholar.yearOrStage}`, pageWidth - marginX, y, {
      align: 'right',
    });

    y += topicLines.length * 12.5 + 6;
  });

  // Add subtle pagination footer to every page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.5);
    doc.line(marginX, pageHeight - 36, pageWidth - marginX, pageHeight - 36);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...SLATE);
    doc.text(
      `${profileData.fullName} · Curriculum Vitae`,
      marginX,
      pageHeight - 23
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - marginX, pageHeight - 23, {
      align: 'right',
    });
  }

  // Trigger reliable browser Blob download (works inside iframes)
  const pdfBlob = doc.output('blob');
  const blobUrl = URL.createObjectURL(pdfBlob);
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = 'Prof_Dr_Arvind_K_Sharma_Academic_CV.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
}
