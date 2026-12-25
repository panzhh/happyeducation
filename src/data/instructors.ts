import type { Slug } from './programs'

export type Instructor = {
  name: string
  role: string
  program: Slug
  photo: string
  bio: string[]
}

// Shown on the instructor's program page, below the classes.
export const instructors: Instructor[] = [
  {
    name: 'Ms. Maria',
    role: 'Language Arts Instructor',
    program: 'reading',
    photo: '/instructors/maria.jpg',
    bio: [
      'With an educational background from Johns Hopkins University and experience as a 2025–2026 Princeton in Latin America Fellow, Ms. Maria brings academic excellence, international experience, and a passion for teaching to HappyEducation.',
      'She teaches Language Arts for Grades 3–6, focusing on reading comprehension, creative and academic writing, vocabulary, and critical thinking. Her goal is to help students become confident readers, effective writers, and independent thinkers.',
    ],
  },
]
