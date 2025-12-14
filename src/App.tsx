import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/homePage'
import UserPage from './pages/userPage'


function App() {

  return (
    <>
      <div>

      </div>

      <BrowserRouter>
        <nav>
          <div className="nav-container">
            <Link to="/user" className="nav-logo">
              Website
            </Link>
            <ul>
              <Link to="/user" className="nav-link">
                User
              </Link>
            </ul>
            {/* <button className="mobile-meun">=</button> */}
          </div>
        </nav>
        <Routes>
          <Route path="/user" element={<HomePage />}></Route>
          {/* <Route path="/about" element={<AboutPage/>}></Route>
          <Route path="/contact" element={<ContacPage/>}></Route> */}
          <Route path="/user/:id" element={<UserPage />}></Route>
        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
