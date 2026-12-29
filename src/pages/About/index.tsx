import { PageTransition } from '../../components/PageTransition'
import { Container } from '../../components/Container/styles'
import { Button } from '../../components/Button/styles'
import perfil from '../../assets/images/perfil.jpeg'

import {
  Intro,
  IntroGrid,
  IntroTitle,
  IntroText,
  Photo,
  Experience,
  SectionTitle,
  ExperienceRow,
  ExperienceTitle,
  ExperienceSubtitle,
  ExperienceText,
  Skills,
  SkillsGrid,
  SkillTitle,
  SkillText,
} from './styles'

const experience = [
  {
    title: 'V360',
    subtitle: 'Desenvolvedor full stack · Set 2024 a nov 2026',
    text: 'APIs REST e integrações SOAP com SAP, Oracle e TOTVS RM, em Ruby on Rails. Jobs assíncronos com Sidekiq e CI/CD no GitLab.',
  },
  {
    title: 'Cria Incubator',
    subtitle: 'Desenvolvedor back-end · Set 2023 a set 2024',
    text: 'Projetos web com Next.js e login via Google, um app em Flutter e a administração do ambiente AWS: máquinas EC2, acessos e manutenção.',
  },
  {
    title: 'NR Control',
    subtitle: 'Freelancer',
    text: 'Interface em React com TypeScript e participação no back-end em Node.js com MySQL.',
  },
  {
    title: 'Universidade de Brasília',
    subtitle: 'Engenharia de Software · Ago 2021 a jun 2027 (previsão)',
    text: 'TCC sobre manutenção de software, com a evolução de um app de apoio à seletividade alimentar no autismo.',
  },
]

const skills = [
  { title: 'Back-end', text: 'Ruby on Rails, Node.js, Python, Django, Java, Spring Boot' },
  { title: 'Front-end', text: 'React, Next.js, TypeScript' },
  { title: 'Mobile', text: 'Flutter, Swift, React Native' },
  { title: 'Dados e filas', text: 'PostgreSQL, MySQL, Redis, Sidekiq, RabbitMQ, Kafka' },
  { title: 'Infraestrutura', text: 'Docker, AWS, GitLab CI/CD, Linux' },
  { title: 'Integrações', text: 'REST, SOAP, SAP, Oracle, TOTVS RM' },
]

export default function About() {
  return (
    <PageTransition>
      <Intro>
        <Container>
          <IntroGrid>
            <div>
              <IntroTitle>Gosto da parte que ninguém vê, mas todo mundo usa.</IntroTitle>
              <IntroText>
                Sou Manoel, desenvolvedor full stack com foco em back-end. Nos últimos anos
                trabalhei fazendo plataformas trocarem dados com ERPs, e aprendi a tratar erro,
                fila e tempo de resposta como parte do produto.
              </IntroText>
              <Button
                as='a'
                href='/Manoel_Felipe_Teixeira_Neto.pdf'
                download
                $variant='accent'
              >
                Baixar currículo em PDF
              </Button>
            </div>
            <Photo src={perfil} alt='Manoel Teixeira' />
          </IntroGrid>
        </Container>
      </Intro>

      <Experience>
        <Container>
          <SectionTitle>Experiência e formação</SectionTitle>
          {experience.map((item) => (
            <ExperienceRow key={item.title}>
              <div>
                <ExperienceTitle>{item.title}</ExperienceTitle>
                <ExperienceSubtitle>{item.subtitle}</ExperienceSubtitle>
              </div>
              <ExperienceText>{item.text}</ExperienceText>
            </ExperienceRow>
          ))}
        </Container>
      </Experience>

      <Skills>
        <Container>
          <SectionTitle>Com o que trabalho</SectionTitle>
          <SkillsGrid>
            {skills.map((skill) => (
              <div key={skill.title}>
                <SkillTitle>{skill.title}</SkillTitle>
                <SkillText>{skill.text}</SkillText>
              </div>
            ))}
          </SkillsGrid>
        </Container>
      </Skills>
    </PageTransition>
  )
}
