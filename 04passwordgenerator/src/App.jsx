import { useState, useCallback, useEffect, useRef } from 'react'

import './App.css'

function App() {
  const [length, setLength] = useState(8)
const [numbersAllowed, setNumbersAllowed] = useState(false);
const [charAllowed, setCharAllowed] = useState(false);
const [password, setPassword] = useState("");

const passwordRef = useRef(null);

const passwordGenerator = useCallback(() => {
   let pass=""
   let str= "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(numbersAllowed){
      str+="0123456789"
    }
    if(charAllowed){
      str+="!@#$%^&*()-+"
    }

    for(let i=1; i<= length; i++){
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char)
    }
    setPassword(pass);
}, [length, numbersAllowed, charAllowed, setPassword]);

const copyPasswordToClipboard = useCallback(() => {
  passwordRef.current.select();
  window.navigator.clipboard.writeText(password);
}, [password]);

useEffect(() => {passwordGenerator()},[length, numbersAllowed, charAllowed, passwordGenerator]);
  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-xl px-4 py-8 my-8 text-orange-600 bg-gray-700'>
      <h1 className='text-xl font-bold mb-4 text-white'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
<input
type="text"
value={password}
className='outline-none w-full py-1 px-3'
placeholder='Password'
readonly
ref={passwordRef}
/>
<button
onClick={copyPasswordToClipboard}
className='bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 shirnk-0'>
  Copy</button>

      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input
          type="range"
          min="8"
          max="100"
          value={length}
          className='cursor-pointer'
          onChange={(e) => {setLength(e.target.value)}}
          />
          <label>Length: {length}</label>

        </div>
        <div className='flex items-center gap-x-1'>
          <input
            type="checkbox"
            checked={numbersAllowed}
            id='numberInput'
            onChange={() => setNumbersAllowed(prev => !prev)}
          />
      <label htmlFor='numberInput'>Numbers</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input
            type="checkbox"
            checked={charAllowed}
            id='charInput'
            onChange={() => setCharAllowed(prev => !prev)}
          />
      <label htmlFor='charInput'>Characters</label>
        </div>
      </div>
      <div className='flex justify-center mt-4'>
        <button
        onClick={passwordGenerator}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>
          Generate Password
        </button>
      </div>
    </div>
    </>
  )
}

export default App
