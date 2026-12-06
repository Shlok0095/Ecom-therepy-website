import Image from 'next/image'

import Card from '@/components/ui/Card'

export type ProjectType = {
  category: string
  image: string
  description: string
  examples: string[]
}

/** One project type: image first, then a name, a single line and a few example tags. */
export default function WorkCard({ project }: { project: ProjectType }) {
  return (
    <Card interactive className="flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] w-full overflow-hidden duo-frame">
        <Image
          src={project.image}
          alt={project.category}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="img-duo object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-lg font-semibold leading-snug text-fg">{project.category}</h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.examples.slice(0, 3).map((ex) => (
            <li key={ex} className="rounded-full border border-white/[0.07] bg-white/[0.04] px-3 py-1 text-xs font-medium text-fg-muted">
              {ex}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
