import styled from 'styled-components'
import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'

export const Bar = styled.header`
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`

export const BarInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 0;
`

export const Logo = styled(NavLink)`
  font-family: ${(props) => props.theme.fontFamily.heading};
  font-weight: 700;
  font-size: ${(props) => props.theme.fontSize.lg};
  color: ${(props) => props.theme.colors.textPrimary};
`

export const DesktopNav = styled.nav`
  display: flex;
  gap: 2rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    display: none;
  }
`

export const NavItem = styled(NavLink)`
  color: ${(props) => props.theme.colors.textPrimary};
  font-weight: 600;

  &.active {
    color: ${(props) => props.theme.colors.accent};
  }
`

export const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${(props) => props.theme.colors.textPrimary};
  font-weight: 600;
  font-size: ${(props) => props.theme.fontSize.base};
  cursor: pointer;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    display: block;
  }
`

export const Overlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 50;
  background: ${(props) => props.theme.colors.background};
  display: flex;
  flex-direction: column;
`

export const OverlayHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.25rem;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`

export const OverlayNav = styled.nav`
  display: flex;
  flex-direction: column;
  padding: 0 1.25rem;
`

export const OverlayItem = styled(NavLink)`
  padding: 1.5rem 0;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  font-family: ${(props) => props.theme.fontFamily.heading};
  font-weight: 700;
  font-size: ${(props) => props.theme.fontSize['2xl']};
  color: ${(props) => props.theme.colors.textPrimary};

  &.active {
    color: ${(props) => props.theme.colors.accent};
  }
`

export const OverlayFooter = styled.div`
  margin-top: auto;
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem 1.25rem;
`

export const OverlayLink = styled.a`
  text-decoration: underline;
  color: ${(props) => props.theme.colors.textPrimary};
  font-weight: 600;
`
