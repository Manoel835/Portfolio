import { Container } from '../Container/styles'
import { Bar, BarInner, Links, FooterLink } from './styles'

export function Footer() {
  return (
    <Bar>
      <Container>
        <BarInner>
          <span>Manoel Felipe Teixeira Neto</span>
          <Links>
            <FooterLink href='https://github.com/Manoel835' target='_blank' rel='noreferrer'>
              GitHub
            </FooterLink>
            <FooterLink
              href='https://www.linkedin.com/in/manoel-felipe-teixeira'
              target='_blank'
              rel='noreferrer'
            >
              LinkedIn
            </FooterLink>
          </Links>
        </BarInner>
      </Container>
    </Bar>
  )
}
