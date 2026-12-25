export type Slug = 'math' | 'reading' | 'programming' | 'research'

export type Level = {
  grades: string
  from: number // kindergarten is 0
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
    grades: 'Grades K–12',
    summary: 'From counting and place value to calculus, with the reasoning behind every step.',
    headline: ['Math that makes sense,', 'step by step'],
    intro: 'Students learn why a method works before they practice it, so the next topic has something solid to stand on.',
    levels: [
      { grades: 'K–2', from: 0, to: 2, title: 'Number sense', text: 'Counting, adding and subtracting with objects, drawings and number lines, then with numerals.', skills: ['Place value', 'Addition and subtraction', 'Shapes'] },
      { grades: '3–5', from: 3, to: 5, title: 'Multiplication and fractions', text: 'Multiplication and division become fluent, and fractions become numbers that can be compared and combined.', skills: ['Times tables', 'Fractions and decimals', 'Area and volume'] },
      { grades: '6–8', from: 6, to: 8, title: 'Ratios to algebra', text: 'Ratios, negative numbers and equations lead into the first full year of algebraic thinking.', skills: ['Ratios and percent', 'Linear equations', 'Geometry'] },
      { grades: '9–12', from: 9, to: 12, title: 'Algebra through calculus', text: 'Support for the high school sequence, with time for proof, modeling and harder problems.', skills: ['Functions', 'Trigonometry', 'Statistics', 'Calculus'] },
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
    grades: 'Grades K–12',
    summary: 'Phonics and fluency first, then close reading, discussion and clear writing.',
    headline: ['Readers who notice more', 'on every page'],
    intro: 'Students read real books and articles, talk about what they found, and learn to point to the line that shows it.',
    levels: [
      { grades: 'K–2', from: 0, to: 2, title: 'Learning to read', text: 'Letter sounds, blending and short books read aloud until the words come easily.', skills: ['Phonics', 'Sight words', 'Retelling'] },
      { grades: '3–5', from: 3, to: 5, title: 'Reading for meaning', text: 'Chapter books and nonfiction, with a focus on main ideas, new words and what a character is really after.', skills: ['Fluency', 'Vocabulary', 'Main idea'] },
      { grades: '6–8', from: 6, to: 8, title: 'Reading closely', text: 'Students track themes, weigh evidence and turn a reading into an organized paragraph or essay.', skills: ['Inference', 'Text evidence', 'Essays'] },
      { grades: '9–12', from: 9, to: 12, title: 'Literature and argument', text: 'Novels, poetry and essays, read for structure and style and answered in the student’s own argument.', skills: ['Literary analysis', 'Rhetoric', 'Long-form writing'] },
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
    grades: 'Grades K–12',
    summary: 'Block coding for beginners, then Python, web projects and the ideas behind them.',
    headline: ['Learn to code by', 'building things'],
    intro: 'Every level ends in something that runs: a story, a game, a website or a tool someone else can use.',
    levels: [
      { grades: 'K–2', from: 0, to: 2, title: 'Thinking in steps', text: 'Puzzles, patterns and picture-based blocks that teach sequencing before typing gets in the way.', skills: ['Sequences', 'Patterns', 'Simple loops'] },
      { grades: '3–5', from: 3, to: 5, title: 'Block coding', text: 'Animations and games in a block-based editor, with loops, conditions and plenty of debugging.', skills: ['Loops', 'Conditions', 'Game design'] },
      { grades: '6–8', from: 6, to: 8, title: 'First text code', text: 'The move from blocks to Python: variables, functions and small programs that solve a real problem.', skills: ['Python', 'Functions', 'Web basics'] },
      { grades: '9–12', from: 9, to: 12, title: 'Software and algorithms', text: 'Larger projects, data structures and an introduction to how machine learning works.', skills: ['Data structures', 'Algorithms', 'Apps', 'Intro to AI'] },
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
    grades: 'Grades 6–12',
    summary: 'Students ask a question of their own, gather evidence and present what they found.',
    headline: ['Start with a question.', 'Finish with evidence'],
    intro: 'Students take one question from first idea to finished work, learning how to read sources, collect data and explain a result.',
    levels: [
      { grades: '6–8', from: 6, to: 8, title: 'First investigations', text: 'Choosing a question small enough to answer, running a fair test and sharing the result on a poster.', skills: ['Asking questions', 'Fair tests', 'Charts', 'Posters'] },
      { grades: '9–12', from: 9, to: 12, title: 'Independent projects', text: 'A longer project with background reading, a method, analysis and a written paper or presentation.', skills: ['Reading papers', 'Study design', 'Data analysis', 'Academic writing'] },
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

export const gradeName = (g: number) => (g === 0 ? 'Kindergarten' : `Grade ${g}`)
