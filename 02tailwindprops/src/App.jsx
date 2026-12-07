import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/card.jsx'
function App() {
  let [count, setCount] = useState(0)
  let myobj = { 
    username: "John Doe" };
  return (
    <>
    <h1 className="bg-blue-500  text-white text-4xl p-10 rounded-xl">
      Hello! Tailwind CSS is Working.
    </h1>
    <div className="flex gap-5 p-10">
 <Card username="John Doe" btntext="Click me" /> 
  <Card username="Jane Smith" btntext="Learn More" />
 

    <Card username="Bob Johnson" btntext="click" />
    </div>
 
    </>
  )
}

export default App
