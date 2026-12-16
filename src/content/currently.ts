export interface CurrentItem {
  title: string
  description?: string
  href?: string
  readMoreWritingId?: string
}

export const standaloneUpdates: CurrentItem[] = [
  {
    title: 'Qoros',
    href: 'https://qorosapp.com',
    description: 'An AI-powered homeOS for managing your household.',
  },
  {
    title: 'Etkahn',
    href: 'https://etkahn.com',
    description: 'A software agency that builds around your workflow and takes care of the software so you can focus on growing your business.',
  },
  {
    title: 'ProudlyPakistani',
    href: 'https://proudlypakistani.com',
    description: 'An online store, a magazine, a learning portal, a media company.',
    readMoreWritingId: 'why-i-made-proudlypakistani',
  },
]
