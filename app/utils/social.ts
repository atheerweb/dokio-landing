/**
 * Dokio public social profiles — update hrefs when accounts go live.
 */
export const SOCIAL_LINKS = [
  {
    key: 'facebook',
    href: 'https://www.facebook.com/people/Dokio/61578565180464/',
    icon: 'i-simple-icons-facebook'
  },
  {
    key: 'linkedin',
    href: 'https://www.linkedin.com/company/dokioeg',
    icon: 'i-simple-icons-linkedin'
  },
  {
    key: 'instagram',
    href: 'https://www.instagram.com/dokioeg/',
    icon: 'i-simple-icons-instagram'
  },
  {
    key: 'whatsapp',
    href: 'https://wa.link/gqbokr',
    icon: 'i-simple-icons-whatsapp'
  }
] as const

export type SocialKey = typeof SOCIAL_LINKS[number]['key']
