import type { Slug } from './programs'

export type Course = { id: string; name: string; grades: string; program: Slug }

// The weekly schedule, in the order it appears on the Courses page.
export const schedule: { day: string; time: string; courses: Course[] }[] = [
  {
    day: 'Saturday',
    time: '9:30 – 10:55 AM',
    courses: [
      { id: 'language-arts-3-4', name: 'Language Arts', grades: 'Grades 3–4', program: 'reading' },
      { id: 'math-enhancement-5-6', name: 'Math Enhancement', grades: 'Grades 5–6', program: 'math' },
    ],
  },
  {
    day: 'Saturday',
    time: '11:00 AM – 12:25 PM',
    courses: [
      { id: 'language-arts-5-6', name: 'Language Arts', grades: 'Grades 5–6', program: 'reading' },
      { id: 'math-enhancement-3-4', name: 'Math Enhancement', grades: 'Grades 3–4', program: 'math' },
    ],
  },
  {
    day: 'Saturday',
    time: '12:30 – 1:25 PM',
    courses: [{ id: 'reading-1-2', name: 'Reading', grades: 'Grades 1–2', program: 'reading' }],
  },
  {
    day: 'Saturday',
    time: '2:00 – 4:00 PM',
    courses: [
      { id: 'java', name: 'Java Programming', grades: 'Grades 8–9', program: 'programming' },
      { id: 'advanced-python', name: 'Advanced Python', grades: 'Grades 8–9', program: 'programming' },
      { id: 'applied-ai-research', name: 'Applied AI and Research', grades: 'Grades 9–10', program: 'research' },
    ],
  },
]

// One-line description of a class, used to start the contact message.
export function describeCourse(id: string | null) {
  for (const slot of schedule) {
    const course = slot.courses.find((c) => c.id === id)
    if (course) return `${course.name}, ${course.grades} (${slot.day} ${slot.time})`
  }
}
