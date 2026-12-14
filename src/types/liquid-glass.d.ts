import type { DetailedHTMLProps } from 'react'

export interface LgNavbarElementInstance extends HTMLElement {
  tone: 'light'
  setCurrent: (index: number) => void
  refresh: () => void
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'lg-navbar': DetailedHTMLProps<
        React.HTMLAttributes<LgNavbarElementInstance>,
        LgNavbarElementInstance
      > & {
        tone?: 'light'
      }
    }
  }
}
