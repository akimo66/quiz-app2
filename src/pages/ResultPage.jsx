import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ROUTES } from '../const'
import Result from '../components/Result/Result'
import Loading from '../components/Loading/Loading'

export default function ResultPage() {
  const location = useLocation()
  const correctNum = location.state.correctNum
  const maxQuizLen = location.state.maxQuizLen
  const [active, setActive] = useState(false)

  useEffect(() => {
    setTimeout(() => setActive(true), 1000);
  }, [])

  return (
    <div>
      <Loading active={active} />
      <h1>Result</h1>
      <Result correctNum={correctNum} maxQuizLen={maxQuizLen}></Result>
      <Link to={ROUTES.QUIZ}>もう一度挑戦！</Link>
    </div>
  )
} 