import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Resources from '../pages/Resources.jsx'

test('resources display', () => {
  render(<MemoryRouter><Resources /></MemoryRouter>)
  expect(screen.getByText('Mathematics Revision Notes')).toBeInTheDocument()
})
