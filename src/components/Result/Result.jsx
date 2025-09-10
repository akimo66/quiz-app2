import React from 'react'
import styles from './Result.module.css'
import Confetti from 'react-confetti'
export default function Result({maxQuizLen,correctNum}) {
  return (
    <>
    <div className={styles.result}>あなたの正解数は...
        <span className={styles.resultHighlight}>{`全${maxQuizLen}問中、${correctNum},問正解でした！`}</span>
    </div>
      <Confetti />
    </>
  )
}
