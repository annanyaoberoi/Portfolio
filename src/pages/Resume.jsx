import HUDPanel from '../components/HUDPanel'
import SectionHeading, { Eyebrow } from '../components/SectionHeading'
import GlowButton from '../components/GlowButton'
import SkillTree from '../components/SkillTree'
import QuestItem from '../components/QuestItem'
import DecryptText from '../components/DecryptText'
import { useToast } from '../components/AchievementToast'
import { profile } from '../data/profile'
import { alsoEquipped, skills } from '../data/skills'
import { quests, training } from '../data/timeline'

export default function Resume() {
  const toast = useToast()

  return (
    <main className="mx-auto max-w-[1000px] px-6 pt-12 pb-24 md:px-10 md:pt-18">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading kicker="OPERATOR DOSSIER" decrypt={<DecryptText text="Service record" />} />
        <GlowButton
          href={profile.resumePdf}
          variant="amber"
          size="sm"
          download="Annanya_Oberoi_Resume.pdf"
          onClick={() => toast('Resume PDF Ready')}
        >
          ⬇ DOWNLOAD PDF
        </GlowButton>
      </div>

      <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col">
          <Eyebrow className="mb-5">DEPLOYMENTS — MAIN QUESTS</Eyebrow>
          {quests.map((q, i) => (
            <QuestItem key={q.title} quest={q} isLast={i === quests.length - 1} />
          ))}

          <Eyebrow className="mt-3 mb-5">TRAINING — TUTORIAL ZONE</Eyebrow>
          <div className="flex flex-col gap-3">
            {training.map((t) => (
              <HUDPanel key={t.title} className="px-6 py-5">
                <div className="font-display text-lg text-heading">{t.title}</div>
                <div className="mt-1 font-mono text-xs text-dim">{t.meta}</div>
              </HUDPanel>
            ))}
          </div>
        </div>

        <HUDPanel className="flex flex-col gap-[18px] self-start p-8">
          <Eyebrow>STATS</Eyebrow>
          <SkillTree skills={skills} />
          <div className="flex flex-col gap-2 border-t border-neon/15 pt-4 font-mono text-[13px] text-muted">
            <div>ALSO EQUIPPED:</div>
            <div className="text-body">{alsoEquipped}</div>
          </div>
        </HUDPanel>
      </div>
    </main>
  )
}
