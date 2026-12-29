import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import Home from './pages/Home'
import Projects from './pages/Projects'
import ErpCase from './pages/Projects/ErpCase'
import About from './pages/About'
import Contact from './pages/Contact'

export function AppRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode='wait'>
      <Routes location={location} key={location.pathname}>
        <Route path='/' element={<Home />} />
        <Route path='/projetos' element={<Projects />} />
        <Route path='/projetos/integracoes-erp' element={<ErpCase />} />
        <Route path='/sobre' element={<About />} />
        <Route path='/contato' element={<Contact />} />
      </Routes>
    </AnimatePresence>
  )
}
