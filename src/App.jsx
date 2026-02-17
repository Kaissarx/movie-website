import { Routes, Route } from 'react-router-dom'
import './assets/css/App.css'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Favorites from './pages/Favorites'
import { MovieProvider } from './contexts/MovieContext';


function App() {

  return (
    <MovieProvider>
      <div>
        <Navbar />
      </div>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
      </ MovieProvider >

  )
}

export default App
