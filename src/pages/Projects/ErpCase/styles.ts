import styled from 'styled-components'

export const Head = styled.section`
  padding: 3rem 0 2.5rem;
`

export const BackLink = styled.a`
  text-decoration: underline;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 1.5rem;
`

export const Title = styled.h1`
  font-size: ${(props) => props.theme.fontSize['4xl']};
  max-width: 40rem;
  margin-bottom: 2.5rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    font-size: ${(props) => props.theme.fontSize['3xl']};
  }
`

export const MetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  padding-top: 2rem;
  border-top: 1px solid ${(props) => props.theme.colors.border};

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr 1fr;
  }
`

export const MetaLabel = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  font-size: ${(props) => props.theme.fontSize.sm};
  margin-bottom: 0.25rem;
`

export const MetaValue = styled.p`
  font-weight: 600;
`

export const Highlight = styled.section`
  background: ${(props) => props.theme.colors.surface};
  padding: 3rem 0;
`

export const Body = styled.section`
  padding: 4rem 0;
`

export const Sections = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
`

export const SectionTitle = styled.h2`
  font-size: ${(props) => props.theme.fontSize['2xl']};
  margin-bottom: 1rem;
`

export const SectionText = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  max-width: 36rem;
`

export const ChangesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`

export const ChangeTitle = styled.h3`
  font-size: ${(props) => props.theme.fontSize.base};
  margin-bottom: 0.5rem;
`

export const ChangeText = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
`

export const ResultText = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  max-width: 36rem;

  strong {
    color: ${(props) => props.theme.colors.accent};
  }
`
