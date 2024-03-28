import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Reservations from './pages/Reservations'
import Competitions from './pages/Competitions'
import Contacts from './pages/Contacts'
import Admin from './pages/Admin'
import Footer from './components/Footer'
import OneCompet from './pages/OneCompet'

function App() {
  return (
    <>
      <main >
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/reservations/' element={<Reservations />} />
          <Route path='/competitions/' element={<Competitions />} />
          <Route path='/competitions/:id' element={<OneCompet />} />
          <Route path='/contacts/' element={<Contacts />} />
          <Route path='/RP-admin/' element={<Admin />} />
          <Route path='/RP-admin/:option' element={<Admin />} />

        </Routes>
      </main>
      <Footer />
    </>

  )
}

export default App
