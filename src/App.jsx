import { Routes, Route } from 'react-router-dom'
import './assets/css/App.css'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Favorites from './pages/Favorites'


function App() {

  return (
    <>
      <div>
        <Navbar />
      </div>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </>

  )
}

export default App
