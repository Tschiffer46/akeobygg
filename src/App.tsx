import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Hem from './pages/Hem'
import OmOss from './pages/OmOss'
import Tjanster from './pages/Tjanster'
import Projekt from './pages/Projekt'
import Kontakt from './pages/Kontakt'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Hem />} />
          <Route path="/om-oss" element={<OmOss />} />
          <Route path="/tjanster" element={<Tjanster />} />
          <Route path="/projekt" element={<Projekt />} />
          <Route path="/kontakt" element={<Kontakt />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
