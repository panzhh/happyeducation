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
      'She teaches Language Arts, focusing on reading comprehension, creative and academic writing, vocabulary, and critical thinking. Her goal is to help students become confident readers, effective writers, and independent thinkers.',
    ],
  },
  {
    name: 'Mr. Caleb Kang',
    role: 'Math Instructor',
    program: 'math',
    photo: '/instructors/caleb-kang.jpg',
    bio: [
      'Mr. Caleb Kang holds a B.S. in Computer Science with a Minor in Business from the University of Virginia (UVA), where he earned Dean’s List honors and served as a Teaching Assistant in the Computer Science and Mathematics departments.',
      'With experience in individualized tutoring, software engineering, and data science, Mr. Kang brings strong analytical skills and practical problem-solving experience to HappyEducation. He teaches Math Enhancement, focusing on mathematical reasoning, logical thinking, advanced concepts, and building students’ confidence in mathematics.',
    ],
  },
  {
    name: 'Mr. Jason',
    role: 'Python & AI Instructor',
    program: 'programming',
    photo: '/instructors/jason.jpg',
    bio: [
      'Mr. Jason holds a Master’s degree in Computer Science from Georgetown University. He brings his technical knowledge and passion for technology to HappyEducation, teaching Python programming and artificial intelligence. His teaching focuses on computational thinking, hands-on coding, practical AI applications, and developing students’ ability to solve real-world problems through technology.',
    ],
  },
  {
    name: 'Dr. Pan',
    role: 'Java Programming & AI Instructor',
    program: 'programming',
    photo: '/instructors/dr-pan.svg',
    bio: [
      'Dr. Pan holds a Ph.D. in Computer Science and is a Computer Science and Engineering Researcher with extensive professional experience in software development, AI, and advanced computing technologies.',
      'With a strong combination of academic research and industry experience, Dr. Pan brings real-world engineering expertise to HappyEducation. His teaching focuses on programming, algorithmic thinking, artificial intelligence, and hands-on software development, helping students build strong technical foundations, develop problem-solving skills, and prepare for future academic and technological challenges.',
    ],
  },
]
