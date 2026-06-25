import Navbar from '../components/Navbar'
import FooterSection from '../components/FooterSection'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Contact from '../pages/Contact'

const ClientRoutes = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="" element={<Home/>} />
        <Route path="contact" element={<Contact/>} />
      </Routes>
      <FooterSection />
    </>
  )
} 

export default ClientRoutes
