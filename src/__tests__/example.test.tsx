// Example Jest test
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'

// Mock component for testing
function HelloWorld() {
  return <h1>Hello World</h1>
}

describe('HelloWorld Component', () => {
  it('renders hello world text', () => {
    render(<HelloWorld />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('Hello World')
  })
})
