import React from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../const'

export default function HomePage() {
  return (
    <div>
      <h1>Quiz-app2</h1>
      <Link to={ROUTES.QUIZ}>Start!</Link>
    </div>
  )
}
