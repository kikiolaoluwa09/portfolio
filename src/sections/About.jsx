import JellyTap from '../components/ui/JellyTap'
import LogoText from '../components/ui/LogoText'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import TechStackCarousel from '../components/ui/TechStackCarousel'
import ThemedIllustration from '../components/ui/ThemedIllustration'
import { aboutFacts, aboutIllustration, aboutLead } from '../data/about'
import { coreStack } from '../data/tech'

export default function About() {
  return (
    <Section id="about" title="About" subtitle="Who I am" className="max-w-5xl">
      <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-xl leading-[1.7] font-medium text-pretty text-ink lg:text-2xl lg:leading-[1.65] dark:text-white">
            <LogoText text={aboutLead} />
          </p>
          <dl className="mt-6 divide-y divide-line border-t border-line lg:mt-8 dark:divide-white/10 dark:border-white/10">
            {aboutFacts.map(({ label, text }) => (
              <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-x-4 py-3 text-sm leading-relaxed sm:text-base">
                <dt className="text-ink-muted dark:text-gray-300">{label}</dt>
                <dd className="text-pretty text-ink dark:text-gray-100">
                  <LogoText text={text} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        {/* On a phone the picture would push the words that matter off the screen, so it follows them. */}
        <Reveal delay={0.08}>
          <ThemedIllustration illustration={aboutIllustration} className="mx-auto max-w-md md:max-w-none" />
        </Reveal>
      </div>

      <div className="mt-14 text-center sm:mt-20">
        <h3 className="mb-2 text-lg font-semibold text-ink dark:text-white">
          <JellyTap>Tech Stack</JellyTap>
        </h3>
        <TechStackCarousel items={coreStack} />
      </div>
    </Section>
  )
}
