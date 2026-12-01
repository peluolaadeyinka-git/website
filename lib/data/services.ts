import type { LucideIcon } from 'lucide-react'
import {
  BookOpen,
  CalendarClock,
  ClipboardList,
  Clock,
  FileText,
  Headset,
  ListChecks,
  MessagesSquare,
  Microscope,
  Package,
  ScrollText,
} from 'lucide-react'

export type ServicePackage = {
  name: string
  price: string
  delivery: string
  features: string[]
  featured?: boolean
}

/**
 * A content block on the service detail page.
 * Provide `body` (paragraph) and/or `items` (bullet list).
 * Leave both empty and the section shows a "details coming soon" placeholder.
 */
export type ServiceSection = {
  id: string
  title: string
  icon: LucideIcon
  body?: string
  items?: string[]
}

export type Service = {
  slug: string
  title: string
  /** Label used in the contact form's "Service of interest" dropdown. */
  inquiryLabel: string
  category: string
  icon: LucideIcon
  image: string
  shortDescription: string
  /** Service overview paragraphs. */
  overview: string[]
  /** e.g. '$50' — leave undefined until confirmed. */
  startingPrice?: string
  /** e.g. '3–5 days' — leave undefined until confirmed. */
  deliveryTime?: string
  sections: ServiceSection[]
  /** Leave empty until pricing is confirmed. */
  packages: ServicePackage[]
  /** Leave empty until FAQs are written. */
  faqs: { question: string; answer: string }[]
}

/**
 * Add, remove, or edit gigs here. Each entry automatically gets
 * a card in "My Services", an option in the contact form, and
 * its own page at /services/[slug].
 */
