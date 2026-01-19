import { expect, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom'

// הרצת cleanup אחרי כל טסט
afterEach(() => {
  cleanup()
})
