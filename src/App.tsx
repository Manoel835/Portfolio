import { BrowserRouter } from 'react-router-dom'
import { Normalize } from 'styled-normalize'

import { AppRoutes } from './routes'
import { Header } from './components/Header'
import { Footer } from './components/Footer'

import { Theme } from './styles/Theme'
import { GlobalStyle } from './styles/global'

export default function App() {
  return (
    <BrowserRouter>
      <Theme>
        <GlobalStyle />
        <Normalize />
        <Header />
        <AppRoutes />
        <Footer />
      </Theme>
    </BrowserRouter>
  )
}
