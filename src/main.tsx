import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import '@fontsource/fredoka-one/index.css'
import '@fontsource-variable/nunito'
import './styles.css'
import { Layout } from './components/Layout'
import { Contact } from './pages/Contact'
import { Enroll } from './pages/Enroll'
import { Gallery } from './pages/Gallery'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Order } from './pages/Order'
import { ProgramPage } from './pages/ProgramPage'
import { SchedulePage } from './pages/SchedulePage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="programs/:slug" element={<ProgramPage />} />
          <Route path="courses" element={<Navigate to="/" replace />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="about" element={<Navigate to="/" replace />} />
          <Route path="enroll/:id" element={<Enroll />} />
          <Route path="schedule" element={<SchedulePage />} />
          <Route path="enrollment" element={<Order />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
