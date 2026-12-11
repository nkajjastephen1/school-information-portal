import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Contact from '../pages/Contact.jsx'

test('contact form validation', () => {
  render(<MemoryRouter><Contact /></MemoryRouter>)
  fireEvent.click(screen.getByRole('button', { name: /Send Message/i }))
  expect(screen.getByText('Name is required')).toBeInTheDocument()
})
