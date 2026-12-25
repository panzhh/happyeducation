import type { ReactNode } from 'react'
import type { Slug } from '../data/programs'

const ink = '#1a1a2e'
const cream = '#fffbf5'
const coral = '#ff6b4a'
const yellow = '#ffd23f'
const blue = '#4a8fe2'
const mint = '#2dcb85'
const purple = '#9b6bff'
const pink = '#ff6ba8'

function Block({ x, y, w, fill, children }: { x: number; y: number; w: number; fill: string; children: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="32" rx="7" fill={fill} />
      <text x={x + 13} y={y + 21} fontSize="14" fontWeight="600" fill="#fff" fontFamily="var(--font-sans)">{children}</text>
    </g>
  )
}

const art: Record<Slug, { bg: string; scene: ReactNode }> = {
  // A golden spiral drawn through Fibonacci squares.
  math: {
    bg: '#a9cdf8',
    scene: (
      <g transform="translate(66 58) scale(.8)" fill="none" strokeWidth="2">
        <path d="M0 100h160v160H0z" fill={blue} />
        <path d="M0 0h100v100H0z" fill={yellow} />
        <path d="M100 0h60v60h-60z" fill={coral} />
        <path d="M120 60h40v40h-40z" fill={mint} />
        <path d="M100 60h20v20h-20z" fill={purple} />
        <path d="M100 80h20v20h-20z" fill={cream} />
        <path
          d="M160 260A160 160 0 0 1 0 100A100 100 0 0 1 100 0A60 60 0 0 1 160 60A40 40 0 0 1 120 100A20 20 0 0 1 100 80A20 20 0 0 1 120 60"
          stroke={ink} strokeWidth="5" strokeLinecap="round"
        />
        <path d="M160 260A160 160 0 0 1 0 100" stroke={cream} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },
  // A boat sailing across the pages of an open book.
  reading: {
    bg: '#ffc2dc',
    scene: (
      <g transform="translate(0 -20)">
        <circle cx="92" cy="104" r="26" fill={yellow} />
        <path d="M136 92v92" stroke={ink} strokeWidth="4" strokeLinecap="round" />
        <path d="M142 96c30 20 42 44 44 70h-44z" fill={cream} />
        <path d="M130 112c-18 14-28 32-30 54h30z" fill={coral} />
        <path d="M92 176h98c-6 20-18 30-34 30h-32c-16 0-27-10-32-30z" fill={purple} />
        <path d="M34 206c36-16 70-14 96 6 26-20 60-22 96-6v50c-36-14-70-12-96 8-26-20-60-22-96-8z" fill={cream} />
        <path d="M130 212v52" stroke="#ede0cc" strokeWidth="2.5" />
        <path d="M50 222q11-8 22 0t22 0t20 4M50 238q11-8 22 0t22 0t20 4M146 226q9-8 20-4t22 0t22 0M146 242q9-8 20-4t22 0t22 0" fill="none" stroke={blue} strokeWidth="3" strokeLinecap="round" />
        <path d="M26 212v56c38-14 74-12 104 8 30-20 66-22 104-8v-56" fill="none" stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      </g>
    ),
  },
  // A block program and the square it draws.
  'programming': {
    bg: '#d9c9ff',
    scene: (
      <g transform="translate(10 16) scale(.92)">
        <path d="M94 44h72v72H94z" fill="none" stroke={ink} strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
        <path d="M94 116V44h72" fill="none" stroke={coral} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M157 44l18 0-9 15z" fill={ink} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
        <path d="M50 144h152a7 7 0 0 1 7 7v18a7 7 0 0 1-7 7H66v80h136a7 7 0 0 1 7 7v4a7 7 0 0 1-7 7H50a7 7 0 0 1-7-7V151a7 7 0 0 1 7-7z" fill={ink} />
        <text x="58" y="165" fontSize="14" fontWeight="600" fill="#fff" fontFamily="var(--font-sans)">repeat 4 times</text>
        <Block x={70} y={180} w={118} fill="#2a6bbd">forward 50</Block>
        <Block x={70} y={217} w={118} fill="#d0401f">turn 90°</Block>
      </g>
    ),
  },
  // A leaf under a magnifying glass, cells visible through the lens.
  research: {
    bg: '#b5efd2',
    scene: (
      <g>
        <path d="M52 262C30 160 84 74 206 54c10 104-44 194-154 208z" fill="#1fa86b" />
        <path d="M44 276C80 200 124 136 190 72M84 212l-8-54M112 172l-4-60M142 132l4-46M84 212l56 2M112 172l64-6" fill="none" stroke="#b5efd2" strokeWidth="4" strokeLinecap="round" />
        <path d="M186 218l36 42" stroke={ink} strokeWidth="15" strokeLinecap="round" />
        <circle cx="152" cy="178" r="51" fill={cream} stroke={ink} strokeWidth="8" />
        <g fill="#8fe3bb" stroke="#1fa86b" strokeWidth="2.5">
          <path d="M136 141l18-5 14 13-6 18-20 2-12-12z" />
          <path d="M173 154l15 4 6 18-14 9-15-10z" />
          <path d="M114 162l12 1 11 13-8 16-17 0-4-14z" />
          <path d="M142 176l20-3 14 14-8 17-20 1-12-13z" />
          <path d="M116 199l14 0 11 11-3 8c-10-3-17-10-22-19z" />
        </g>
        <g fill={pink}><circle cx="151" cy="153" r="4" /><circle cx="180" cy="170" r="4" /><circle cx="121" cy="178" r="4" /><circle cx="157" cy="190" r="4" /></g>
      </g>
    ),
  },
}

export function Art({ slug }: { slug: Slug }) {
  const { bg, scene } = art[slug]
  return (
    <svg className="art" viewBox="0 0 260 325" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="260" height="325" fill={bg} />
      {scene}
    </svg>
  )
}
