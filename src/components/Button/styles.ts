import styled, { css } from 'styled-components'

export type ButtonVariant = 'accent' | 'outline' | 'dark'

const variants = {
  accent: css`
    background: ${(props) => props.theme.colors.accent};
    color: ${(props) => props.theme.colors.accentText};
    border: 1px solid ${(props) => props.theme.colors.accent};
  `,
  outline: css`
    background: transparent;
    color: ${(props) => props.theme.colors.textPrimary};
    border: 1px solid ${(props) => props.theme.colors.border};
  `,
  dark: css`
    background: ${(props) => props.theme.colors.background};
    color: ${(props) => props.theme.colors.textPrimary};
    border: 1px solid ${(props) => props.theme.colors.background};
  `,
}

export const Button = styled.button<{ $variant?: ButtonVariant }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.5rem;
  border-radius: 6px;
  font-size: ${(props) => props.theme.fontSize.md};
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 0.15s ease, transform 0.15s ease;

  ${(props) => variants[props.$variant ?? 'accent']}

  &:hover {
    opacity: 0.85;
  }

  &:active {
    transform: scale(0.98);
  }
`
