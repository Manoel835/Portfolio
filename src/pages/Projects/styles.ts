import styled from 'styled-components'

export const Head = styled.section`
  padding: 4rem 0 2rem;
`

export const Title = styled.h1`
  font-size: ${(props) => props.theme.fontSize['4xl']};
  margin-bottom: 2rem;
`

export const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`

export const FilterButton = styled.button<{ $active?: boolean }>`
  padding: 0.6rem 1.1rem;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => (props.$active ? props.theme.colors.textPrimary : 'transparent')};
  color: ${(props) => (props.$active ? props.theme.colors.background : props.theme.colors.textPrimary)};
`

export const List = styled.section`
  padding-bottom: 4rem;
`

export const Row = styled.div`
  display: grid;
  grid-template-columns: 16rem 1fr;
  gap: 2rem;
  padding: 1.75rem 0;
  border-top: 1px solid ${(props) => props.theme.colors.border};

  &:last-child {
    border-bottom: 1px solid ${(props) => props.theme.colors.border};
  }

  @media screen and (max-width: ${(props) => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
`

export const RowHead = styled.div``

export const RowTitle = styled.h2`
  font-size: ${(props) => props.theme.fontSize.xl};
`

export const RowSubtitle = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  margin-top: 0.25rem;
`

export const RowBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

export const RowDescription = styled.p`
  color: ${(props) => props.theme.colors.textPrimary};
`

export const RowTech = styled.p`
  color: ${(props) => props.theme.colors.textMuted};
  font-size: ${(props) => props.theme.fontSize.sm};
`

export const RowLink = styled.a`
  text-decoration: underline;
  font-weight: 600;
  width: fit-content;
`
