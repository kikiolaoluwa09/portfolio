import { ArrowUp, Download } from 'lucide-react'
import { SiGmail, SiLinkedin, SiX } from 'react-icons/si'
import BrandWatermark from './BrandWatermark'
import CurrentlyLine from './CurrentlyLine'
import MadeWith from './MadeWith'
import { site } from '../../config/site'
import { socialPreviews } from '../../data/social'
import XHeader from '../social/XHeader'
import Button from '../ui/Button'
import CopyButton from '../ui/CopyButton'
import HoverPreview from '../ui/HoverPreview'
import JellyTap from '../ui/JellyTap'
import Liquid from '../ui/Liquid'
import Reveal from '../ui/Reveal'
import TechIcon from '../ui/TechIcon'

// Icons spring on hover with an overshooting ease (jelly), like the Button icons.
const linkClass =
  'inline-flex min-w-0 items-center gap-2 [&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-jelly hover:[&_svg]:-rotate-8 hover:[&_svg]:scale-115 active:[&_svg]:-rotate-8 active:[&_svg]:scale-115 pointer-coarse:min-h-11 pointer-coarse:min-w-11 motion-reduce:[&_svg]:transition-none motion-reduce:[&_svg]:transform-none transition-colors text-ink-muted hover:text-ink dark:text-gray-300 dark:hover:text-white'

const columnHeadingClass =
  'mb-4 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted dark:text-gray-400'

const socialLinks = [
  { label: 'GitHub', href: site.social.github, icon: <TechIcon id="github" className="text-base" /> },
  { label: 'LinkedIn', href: site.social.linkedin, icon: <SiLinkedin aria-hidden="true" size={16} color="#0A66C2" /> },
]

const { x } = socialPreviews

export default function Footer() {
  return (
    <footer className="relative isolate border-t border-line bg-white/70 px-4 py-10 sm:px-6 sm:py-12 dark:border-gray-800 dark:bg-transparent">
      <BrandWatermark text={site.brand} />

      <Reveal
        amount={0.1}
        className="relative z-10 mx-auto flex max-w-6xl flex-col justify-between gap-10 sm:min-h-[19rem] sm:gap-12"
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)] md:gap-12">
          <div className="min-w-0">
            <p className="font-heading text-3xl font-bold tracking-tight">
              <JellyTap>{site.brand}</JellyTap>
            </p>
            <div className="mt-8 max-w-sm">
              <h3 className="mb-3 text-xl font-bold">Let's Connect</h3>
              <p className="font-hand text-sm leading-relaxed text-ink-muted dark:text-gray-400">
                I'm always open to discussing new opportunities and interesting projects.
              </p>
              <CurrentlyLine />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
            <div className="min-w-0">
              <h4 className={columnHeadingClass}>Contact</h4>
              <div className="flex max-w-full min-w-0 items-center gap-1 text-sm">
                {/* min-w-0 / max-w-full let a long address still wrap inside the wrapper. */}
                <Liquid className="max-w-full min-w-0">
                  <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
                    <SiGmail aria-hidden="true" className="shrink-0" size={16} color="#EA4335" />
                    {site.email}
                  </a>
                </Liquid>
                <CopyButton value={site.email} label={site.email} />
              </div>
            </div>

            <div>
              <h4 className={columnHeadingClass}>Social</h4>
              <ul className="flex flex-col items-start gap-3 text-sm">
                {socialLinks.map(({ label, href, icon }) => (
                  <li key={label}>
                    <Liquid>
                      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {icon}
                        <span>{label}</span>
                      </a>
                    </Liquid>
                  </li>
                ))}
                <li>
                  <HoverPreview
                    id="x-preview"
                    href={site.social.x}
                    description={`X: ${x.name} ${x.handle}, ${x.headline}`}
                    images={[x.banner, x.avatar]}
                    card={<XHeader profile={x} />}
                  >
                    <Liquid>
                      <a
                        href={site.social.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-describedby="x-preview"
                        className={linkClass}
                      >
                        <SiX aria-hidden="true" size={16} />
                        <span>X</span>
                      </a>
                    </Liquid>
                  </HoverPreview>
                </li>
              </ul>
            </div>

            <div>
              <h4 className={columnHeadingClass}>Resume</h4>
              <Button
                href={site.resume.pdfUrl}
                download={site.resume.pdfFileName}
                data-cue="success"
                icon={
                  // Dips like a file dropping into a tray.
                  <Download
                    aria-hidden="true"
                    size={16}
                    className="transition-transform duration-300 ease-jelly group-hover/button:translate-y-0.5 group-active/button:translate-y-1 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                }
                className="text-sm"
              >
                Download PDF
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-5 text-sm sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
          <MadeWith />
          <Button
            href="#home"
            variant="ghost"
            size="sm"
            className="items-center self-start pointer-coarse:min-h-11 sm:self-auto"
            icon={
              <ArrowUp
                aria-hidden="true"
                size={14}
                className="transition-transform duration-300 ease-jelly group-hover/button:-translate-y-0.5 group-active/button:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none"
              />
            }
          >
            Back to top
          </Button>
        </div>
      </Reveal>
    </footer>
  )
}
