import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface Transaction {
  id: string | number;
  transactionRef: string;
  createdAt: string;
  packageName: string;
  packageLimit: number;
  amount: string | number;
  paymentStatus: string;
}

export const generateReceiptPDF = (transaction: Transaction, vendorName: string = 'Vendor') => {
  const doc = new jsPDF();

  // --- Header ---
  // Logo (Left)
  try {
    const logoUrl = '/dak_logo.png';
    const img = new Image();
    img.src = logoUrl;
    doc.addImage(img, 'PNG', 15, 15, 20, 10);
  } catch (e) {
    console.error("Error adding logo to PDF", e);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(30, 41, 59); // slate-800
    doc.text('Sresth Dakshin', 15, 22);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139); // slate-500
  doc.text('Messaging Module Receipt', 15, 30);

  // Receipt Title & Ref (Right)
  const rightAlignX = 195;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(30, 41, 59); // slate-800
  doc.text('RECEIPT', rightAlignX, 20, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139); // slate-500
  doc.text(`#${transaction.transactionRef}`, rightAlignX, 26, { align: 'right' });

  // Divider
  doc.setLineWidth(0.1);
  doc.setDrawColor(226, 232, 240); // slate-200
  doc.line(15, 38, 195, 38);

  // --- Details Section ---
  let y = 50;
  const leftColX = 15;
  const rightColLabelX = 150;
  const rightColValueX = 195;

  // Billed To (Left)
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184); // slate-400
  doc.text('BILLED TO', leftColX, y);

  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59); // slate-800
  doc.text(vendorName, leftColX, y + 6);

  // Date (Right)
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184); // slate-400
  doc.text('DATE', rightColLabelX, y);

  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59); // slate-800
  doc.text(new Date(transaction.createdAt).toLocaleDateString(), rightAlignX, y + 6, { align: 'right' });

  // Status (Right)
  y += 15;
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184); // slate-400
  doc.text('STATUS', rightColLabelX, y);

  doc.setFontSize(9);
  // Status Color Logic
  if (transaction.paymentStatus === 'COMPLETED') {
    doc.setTextColor(22, 101, 52); // green-800
  } else if (transaction.paymentStatus === 'FAILED') {
    doc.setTextColor(153, 27, 27); // red-800
  } else {
    doc.setTextColor(133, 77, 14); // yellow-800
  }
  doc.text(transaction.paymentStatus, rightAlignX, y + 6, { align: 'right' });

  // --- Table ---
  y += 20;

  autoTable(doc, {
    startY: y,
    head: [['Package Name', 'Quantity / Limit', 'Amount']],
    body: [
      [
        transaction.packageName,
        `${transaction.packageLimit} Messages`,
        `INR ${transaction.amount}`,
      ],
    ],
    theme: 'plain',

    styles: {
      fontSize: 9,
      cellPadding: 5,
      textColor: [51, 65, 85], // slate-700
      valign: 'middle',
    },

    headStyles: {
      fillColor: [248, 250, 252], // slate-50
      textColor: [100, 116, 139], // slate-500
      fontStyle: 'bold',
      halign: 'left',
    },

    columnStyles: {
      0: { halign: 'left', cellWidth: 90 },
      1: { halign: 'right', cellWidth: 45 },
      2: { halign: 'right', cellWidth: 45 },
    },

    didDrawCell: (data) => {
      // subtle bottom border
      if (data.section === 'body') {
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.1);
        doc.line(
          data.cell.x,
          data.cell.y + data.cell.height,
          data.cell.x + data.cell.width,
          data.cell.y + data.cell.height
        );
      }
    },
  });


  // --- Total ---
  // @ts-ignore
  const finalY = doc.lastAutoTable.finalY + 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(30, 41, 59); // slate-800
  doc.text('Total', 140, finalY + 10, { align: 'right' });
  doc.text(`INR ${transaction.amount}`, 190, finalY + 10, { align: 'right' });


  // --- Footer ---
  const pageHeight = doc.internal.pageSize.height;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184); // slate-400
  doc.text('This is a computer generated receipt.', 105, pageHeight - 20, { align: 'center' });
  doc.text('Sresth Dakshin - Messaging Module', 105, pageHeight - 15, { align: 'center' });

  // Save
  doc.save(`Receipt_${transaction.transactionRef}.pdf`);
};
