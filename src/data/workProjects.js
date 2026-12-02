const workImg = (filename) => encodeURI(`/assets/work_images/${filename}`);

export const workProjects = [
  {
    slug: 'indiecode-hrms',
    title: 'Indiecode HRMS',
    category: 'Workforce Platform',
    status: 'Shipped',
    contextSummary:
      'Replaced scattered attendance sheets, leave emails, and manual payroll tracking with one unified internal workforce portal.',
    problem:
      'Growing teams often rely on disconnected spreadsheets for attendance, WhatsApp messages for leave approvals, and manual PDFs for payslips—creating payroll errors and zero visibility into who is out.',
    solution:
      'We engineered a centralized internal HR and operations workspace combining daily clock-ins, company-wide leave calendars, approval workflows, team directories, and internal announcements in a single fast interface.',
    features: [
      'Real-time clock-in / clock-out tracking with late and absence summaries',
      'Company-wide leave & holiday calendar with instant team availability',
      'Role-based approval queues for leave, expenses, and field visits',
      'Internal company forum, announcements, and downloadable payslips'
    ],
    challenges: [
      'Designing an information-dense dashboard that stays scannable in under 5 seconds for admins and employees alike',
      'Enforcing strict role-based access control between personal employee records and company-wide admin views'
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'REST APIs', 'RBAC Auth'],
    cover: workImg('Screenshot 2026-11-04 at 12.23.20\u202fpm copy.png'),
    screenshots: [
      {
        title: 'Main Operations Dashboard',
        caption: 'Attendance overview, team availability, calendar, approvals, and announcements in one view',
        src: workImg('Screenshot 2026-11-04 at 12.23.20\u202fpm copy.png')
      }
    ]
  },
  {
    slug: 'simplecrm',
    title: 'SimpleCRM',
    category: 'Sales & Analytics',
    status: 'Shipped',
    contextSummary:
      'Gave sales and marketing teams live visibility into ad spend, daily burn, and lead conversion stages without enterprise CRM bloat.',
    problem:
      'Small and mid-sized sales teams were paying for bloated CRMs they barely used, while still tracking Meta/Google ad spend and lead follow-ups in separate spreadsheets.',
    solution:
      'Built a fast, focused CRM pairing real-time campaign spend & runway analytics with a drag-friendly Kanban lead pipeline, CSV import/export, and integrated follow-up tools.',
    features: [
      'Live campaign spend breakdown, runway remaining, and daily burn metrics',
      '14-day / 30-day lead acquisition vs. ad spend trend charts',
      'Multi-stage Kanban pipeline (New Leads, Contacted, Call Not Received, Junk) with instant status updates',
      'Bulk CSV lead import/export and interest-tag filtering'
    ],
    challenges: [
      'Keeping large lead pipelines (hundreds of cards per stage) responsive with instant filtering',
      'Normalizing ad account spend telemetry alongside manual sales stage updates'
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Charting Engine', 'Meta Ads API'],
    cover: workImg('Screenshot 2026-12-01 at 11.15.53\u202fpm.png'),
    screenshots: [
      {
        title: 'Campaign Spend & Lead Analytics',
        caption: 'Budget runway gauge, campaign spend donut breakdown, and lead acquisition trends',
        src: workImg('Screenshot 2026-12-01 at 11.15.53\u202fpm.png')
      },
      {
        title: 'Kanban Leads Pipeline',
        caption: 'Stage-based lead board with search, interest tags, and CSV import/export',
        src: workImg('Screenshot 2026-12-01 at 11.25.12\u202fpm.png')
      }
    ]
  },
  {
    slug: 'lateron',
    title: 'LaterOn',
    category: 'Messaging Automation',
    status: 'Shipped',
    contextSummary:
      'Unified client follow-ups across WhatsApp, Email, Telegram, and scheduled reminders so no warm lead slips through the cracks.',
    problem:
      'Founders and sales reps lose deals simply because follow-ups happen across four different apps—WhatsApp, email, Telegram, and calendar—with no single history or reminder queue.',
    solution:
      'Created a multi-channel follow-up hub connecting WhatsApp QR pairing, email, Telegram, and meetings into one chronological history with scheduled outreach.',
    features: [
      'Multi-channel connections: WhatsApp, Email, Telegram, Instagram, and Meetings',
      'Unified chronological follow-up log with read status and timestamps',
      'Scheduled upcoming outreach queue and personal reminders'
    ],
    challenges: [
      'Maintaining reliable session state for WhatsApp QR/pairing alongside stateless email and webhook channels',
      'Presenting multi-channel message histories cleanly without overwhelming the operator'
    ],
    technologies: ['React', 'Node.js', 'WebSockets', 'WhatsApp Pairing', 'Job Queues'],
    cover: workImg('Screenshot 2026-12-01 at 11.12.06\u202fpm.png'),
    screenshots: [
      {
        title: 'Unified Follow-Up Workspace',
        caption: 'Channel connectors on the left with full scheduled and historical outreach log',
        src: workImg('Screenshot 2026-12-01 at 11.12.06\u202fpm.png')
      }
    ]
  },
  {
    slug: 'salado',
    title: 'SaladO Portal',
    category: 'Franchise SOPs & Training',
    status: 'Shipped',
    contextSummary:
      'Standardized kitchen prep across franchise outlets with bilingual English & Hindi video SOPs and searchable recipe guides.',
    problem:
      'Quick-service food franchises struggle with inconsistent food prep and slow staff onboarding when recipes live in printed binders or scattered WhatsApp videos.',
    solution:
      'Built a dedicated franchise training and SOP portal featuring categorized video modules, bilingual English/Hindi audio toggles, and step-by-step preparation documents.',
    features: [
      'Categorized recipe and prep library (Salads, Sandwiches, Pizza, Wraps)',
      'Custom training video player with one-click English / Hindi audio switching',
      'Searchable SOP documents and franchise admin management'
    ],
    challenges: [
      'Keeping video playback fast and intuitive for kitchen staff on tablets and kiosks',
      'Structuring bilingual content so staff can switch languages mid-lesson without losing place'
    ],
    technologies: ['React', 'Node.js', 'Cloud Video Storage', 'Search Indexing'],
    cover: workImg('Screenshot 2026-12-01 at 11.59.19\u202fpm.png'),
    screenshots: [
      {
        title: 'Bilingual Training Video Player',
        caption: 'Lesson playlist with English / Hindi audio switcher and step notes',
        src: workImg('Screenshot 2026-12-01 at 11.59.19\u202fpm.png')
      },
      {
        title: 'Franchise Recipe & SOP Library',
        caption: 'Categorized training modules and searchable kitchen documentation',
        src: workImg('Screenshot 2026-12-02 at 12.02.33\u202fam.png')
      }
    ]
  },
  {
    slug: 'hellabold',
    title: 'HellaBold',
    category: 'D2C E-commerce',
    status: 'Shipped',
    contextSummary:
      'Delivered a fast, custom D2C streetwear storefront with instant filtering, variant selection, and a persistent floating bag.',
    problem:
      'Generic storefront templates slowed down mobile browsing and made seasonal drop campaigns feel indistinguishable from every other apparel brand.',
    solution:
      'Engineered a bespoke storefront with instant category/price/size filtering, editorial product detail pages, and a persistent floating bag summary for frictionless checkout.',
    features: [
      'Instant client-side filtering by category, price slider, and apparel size',
      'High-conversion product pages with color/size swatches and care specs',
      'Persistent floating bag bar showing live item count and cart total',
      'Dedicated campaign hero banners for limited drops'
    ],
    challenges: [
      'Ensuring high-resolution apparel photography loads crisply without hurting Core Web Vitals',
      'Keeping cart state synchronized smoothly between catalog quick-add and product pages'
    ],
    technologies: ['React', 'Node.js', 'Payment Gateway', 'CDN Asset Optimization'],
    cover: workImg('Screenshot 2026-12-01 at 11.34.03\u202fpm.png'),
    screenshots: [
      {
        title: 'Filtered Catalog & Floating Bag',
        caption: 'Category, price, and size filters with persistent bottom cart bar',
        src: workImg('Screenshot 2026-12-01 at 11.34.03\u202fpm.png')
      },
      {
        title: 'Product Detail View',
        caption: 'Colorway and size selectors with expandable care & shipping tabs',
        src: workImg('Screenshot 2026-12-01 at 11.35.10\u202fpm.png')
      },
      {
        title: 'Seasonal Drop Campaign Hero',
        caption: 'Custom editorial banner integrated directly above the product grid',
        src: workImg('Screenshot 2026-12-01 at 11.35.39\u202fpm.png')
      }
    ]
  },
  {
    slug: 'gyanschool',
    title: 'GyanSchool',
    category: 'EdTech Platform',
    status: 'Shipped',
    contextSummary:
      'Built an AI-skills learning platform combining structured 28-day cohorts, mentorship tracks, and community collaboration.',
    problem:
      'Working professionals wanted practical, structured AI workflow training rather than fragmented YouTube playlists—with clear progression and mentorship.',
    solution:
      'Designed and built the GyanSchool web platform showcasing role-based AI tracks, progression modules, student reviews, and cohort onboarding.',
    features: [
      'Role-specific learning tracks (Marketing, Sales, Productivity, Teachers)',
      'Structured module progression with active/locked workflow states',
      'Community, mentorship, and cohort enrollment flows'
    ],
    challenges: [
      'Communicating a 9-track curriculum cleanly above the fold without overwhelming first-time visitors',
      'Balancing bold visual storytelling with fast mobile load times'
    ],
    technologies: ['React', 'Tailwind / Custom CSS', 'Node.js', 'Auth & Payments'],
    cover: workImg('Screenshot 2026-12-01 at 11.42.49\u202fpm.png'),
    screenshots: [
      {
        title: 'Hero & AI Skill Tracks',
        caption: 'Above-the-fold value proposition with 9 specialized AI tracks',
        src: workImg('Screenshot 2026-12-01 at 11.42.49\u202fpm.png')
      },
      {
        title: 'Learning Modules & Reviews',
        caption: 'Bento feature breakdown covering workflow progression, mentorship, and ratings',
        src: workImg('Screenshot 2026-12-01 at 11.42.56\u202fpm.png')
      }
    ]
  },
  {
    slug: 'raj-heritage',
    title: 'Raj Heritage',
    category: 'Hospitality & Booking',
    status: 'Shipped',
    contextSummary:
      'Crafted an editorial heritage-stays booking experience with instant destination discovery across historic Indian properties.',
    problem:
      'Boutique heritage properties needed a digital presence that matched the atmosphere of their physical estates while making destination search effortless.',
    solution:
      'Built a full-bleed atmospheric discovery interface with curated destination quick-filters (Orchha, Hampi, Mysore, Hyderabad) and partnership onboarding.',
    features: [
      'Full-bleed editorial hero with natural-language destination search bar',
      'One-click curated heritage destination chips',
      'Partner property onboarding and guest sign-in flows'
    ],
    challenges: [
      'Preserving crisp typography contrast over rich nocturnal architectural photography',
      'Optimizing large hero media for instant first-paint performance'
    ],
    technologies: ['React', 'Custom CSS', 'Search Filtering', 'Responsive Media'],
    cover: workImg('Screenshot 2026-12-01 at 11.14.37\u202fpm.png'),
    screenshots: [
      {
        title: 'Editorial Destination Search',
        caption: 'Full-screen heritage showcase with destination quick-select pills',
        src: workImg('Screenshot 2026-12-01 at 11.14.37\u202fpm.png')
      }
    ]
  },
  {
    slug: 'nutritrack',
    title: 'NutriTrack Mobile',
    category: 'iOS / Android App',
    status: 'Shipped',
    contextSummary:
      'Simplified daily calorie and macro logging with instant camera food recognition, barcode scanning, and nutrition label parsing.',
    problem:
      'Most nutrition apps fail because manually searching and weighing every ingredient takes too long, causing users to abandon tracking within a week.',
    solution:
      'Built a mobile-first nutrition companion pairing daily macro goals with a 3-mode camera scanner (Scan Food, Barcode, Food Label) for effortless meal logging.',
    features: [
      'Daily calorie burn and remaining Carbs / Protein / Fats macro cards',
      'Meal-by-meal breakdown (Breakfast, Lunch, Dinner) with instant macro totals',
      '3-mode AI Scanner: Plate recognition, Barcode lookup, and Nutrition Label OCR'
    ],
    challenges: [
      'Designing a one-handed mobile logging flow that completes in under 5 seconds',
      'Handling camera permissions, low-light flash toggles, and fallback barcode lookup gracefully'
    ],
    technologies: ['React Native', 'Vision / OCR API', 'Node.js', 'Offline Cache'],
    isPortrait: true,
    cover: workImg('Screenshot 2026-12-01 at 11.55.15\u202fpm.png'),
    screenshots: [
      {
        title: 'Daily Macro & Meal Tracker',
        caption: 'Weekly date strip, daily calorie burn, macro targets, and meal log',
        src: workImg('Screenshot 2026-12-01 at 11.55.15\u202fpm.png')
      },
      {
        title: 'AI Food & Barcode Scanner',
        caption: 'Camera viewfinder with Scan Food, Barcode, and Food Label modes',
        src: workImg('Screenshot 2026-12-01 at 11.55.40\u202fpm.png')
      }
    ]
  },
  {
    slug: 'railways-assistant',
    title: 'Railways Assistant',
    category: 'Travel & Voice Concept',
    status: 'Concept',
    contextSummary:
      'Design & UX concept exploring voice-assisted train route search and AR station navigation for high-volume rail travelers.',
    problem:
      'Legacy rail booking portals bury simple route searches under cluttered forms and offer little help to travelers navigating unfamiliar stations.',
    solution:
      'Created an experimental UI/UX concept pairing a clean From/To route bar with an always-available voice assistant ("Try saying: Mumbai to Delhi") and AR station navigation.',
    features: [
      'Voice-first route and station query bar with live listening prompt',
      'Streamlined From / To / Date route explorer',
      'Concept navigation for AR platform & station wayfinding'
    ],
    challenges: [
      'Exploring how voice prompts and traditional search inputs can coexist without visual clutter',
      'Designing high-contrast legibility over real-world station photography'
    ],
    technologies: ['React', 'Web Speech API (Prototype)', 'UI/UX Architecture'],
    cover: workImg('Screenshot 2026-12-01 at 11.49.15\u202fpm.png'),
    screenshots: [
      {
        title: 'Voice-Assisted Route Search Concept',
        caption: 'Experimental concept combining voice queries, route lookup, and AR navigation',
        src: workImg('Screenshot 2026-12-01 at 11.49.15\u202fpm.png')
      }
    ]
  },
  {
    slug: 'evaqure',
    title: 'Evaqure',
    category: 'Luxury Skincare E-commerce',
    status: 'Shipped',
    contextSummary:
      'Built an editorial D2C skincare storefront featuring category filtering, ingredient breakdowns, and instant quick-view shopping.',
    problem:
      'Clinical skincare brands often struggle to balance scientific ingredient transparency with a calm, luxury editorial shopping experience.',
    solution:
      'Engineered a custom storefront combining editorial brand storytelling, filterable formulation collections, detailed active-ingredient specs, and a quick-view add-to-bag modal.',
    features: [
      'Editorial hero and brand heritage storytelling',
      'Filterable Collections view by skincare category, price range, and favorites',
      'Detailed product pages with key actives, usage directions, and care guides',
      'Quick-view product modal for instant add-to-bag without leaving the catalog'
    ],
    challenges: [
      'Keeping rich editorial imagery and quick-view modals snappy across desktop and mobile',
      'Structuring multi-attribute product specs cleanly for first-time skincare buyers'
    ],
    technologies: ['React', 'Node.js', 'E-commerce Cart Engine', 'Responsive CSS'],
    cover: workImg('Screenshot 2026-12-02 at 12.34.05\u202fam.png'),
    screenshots: [
      {
        title: 'Editorial Storefront Hero',
        caption: 'Brand positioning and product showcase above the fold',
        src: workImg('Screenshot 2026-12-02 at 12.34.05\u202fam.png')
      },
      {
        title: 'The Collections Catalog',
        caption: 'Category filters, price range inputs, and product grid',
        src: workImg('Screenshot 2026-12-02 at 12.34.26\u202fam.png')
      },
      {
        title: 'Product Detail Page',
        caption: 'Active ingredients, usage directions, and quantity controls',
        src: workImg('Screenshot 2026-12-02 at 12.34.40\u202fam.png')
      },
      {
        title: 'Quick View Modal',
        caption: 'Instant product preview and add-to-bag overlay from the catalog',
        src: workImg('Screenshot 2026-12-02 at 12.34.56\u202fam.png')
      }
    ]
  }
];
