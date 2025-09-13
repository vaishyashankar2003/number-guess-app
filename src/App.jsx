import React, { useState } from 'react'
import './App.css'

function App() {
  const [num, setNum] = useState(Math.floor(Math.random() * 100))
  const [chance, setChance] = useState(5)   // 4 chances
  const [user, setUser] = useState('')
  const [start, setStart] = useState(0)
  const [end, setEnd] = useState(99)
  const [gameOver, setGameOver] = useState(false)
  const [message, setMessage] = useState('') // To show win/lose message inside UI

  function check() {
    if (user >= 0 && user <= 99) {
      if (parseInt(user) === num) {
        setMessage("🎉 You won! You are a genius!")
        setGameOver(true)
      } else {
        setChance(chance - 1)
        if (user < num) {
          setMessage("⬆️ Try a bigger number")
          setStart(user)
        } else {
          setMessage("⬇️ Try a smaller number")
          setEnd(user)
        }
        if (chance - 1 === 0) {
          setMessage("😢 You lost! The number was " + num)
          setGameOver(true)
        }
      }
      setUser('')
    } else {
      setMessage("⚠️ Please enter a number between 0 and 99")
    }
  }

  function restartGame() {
    setNum(Math.floor(Math.random() * 100))
    setChance(5)
    setUser('')
    setStart(0)
    setEnd(99)
    setGameOver(false)
    setMessage('')
  }

  function validateInput(value) {
    if (value < 0 || value > 99) {
      setMessage("⚠️ Please write a number between 0 and 99")
    }
  }

  return (
    <div className="container">
      <h1>Guess a number between 1 and 99</h1>
      <p>You will get 5 chances to predict the number</p>
      <h2>Hint: Number is between {start} and {end}</h2>
      <p>🎯 Chances left: {chance}</p>

      {/* Show message */}
      {message && <p className="message">{message}</p>}

      {!gameOver ? (
        <>
          <input
            type="number"
            value={user}
            onInput={(event) => validateInput(event.target.value)}
            onChange={(event) => setUser(event.target.value)}
            placeholder="Enter your guess..."
          />
          <button onClick={check}>✅ Check</button>
        </>
      ) : (
        <>
          <h2>Game Over!</h2>
          <button className="restart" onClick={restartGame}>🔄 Restart Game</button>
        </>
      )}
    </div>
  )
}

export default App
