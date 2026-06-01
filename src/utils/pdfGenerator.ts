import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { BUS_ROUTES } from '../data/schedules';

export const generateSchedulesPDF = () => {
  const doc = new jsPDF();

  // Add Title
  doc.setFontSize(22);
  doc.setTextColor(0, 75, 123); // AMTS Primary Color
  doc.text('DETAILED AMTS BUS TIMINGS', 105, 15, { align: 'center' });

  // Draw a horizontal line below title
  doc.setDrawColor(0, 75, 123);
  doc.setLineWidth(1);
  doc.line(14, 20, 196, 20);

  const tableData = BUS_ROUTES.map(route => [
    route.route,
    route.name,
    `${route.origin} to ${route.destination}`,
    `${route.firstBus}\n---\n${route.lastBus}`,
    route.timings.join(', ')
  ]);

  autoTable(doc, {
    startY: 25,
    head: [['Route', 'Route Name', 'Path', 'First / Last Bus', 'Complete Timings Schedule']],
    body: tableData,
    styles: {
      fontSize: 8,
      cellPadding: 3,
      valign: 'middle',
    },
    headStyles: {
      fillColor: [0, 75, 123],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    columnStyles: {
      0: { cellWidth: 15, halign: 'center', fontStyle: 'bold' },
      1: { cellWidth: 35 },
      2: { cellWidth: 30 },
      3: { cellWidth: 25, halign: 'center' },
      4: { cellWidth: 'auto' },
    },
    alternateRowStyles: {
      fillColor: [245, 248, 250],
    },
    margin: { top: 25, bottom: 20 },
    didDrawPage: (data) => {
      // Footer
      doc.setFontSize(8);
      doc.setTextColor(150);
      const pageCount = (doc as any).internal.getNumberOfPages();
      doc.text(
        `* Complete timing schedules mapped per route. AMTS schedules are subject to slight delays depending on traffic conditions.`,
        14,
        doc.internal.pageSize.height - 10
      );
      doc.text(
        `Page ${data.pageNumber} of ${pageCount}`,
        doc.internal.pageSize.width - 20,
        doc.internal.pageSize.height - 10,
        { align: 'right' }
      );
    },
  });

  doc.save('AMTS_Detailed_Schedules.pdf');
};
