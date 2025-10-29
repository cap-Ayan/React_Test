import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Page1 from './pages/Page1'
import Page2 from './pages/Page2'
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <div className='bg-white text-black'>
      <nav style={{ paddingInline:50,padding: 20, borderBottom: '1px solid #ddd',display: 'flex',justifyContent: 'center',gap: '80px' }}>
        <Link to="/" style={{ marginRight: 10 }}>Cosmetics</Link>
        <Link to="/page1" style={{ marginRight: 10 }}>Furniture</Link>
        <Link to="/page2">Grocery</Link>
      </nav>

      <main style={{ padding: 10 }} className='flex justify-center'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/page1" element={<Page1 />} />
          <Route path="/page2" element={<Page2 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App