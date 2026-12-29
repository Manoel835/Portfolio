import { Link } from 'react-router-dom'

import { Container } from '../Container/styles'
import { Button } from '../Button/styles'
import { Band, BandInner, Heading } from './styles'

interface CtaBannerProps {
  heading: string
  ctaLabel: string
  ctaHref: string
}

export function CtaBanner({ heading, ctaLabel, ctaHref }: CtaBannerProps) {
  return (
    <Band>
      <Container>
        <BandInner>
          <Heading>{heading}</Heading>
          <Button as={Link} to={ctaHref} $variant='dark'>
            {ctaLabel}
          </Button>
        </BandInner>
      </Container>
    </Band>
  )
}
