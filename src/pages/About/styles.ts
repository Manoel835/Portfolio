import styled from 'styled-components'

export const Intro = styled.section`
  padding: 4rem 0 3rem;
`

export const IntroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 18rem;
  gap: 3rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`

export const IntroTitle = styled.h1`
  font-size: ${(props) => props.theme.fontSize['4xl']};
  margin-bottom: 1.5rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    font-size: ${(props) => props.theme.fontSize['3xl']};
  }
`

export const IntroText = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  font-size: ${(props) => props.theme.fontSize.lg};
  max-width: 32rem;
  margin-bottom: 2rem;
`

export const Photo = styled.img`
  width: 100%;
  height: 16rem;
  object-fit: cover;
  object-position: top;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.surface};
`

export const Experience = styled.section`
  padding: 2rem 0 4rem;
`

export const SectionTitle = styled.h2`
  font-size: ${(props) => props.theme.fontSize['2xl']};
  margin-bottom: 1.5rem;
`

export const ExperienceRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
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

export const ExperienceTitle = styled.h3`
  font-size: ${(props) => props.theme.fontSize.lg};
`

export const ExperienceSubtitle = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  margin-top: 0.25rem;
`

export const ExperienceText = styled.p`
  color: ${(props) => props.theme.colors.textPrimary};
`

export const Skills = styled.section`
  background: ${(props) => props.theme.colors.surface};
  padding: 3rem 0;
`

export const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`

export const SkillTitle = styled.h3`
  font-size: ${(props) => props.theme.fontSize.base};
  margin-bottom: 0.5rem;
`

export const SkillText = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
`
