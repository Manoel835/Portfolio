import { useState } from 'react'
import { Link } from 'react-router-dom'

import { PageTransition } from '../../components/PageTransition'
import { Container } from '../../components/Container/styles'
import { projects, ProjectCategory } from '../../data/projects'

import {
  Head,
  Title,
  Filters,
  FilterButton,
  List,
  Row,
  RowHead,
  RowTitle,
  RowSubtitle,
  RowBody,
  RowDescription,
  RowTech,
  RowLink,
} from './styles'

type Filter = 'all' | ProjectCategory

const filters: { label: string; value: Filter }[] = [
  { label: 'Todos', value: 'all' },
  { label: 'Back-end', value: 'back-end' },
  { label: 'Front-end', value: 'front-end' },
  { label: 'Mobile', value: 'mobile' },
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter))

  return (
    <PageTransition>
      <Head>
        <Container>
          <Title>Projetos</Title>
          <Filters>
            {filters.map((filter) => (
              <FilterButton
                key={filter.value}
                $active={activeFilter === filter.value}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </FilterButton>
            ))}
          </Filters>
        </Container>
      </Head>

      <List>
        <Container>
          {filteredProjects.map((project) => (
            <Row key={project.slug}>
              <RowHead>
                <RowTitle>{project.title}</RowTitle>
                <RowSubtitle>{project.subtitle}</RowSubtitle>
              </RowHead>
              <RowBody>
                <RowDescription>{project.description}</RowDescription>
                <RowTech>{project.tech.join(', ')}</RowTech>
                {project.link &&
                  (project.link.external || project.link.href === '#' ? (
                    <RowLink
                      href={project.link.href}
                      target={project.link.href === '#' ? undefined : '_blank'}
                      rel='noreferrer'
                    >
                      {project.link.label}
                    </RowLink>
                  ) : (
                    <RowLink as={Link} to={project.link.href}>
                      {project.link.label}
                    </RowLink>
                  ))}
              </RowBody>
            </Row>
          ))}
        </Container>
      </List>
    </PageTransition>
  )
}
