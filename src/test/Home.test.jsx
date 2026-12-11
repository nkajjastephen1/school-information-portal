import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App.jsx'

test('homepage renders organisation name', () => {
  render(<MemoryRouter><App /></MemoryRouter>)
  expect(screen.getAllByText(/School Information and Resource Portal/i).length).toBeGreaterThan(0)
})

test('navigation links exist', () => {
  render(<MemoryRouter><App /></MemoryRouter>)
  expect(screen.getByRole('navigation')).toBeInTheDocument()
})
