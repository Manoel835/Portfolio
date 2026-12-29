import styled from 'styled-components'

export const Bar = styled.footer`
  border-top: 1px solid ${(props) => props.theme.colors.border};
  margin-top: 4rem;
`

export const BarInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 0;
  gap: 1rem;
  flex-wrap: wrap;

  color: ${(props) => props.theme.colors.textSecondary};
`

export const Links = styled.div`
  display: flex;
  gap: 1.5rem;
`

export const FooterLink = styled.a`
  text-decoration: underline;
  color: ${(props) => props.theme.colors.textPrimary};
  font-weight: 600;
`
