
## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

email-saas/
├── app/
├── components/
├── lib/
├── prisma/
├── public/
├── scripts/
├── styles/
├── types/
├── .env
├── middleware.ts
├── next.config.js
├── package.json
└── tsconfig.json









app/
├── (auth)/
│   ├── login/
│   │   └── page.tsx
│   ├── register/
│   │   └── page.tsx
│   └── forgot-password/
│       └── page.tsx
│
├── (marketing)/
│   ├── page.tsx            # Landing page
│   ├── pricing/
│   │   └── page.tsx
│   ├── features/
│   │   └── page.tsx
│   └── blog/
│       └── page.tsx
│
├── (dashboard)/
│   ├── layout.tsx          # Sidebar + topbar
│   ├── dashboard/
│   │   └── page.tsx
│   │
│   ├── campaigns/
│   │   ├── page.tsx        # List campaigns
│   │   ├── new/
│   │   │   └── page.tsx
│   │   └── [id]/
│   │       ├── page.tsx    # Campaign details
│   │       └── edit/
│   │           └── page.tsx
│   │
│   ├── contacts/
│   │   └── page.tsx
│   │
│   ├── lists/
│   │   └── page.tsx
│   │
│   ├── templates/
│   │   └── page.tsx
│   │
│   ├── analytics/
│   │   └── page.tsx
│   │
│   ├── billing/
│   │   └── page.tsx
│   │
│   └── settings/
│       └── page.tsx
│
├── api/
│   ├── auth/
│   │   └── [...nextauth]/
│   │       └── route.ts
│   │
│   ├── campaigns/
│   │   ├── route.ts        # POST, GET
│   │   └── [id]/
│   │       └── route.ts    # GET, PUT, DELETE
│   │
│   ├── contacts/
│   │   └── route.ts
│   │
│   ├── lists/
│   │   └── route.ts
│   │
│   ├── send/
│   │   └── route.ts        # Send campaign emails
│   │
│   ├── webhooks/
│   │   ├── stripe/
│   │   │   └── route.ts
│   │   └── email/
│   │       └── route.ts    # Open / click tracking
│   │
│   └── upload/
│       └── route.ts
│
├── layout.tsx              # Root layout
├── globals.css
└── page.tsx                # Home (optional)







components/
├── ui/                     # shadcn/ui
│   ├── button.tsx
│   ├── input.tsx
│   ├── modal.tsx
│   └── dropdown.tsx
│
├── layout/
│   ├── sidebar.tsx
│   ├── topbar.tsx
│   └── footer.tsx
│
├── campaigns/
│   ├── campaign-card.tsx
│   ├── campaign-form.tsx
│   └── campaign-editor.tsx
│
├── contacts/
│   └── contact-table.tsx
│
├── analytics/
│   └── stats-cards.tsx
│
└── common/
    ├── empty-state.tsx
    ├── loading.tsx
    └── error.tsx







lib/
├── auth.ts                 # Auth config
├── prisma.ts               # Prisma client
├── stripe.ts               # Stripe setup
├── email.ts                # Send email logic
├── queue.ts                # Background jobs
├── tracking.ts             # Open / click tracking
├── permissions.ts          # Plan & limits logic
├── validators/
│   ├── campaign.ts
│   ├── contact.ts
│   └── user.ts
└── utils.ts



prisma/
├── schema.prisma
└── migrations/



public/
├── logo.svg
├── email/
│   └── default-template.html
└── images/




scripts/
├── seed.ts
├── cleanup.ts
└── cron.ts



styles/
└── editor.css              # Email editor styles


types/
├── campaign.ts
├── contact.ts
└── analytics.ts



Next.js 14
Tailwind CSS
shadcn/ui
TanStack Table
Recharts or Tremor
TipTap
Lucide Icons

User
- id
- email
- password
- plan
- createdAt

Campaign
- id
- userId
- subject
- content
- status
- scheduledAt

Contact
- id
- email
- name
- userId

List
- id
- name
- userId

CampaignRecipient
- campaignId
- contactId
- openedAt
- clickedAt


/dashboard

/campaigns

/campaigns/new

/contacts

/lists

/templates

/analytics

/settings

/billing

npm install openai
npx shadcn@latest add dialog button textarea select



npm install @tanstack/react-table papaparse
npx shadcn@latest add table button dialog input



model Campaign {
  id          String   @id @default(cuid())
  name        String
  subject     String
  html        String
  status      String
  scheduledAt DateTime?
  createdAt   DateTime @default(now())

  events CampaignEvent[]
}

model CampaignEvent {
  id         String   @id @default(cuid())
  campaignId String
  type       EventType
  createdAt  DateTime @default(now())

  campaign Campaign @relation(fields: [campaignId], references: [id])
}

enum EventType {
  OPEN
  CLICK
}

npx prisma migrate dev


model User {
  id               String  @id @default(cuid())
  email            String  @unique
  stripeCustomerId String?
  plan             Plan    @default(FREE)

  aiCreditsUsed    Int     @default(0)
  createdAt        DateTime @default(now())
}

enum Plan {
  FREE
  PRO
  BUSINESS
}
