import React from 'react'
import { render, screen } from '@testing-library/react'
import App from './App'

test('renders the hero heading', () => {
  render(<App />)
  const heading = screen.getByText(/Faço sistemas diferentes trabalharem juntos./i)
  expect(heading).toBeInTheDocument()
})
