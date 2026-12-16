import { Tag } from '../Tag'

export function BlogTopics({ topics }: { topics: string[] }) {
  if (!topics || topics.length === 0) {
    return null
  }

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <span className="font-pixel text-[10px] uppercase tracking-wider text-bc-muted">
        {topics.length > 1 ? 'Topics' : 'Topic'}
      </span>
      {topics.map((topic) => (
        <Tag key={topic} text={topic} />
      ))}
    </div>
  )
}
