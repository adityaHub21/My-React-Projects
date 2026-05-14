import { useState } from 'react';
import './App.css'
import Dashboard from './components/Dashboard';
import Profile from './components/Profile';
import UserContext from './UserContext';
import ThemeContext from './ThemeContext';
import Box from './components/Box';

function App() {

  const user = "Aditya";

  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <>
      <h1>Welcome to my Context API App...</h1>
      <UserContext.Provider value={user}>
        <Dashboard />
        <Profile />
      </UserContext.Provider>

      <h1>Theme Context App</h1>

      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <button onClick={toggleTheme}>
          Switch to {theme === "light" ? "dark" : "light"} mode
        </button>
        <Box />

      </ThemeContext.Provider>
    </>
  )
}

export default App
