import { useEffect, useState } from 'react'
import Header from './components/Header'
import Form from './components/Form';
import './App.css'


function App() {

  const [theme, setTheme] = useState("dark");
  let buttonText = theme;
  function toggleTheme(){
    setTheme(prevTheme => prevTheme === "light" ? "dark" : "light");
  }

  
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <>
    <Header 
    onClick={toggleTheme}
    buttonText={theme === "dark mode" ? "light mode" : "dark mode"}/>
    <h1 className='hero-title'>Turn simple topics into high-performing content in seconds!</h1>
    <Form />
    </>
  )
}

export default App
