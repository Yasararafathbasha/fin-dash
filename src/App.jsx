import React, { useState, createContext } from "react"
import './App.css'
import Dashboard from './pages/Dashboard'

import ContentPage from "./pages/ContentPage";

// 🌗 Create Theme Context
export const ThemeContext = createContext();

function App() {

      const [darkMode, setDarkMode] = useState(true);

  // 🔥 Global Theme Styles
  const bgTheme = darkMode
    ? "bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617]"
    : "bg-gradient-to-br from-gray-100 to-white";

  const textPrimary = darkMode ? "text-white" : "text-gray-900";

  return (
    <>

      <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      <div className={`min-h-screen ${bgTheme} ${textPrimary} transition duration-500`}>
        
        {/* 🌈 Global Glow (only dark) */}
        {darkMode && (
          <>
            <div className="fixed top-0 left-0 w-72 h-72 bg-purple-500 opacity-20 blur-3xl"></div>
            <div className="fixed bottom-0 right-0 w-72 h-72 bg-blue-500 opacity-20 blur-3xl"></div>
          </>
        )}

        {/* Your Page */}
        {/* <ContentPage /> */}
        <Dashboard/>
        
      </div>
    </ThemeContext.Provider>
    </>
  );
}

export default App;
        




        {/* <div className=" min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-900 p-6"> */}

       {/* <Dashboard/>  */}
    {/* </div> */}
      {/* <h1 className='font-bold underline'>heyyy!!</h1>
      <Dashboard/>
      <Navbar/> */}
    {/* </> */}
  // )
// }

// export default App
