import { z } from 'zod'

export const localizedSchema = z.object({
  en: z.string().min(1),
  ta: z.string().min(1),
})

export const localizedPendingTaSchema = z.object({
  en: z.string().min(1),
  ta: z.string().min(1).nullable(),
})

const seoPageSchema = z.object({
  title: localizedSchema,
  description: localizedSchema,
})

const daySchema = z.object({
  day: z.number().int().positive(),
  topic: localizedSchema,
})

const subcourseSchema = z.object({
  slug: z.string().min(1),
  name: localizedSchema,
})

const courseSchema = z.object({
  slug: z.string().min(1),
  number: z.number().int().positive(),
  name: localizedSchema,
  stage: z.enum(['I', 'II']),
  durationWeeks: z.number().int().positive(),
  daysCount: z.number().int().positive(),
  hours: z.number().int().positive(),
  description: localizedSchema,
  audience: localizedSchema.nullable(),
  outcomes: z.array(localizedSchema),
  technologies: z.array(z.string()),
  flagship: localizedSchema.nullable(),
  language: localizedSchema.nullable(),
  subcourses: z.array(subcourseSchema),
  days: z.array(daySchema),
  notes: z.array(localizedSchema),
})

const projectSchema = z.object({
  slug: z.string().min(1),
  name: localizedSchema,
  summary: localizedSchema,
  role: localizedSchema,
  status: z.enum(['Idea', 'Planning', 'In Development', 'Testing', 'Published', 'On Hold', 'Archived']),
  contributors: z.array(z.string()),
  coverSrc: z.string().nullable(),
})

const storyChapterSchema = z.object({
  id: z.string().min(1),
  heading: localizedPendingTaSchema,
  body: z.array(z.string().min(1)).min(1),
})

const storySchema = z.object({
  slug: z.string().min(1),
  id: z.string().min(1),
  type: z.string().min(1),
  status: z.enum(['approved', 'pending', 'draft']),
  featured: z.boolean().optional(),
  consent: z.literal(true),
  title: localizedPendingTaSchema,
  label: localizedPendingTaSchema,
  name: z.string().min(1),
  role: z.string().min(1),
  teaser: localizedPendingTaSchema,
  photo: z.string().nullable(),
  pullQuote: z.object({
    text: localizedPendingTaSchema,
    attribution: localizedPendingTaSchema,
  }),
  chapters: z.array(storyChapterSchema).min(1),
})

const gameSchema = z.object({
  slug: z.string().min(1),
  title: localizedSchema,
  description: localizedSchema,
  author: z.string().min(1),
  originalPath: z.string().min(1),
  featured: z.boolean().optional(),
  thumbnailSrc: z.string().nullable().optional(),
})

const legalSectionSchema = z.object({
  heading: localizedSchema,
  body: localizedSchema,
})

