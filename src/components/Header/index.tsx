import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'

import { Container } from '../Container/styles'
import {
  Bar,
  BarInner,
  Logo,
  DesktopNav,
  NavItem,
  MenuButton,
  Overlay,
  OverlayHeader,
  OverlayNav,
  OverlayItem,
  OverlayFooter,
  OverlayLink,
} from './styles'

const navLinks = [
  { label: 'Início', to: '/' },
  { label: 'Projetos', to: '/projetos' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Contato', to: '/contato' },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  return (
    <Bar>
      <Container>
        <BarInner>
          <Logo to='/' end>
            Manoel Teixeira
          </Logo>

          <DesktopNav>
            {navLinks.map((link) => (
              <NavItem key={link.to} to={link.to} end={link.to === '/'}>
                {link.label}
              </NavItem>
            ))}
          </DesktopNav>

          <MenuButton onClick={() => setIsMenuOpen(true)} aria-label='Abrir menu'>
            Menu
          </MenuButton>
        </BarInner>
      </Container>

      <AnimatePresence>
        {isMenuOpen && (
          <Overlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <OverlayHeader>
              <Logo to='/' end>
                Manoel Teixeira
              </Logo>
              <MenuButton onClick={() => setIsMenuOpen(false)} aria-label='Fechar menu'>
                Fechar
              </MenuButton>
            </OverlayHeader>

            <OverlayNav>
              {navLinks.map((link) => (
                <OverlayItem key={link.to} to={link.to} end={link.to === '/'}>
                  {link.label}
                </OverlayItem>
              ))}
            </OverlayNav>

            <OverlayFooter>
              <OverlayLink href='https://github.com/Manoel835' target='_blank' rel='noreferrer'>
                GitHub
              </OverlayLink>
              <OverlayLink
                href='https://www.linkedin.com/in/manoel-felipe-teixeira'
                target='_blank'
                rel='noreferrer'
              >
                LinkedIn
              </OverlayLink>
            </OverlayFooter>
          </Overlay>
        )}
      </AnimatePresence>
    </Bar>
  )
}
