import styled from 'styled-components'

export const Hero = styled.section`
  padding: 5rem 0 3rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    padding: 2.5rem 0 2rem;
  }
`

export const HeroTitle = styled.h1`
  font-size: ${(props) => props.theme.fontSize['5xl']};
  max-width: 40rem;
  margin-bottom: 1.5rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    font-size: ${(props) => props.theme.fontSize['3xl']};
  }
`

export const HeroRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 3rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
  }
`

export const HeroText = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  max-width: 28rem;
  font-size: ${(props) => props.theme.fontSize.lg};
`

export const HeroActions = styled.div`
  display: flex;
  gap: 1rem;
  flex-shrink: 0;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    width: 100%;
  }
`

export const Highlight = styled.section`
  background: ${(props) => props.theme.colors.surface};
  padding: 3rem 0;
`

export const HighlightHead = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }
`

export const HighlightTitle = styled.h2`
  font-size: ${(props) => props.theme.fontSize['2xl']};
  max-width: 26rem;
`

export const ReadCaseLink = styled.a`
  text-decoration: underline;
  font-weight: 600;
  white-space: nowrap;
`

export const Projects = styled.section`
  padding: 4rem 0;
`

export const ProjectsHead = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 2rem;
`

export const ProjectsTitle = styled.h2`
  font-size: ${(props) => props.theme.fontSize['2xl']};
`

export const AllProjectsLink = styled.a`
  text-decoration: underline;
  font-weight: 600;
  white-space: nowrap;
`

export const ProjectRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 2rem;
  padding: 1.5rem 0;
  border-top: 1px solid ${(props) => props.theme.colors.border};

  &:last-child {
    border-bottom: 1px solid ${(props) => props.theme.colors.border};
  }

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
`

export const ProjectName = styled.h3`
  font-size: ${(props) => props.theme.fontSize.lg};
`

export const ProjectDescription = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
`

export const ProjectTech = styled.p`
  color: ${(props) => props.theme.colors.textMuted};
  font-size: ${(props) => props.theme.fontSize.sm};
`
