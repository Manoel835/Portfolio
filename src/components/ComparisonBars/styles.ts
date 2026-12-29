import styled from 'styled-components'

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

export const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

export const Label = styled.div`
  display: flex;
  justify-content: space-between;
  color: ${(props) => props.theme.colors.textSecondary};
  font-weight: 600;
`

export const AccentValue = styled.span`
  color: ${(props) => props.theme.colors.accent};
`

export const Track = styled.div`
  width: 100%;
  height: 2.5rem;
  background: ${(props) => props.theme.colors.surfaceAlt};
  border-radius: 4px;
  overflow: hidden;
`

export const Fill = styled.div<{ $percent: number; $accent?: boolean }>`
  height: 100%;
  width: ${(props) => props.$percent}%;
  background: ${(props) => (props.$accent ? props.theme.colors.accent : props.theme.colors.textMuted)};
`

export const Caption = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  font-size: ${(props) => props.theme.fontSize.sm};
`
