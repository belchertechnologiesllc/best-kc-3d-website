import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { Planning } from './pages/Planning'
import { Florals } from './pages/Florals'
import { Dance } from './pages/Dance'
import { OurStory } from './pages/OurStory'
import { Contact } from './pages/Contact'
import { Subscribe } from './pages/Subscribe'
import { FloralPortfolio } from './pages/FloralPortfolio'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="planning" element={<Planning />} />
          <Route path="florals" element={<Florals />} />
          <Route path="dance" element={<Dance />} />
          <Route path="our-story" element={<OurStory />} />
          <Route path="contact" element={<Contact />} />
          <Route path="subscribe" element={<Subscribe />} />
          <Route path="floral-portfolio" element={<FloralPortfolio />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
