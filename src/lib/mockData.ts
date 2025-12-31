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

// --------------------
// Devoirs (Mocks)
// --------------------
export type MockHomework = {
  id: string
  class: string
  subject: string
  title: string
  description: string
  dueDate: string // ISO date string
}

export const mockHomeworks: MockHomework[] = [
  {
    id: 'h1',
    class: '3ème A',
    subject: 'Mathématiques',
    title: "Exercices sur les fractions",
    description: "Réaliser les exercices 3 à 7 page 42. Montrer les étapes du calcul.",
    dueDate: new Date(new Date().getTime() + 24*3600*1000).toISOString(),
  },
  {
    id: 'h2',
    class: '3ème A',
    subject: 'Français',
    title: "Rédaction: récit d’aventure",
    description: "Rédiger un récit de 20 lignes minimum. Soigner l’orthographe.",
    dueDate: new Date(new Date().getTime() + 3*24*3600*1000).toISOString(),
  },
  {
    id: 'h3',
    class: '4ème B',
    subject: 'Histoire-Géo',
    title: 'Carte des capitales',
    description: "Apprendre les capitales des pays d’Afrique de l’Ouest. QCM prévu.",
    dueDate: new Date(new Date().getTime() - 24*3600*1000).toISOString(),
  },
  {
    id: 'h4',
    class: '4ème B',
    subject: 'Sciences',
    title: "Rapport: cycle de l’eau",
    description: "Préparer un court rapport illustré (1 page) sur le cycle de l’eau.",
    dueDate: new Date(new Date().getTime() + 5*24*3600*1000).toISOString(),
  },
]

export function getHomeworksByClass(className: string) {
  return mockHomeworks.filter(h => h.class === className)
}

export function getHomeworksForStudent(student: { class: string }) {
  return mockHomeworks.filter(h => h.class === student.class)
}

// --------------------
// Annonces (Mocks)
// --------------------
export type AnnouncementType = 'INFO' | 'AVIS' | 'EVENT'

export type MockAnnouncement = {
  id: string
  class?: string // undefined => toute l'école
  type: AnnouncementType
  title: string
  content: string
  publishedAt: string // ISO
}

export const mockAnnouncements: MockAnnouncement[] = [
  {
    id: 'a1',
    type: 'INFO',
    title: 'Information de la semaine',
    content: "Semaine de révision pour tous les élèves.",
    publishedAt: new Date().toISOString(),
  },
  {
    id: 'a2',
    class: '3ème A',
    type: 'AVIS',
    title: 'Sortie pédagogique',
    content: "Rappel: sortie vendredi. Autorisation parentale requise.",
    publishedAt: new Date(Date.now() - 2*24*3600*1000).toISOString(),
  },
  {
    id: 'a3',
    class: '4ème B',
    type: 'EVENT',
    title: 'Réunion parents-professeurs',
    content: "Réunion lundi à 17h pour la classe 4ème B.",
    publishedAt: new Date(Date.now() - 1*24*3600*1000).toISOString(),
  },
]

export function getAnnouncementsByClass(className: string) {
  return mockAnnouncements.filter(a => !a.class || a.class === className)
}

export function getAnnouncementsForStudent(student: { class: string }) {
  return getAnnouncementsByClass(student.class)
}

// --------------------
// Discipline/Comportement (Mocks)
// --------------------
export type BehaviorCategory = 'TENUE' | 'DISCIPLINE' | 'RAS'

export type MockBehavior = {
  id: string
  studentId: string
  category: BehaviorCategory
  date: string // ISO
  comment: string
}

export const mockBehaviors: MockBehavior[] = [
  {
    id: 'b1',
    studentId: '1',
    category: 'RAS',
    date: new Date(Date.now() - 1*24*3600*1000).toISOString(),
    comment: 'Rien à signaler, comportement exemplaire.',
  },
  {
    id: 'b2',
    studentId: '1',
    category: 'TENUE',
    date: new Date(Date.now() - 3*24*3600*1000).toISOString(),
    comment: 'Uniforme incomplet (manque cravate).',
  },
  {
    id: 'b3',
    studentId: '1',
    category: 'RAS',
    date: new Date(Date.now() - 7*24*3600*1000).toISOString(),
    comment: 'Excellente semaine.',
  },
  {
    id: 'b4',
    studentId: '2',
    category: 'DISCIPLINE',
    date: new Date(Date.now() - 2*24*3600*1000).toISOString(),
    comment: 'Bavardage en classe. Avertissement.',
  },
]

