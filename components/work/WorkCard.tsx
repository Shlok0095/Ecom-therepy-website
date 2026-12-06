import SiteImage from '@/components/media/SiteImage'
import Card from '@/components/ui/Card'
import type { ImageId } from '@/lib/images'

export type ProjectType = {
  category: string
  image: ImageId
  description: string
  examples: string[]
}

/** One project type: image first, then a name, a single line and a few example tags. */
export default function WorkCard({ project }: { project: ProjectType }) {
  return (
    <Card interactive className="flex h-full flex-col overflow-hidden">
      <SiteImage
        id={project.image}
        aspect="16 / 10"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
        className="w-full"
        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-lg font-semibold leading-snug text-fg">{project.category}</h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.examples.slice(0, 3).map((ex) => (
            <li key={ex} className="rounded-full border border-line bg-ash px-3 py-1 text-xs font-medium text-fg-muted">
              {ex}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
