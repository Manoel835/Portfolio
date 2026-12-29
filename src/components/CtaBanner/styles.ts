import styled from 'styled-components'

export const Band = styled.section`
  background: ${(props) => props.theme.colors.accent};
  color: ${(props) => props.theme.colors.accentText};
`

export const BandInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 3rem 0;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    flex-direction: column;
    align-items: flex-start;
  }
`

export const Heading = styled.h2`
  font-size: ${(props) => props.theme.fontSize['2xl']};
  max-width: 32rem;
`
