import { useState } from 'react'

import './App.css'
import InterviewPage from './Components/Interview/InterviewPage'
import TopBar from './Components/Interview/TopBar'
import CompilerPage from './Components/compiler/CompilerPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <TopBar /> */}
      <InterviewPage  />

      {/* <CompilerPage /> */}
    </>
  )
}

export default App
