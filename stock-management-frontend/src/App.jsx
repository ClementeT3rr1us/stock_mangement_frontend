import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import appLogo from './assets/logo.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="login-body">
      <div className="login-card">
        <img src={appLogo} width={100} height={100} />
        <h2>
          Stock Management
        </h2>
      </div>
    </div>
      
    </>
  )
}

export default App
