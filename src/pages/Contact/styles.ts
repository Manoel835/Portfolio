import styled from 'styled-components'

export const Wrapper = styled.section`
  padding: 4rem 0;
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`

export const Title = styled.h1`
  font-size: ${(props) => props.theme.fontSize['4xl']};
  margin-bottom: 1.5rem;

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    font-size: ${(props) => props.theme.fontSize['3xl']};
  }
`

export const Text = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  font-size: ${(props) => props.theme.fontSize.lg};
  max-width: 28rem;
  margin-bottom: 2rem;
`

export const InfoList = styled.div`
  border-top: 1px solid ${(props) => props.theme.colors.border};
`

export const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 1rem 0;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`

export const InfoLabel = styled.span`
  color: ${(props) => props.theme.colors.textSecondary};
`

export const InfoValue = styled.a`
  font-weight: 700;
  text-decoration: underline;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

export const FieldLabel = styled.label`
  font-weight: 700;
`

export const Input = styled.input`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${(props) => props.theme.colors.textPrimary};

  &:focus {
    outline: 2px solid ${(props) => props.theme.colors.accent};
  }
`

export const Textarea = styled.textarea`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 6px;
  padding: 0.75rem 1rem;
  color: ${(props) => props.theme.colors.textPrimary};
  min-height: 8rem;
  resize: vertical;
  font-family: inherit;

  &:focus {
    outline: 2px solid ${(props) => props.theme.colors.accent};
  }
`

export const SuccessMessage = styled.p`
  color: ${(props) => props.theme.colors.accent};
  font-weight: 600;
`
