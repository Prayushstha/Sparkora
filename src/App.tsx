import { useState } from 'react'
import './App.css'
import { SiteHeader } from './components/header/header'

function App() {
  const [theme,setTheme] = useState<boolean>(false);
  return (
    <SiteHeader theme={theme} setTheme={setTheme} />
  )
}
export default App
