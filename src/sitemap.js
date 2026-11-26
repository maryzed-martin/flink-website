import {
  HouseIcon, CalendarBlankIcon, DoorIcon, KanbanIcon, UsersIcon, ClockIcon, FileTextIcon, ShoppingCartIcon,
  TreeStructureIcon, SignatureIcon, GameControllerIcon, ListChecksIcon, CalendarCheckIcon, GearIcon, ShieldCheckIcon,
  PlugsIcon, DeviceMobileIcon, BellIcon, KeyIcon, BookOpenIcon, NewspaperIcon, QuestionIcon, SparkleIcon,
  ArticleIcon, NotebookIcon, HeartIcon, HandshakeIcon, EnvelopeIcon, MegaphoneIcon, BuildingsIcon, UserPlusIcon,
} from './icons.js'

// One source for the menu and the footer. `href` points at a section that exists today;
// `soon` pages open a short placeholder until the real page is written.
export const SOON = {
  security: 'Security and privacy',
  integrations: 'Integrations',
  mobile: 'Flink on your phone',
  'help-center': 'Help centre',
  blog: 'Blog',
  'customer-stories': 'Customer stories',
  'new-in-flink': 'New in Flink',
  guides: 'Guides and templates',
  careers: 'Careers',
  partners: 'Partners',
  press: 'Press',
  'sign-in': 'Sign in to Flink',
  terms: 'Terms',
  privacy: 'Privacy policy',
}

export const NAV = [
  {
    id: 'product', label: 'Product',
    columns: [
      {
        title: 'Your day', items: [
          { Icon: HouseIcon, title: 'Dashboard', text: 'Your day on one screen, set up for your role', href: '#day' },
          { Icon: CalendarBlankIcon, title: 'Calendar and leave', text: 'Meetings, holidays and time off together', href: '#day' },
          { Icon: DoorIcon, title: 'Rooms', text: 'Find a free room, book it, release it', href: '#day' },
          { Icon: KanbanIcon, title: 'Boards and tasks', text: 'A board per project, My board for you', href: '#day' },
          { Icon: GameControllerIcon, title: 'Fun zone', text: 'A new game every Monday', href: '#fun' },
        ],
      },
      {
        title: 'Your company', items: [
          { Icon: UsersIcon, title: 'People', text: 'Profiles, invites and roles', href: '#roles' },
          { Icon: SignatureIcon, title: 'Contracts', text: 'Prepared by Legal, signed on paper', href: '#control' },
          { Icon: ClockIcon, title: 'Timesheets', text: 'Overtime logged and approved', href: '#modules' },
          { Icon: ShoppingCartIcon, title: 'Procurement', text: 'Ask for what the team needs', href: '#modules' },
          { Icon: FileTextIcon, title: 'Documents', text: 'The company drive, shared properly', href: '#modules' },
          { Icon: TreeStructureIcon, title: 'Organisation', text: 'Teams across more than one company', href: '#control' },
        ],
      },
    ],
    feature: { kicker: 'Game of the week', title: 'Paper Plane Catch is live', text: 'Two plays a day. Can you beat Ana?', href: '#fun', cta: 'Play now' },
  },
  {
    id: 'features', label: 'Features',
    columns: [
      {
        title: 'Work smarter', items: [
          { Icon: ListChecksIcon, title: 'Approvals', text: 'Every decision in one list', href: '#control' },
          { Icon: CalendarCheckIcon, title: 'Find me a room', text: 'Say how many and how long', href: '#day' },
          { Icon: BellIcon, title: 'Running late', text: 'Tell the meeting in one tap', href: '#day' },
          { Icon: HouseIcon, title: 'Customise your dashboard', text: 'Move, add and reset cards', href: '#roles' },
        ],
      },
      {
        title: 'Stay in control', items: [
          { Icon: KeyIcon, title: 'Roles and permissions', text: 'Decide who sees and does what', href: '#control' },
          { Icon: ShieldCheckIcon, title: 'Security and privacy', text: 'How we look after your data', href: '#security' },
          { Icon: PlugsIcon, title: 'Integrations', text: 'Slack, Google Calendar and more', href: '#integrations' },
          { Icon: DeviceMobileIcon, title: 'Mobile', text: 'Flink in your pocket', href: '#mobile' },
        ],
      },
    ],
    feature: { kicker: 'Pricing', title: 'Free for two people and two boards', text: 'Pay when the rest of the office moves in.', href: '#pricing', cta: 'See pricing' },
  },
  {
    id: 'resources', label: 'Resources',
    columns: [
      {
        title: 'Learn', items: [
          { Icon: QuestionIcon, title: 'Help centre', text: 'Answers for admins and everyone else', href: '#help-center' },
          { Icon: BookOpenIcon, title: 'Guides and templates', text: 'Onboarding checklists, board templates', href: '#guides' },
          { Icon: SparkleIcon, title: 'New in Flink', text: 'What we shipped this month', href: '#new-in-flink' },
        ],
      },
      {
        title: 'Read', items: [
          { Icon: ArticleIcon, title: 'Blog', text: 'Notes on running a small office well', href: '#blog' },
          { Icon: NotebookIcon, title: 'Customer stories', text: 'How other teams use Flink', href: '#customer-stories' },
          { Icon: NewspaperIcon, title: 'Press', text: 'News and brand assets', href: '#press' },
        ],
      },
    ],
    feature: { kicker: 'A day in Flink', title: 'From 08:58 to 16:55', text: 'See one working day, start to finish.', href: '#day', cta: 'Take the tour' },
  },
  {
    id: 'company', label: 'Company',
    columns: [
      {
        title: 'Company', items: [
          { Icon: HeartIcon, title: 'Why we built it', text: 'Four companies, one office, one tool', href: '#story' },
          { Icon: UserPlusIcon, title: 'Careers', text: 'Help us build Flink', href: '#careers' },
          { Icon: HandshakeIcon, title: 'Partners', text: 'Sell or set up Flink with us', href: '#partners' },
          { Icon: EnvelopeIcon, title: 'Contact', text: 'Questions, demos, partnerships', href: '#contact' },
        ],
      },
    ],
    feature: { kicker: 'Made by us', title: 'Built in our own office first', text: 'Every rule was tested on a real working day.', href: '#story', cta: 'Read the story' },
  },
]

export const FOOTER = [
  { title: 'Product', links: NAV[0].columns.flatMap((c) => c.items).slice(0, 8).map((i) => [i.title, i.href]) },
  { title: 'Features', links: [...NAV[1].columns.flatMap((c) => c.items).map((i) => [i.title, i.href]), ['Pricing', '#pricing']] },
  { title: 'Resources', links: NAV[2].columns.flatMap((c) => c.items).map((i) => [i.title, i.href]) },
  { title: 'Company', links: NAV[3].columns.flatMap((c) => c.items).map((i) => [i.title, i.href]) },
]

export { MegaphoneIcon, BuildingsIcon }
