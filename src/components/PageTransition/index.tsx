import { ReactNode } from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const Main = styled(motion.main)`
  min-height: calc(100vh - 140px);
`

interface PageTransitionProps {
  children: ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <Main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </Main>
  )
}
