export type Slug = 'math' | 'reading' | 'programming' | 'research'

export type Level = {
  grades: string
  from: number
  to: number
  title: string
  text: string
  skills: string[]
}

export type Program = {
  slug: Slug
  name: string
  brand: string // name shown in the navigation
  icon: string
  grades: string
  summary: string
  headline: [string, string]
  intro: string
  levels: Level[]
  sample: { prompt: string; passage?: string; code?: string; hint: string; answer: string }
}

export const programs: Program[] = [
  {
    slug: 'math',
    name: 'Math',
    brand: 'Happy Math',
    icon: '➗',
    grades: 'Grades 3–6',
    summary: 'Multiplication, fractions, ratios and problem solving, with the reasoning behind every step.',
    headline: ['Math that makes sense,', 'step by step'],
    intro: 'Students learn why a method works before they practice it, so the next topic has something solid to stand on.',
    levels: [
      { grades: '3–4', from: 3, to: 4, title: 'Math Enhancement', text: 'Multiplication and division become fluent, and fractions become numbers that can be compared and combined.', skills: ['Times tables', 'Fractions', 'Area and perimeter'] },
      { grades: '5–6', from: 5, to: 6, title: 'Math Enhancement', text: 'Fractions and decimals lead into ratios, percent and the first steps toward algebra.', skills: ['Fractions and decimals', 'Ratios and percent', 'Early algebra'] },
    ],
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
    headline: ['Readers who notice more', 'on every page'],
    intro: 'Students read real books and articles, talk about what they found, and learn to point to the line that shows it.',
    levels: [
      { grades: '1–2', from: 1, to: 2, title: 'Reading', text: 'Letter sounds, blending and short books read aloud until the words come easily.', skills: ['Phonics', 'Sight words', 'Retelling'] },
      { grades: '3–4', from: 3, to: 4, title: 'Language Arts', text: 'Chapter books and nonfiction, with a focus on main ideas, new words and well-built paragraphs.', skills: ['Main idea', 'Vocabulary', 'Paragraphs'] },
      { grades: '5–6', from: 5, to: 6, title: 'Language Arts', text: 'Students read more closely, back up ideas with evidence and turn a reading into an organized essay.', skills: ['Inference', 'Text evidence', 'Essays'] },
    ],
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
    grades: 'Grades 8–9',
    summary: 'Java and advanced Python for students ready to write real programs.',
    headline: ['Learn to code by', 'building things'],
    intro: 'Students learn each idea by using it in a program that runs, then finding out how to make it better.',
    levels: [
      { grades: '8–9', from: 8, to: 9, title: 'Java Programming', text: 'Variables, loops, methods and classes, practiced by writing programs that solve a real problem.', skills: ['Loops and conditions', 'Methods', 'Classes and objects'] },
      { grades: '8–9', from: 8, to: 9, title: 'Advanced Python', text: 'For students who already know some Python: larger programs, better structure and careful debugging.', skills: ['Functions and modules', 'Classes', 'Debugging'] },
    ],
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
    grades: 'Grades 9–10',
    summary: 'Students apply AI to a question of their own, gather evidence and present what they found.',
    headline: ['Start with a question.', 'Finish with evidence'],
    intro: 'Students take one question from first idea to finished work, learning how to read sources, collect data and explain a result.',
    levels: [
      { grades: '9–10', from: 9, to: 10, title: 'Applied AI and Research', text: 'Students choose a question, use AI and data to investigate it, and explain the result in a finished project.', skills: ['Asking questions', 'Applied AI', 'Data analysis', 'Presenting'] },
    ],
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
export const grades = Array.from({ length: 10 }, (_, i) => i + 1)
