import styled from 'styled-components'

export const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    padding: 0 1.25rem;
  }
`
