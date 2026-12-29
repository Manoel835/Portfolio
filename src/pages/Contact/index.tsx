import { FormEvent, useState } from 'react'

import { PageTransition } from '../../components/PageTransition'
import { Container } from '../../components/Container/styles'
import { Button } from '../../components/Button/styles'

import {
  Wrapper,
  Grid,
  Title,
  Text,
  InfoList,
  InfoRow,
  InfoLabel,
  InfoValue,
  Form,
  Field,
  FieldLabel,
  Input,
  Textarea,
  SuccessMessage,
} from './styles'

const WHATSAPP_NUMBER = '5561982034699'

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const nome = formData.get('nome')
    const email = formData.get('email')
    const mensagem = formData.get('mensagem')

    const texto = `Olá, me chamo ${nome} (${email}).\n\n${mensagem}`
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setIsSubmitted(true)
  }

  return (
    <PageTransition>
      <Wrapper>
        <Container>
          <Grid>
            <div>
              <Title>Vamos conversar</Title>
              <Text>
                Busco vagas de desenvolvedor back-end ou full stack, remotas ou em Brasília, com
                início imediato.
              </Text>

              <InfoList>
                <InfoRow>
                  <InfoLabel>E-mail</InfoLabel>
                  <InfoValue href='mailto:mftneto@gmail.com'>mftneto@gmail.com</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>LinkedIn</InfoLabel>
                  <InfoValue
                    href='https://www.linkedin.com/in/manoel-felipe-teixeira'
                    target='_blank'
                    rel='noreferrer'
                  >
                    manoel-felipe-teixeira
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>GitHub</InfoLabel>
                  <InfoValue href='https://github.com/Manoel835' target='_blank' rel='noreferrer'>
                    Manoel835
                  </InfoValue>
                </InfoRow>
              </InfoList>
            </div>

            <Form onSubmit={handleSubmit}>
              <Field>
                <FieldLabel htmlFor='nome'>Nome</FieldLabel>
                <Input id='nome' name='nome' type='text' required />
              </Field>
              <Field>
                <FieldLabel htmlFor='email'>E-mail</FieldLabel>
                <Input id='email' name='email' type='email' required />
              </Field>
              <Field>
                <FieldLabel htmlFor='mensagem'>Mensagem</FieldLabel>
                <Textarea id='mensagem' name='mensagem' required />
              </Field>
              <Button type='submit' $variant='accent'>
                Enviar mensagem
              </Button>
              {isSubmitted && (
                <SuccessMessage>Abrindo o WhatsApp com sua mensagem...</SuccessMessage>
              )}
            </Form>
          </Grid>
        </Container>
      </Wrapper>
    </PageTransition>
  )
}
