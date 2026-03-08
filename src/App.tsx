import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  
      <div className='navbar'>
        
        <ul className={'main'}>
          <li>MLMATE-Your fully automated machine learning pipeline!</li>
          <li>Home</li>
        </ul>
        
      </div>
      <div className='web'>
      <div className='card'>
        <text>hi</text>
      </div>
    </div>
    </>
  )
}

export default App
