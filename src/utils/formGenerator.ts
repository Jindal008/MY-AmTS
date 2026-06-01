import jsPDF from 'jspdf';

export const generateSchemeForm = (schemeName: string) => {
  const doc = new jsPDF();

  // Header Section
  doc.setFontSize(16);
  doc.setTextColor(0, 0, 0);
  doc.text('AHMEDABAD MUNICIPAL TRANSPORT SERVICE', 105, 15, { align: 'center' });
  doc.setFontSize(10);
  doc.text('TRANSPORT HOUSE, JAMALPUR, AHMEDABAD - 380022', 105, 22, { align: 'center' });

  // Form Title
  doc.setDrawColor(0);
  doc.setLineWidth(0.5);
  doc.line(15, 25, 195, 25);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(`${schemeName.toUpperCase()} APPLICATION FORM`, 105, 35, { align: 'center' });
  doc.setFont("helvetica", "normal");
  doc.line(15, 40, 195, 40);

  // Photo Box
  doc.rect(160, 45, 30, 35);
  doc.setFontSize(8);
  doc.text('Affix Passport', 175, 60, { align: 'center' });
  doc.text('Size Photo Here', 175, 64, { align: 'center' });

  // Personal Info Section
  doc.setFontSize(11);
  doc.text('1. Full Name of Applicant:', 15, 50);
  doc.line(65, 51, 150, 51);

  doc.text('2. Date of Birth:', 15, 60);
  doc.line(45, 61, 90, 61);
  doc.text('3. Gender:', 100, 60);
  doc.line(120, 61, 150, 61);

  doc.text('4. Residential Address:', 15, 70);
  doc.line(15, 75, 150, 75);
  doc.line(15, 82, 195, 82);

  doc.text('5. Mobile Number:', 15, 92);
  doc.line(50, 93, 100, 93);
  doc.text('6. Email:', 110, 92);
  doc.line(125, 93, 195, 93);

  // Dynamic Section based on Scheme
  doc.setFont("helvetica", "bold");
  const isStudent = schemeName.toLowerCase().includes('student');
  const sectionTitle = isStudent ? 'ACADEMIC DETAILS' : 'PROFESSIONAL / SCHEME DETAILS';
  doc.text(sectionTitle, 15, 105);
  doc.setFont("helvetica", "normal");
  doc.line(15, 107, 195, 107);

  if (isStudent) {
    doc.text('7. Name of School/College:', 15, 115);
    doc.line(65, 116, 195, 116);
    doc.text('8. Current Standard/Course:', 15, 125);
    doc.line(65, 126, 130, 126);
    doc.text('9. Roll No / ID:', 140, 125);
    doc.line(165, 126, 195, 126);
  } else {
    doc.text('7. Occupation / Department:', 15, 115);
    doc.line(65, 116, 195, 116);
    doc.text('8. Designation / Rank:', 15, 125);
    doc.line(55, 126, 130, 126);
    doc.text('9. Employee ID:', 140, 125);
    doc.line(165, 126, 195, 126);
  }

  // Journey Info
  doc.setFont("helvetica", "bold");
  doc.text('PASS DETAILS', 15, 140);
  doc.setFont("helvetica", "normal");
  doc.line(15, 142, 195, 142);

  doc.text('10. Origin Stop:', 15, 150);
  doc.line(45, 151, 100, 151);
  doc.text('11. Destination Stop:', 110, 150);
  doc.line(150, 151, 195, 151);

  doc.text('12. Preferred Route No:', 15, 160);
  doc.line(60, 161, 100, 161);
  doc.text('13. Required Duration:', 110, 160);
  doc.text('( ) 1 Month  ( ) 3 Months  ( ) 6 Months', 155, 160);

  // Declaration
  doc.rect(15, 175, 180, 40);
  doc.setFontSize(10);
  doc.text('DECLARATION BY APPLICANT', 105, 182, { align: 'center' });
  doc.setFontSize(9);
  doc.text('I hereby declare that all the information provided above is true to the best of my knowledge.', 20, 190);
  doc.text('I understand that any false information may lead to cancellation of my concession pass.', 20, 195);
  
  doc.text('Date: ____________', 20, 210);
  doc.text('Signature of Applicant: ____________', 130, 210);

  // Official Use
  doc.setFont("helvetica", "bold");
  doc.text('FOR OFFICE / AUTHORITY USE ONLY', 105, 230, { align: 'center' });
  doc.setFont("helvetica", "normal");
  doc.rect(15, 235, 180, 45);
  
  doc.text('Certified that the above applicant is eligible for the selected scheme.', 20, 245);
  doc.text('Authority Stamp:', 20, 270);
  doc.text('Authorized Signature:', 130, 270);

  // Footer note
  doc.setFontSize(8);
  doc.setTextColor(100);
  doc.text(`* Please submit this form along with relevant ${isStudent ? 'ID Proof' : 'Documents'} at any AMTS office.`, 105, 290, { align: 'center' });

  doc.save(`AMTS_${schemeName.replace(/\s+/g, '_')}_Form.pdf`);
};
