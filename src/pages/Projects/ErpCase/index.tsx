import { Link } from 'react-router-dom'

import { PageTransition } from '../../../components/PageTransition'
import { Container } from '../../../components/Container/styles'
import { ComparisonBars } from '../../../components/ComparisonBars'
import { CtaBanner } from '../../../components/CtaBanner'
import { erpCase } from '../../../data/erpCase'

import {
  Head,
  BackLink,
  Title,
  MetaGrid,
  MetaLabel,
  MetaValue,
  Highlight,
  Body,
  Sections,
  SectionTitle,
  SectionText,
  ChangesGrid,
  ChangeTitle,
  ChangeText,
  ResultText,
} from './styles'

export default function ErpCase() {
  const [beforeResult, afterResult] = erpCase.resultado.split('40%')

  return (
    <PageTransition>
      <Head>
        <Container>
          <BackLink as={Link} to='/projetos'>
            Voltar para projetos
          </BackLink>
          <Title>{erpCase.title}</Title>
          <MetaGrid>
            <div>
              <MetaLabel>Empresa</MetaLabel>
              <MetaValue>{erpCase.meta.empresa}</MetaValue>
            </div>
            <div>
              <MetaLabel>Período</MetaLabel>
              <MetaValue>{erpCase.meta.periodo}</MetaValue>
            </div>
            <div>
              <MetaLabel>Meu papel</MetaLabel>
              <MetaValue>{erpCase.meta.papel}</MetaValue>
            </div>
            <div>
              <MetaLabel>Tecnologias</MetaLabel>
              <MetaValue>{erpCase.meta.tecnologias}</MetaValue>
            </div>
          </MetaGrid>
        </Container>
      </Head>

      <Highlight>
        <Container>
          <ComparisonBars
            beforeMinutes={erpCase.timeComparison.beforeMinutes}
            afterMinutes={erpCase.timeComparison.afterMinutes}
            caption={erpCase.timeComparison.caption}
          />
        </Container>
      </Highlight>

      <Body>
        <Container>
          <Sections>
            <div>
              <SectionTitle>O problema</SectionTitle>
              <SectionText>{erpCase.problema}</SectionText>
            </div>

            <div>
              <SectionTitle>O que mudei</SectionTitle>
              <ChangesGrid>
                {erpCase.mudancas.map((mudanca) => (
                  <div key={mudanca.titulo}>
                    <ChangeTitle>{mudanca.titulo}</ChangeTitle>
                    <ChangeText>{mudanca.texto}</ChangeText>
                  </div>
                ))}
              </ChangesGrid>
            </div>

            <div>
              <SectionTitle>O que veio junto</SectionTitle>
              <ResultText>
                {beforeResult}
                <strong>40%</strong>
                {afterResult}
              </ResultText>
            </div>
          </Sections>
        </Container>
      </Body>

      <CtaBanner
        heading='Tem uma integração difícil por aí?'
        ctaLabel='Entrar em contato'
        ctaHref='/contato'
      />
    </PageTransition>
  )
}
