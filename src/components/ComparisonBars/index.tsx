import { Wrapper, Row, Label, AccentValue, Track, Fill, Caption } from './styles'

interface ComparisonBarsProps {
  beforeMinutes: number
  afterMinutes: number
  caption: string
}

export function ComparisonBars({ beforeMinutes, afterMinutes, caption }: ComparisonBarsProps) {
  const afterPercent = (afterMinutes / beforeMinutes) * 100

  return (
    <Wrapper>
      <Row>
        <Label>
          <span>Antes</span>
          <span>{beforeMinutes} min</span>
        </Label>
        <Track>
          <Fill $percent={100} />
        </Track>
      </Row>

      <Row>
        <Label>
          <span>Depois</span>
          <AccentValue>{afterMinutes} min</AccentValue>
        </Label>
        <Track>
          <Fill $percent={afterPercent} $accent />
        </Track>
      </Row>

      <Caption>{caption}</Caption>
    </Wrapper>
  )
}
