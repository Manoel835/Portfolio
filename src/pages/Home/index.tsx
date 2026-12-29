import { Link } from 'react-router-dom'

import { PageTransition } from '../../components/PageTransition'
import { Container } from '../../components/Container/styles'
import { Button } from '../../components/Button/styles'
import { ComparisonBars } from '../../components/ComparisonBars'
import { CtaBanner } from '../../components/CtaBanner'
import { erpCase } from '../../data/erpCase'
import { featuredProjects } from '../../data/projects'

import {
  Hero,
  HeroTitle,
  HeroRow,
  HeroText,
  HeroActions,
  Highlight,
  HighlightHead,
  HighlightTitle,
  ReadCaseLink,
  Projects,
  ProjectsHead,
  ProjectsTitle,
  AllProjectsLink,
  ProjectRow,
  ProjectName,
  ProjectDescription,
  ProjectTech,
} from './styles'

export default function Home() {
  return (
    <PageTransition>
      <Hero>
        <Container>
          <HeroTitle>Faço sistemas diferentes trabalharem juntos.</HeroTitle>
          <HeroRow>
            <HeroText>
              Sou desenvolvedor full stack em Brasília. Construo APIs, filas e integrações com
              ERP em Ruby on Rails e Node.js, e a interface em React.
            </HeroText>
            <HeroActions>
              <Button as={Link} to='/projetos' $variant='accent'>
                Ver projetos
              </Button>
              <Button as={Link} to='/contato' $variant='outline'>
                Falar comigo
              </Button>
            </HeroActions>
          </HeroRow>
        </Container>
      </Hero>

      <Highlight>
        <Container>
          <HighlightHead>
            <HighlightTitle>{erpCase.highlight}</HighlightTitle>
            <ReadCaseLink as={Link} to='/projetos/integracoes-erp'>
              Ler o caso
            </ReadCaseLink>
          </HighlightHead>
          <ComparisonBars
            beforeMinutes={erpCase.timeComparison.beforeMinutes}
            afterMinutes={erpCase.timeComparison.afterMinutes}
            caption={erpCase.timeComparison.caption}
          />
        </Container>
      </Highlight>

      <Projects>
        <Container>
          <ProjectsHead>
            <ProjectsTitle>Projetos em destaque</ProjectsTitle>
            <AllProjectsLink as={Link} to='/projetos'>
              Todos os projetos
            </AllProjectsLink>
          </ProjectsHead>

          {featuredProjects.map((project) => (
            <ProjectRow key={project.slug}>
              <ProjectName>{project.title}</ProjectName>
              <ProjectDescription>{project.description}</ProjectDescription>
              <ProjectTech>{project.tech.join(', ')}</ProjectTech>
            </ProjectRow>
          ))}
        </Container>
      </Projects>

      <CtaBanner
        heading='Disponível para começar agora, remoto ou em Brasília.'
        ctaLabel='Entrar em contato'
        ctaHref='/contato'
      />
    </PageTransition>
  )
}
