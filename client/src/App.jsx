import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='grid grid-cols-4 gap-4 bg-gray-400'>

      <div className='bg-amber-300 p-5'>1</div>
      <div className='bg-amber-300 p-5'>2</div>
      <div className='bg-amber-300 p-5'>3</div>
      <div className='bg-amber-300 p-5'>4</div>
      <div className='bg-amber-300 p-5'>5</div>
      
     </div>
    </>
  )
}

export default App
