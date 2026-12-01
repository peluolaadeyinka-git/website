import type { LucideIcon } from 'lucide-react'
import {
  BookOpen,
  CalendarClock,
  ClipboardList,
  Clock,
  FileText,
  Headset,
  ListChecks,
  Megaphone,
  MessagesSquare,
  Microscope,
  Package,
  ScrollText,
} from 'lucide-react'
export type ServicePackage = {
  name: string
  price: string
  /** Optional secondary rate, e.g. a weekly alternative to the monthly price. */
  altPrice?: string
  /** USD base rate used for non-Nigeria visitors. */
  usdPrice?: string
  /** Optional USD secondary rate corresponding to altPrice. */
  usdAltPrice?: string
  /** Shows a small badge on packages that include revenue sharing. */
  revenueSharing?: boolean
  delivery: string
  features: string[]
  /** Optional clarification shown below the feature list, e.g. exclusions. */
  note?: string
  featured?: boolean
}

export type ServiceComparison = {
  service: string
  basic: string
  midLevel: string
  premium: string
}

/**
 * A content block on the service detail page.
 * Provide `body` (paragraph), `items` (bullet list), and/or `comparison` (package table).
 * Leave all empty and the section shows a "details coming soon" placeholder.
 */
export type ServiceSection = {
  id: string
  title: string
  icon: LucideIcon
  body?: string
  items?: string[]
  /** Optional package comparison table rendered below the section content. */
  comparison?: ServiceComparison[]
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
  /** e.g. '₦35,000/month' — leave undefined until confirmed. */
  startingPrice?: string
  /** USD base rate used for non-Nigeria visitors. */
  startingUsdPrice?: string
  /** e.g. '3–5 days' — leave undefined until confirmed. */
  deliveryTime?: string
  sections: ServiceSection[]
  /** Optional heading override for the pricing section. */
  pricingTitle?: string
  /** Leave empty until pricing is confirmed. */
  packages: ServicePackage[]
  /** Optional note shown after the pricing section. */
  pricingNote?: string
  /** Sections rendered after pricing, e.g. terms and closing calls to action. */
  afterPricingSections?: ServiceSection[]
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
    icon: Megaphone,
    image: '/images/services/artist-management-service-card-1376x768.png',
    shortDescription:
      'Are you an upcoming or independent artist looking to grow your music career? I provide professional artist management and music support services to help you build your brand, distribute your music, reach new audiences and establish a professional presence in the music industry.',
    startingPrice: '₦35,000/month',
    startingUsdPrice: '$60/month',
    deliveryTime: 'Weekly or monthly support',
    overview: [
      'You Make the Music. I Handle the Business Behind It.',
      'Are you an upcoming or independent artist looking to grow your music career? I provide professional artist management and music support services to help you build your brand, distribute your music, reach new audiences and establish a professional presence in the music industry.',
    ],
    sections: [
      {
        id: 'services',
        title: 'My services include:',
        icon: ListChecks,
        items: [
          'Music distribution to major streaming platforms.',
          'Album artwork, promotional banners and graphic design.',
          'Artist social media setup and management.',
          'Music advertising and promotional campaigns.',
          'Music video distribution and promotion assistance.',
          'Playlist pitching and placement submissions.',
          'Lyrics submission and synchronisation.',
          'Artist Linktree and smart music link setup.',
          'Artist EPK creation and professional branding.',
          'General artist management and career development.',
        ],
        comparison: [
          { service: 'Music distribution', basic: '✓', midLevel: '✓', premium: '✓' },
          { service: 'Music release setup and scheduling', basic: '✓', midLevel: '✓', premium: '✓' },
          { service: 'Music upload and publishing assistance', basic: '✓', midLevel: '✓', premium: '✓' },
          { service: 'Artist social media account setup', basic: '✓', midLevel: '✓', premium: '✓' },
          { service: 'Basic release coordination and technical support', basic: '✓', midLevel: '✓', premium: '✓' },
          { service: 'Album and single artwork design', basic: '—', midLevel: '✓', premium: '✓' },
          { service: 'Promotional banners and graphics design', basic: '—', midLevel: '✓', premium: '✓' },
          { service: 'Social media management', basic: '—', midLevel: '✓', premium: '✓' },
          { service: 'Social media content planning and creation', basic: '—', midLevel: '✓', premium: '✓' },
          { service: 'Paid advertising management', basic: '—', midLevel: '✓', premium: '✓' },
          { service: 'Lyrics submission and synchronisation', basic: '—', midLevel: '✓', premium: '✓' },
          { service: 'Linktree / smart music links', basic: '—', midLevel: '✓', premium: '✓' },
          { service: 'Music release promotion and coordination', basic: '—', midLevel: '✓', premium: '✓' },
          { service: 'Playlist pitching and placement', basic: '—', midLevel: '—', premium: '✓' },
          { service: 'Full artist EPK creation', basic: '—', midLevel: '—', premium: '✓' },
          { service: 'Artist biography writing', basic: '—', midLevel: '—', premium: '✓' },
          { service: 'Spotify for Artists setup and profile management assistance', basic: '—', midLevel: '—', premium: '✓' },
          { service: 'YouTube and Vevo distribution assistance', basic: '—', midLevel: '—', premium: '✓' },
          { service: 'Music video promotion', basic: '—', midLevel: '—', premium: '✓' },
          { service: 'Artist branding and positioning', basic: '—', midLevel: '—', premium: '✓' },
          { service: 'Career strategy and professional guidance', basic: '—', midLevel: '—', premium: '✓' },
          { service: 'Business development and partnerships', basic: '—', midLevel: '—', premium: '✓' },
          { service: 'Collaborations and booking opportunities', basic: '—', midLevel: '—', premium: '✓' },
          { service: 'Career coordination and professional representation', basic: '—', midLevel: '—', premium: '✓' },
        ],
      },
    ],
    pricingTitle: 'MANAGEMENT PACKAGES & PRICING',
    packages: [
      {
        name: 'BASIC MANAGEMENT SUPPORT',
        price: '₦35,000/month',
        altPrice: '₦10,000/week',
        usdPrice: '$60/month',
        usdAltPrice: '$18/week',
        delivery: 'Monthly or weekly support',
        features: [
          'Music distribution and release setup.',
          'Artist social media account setup.',
          'Music upload and publishing assistance.',
          'Basic release coordination.',
        ],
        note: 'Artists provide their own artwork, photographs, banners and promotional materials. Design and active social media management are not included.',
      },
      {
        name: 'MID-LEVEL ARTIST MANAGEMENT',
        price: '₦85,000/month',
        altPrice: '₦24,000/week',
        usdPrice: '$160/month',
        usdAltPrice: '$45/week',
        revenueSharing: true,
        delivery: 'Monthly or weekly support',
        features: [
          'Everything in Basic.',
          'Album and single artwork design.',
          'Promotional banners and graphics.',
          'Social media management and content planning.',
          'Paid advertising campaign management.',
          'Lyrics submission and synchronisation.',
          'Linktree and smart music link setup.',
          'Music release promotion.',
        ],
      },
      {
        name: 'PREMIUM / FULL-SERVICE ARTIST MANAGEMENT',
        price: '₦150,000+/month',
        altPrice: '₦40,000/week',
        usdPrice: '$300/month',
        usdAltPrice: '$85/week',
        revenueSharing: true,
        delivery: 'Monthly or weekly support',
        features: [
          'Everything in Mid-Level.',
          'Full Artist EPK creation and professional biography writing.',
          'Spotify for Artists setup and profile optimisation.',
          'Playlist pitching and placement submissions.',
          'Music video distribution and promotion.',
          'YouTube and Vevo distribution assistance.',
          'Strategic career planning and professional guidance.',
          'Business development and partnership opportunities.',
          'Performance and booking opportunities.',
          'Comprehensive artist branding and career coordination.',
          'Ongoing management and strategic support.',
        ],
      },
    ],
    pricingNote:
      'Revenue Sharing: Mid-Level and Premium packages include an agreed revenue-sharing arrangement once the artist begins generating income from their music, subject to the management contract.',
    afterPricingSections: [
      {
        id: 'important-terms',
        title: 'IMPORTANT TERMS',
        icon: FileText,
        items: [
          'Advertising: Advertising budgets and promotional expenditure are the responsibility of the artist. Management fees cover my professional services, not advertising costs.',
          'Contract: A formal management agreement will be prepared and signed by both parties before work commences.',
          'Introductory Pricing: Current prices are discounted introductory rates and are subject to review as workload and service requirements increase.',
          'Third-Party Services: Playlist placements, platform approvals and promotional results are not guaranteed.',
        ],
      },
      {
        id: 'lets-build',
        title: "LET'S BUILD YOUR MUSIC CAREER!",
        icon: MessagesSquare,
        body: 'You focus on creating great music while I help handle the distribution, branding, promotion and business side of your career. Send me a message today to discuss your management package and get started!',
      },
    ],
    faqs: [
      {
        question: 'How often can I pay for management support?',
        answer:
          'Support is available at monthly and weekly rates: Basic at ₦35,000/month or ₦10,000/week, Mid-Level at ₦85,000/month or ₦24,000/week, and Premium at ₦150,000+/month or ₦40,000/week.',
      },
      {
        question: 'Are advertising costs included in the management fee?',
        answer:
          'No. Advertising budgets and promotional expenditure are the responsibility of the artist. Management fees cover my professional services, not advertising costs.',
      },
      {
        question: 'Is a management agreement required?',
        answer: 'Yes. A formal management agreement will be prepared and signed by both parties before work commences.',
      },
      {
        question: 'Are these prices fixed?',
        answer:
          'No. Current prices are discounted introductory rates and are subject to review as workload and service requirements increase.',
      },
      {
        question: 'Are playlist placements or promotional results guaranteed?',
        answer: 'No. Playlist placements, platform approvals and promotional results are not guaranteed.',
      },
    ],
  },
]

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug)
}
