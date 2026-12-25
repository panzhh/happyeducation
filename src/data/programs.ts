export type Slug = 'math' | 'reading' | 'programming' | 'research'

export type Program = {
  slug: Slug
  name: string
  brand: string // name shown in the navigation
  icon: string
  grades: string
  summary: string
  sample: { prompt: string; passage?: string; code?: string; hint: string; answer: string }
}

export const programs: Program[] = [
  {
    slug: 'math',
    name: 'Math',
    brand: 'Happy Math',
    icon: '➗',
    grades: 'Grades 1–6',
    summary: 'Number sense, multiplication, fractions and ratios, with the reasoning behind every step.',
    sample: {
      prompt: 'How many squares of any size can you find in a 3 × 3 grid?',
      hint: 'It is more than 9. Try counting one size at a time.',
      answer: '14. There are nine 1 × 1 squares, four 2 × 2 squares and one 3 × 3 square. Each count is a square number: 9 + 4 + 1.',
    },
  },
  {
    slug: 'reading',
    name: 'Reading',
    brand: 'Happy Reading',
    icon: '📚',
    grades: 'Grades 1–6',
    summary: 'Phonics and fluency first, then language arts: close reading, discussion and clear writing.',
    sample: {
      passage: 'Nora set two cups on the table, looked at the empty chair, and put one back in the cupboard.',
      prompt: 'What can you tell about Nora that the sentence never says?',
      hint: 'Look at what she does with the second cup.',
      answer: 'She is used to someone being there who now isn’t. The habit of setting two cups, and then correcting it, shows the absence. That is an inference: a conclusion drawn from evidence in the text.',
    },
  },
  {
    slug: 'programming',
    name: 'Programming',
    brand: 'Happy Programming',
    icon: '💻',
    grades: 'Grades 6–10',
    summary: 'Python, Java and an introduction to AI, from a first program to a finished project.',
    sample: {
      code: 'repeat 4 times:\n    forward 50\n    turn right 90°',
      prompt: 'This program draws a square. Which two numbers would you change to draw a triangle?',
      hint: 'A full trip around any shape turns 360° in total.',
      answer: 'Repeat 3 times and turn 120°. The turns have to add up to 360°, and 360 ÷ 3 = 120.',
    },
  },
  {
    slug: 'research',
    name: 'Research',
    brand: 'Happy Research',
    icon: '🔬',
    grades: 'Grades 9–11',
    summary: 'Students apply AI to a question of their own, gather evidence and present what they found.',
    sample: {
      prompt: '“Is music good for studying?” is hard to test. How would you rewrite it so that you could?',
      hint: 'Decide what kind of music, what task, and what you would measure.',
      answer: 'One version: “Do students remember more words from a 20-word list after studying in silence or with instrumental music?” Now there are two conditions to compare and a number to record.',
    },
  },
]

const navOrder: Slug[] = ['reading', 'math', 'programming', 'research']
export const navPrograms = navOrder.map((slug) => programs.find((p) => p.slug === slug)!)

export const getProgram = (slug?: string) => programs.find((p) => p.slug === slug)

// Grades offered in the grade picker and contact form.
export const grades = Array.from({ length: 11 }, (_, i) => i + 1)
