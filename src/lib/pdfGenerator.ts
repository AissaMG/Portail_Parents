// Fonction pour générer un PDF du bulletin
export const generateBulletinPDF = async (studentData: any, reportData: any, subjectDetails: any[]) => {
  try {
    // Import dynamique pour éviter les erreurs SSR
    const jsPDF = (await import('jspdf')).default;
    const autoTable = (await import('jspdf-autotable')).default;
    
    const doc = new jsPDF();
    
    // Configuration des couleurs
    const primaryBlue = [37, 99, 235]; // #2563EB
    const darkText = [17, 24, 39]; // #111827
    const grayText = [107, 114, 128]; // #6B7280
    
    let yPos = 20;
    
    // ========== HEADER ==========
    // Fond bleu pour le header
    doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.rect(0, 0, 210, 60, 'F');
    
    // Titre en blanc
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('BULLETIN SCOLAIRE', 105, 20, { align: 'center' });
    
    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text(`Trimestre ${reportData.trimester}`, 105, 30, { align: 'center' });
    
    // Informations de l'élève dans le header
    doc.setFontSize(10);
    const headerInfoY = 40;
    const infoSpacing = 48;
    
    // Élève
    doc.text('Élève:', 15, headerInfoY);
    doc.setFont('helvetica', 'bold');
    doc.text(`${studentData.firstName} ${studentData.lastName}`, 15, headerInfoY + 5);
    
    // Matricule
    doc.setFont('helvetica', 'normal');
    doc.text('Matricule:', 15 + infoSpacing, headerInfoY);
    doc.setFont('helvetica', 'bold');
    doc.text(studentData.matricule, 15 + infoSpacing, headerInfoY + 5);
    
    // Classe
    doc.setFont('helvetica', 'normal');
    doc.text('Classe:', 15 + infoSpacing * 2, headerInfoY);
    doc.setFont('helvetica', 'bold');
    doc.text(studentData.class, 15 + infoSpacing * 2, headerInfoY + 5);
    
    // Année
    doc.setFont('helvetica', 'normal');
    doc.text('Année:', 15 + infoSpacing * 3, headerInfoY);
    doc.setFont('helvetica', 'bold');
    doc.text('2023 / 2024', 15 + infoSpacing * 3, headerInfoY + 5);
    
    yPos = 75;
    
    // ========== TITRE SECTION NOTES ==========
    doc.setTextColor(darkText[0], darkText[1], darkText[2]);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Notes par matière', 15, yPos);
    
    yPos += 10;
    
    // ========== TABLEAU DES NOTES avec autoTable ==========
    const tableData = subjectDetails.map((detail) => [
      detail.subject,
      detail.average.toFixed(1).replace('.', ','),
      detail.coefficient.toString(),
      `${reportData.trimester}ème B`,
    ]);
    
    // Utiliser autoTable comme fonction importée
    autoTable(doc, {
      startY: yPos,
      head: [['Matière', 'Note', 'Coefficient', 'Trimestre']],
      body: tableData,
      theme: 'grid',
      styles: {
        fontSize: 10,
        cellPadding: 5,
        font: 'helvetica',
      },
      headStyles: {
        fillColor: [229, 231, 235] as [number, number, number], // gray-200
        textColor: darkText as [number, number, number],
        fontStyle: 'bold',
        halign: 'center',
      },
      columnStyles: {
        0: { halign: 'left', fontStyle: 'bold' },
        1: { halign: 'center', fontStyle: 'bold' },
        2: { halign: 'center' },
        3: { halign: 'center' },
      },
      didParseCell: function (data: any) {
        // Colorer les notes selon leur valeur
        if (data.column.index === 1 && data.section === 'body') {
          const note = parseFloat(data.cell.raw.replace(',', '.'));
          if (note >= 15) {
            data.cell.styles.fillColor = [20, 184, 166] as [number, number, number]; // teal
            data.cell.styles.textColor = [255, 255, 255] as [number, number, number];
          } else if (note >= 13) {
            data.cell.styles.fillColor = [249, 115, 22] as [number, number, number]; // orange
            data.cell.styles.textColor = [255, 255, 255] as [number, number, number];
          } else if (note >= 10) {
            data.cell.styles.fillColor = [234, 179, 8] as [number, number, number]; // yellow
            data.cell.styles.textColor = [255, 255, 255] as [number, number, number];
          } else {
            data.cell.styles.fillColor = [239, 68, 68] as [number, number, number]; // red
            data.cell.styles.textColor = [255, 255, 255] as [number, number, number];
          }
        }
      },
    });
    
    yPos = (doc as any).lastAutoTable.finalY + 15;
    
    // ========== MOYENNE GÉNÉRALE ==========
    // Fond bleu pour la moyenne
    doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
    doc.roundedRect(15, yPos, 180, 30, 5, 5, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Moyenne générale du trimestre', 105, yPos + 10, { align: 'center' });
    
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text(
      `${reportData.average.toFixed(2).replace('.', ',')} / 20`,
      105,
      yPos + 22,
      { align: 'center' }
    );
    
    yPos += 45;
    
    // ========== APPRÉCIATION ==========
    doc.setFillColor(250, 245, 255); // purple-50
    doc.roundedRect(15, yPos, 85, 40, 3, 3, 'F');
    
    doc.setTextColor(darkText[0], darkText[1], darkText[2]);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Appréciation', 20, yPos + 8);
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    const appreciation =
      reportData.average >= 15
        ? "Excellent travail ! L'élève montre une grande maîtrise des compétences."
        : reportData.average >= 13
        ? "Bon travail dans l'ensemble. L'élève fait preuve de sérieux."
        : reportData.average >= 10
        ? "Résultats satisfaisants mais peut mieux faire."
        : "Les résultats nécessitent une attention particulière.";
    
    const splitText = doc.splitTextToSize(appreciation, 75);
    doc.text(splitText, 20, yPos + 16);
    
    // ========== VALIDATION ==========
    doc.setFillColor(240, 253, 244); // green-50
    doc.roundedRect(110, yPos, 85, 40, 3, 3, 'F');
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Validation', 115, yPos + 8);
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('✓ Bulletin validé', 115, yPos + 18);
    doc.text('✓ Année: 2023/2024', 115, yPos + 26);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 115, yPos + 34);
    
    // ========== FOOTER ==========
    doc.setFontSize(8);
    doc.setTextColor(grayText[0], grayText[1], grayText[2]);
    doc.text(
      'Document généré par le Portail Parents',
      105,
      280,
      { align: 'center' }
    );
    
    // ========== SAUVEGARDER LE PDF ==========
    doc.save(
      `Bulletin_T${reportData.trimester}_${studentData.matricule}.pdf`
    );
  } catch (error) {
    console.error('Erreur lors de la génération du PDF:', error);
    alert('Erreur lors de la génération du PDF. Veuillez réessayer.');
  }
};
