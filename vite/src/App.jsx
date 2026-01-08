import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("pink")

  return (
    <div className="w-full  h-screen fixed top-0 left-0"
    style={{backgroundColor : color}}>
      <div className='w-full h-screen'></div>
      <div className="fixed left-0 top-0 h-full w-40 bg-gray-800 text-white p-4">
        <h2 className="text-xl font-bold mb-4">Color Selector</h2>
        <div className="flex flex-col gap-8">
        <button 
        onClick={() => setColor('navy')}className="w-full text-black font-bold py-2 px-4 rounded mb-2"
        style={{backgroundColor: 'navy'}}>
          Navy
        </button>
        <button
        onClick={() => setColor('blue')} className="w-full text-black font-bold py-2 px-4 rounded mb-2"
        style={{backgroundColor: 'blue'}}>
          Blue
        </button>
        <button 
        onClick={() => setColor('skyblue')} className="w-full text-black font-bold py-2 px-4 rounded"
        style={{backgroundColor: 'skyblue'}}>
          Sky Blue
        </button>
        <button
        onClick={() => setColor('darkviolet')} className="w-full text-black font-bold py-2 px-4 rounded"
        style={{backgroundColor: 'darkviolet'}}>
          Dark Violet
        </button>
        <button 
        onClick={() => setColor('purple')} className="w-full text-black font-bold py-2 px-4 rounded"
        style={{backgroundColor: 'purple'}}>
          Purple
        </button>
        <button 
        onClick={() => setColor('violet')} className="w-full text-black font-bold py-2 px-4 rounded"
        style={{backgroundColor: 'violet'}}>
          Violet
        </button>
        </div>
    </div> 
    <div className="fixed right-0 top-0 h-full w-40 bg-gray-800 text-white p-4">
    <h2 className="text-xl font-bold mb-4">Color Selector</h2>
    <div className="flex flex-col gap-8">
        <button
        onClick={() => setColor('yellow')} className="w-full text-black font-bold py-2 px-4 rounded mb-2"
        style={{backgroundColor: 'yellow'}}>
          Yellow
        </button>
        <button 
        onClick={() => setColor('orange')} className="w-full text-black font-bold py-2 px-4 rounded mb-2"
        style={{backgroundColor: 'orange'}}>
          Orange
        </button>
        <button
        onClick={() => setColor('red')} className="w-full text-black font-bold py-2 px-4 rounded"
        style={{backgroundColor: 'red'}}>
          Red
        </button>
        <button
        onClick={() => setColor('crimson')} className="w-full text-black font-bold py-2 px-4 rounded"
        style={{backgroundColor: 'crimson'}}>
          Crimson
        </button>
        <button 
        onClick={() => setColor('pink')} className="w-full text-black font-bold py-2 px-4 rounded"
        style={{backgroundColor: 'pink'}}>
          Pink
        </button>
        <button 
        onClick={() => setColor('magenta')} className="w-full text-black font-bold py-2 px-4 rounded"
        style={{backgroundColor: 'magenta'}}>
          Magenta
        </button>
    </div>
    </div> 
    </div>

  )
}

export default App
