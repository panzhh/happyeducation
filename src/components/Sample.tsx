import type { Program } from '../data/programs'

export function Sample({ program }: { program: Program }) {
  const { passage, code, prompt, hint, answer } = program.sample
  return (
    <div className="sample">
      {passage && <blockquote>{passage}</blockquote>}
      {code && <pre><code>{code}</code></pre>}
      <p className="sample-prompt">{prompt}</p>
      <div className="sample-reveals">
        <details><summary>Give me a hint</summary><p>{hint}</p></details>
        <details><summary>Show the answer</summary><p>{answer}</p></details>
      </div>
    </div>
  )
}
