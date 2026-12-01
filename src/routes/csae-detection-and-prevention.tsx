import { createFileRoute } from '@tanstack/react-router'
import { Section } from '#/components/section'
import { CONTACT_EMAIL, pageHead } from '#/lib/site'

const TITLE = 'Child safety: CSAE detection and prevention'
const INTRO =
  'theWell works with Checkstep, a unified Trust & Safety platform, to detect and prevent child sexual abuse and exploitation (CSAE) material from appearing on our social platform. Here is how it works.'

const SECTIONS: Array<{ title: string; points: Array<{ label: string; body: string }> }> = [
  {
    title: 'CSAE detection on theWell: sub-second and cross-format',
    points: [
      {
        label: 'Classifier orchestration',
        body: 'Checkstep brings all moderation workflows into one place: automated classification, human review queues, analytics, and policy management. This keeps enforcement consistent across text, image, audio, and video.',
      },
      {
        label: 'AI marketplace',
        body: 'Checkstep’s modular AI marketplace brings together leading third-party providers. We can pick the best model for each content type and harm category, such as hate speech, self-harm, and CSAE.',
      },
      {
        label: 'Customizable workflows',
        body: 'Checkstep supports custom review queues with priority rules, escalation paths, and access controls. Automated actions (webhooks, takedowns) and human escalation make sure nothing slips through undetected.',
      },
    ],
  },
  {
    title: 'Fast, secure integration',
    points: [
      {
        label: 'RESTful API',
        body: 'theWell sends user-generated content to Checkstep’s synchronous API for moderation and receives decisions within hundreds of milliseconds. This speed matters in a live social space.',
      },
      {
        label: 'Ephemeral delegated access',
        body: 'To limit data exposure, Checkstep processes only metadata pointers. Raw images and videos stay in theWell’s storage and are pulled for analysis on demand.',
      },
      {
        label: 'Scalable infrastructure',
        body: 'Behind the API, Checkstep runs on an AWS backend with a Kafka-driven pipeline that scales automatically to handle theWell’s peak traffic. This keeps response times consistent.',
      },
    ],
  },
  {
    title: 'AI selection: tailored CSAE detection',
    points: [
      {
        label: 'Multiple AI providers',
        body: 'Checkstep combines specialized vendors, including AWS Rekognition, Unitary, SightEngine, and OpenAI Moderation. This maximizes coverage and accuracy across violence, abuse, and CSAE content.',
      },
      {
        label: 'Continuous benchmarking',
        body: 'Model performance (precision, recall, latency) is monitored and benchmarked. Providers are swapped dynamically to keep detection quality high.',
      },
    ],
  },
  {
    title: 'CSAE-focused solution: Project Arachnid integration',
    points: [
      {
        label: 'Project Arachnid',
        body: 'Checkstep integrates with Project Arachnid’s image matching system, an initiative of the Canadian Centre for Child Protection. It detects previously reported CSAE by comparing uploaded images against a global hash database.',
      },
      {
        label: 'Automated takedown workflows',
        body: 'When there is a match, Checkstep triggers an immediate takedown and flags the content for human review and law enforcement reporting.',
      },
      {
        label: 'Hash list updates',
        body: 'Hash databases are refreshed daily, so theWell benefits from the latest reported CSAE signatures.',
      },
    ],
  },
  {
    title: 'NCMEC: streamlined reporting',
    points: [
      {
        label: 'NCMEC integration',
        body: 'Checkstep supports direct integration with the National Center for Missing & Exploited Children (NCMEC) CyberTipline. When suspected CSAE is detected, incidents can be packaged and submitted automatically in NCMEC’s required format.',
      },
      {
        label: 'Audit trails and compliance',
        body: 'All CSAE detection events and NCMEC submissions are logged in immutable audit trails. This supports regulatory compliance and internal reviews.',
      },
    ],
  },
]

export const Route = createFileRoute('/csae-detection-and-prevention')({
  head: () =>
    pageHead({
      title: `${TITLE} | theWell`,
      description: 'How theWell and Checkstep detect, remove, and report child sexual abuse and exploitation (CSAE) content.',
      path: '/csae-detection-and-prevention',
    }),
  component: ChildSafetyPage,
})

function ChildSafetyPage() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-10 sm:px-8 lg:pt-16">
          <h1 className="max-w-3xl font-serif text-display-sm text-ink sm:text-display">{TITLE}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-ink-soft">{INTRO}</p>
        </div>
      </section>
      <Section>
        <ol className="space-y-14">
          {SECTIONS.map((section, i) => (
            <li key={section.title} className="grid gap-4 lg:grid-cols-12 lg:gap-8">
              <h2 className="font-serif text-heading text-ink lg:col-span-4">
                <span className="tabular-nums">{i + 1}.</span> {section.title}
              </h2>
              <ul className="space-y-5 lg:col-span-7 lg:col-start-6">
                {section.points.map((point) => (
                  <li key={point.label} className="text-lg leading-8 text-ink-soft">
                    <strong className="font-semibold text-ink">{point.label}.</strong> {point.body}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>
      <Section>
        <h2 className="font-serif text-heading text-ink">Summary</h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
          Through our partnership with Checkstep, theWell is protected from CSAE material by multiple AI solutions. They
          work together to detect, remove, and report violent and harmful content, including CSAE.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
          To report a concern, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand-deep underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </Section>
    </>
  )
}
