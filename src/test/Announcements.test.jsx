import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Announcements from '../pages/Announcements.jsx'

test('announcements display', () => {
  render(<MemoryRouter><Announcements /></MemoryRouter>)
  expect(screen.getByText('Term 2 Classes Resume')).toBeInTheDocument()
})