export function getBehaviorsByStudent(studentId: string) {
  return mockBehaviors.filter(b => b.studentId === studentId).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

// --------------------
// Présence (Mocks)
// --------------------
export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'RETARD'

export type MockAttendance = {
  id: string
  studentId: string
  date: string // ISO
  status: AttendanceStatus
  reason?: string
}

export const mockAttendances: MockAttendance[] = [
  {
    id: 'att1',
    studentId: '1',
    date: new Date().toISOString(),
    status: 'PRESENT',
  },
  {
    id: 'att2',
    studentId: '1',
    date: new Date(Date.now() - 1*24*3600*1000).toISOString(),
    status: 'PRESENT',
  },
  {
    id: 'att3',
    studentId: '1',
    date: new Date(Date.now() - 2*24*3600*1000).toISOString(),
    status: 'RETARD',
    reason: 'Transport',
  },
  {
    id: 'att4',
    studentId: '1',
    date: new Date(Date.now() - 3*24*3600*1000).toISOString(),
    status: 'PRESENT',
  },
  {
    id: 'att5',
    studentId: '1',
    date: new Date(Date.now() - 5*24*3600*1000).toISOString(),
    status: 'ABSENT',
    reason: 'Maladie',
  },
  {
    id: 'att6',
    studentId: '2',
    date: new Date().toISOString(),
    status: 'PRESENT',
  },
  {
    id: 'att7',
    studentId: '2',
    date: new Date(Date.now() - 1*24*3600*1000).toISOString(),
    status: 'ABSENT',
    reason: 'Rendez-vous médical',
  },
]

export function getAttendancesByStudent(studentId: string) {
  return mockAttendances.filter(a => a.studentId === studentId).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

// --------------------
// Financier (Mocks)
// --------------------
export type PaymentStatus = 'PAID' | 'PENDING' | 'OVERDUE'

export type MockPayment = {
  id: string
  studentId: string
  amount: number
  dueDate: string // ISO
  paidDate?: string // ISO
  status: PaymentStatus
  description: string
}

export const mockPayments: MockPayment[] = [
  {
    id: 'pay1',
    studentId: '1',
    amount: 50000,
    dueDate: new Date(Date.now() - 10*24*3600*1000).toISOString(),
    paidDate: new Date(Date.now() - 8*24*3600*1000).toISOString(),
    status: 'PAID',
    description: 'Frais de scolarité - Trimestre 1',
  },
  {
    id: 'pay2',
    studentId: '1',
    amount: 50000,
    dueDate: new Date(Date.now() + 5*24*3600*1000).toISOString(),
    status: 'PENDING',
    description: 'Frais de scolarité - Trimestre 2',
  },
  {
    id: 'pay3',
    studentId: '2',
    amount: 50000,
    dueDate: new Date(Date.now() - 15*24*3600*1000).toISOString(),
    status: 'OVERDUE',
    description: 'Frais de scolarité - Trimestre 1',
  },
  {
    id: 'pay4',
    studentId: '2',
    amount: 50000,
    dueDate: new Date(Date.now() + 10*24*3600*1000).toISOString(),
    status: 'PENDING',
    description: 'Frais de scolarité - Trimestre 2',
  },
]

export function getPaymentsByStudent(studentId: string) {
  return mockPayments.filter(p => p.studentId === studentId).sort((a,b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime())
}

export function getStudentFinancialStatus(studentId: string): 'OK' | 'OVERDUE' {
  const payments = getPaymentsByStudent(studentId)
  const hasOverdue = payments.some(p => p.status === 'OVERDUE')
  return hasOverdue ? 'OVERDUE' : 'OK'
}
