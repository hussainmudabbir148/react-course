import { useState } from "react"

function App() {
  const [color, setbgColor] = useState("olive")
  return (
    <div className="w-full h-screen duration-200"
    style={{ backgroundColor: color }}>
    <div className= "fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
     <div className="flex flex-wrap justify-center gap-3 bg-white shadow-lg px-3 py-2 rounded-3xl">
<button
onClick={()=> setbgColor("red")}
className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
style={{ backgroundColor: "red" }}
>Red</button>
<button
onClick={()=> setbgColor("yellow")}
className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
style={{ backgroundColor: "yellow" }}
>Yellow</button>
<button
onClick={()=> setbgColor("green")}
className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
style={{ backgroundColor: "green" }}
>Green</button>
<button
onClick={()=> setbgColor("black")}
className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
style={{ backgroundColor: "black" }}
>Black</button>
<button
onClick={()=> setbgColor("blue")}
className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
style={{ backgroundColor: "blue" }}
>Blue</button>
      </div> 
    </div>
    </div >
  )
}

export default App