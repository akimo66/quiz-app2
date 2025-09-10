import React from 'react'
import styles from './Button.module.css'
export default function Button({children,onClick}) {
  return (
    <div>
      <button type='button' className={styles.button} onClick={onClick}>
        <span className={styles.buttonInner}>  
            {children}
        </span>
      </button>
    </div>
  )
}

//buttonを作成した　次はquizPageで引き渡す
