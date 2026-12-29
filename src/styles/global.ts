import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  html, body, #root {
    height: 100%;
  }

  body {
    background: ${(props) => props.theme.colors.background};
    color: ${(props) => props.theme.colors.textPrimary};
    font-family: ${(props) => props.theme.fontFamily.sans};
    font-size: ${(props) => props.theme.fontSize.base};
    line-height: 1.5;
  }

  h1, h2, h3, h4 {
    font-family: ${(props) => props.theme.fontFamily.heading};
    font-weight: 700;
    line-height: 1.1;
    margin: 0;
  }

  p {
    margin: 0;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font-family: inherit;
  }
`
