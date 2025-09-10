import React, { useEffect, useState } from 'react'
import Display from '../components/Display/Display'
import { quizData } from '../data/quiz'
import Button from '../components/Button/Button';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../const';


export default function QuizPage() {
  const [answerIndex, setAnswerIndex] = useState([])
  const [quizIndex, setQuizIndex] = useState(0)
  const navigation = useNavigate()
  const MAX_QUIZ_LEN = quizData.length


  const handleClick = (clickIndex) => {
    if (clickIndex === quizData[quizIndex].answerIndex) {
      setAnswerIndex(prev => [...prev, true])
    }
    else {
      setAnswerIndex(prev => [...prev, false])
    }
    setQuizIndex(prev => prev + 1)
  }

  useEffect(() => {
    if (answerIndex.length === MAX_QUIZ_LEN) {
      const correctNum = answerIndex.filter(answer => true === answer)
      navigation(ROUTES.RESULT, {
        state: {
          maxQuizLen: MAX_QUIZ_LEN,
          correctNum: correctNum.length
        }
      }
      )
    }
  }, [answerIndex])


  return (
    <div>
      {quizData[quizIndex]&&<Display>
        {`Q.${quizData[quizIndex].question} Question${quizData[quizIndex].question}`}
      </Display>}
      <br />
      {
        quizData[quizIndex]&&quizData[quizIndex].options.map((option, index) =>
          <Button key={index} onClick={() => handleClick(index)}>{option}</Button>
        )
      }
    </div>
  )
}
