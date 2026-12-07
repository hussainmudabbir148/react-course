import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [counter, setCounter] = useState(15)

  const addValue = () => {
    setCounter(counter + 1)
  }

  const subtractValue = () => {
    setCounter(counter - 1)
  }

  return (
    <>
      <h1>Counter Project</h1>
      <h2>counter value: {counter}</h2>
<button
onClick={addValue}
>Add value</button>
<br />


<button
onClick={subtractValue}
>Subtract value</button>
    </>
  )
}

export default App
