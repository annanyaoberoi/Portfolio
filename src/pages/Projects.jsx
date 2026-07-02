import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import DecryptText from '../components/DecryptText'
import { featuredProjects } from '../data/projects'

export default function Projects() {
  return (
    <main className="mx-auto max-w-[1200px] px-6 pt-12 pb-24 md:px-10 md:pt-18">
      <div className="mb-12">
        <SectionHeading
          kicker="SELECT OPERATION"
          decrypt={<DecryptText text="Declassified operations" />}
          subtitle="Featured builds. Each opens a full case file. Severity tags follow CVSS scoring."
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </main>
  )
}
