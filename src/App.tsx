import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { LanguageProvider } from './i18n/LanguageContext'
import { AppStateProvider } from './context/AppStateContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { EditorialModals } from './components/EditorialModals'
import { HomePage } from './pages/HomePage'
import { ResidentialIpPage } from './pages/ResidentialIpPage'
import { PricingPage } from './pages/PricingPage'
import { UseCasePage } from './pages/UseCasePage'
import { FaqPage } from './pages/FaqPage'
import { HelpPage } from './pages/HelpPage'
import { OrderPage } from './pages/OrderPage'
import { LoginPage, RegisterPage } from './pages/AuthPages'
import { DashboardPage } from './pages/DashboardPage'
import { AboutPage, PrivacyPage, StatusPage, TermsPage } from './pages/InfoPages'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <LanguageProvider>
      <AppStateProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <ScrollManager />
          <div className="flex min-h-screen flex-col bg-canvas text-ink">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/residential-ip" element={<ResidentialIpPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/use-cases" element={<Navigate to="/use-cases/ecommerce" replace />} />
                <Route path="/use-cases/:slug" element={<UseCasePage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/help" element={<HelpPage />} />
                <Route path="/order" element={<OrderPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/status" element={<StatusPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <EditorialModals />
          </div>
        </BrowserRouter>
      </AppStateProvider>
    </LanguageProvider>
  )
}
