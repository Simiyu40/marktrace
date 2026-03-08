export const SEMESTERS = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Trimester 1',
  'Trimester 2',
  'Trimester 3',
  'Summer Session',
] as const

export const CURRENT_YEAR = new Date().getFullYear()

export const ACADEMIC_YEARS = Array.from({ length: 5 }, (_, i) => CURRENT_YEAR - i)
