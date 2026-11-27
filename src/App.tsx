import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Layout from '@/components/Layout'
import { Toaster } from '@/components/ui/toaster'
import About from '@/pages/About'
import ClientArea from '@/pages/ClientArea'
import CollaboratorArea from '@/pages/CollaboratorArea'
import Contact from '@/pages/Contact'
import Index from '@/pages/Index'
import LegalPage from '@/pages/LegalPage'
import NotFound from '@/pages/NotFound'
import Retirements from '@/pages/Retirements'
import Security from '@/pages/Security'
import ServiceDetail from '@/pages/ServiceDetail'
import Services from '@/pages/Services'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          <Route path="/servicos" element={<Services />} />
          <Route path="/servicos/:slug" element={<ServiceDetail />} />
          <Route path="/aposentadorias" element={<Retirements />} />
          <Route path="/quem-somos" element={<About />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="/area-do-colaborador" element={<CollaboratorArea />} />
          <Route path="/area-do-cliente" element={<ClientArea />} />
          <Route path="/seguranca" element={<Security />} />
          <Route path="/politica-de-privacidade" element={<LegalPage type="privacy" />} />
          <Route path="/termos-de-uso" element={<LegalPage type="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <Toaster />
    </BrowserRouter>
  )
}
