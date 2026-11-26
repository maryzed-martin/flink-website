import { UserPlusIcon, MegaphoneIcon, HandshakeIcon, RocketIcon, ChartLineIcon, MonitorIcon } from './icons.js'

// Every price, limit and feature on the pricing page lives here, so changes happen in one place.
// All figures are a proposal and still need sign-off from the team.
export const CURRENCY = '€'
export const MIN_PAID_SEATS = 3
export const YEARLY_SAVING = '18%'

export const PLANS = [
  {
    id: 'free', name: 'Free', tag: 'For trying Flink with one colleague',
    price: { yearly: 0, monthly: 0 }, cta: 'Start free',
    lead: 'Free forever',
    features: ['Up to 2 users', '2 boards', 'Dashboard and calendar', 'Meetings and leave requests', 'Game of the week'],
  },
  {
    id: 'basic', name: 'Basic', tag: 'For a small team getting organised',
    price: { yearly: 6, monthly: 7 }, cta: 'Try Basic',
    lead: 'Everything in Free, plus',
    features: ['Unlimited boards', 'People, invites and roles', 'Leave approvals', 'Room booking and Find me a room', 'Company drive'],
  },
  {
    id: 'standard', name: 'Standard', tag: 'For the whole office', recommended: true,
    price: { yearly: 9, monthly: 11 }, cta: 'Try Standard',
    lead: 'Everything in Basic, plus',
    features: ['Check-in and automatic room release', 'Late notices and meeting extensions', 'Overtime and timesheets', 'Purchase requests', 'Customisable dashboards'],
  },
  {
    id: 'pro', name: 'Pro', tag: 'For HR, contracts and more than one company',
    price: { yearly: 14, monthly: 17 }, cta: 'Try Pro',
    lead: 'Everything in Standard, plus',
    features: ['Contracts and onboarding', 'Custom roles and the permission matrix', 'More than one company', 'Activity log', 'Rules for the director’s office'],
  },
]

export const ENTERPRISE = {
  name: 'Enterprise', tag: 'For groups of more than 200 people',
  features: ['Everything in Pro', 'Setup and migration done with you', 'Your own approval limits', 'Training for your admins', 'A named contact at Flink'],
  cta: 'Talk to us',
}

// Planned modules, not priced yet. Shown as "Planned" on the pricing page.
export const ADDONS = [
  { Icon: MegaphoneIcon, tag: 'Planned', title: 'Announcements', text: 'Company news, policy updates and read confirmations, targeted to a company, a team or everyone.' },
  { Icon: HandshakeIcon, tag: 'Planned', title: 'Recognition', text: 'Public thanks between colleagues, with badges for milestones such as work anniversaries.' },
  { Icon: RocketIcon, tag: 'Planned', title: 'Onboarding journeys', text: 'A guided first 30 days for every new hire, with tasks for HR, IT and the team lead.' },
  { Icon: ChartLineIcon, tag: 'Planned', title: 'Surveys', text: 'Engagement surveys and short pulse checks, with anonymous answers and results by team.' },
  { Icon: UserPlusIcon, tag: 'Planned', title: 'Visitors', text: 'Guests register at reception, their host is notified and the visitor log stays up to date.' },
  { Icon: MonitorIcon, tag: 'Planned', title: 'Office screens', text: 'Room availability, announcements and the weekly leaderboard on screens around the office.' },
]

// true = included, false = not included, string = included with this limit.
export const COMPARE = [
  {
    group: 'Your day', rows: [
      ['Users', ['Up to 2', 'From 3', 'From 3', 'From 3', 'Custom']],
      ['Boards', ['2', 'Unlimited', 'Unlimited', 'Unlimited', 'Unlimited']],
      ['Dashboard built for each role', [true, true, true, true, true]],
      ['Customise your own dashboard', [false, false, true, true, true]],
      ['Calendar and meetings', [true, true, true, true, true]],
      ['Leave requests', [true, true, true, true, true]],
      ['Leave approvals', [false, true, true, true, true]],
    ],
  },
  {
    group: 'Rooms', rows: [
      ['Book a room', [false, true, true, true, true]],
      ['Find me a room', [false, true, true, true, true]],
      ['Arrival check and automatic release', [false, false, true, true, true]],
      ['Late notices and meeting extensions', [false, false, true, true, true]],
      ['Rules for the director’s office', [false, false, false, true, true]],
    ],
  },
  {
    group: 'People and HR', rows: [
      ['People directory', [true, true, true, true, true]],
      ['Invites and import from a file', [false, true, true, true, true]],
      ['Overtime and timesheets', [false, false, true, true, true]],
      ['Contracts and onboarding', [false, false, false, true, true]],
      ['Custom roles and permissions', [false, false, false, true, true]],
    ],
  },
  {
    group: 'Company', rows: [
      ['Company drive', ['1 GB', '5 GB per user', '10 GB per user', '25 GB per user', 'Custom']],
      ['Purchase requests', [false, false, true, true, true]],
      ['Integrations (Slack, Google Calendar, Jantar and more)', [false, false, true, true, true]],
      ['More than one company', [false, false, false, true, true]],
      ['Activity log', [false, false, false, true, true]],
    ],
  },
  {
    group: 'Fun zone', rows: [
      ['Game of the week', [true, true, true, true, true]],
      ['Weekly board', [true, true, true, true, true]],
    ],
  },
  {
    group: 'Support', rows: [
      ['Help centre', [true, true, true, true, true]],
      ['Email support', [false, true, true, true, true]],
      ['Priority support', [false, false, false, true, true]],
      ['A named contact', [false, false, false, false, true]],
    ],
  },
]

export const FAQ = [
  ['Is Free really free?', 'Yes. Two users and two boards, with no time limit and no credit card. When a third person joins, choose a paid plan.'],
  ['Who counts as a user?', 'Every person who signs in to Flink. Paid plans start at three users, and you can add more at any time.'],
  ['What is the difference between annual and monthly billing?', `Annual billing is charged once a year and costs ${YEARLY_SAVING} less per user. Monthly billing can be cancelled at the end of any month.`],
  ['Can we change plans later?', 'Yes. Moving up takes effect straight away. Moving down applies from your next billing period, and nothing you created is deleted.'],
  ['Which plan do we need for contracts?', 'Contracts and onboarding are in Pro. Contracts are still signed on paper: Legal prepares them in Flink, the CEO marks them ready to sign, and Legal uploads the signed copy.'],
  ['Do prices include VAT?', 'No. Prices are shown without VAT, which is added based on where your company is registered.'],
]
