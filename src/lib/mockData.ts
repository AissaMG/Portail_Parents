export const mockStudents = [
  {
    id: '1',
    matricule: 'MAT2024001',
    firstName: 'Sophie',
    lastName: 'Martin',
    class: '3ème A',
    schoolYear: '2023-2024',
  },
  {
    id: '2',
    matricule: 'MAT2024002',
    firstName: 'Lucas',
    lastName: 'Dubois',
    class: '4ème B',
    schoolYear: '2023-2024',
  },
]

export const mockGrades = [
  { id: '1', studentId: '1', subject: 'Mathématiques', grade: 15.5, trimester: 1, coefficient: 4, comment: 'Bon travail' },
  { id: '2', studentId: '1', subject: 'Français', grade: 14.0, trimester: 1, coefficient: 4, comment: 'Bien' },
  { id: '3', studentId: '1', subject: 'Anglais', grade: 16.5, trimester: 1, coefficient: 3, comment: 'Très bien' },
  { id: '4', studentId: '1', subject: 'Histoire-Géo', grade: 13.0, trimester: 1, coefficient: 3, comment: 'Peut mieux faire' },
  { id: '5', studentId: '1', subject: 'Sciences', grade: 15.0, trimester: 1, coefficient: 3, comment: 'Bien' },
  { id: '6', studentId: '1', subject: 'EPS', grade: 17.0, trimester: 1, coefficient: 2, comment: 'Excellent' },
  { id: '7', studentId: '1', subject: 'Arts Plastiques', grade: 14.5, trimester: 1, coefficient: 1, comment: null },
  
  { id: '8', studentId: '1', subject: 'Mathématiques', grade: 16.0, trimester: 2, coefficient: 4, comment: 'Progrès constant' },
  { id: '9', studentId: '1', subject: 'Français', grade: 14.5, trimester: 2, coefficient: 4, comment: 'En amélioration' },
  { id: '10', studentId: '1', subject: 'Anglais', grade: 17.0, trimester: 2, coefficient: 3, comment: 'Excellent niveau' },
  
  { id: '11', studentId: '1', subject: 'Mathématiques', grade: 16.5, trimester: 3, coefficient: 4, comment: 'Très bon trimestre' },
  { id: '12', studentId: '1', subject: 'Français', grade: 15.0, trimester: 3, coefficient: 4, comment: 'Continue ainsi' },
]

export const mockReportCards = [
  {
    id: '1',
    studentId: '1',
    trimester: 1,
    average: 14.75,
    observations: 'Bon trimestre. Continue tes efforts.',
    pdfUrl: '/bulletins/trimestre-1.pdf',
  },
  {
    id: '2',
    studentId: '1',
    trimester: 2,
    average: 15.20,
    observations: 'Très bon travail. Félicitations.',
    pdfUrl: '/bulletins/trimestre-2.pdf',
  },
  {
    id: '3',
    studentId: '1',
    trimester: 3,
    average: 15.50,
    observations: 'Excellent trimestre. Bravo !',
    pdfUrl: '/bulletins/trimestre-3.pdf',
  },
]

export function getStudentByMatricule(matricule: string) {
  return mockStudents.find(s => s.matricule === matricule)
}

export function getGradesByStudent(studentId: string) {
  return mockGrades.filter(g => g.studentId === studentId)
}

export function getReportCardsByStudent(studentId: string) {
  return mockReportCards.filter(r => r.studentId === studentId)
}

export function calculateAverage(grades: typeof mockGrades) {
  if (grades.length === 0) return 0
  const totalPoints = grades.reduce((sum, g) => sum + (g.grade * g.coefficient), 0)
  const totalCoef = grades.reduce((sum, g) => sum + g.coefficient, 0)
  return totalPoints / totalCoef
}