export const siteContentSchema = z.object({
  brand: z.object({
    name: z.string().min(1),
    tagline: localizedSchema,
    secondary: localizedSchema,
    positioning: localizedSchema,
    mission: localizedSchema,
    vision: localizedSchema,
    audience: localizedSchema,
    logoSrc: z.string().min(1),
    logoAlt: localizedSchema,
  }),
  nav: z.object({
    skip: localizedSchema,
    menu: localizedSchema,
    close: localizedSchema,
    items: z
      .array(
        z.object({
          id: z.string(),
          path: z.string(),
          label: localizedSchema,
        })
      )
      .length(6),
  }),
  theme: z.object({
    toLight: localizedSchema,
    toDark: localizedSchema,
  }),
  footer: z.object({
    explore: localizedSchema,
    connect: localizedSchema,
    rights: localizedSchema,
    privacy: localizedSchema,
    terms: localizedSchema,
  }),
  seo: z.object({
    siteUrl: z.string().url(),
    hi: seoPageSchema,
    curriculum: seoPageSchema,
    projects: seoPageSchema,
    stories: seoPageSchema,
    games: seoPageSchema,
    knock: seoPageSchema,
    privacy: seoPageSchema,
    terms: seoPageSchema,
    notFound: seoPageSchema,
  }),
  contact: z.object({
    founder: localizedSchema,
    whatsappLabel: localizedSchema,
    whatsappPrinted: z.string(),
    whatsappHref: z.string().url(),
    phoneLabel: localizedSchema,
    phonePrinted: z.string(),
    phoneHref: z.string(),
    emailLabel: localizedSchema,
    email: z.string().email(),
    emailHref: z.string(),
    websiteLabel: localizedSchema,
    website: z.string().url(),
    addressLabel: localizedSchema,
    address: localizedSchema,
    gpsLabel: localizedSchema,
    gps: z.string(),
    mapsHref: z.string().url(),
    mapsLabel: localizedSchema,
  }),
  socials: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      url: z.string().url().nullable(),
    })
  ),
  hi: z.object({
    pending: z.boolean(),
    pendingNote: localizedSchema,
    beats: z.array(
      z.object({
        kicker: localizedSchema,
        title: localizedSchema,
        body: localizedSchema,
      })
    ),
    replay: localizedSchema,
    share: localizedSchema,
    shareSubject: localizedSchema,
    shareBody: localizedSchema,
    exploreCurriculum: localizedSchema,
  }),
  curriculum: z.object({
    kicker: localizedSchema,
    title: localizedSchema,
    body: localizedSchema,
    stage: localizedSchema,
    duration: localizedSchema,
    days: localizedSchema,
    hours: localizedSchema,
    audience: localizedSchema,
    outcomes: localizedSchema,
    tech: localizedSchema,
    flagship: localizedSchema,
    language: localizedSchema,
    subcourses: localizedSchema,
    dailyTopics: localizedSchema,
    dayLabel: localizedSchema,
    back: localizedSchema,
    standalone: localizedSchema,
    missingDayNote: localizedSchema,
    weeks: localizedSchema,
    courses: z.array(courseSchema).length(6),
  }),
  projects: z.object({
    kicker: localizedSchema,
    title: localizedSchema,
    emptyTitle: localizedSchema,
    emptyBody: localizedSchema,
    items: z.array(projectSchema),
  }),
  stories: z.object({
    kicker: localizedSchema,
    title: localizedSchema,
    emptyTitle: localizedSchema,
    emptyBody: localizedSchema,
    featured: localizedSchema,
    readStory: localizedSchema,
    featuredId: z.string().min(1).nullable(),
    detail: z.object({
      backToStories: localizedSchema,
      jumpToChapter: localizedSchema,
      startCurriculum: localizedSchema,
      knockToConnect: localizedSchema,
    }),
    items: z.array(storySchema),
  }),
  games: z.object({
    kicker: localizedSchema,
    title: localizedSchema,
    principle: localizedSchema,
    emptyTitle: localizedSchema,
    emptyBody: localizedSchema,
    submissionsNote: localizedSchema,
    play: localizedSchema,
    customise: localizedSchema,
    exploreCode: localizedSchema,
    editor: localizedSchema,
    download: localizedSchema,
    original: localizedSchema,
    modified: localizedSchema,
    reset: localizedSchema,
    author: localizedSchema,
    featured: localizedSchema,
    preview: localizedSchema,
    diff: localizedSchema,
    added: localizedSchema,
    removed: localizedSchema,
    avatar: localizedSchema,
    theme: localizedSchema,
    background: localizedSchema,
    items: z.array(gameSchema),
  }),
  knock: z.object({
    kicker: localizedSchema,
    title: localizedSchema,
    body: localizedSchema,
    pathsTitle: localizedSchema,
    paths: z.array(localizedSchema),
  }),
  legal: z.object({
    reviewBanner: localizedSchema,
    privacy: z.object({
      title: localizedSchema,
      updated: localizedSchema,
      sections: z.array(legalSectionSchema),
    }),
    terms: z.object({
      title: localizedSchema,
      updated: localizedSchema,
      sections: z.array(legalSectionSchema),
    }),
  }),
  notFound: z.object({
    title: localizedSchema,
    body: localizedSchema,
    home: localizedSchema,
  }),
})

export type SiteContent = z.infer<typeof siteContentSchema>
export type Localized = z.infer<typeof localizedSchema>
export type Course = SiteContent['curriculum']['courses'][number]
export type Game = SiteContent['games']['items'][number]