export const services: Service[] = [
  {
    slug: 'history-international-relations-essay-writing',
    title: 'Professional Essay Writing on History and International Relations',
    inquiryLabel: 'History and International Relations Essay Writing',
    category: 'Writing and Research',
    icon: ScrollText,
    image: '/images/services/history-international-relations-essay.png',
    shortDescription:
      'Get a well-researched, clearly structured, and professionally written essay on history, international relations, and related subjects.',
    overview: [
      'Being a professional research writer, I can help you write or rewrite your HISTORY AND INTERNATIONAL RELATIONSHIP RESEARCH with ZERO PLAGIARISM.',
      'I am a professional freelance writer with lots of experience, and I have worked with clients across every primary vertical service.',
      'Successful writing needs to be well researched, structured, and formatted. Researching involves reading, and understanding the source materials and writing great content based on the sources. The structuring aspect involves organizing the introduction, body, and conclusion. Formatting involves following the rules of the writing style (Mla, Apa, etc.) one had chosen for the essay. All these makes my writing successful.',
    ],
    sections: [
      {
        id: 'topics',
        title: 'Topics covered',
        icon: BookOpen,
        items: [
          'History of any type.',
          'International relation',
          'Any Research.',
        ],
      },
      {
        id: 'approach',
        title: 'Research and writing approach',
        icon: Microscope,
        body: 'I will search out the sources and information from the internet, read and understand them well, then write in my own words. I can also make use any source you give me.',
      },
      {
        id: 'receives',
        title: 'What you receive',
        icon: Package,
        items: [
          'Plagiarism Free Research.',
          'Well researched and unique content.',
          'Quick response and delivery time.',
        ],
      },
      {
        id: 'requirements',
        title: 'Project requirements',
        icon: FileText,
        body: 'Kindly send the topic for the essay and the requirements to follow. You can also send me a file containing the prompt or requirements via email or Whatsapp',
      },
      {
        id: 'timeframe',
        title: 'Delivery timeframe',
        icon: Clock,
        body: 'Turnaround time is 2 to 7 days for essays ranging from 300 to 3,000 words.',
      },
    ],
    packages: [],
    faqs: [],
  },
  {
    slug: 'expert-customer-service-representative',
    title: 'Expert Customer Service Representative',
    inquiryLabel: 'Customer Service Representative',
    category: 'Customer Support',
    icon: Headset,
    image: '/images/services/customer-support.png',
    shortDescription:
      'Get reliable and professional customer support services focused on effective communication, customer satisfaction, and positive customer experiences.',
    overview: [
      'Get reliable and professional customer support services focused on effective communication, customer satisfaction, and positive customer experiences.',
      'I represent your business with professionalism, patience, and responsiveness — helping your customers feel heard and supported.',
    ],
    sections: [
      { id: 'responsibilities', title: 'Customer support responsibilities', icon: ClipboardList },
      { id: 'channels', title: 'Communication channels supported', icon: MessagesSquare },
      { id: 'deliverables', title: 'Tasks and deliverables', icon: ListChecks },
      { id: 'arrangements', title: 'Working arrangements', icon: CalendarClock },
    ],
    packages: [],
    faqs: [],
  },
  {
    slug: 'artist-management-music-promotion-services',
    title: 'ARTIST MANAGEMENT & MUSIC PROMOTION SERVICES',
    inquiryLabel: 'Artist Management & Music Promotion Services',
    category: 'Digital Marketing and Promotion',
    icon: MessagesSquare,
    image: '/images/services/digital-marketing-strategy.png',
    shortDescription:
      'Practical artist management and music promotion support to help musicians and creators present their work professionally, reach the right audience, and stay organised across digital channels.',
    overview: [
      'I help artists and music creators manage the work around their music while promoting their releases to relevant online audiences. This includes coordinating release tasks, organising promotional content, and supporting communication across digital and streaming platforms.',
      'Every artist and release is different. I take time to understand your goals, audience, and available materials, then put together a practical approach that fits your schedule and budget.',
    ],
    sections: [
      {
        id: 'artist-management',
        title: 'Artist management support',
        icon: CalendarClock,
        items: [
          'Plan and coordinate release tasks and deadlines.',
          'Keep track of promotional activities and follow-ups.',
          'Support clear communication with collaborators and stakeholders.',
          'Organise artist information, press materials, and release details.',
        ],
      },
      {
        id: 'promotion-channels',
        title: 'Music promotion channels',
        icon: MessagesSquare,
        items: [
          'Social media content planning and posting support.',
          'Artist profile and release page updates.',
          'Outreach to relevant blogs, playlists, and online music communities.',
          'Basic performance tracking and reporting.',
        ],
      },
      {
        id: 'deliverables',
        title: 'What you receive',
        icon: Package,
        items: [
          'A clear promotional plan for your release or artist profile.',
          'Ready-to-use captions, announcements, and promotional copy.',
          'A shared schedule of tasks and follow-ups.',
          'Summary updates so you can see what has been done.',
        ],
      },
      {
        id: 'requirements',
        title: 'Information to share',
        icon: FileText,
        body: 'Share your artist name, genre, release links, target audience, preferred platforms, and any deadlines. If you already have artwork, press information, or a content calendar, send those too.',
      },
      {
        id: 'timeframe',
        title: 'Delivery timeframe',
        icon: Clock,
        body: 'Timelines depend on the scope of work and release schedule. Share your deadline and I’ll confirm a practical delivery plan before starting.',
      },
    ],
    packages: [],
    faqs: [
      {
        question: 'What kind of artists do you work with?',
        answer:
          'I support independent artists, singers, rappers, producers, and other music creators who need help staying organised and promoting their work online.',
      },
      {
        question: 'Do you guarantee streams or playlist placements?',
        answer:
          'No. I focus on practical promotional work and visibility support. Results depend on the music, the audience, and activity across the platforms involved.',
      },
      {
        question: 'Can you help with both management and promotion?',
        answer:
          'Yes. Support can focus on one area or combine release coordination, day-to-day organisation, and promotion.',
      },
      {
        question: 'What do you need to get started?',
        answer:
          'Send your artist name, genre, links to your music and profiles, release dates, target audience, and any materials you already have.',
      },
    ],
  },
]

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug)
}
