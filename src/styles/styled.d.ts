import 'styled-components'

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      background: string
      surface: string
      surfaceAlt: string
      border: string
      textPrimary: string
      textSecondary: string
      textMuted: string
      accent: string
      accentText: string
      white: string
      black: string
    }
    fontFamily: {
      heading: string
      sans: string
      mono: string
    }
    fontSize: {
      xs: string
      sm: string
      md: string
      base: string
      lg: string
      xl: string
      '2xl': string
      '3xl': string
      '4xl': string
      '5xl': string
    }
    breakpoints: {
      mobile: string
    }
  }
}
