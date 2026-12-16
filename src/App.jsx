import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PromoBanner from './components/PromoBanner'
import Navbar from './components/Navbar'
import SnowfallOverlay from './components/SnowfallOverlay'
import Hero from './components/Hero'
import InfoSections from './components/InfoSections'
import CoursesSection from './components/CoursesSection'
import TeamSection from './components/TeamSection'
import ReviewsSection from './components/ReviewsSection'
import NewsSection from './components/NewsSection'
import EnrollSection from './components/EnrollSection'
import FaqSection from './components/FaqSection'
import Footer from './components/Footer'
import CourseDetailPage from './pages/CourseDetailPage'
import MarqueeTicker from './components/MarqueeTicker'
import NeonSweepText from './components/NeonSweepText'
import LibertexPartnerSection from './components/LibertexPartnerSection'

// Включай/выключай зимний стиль вручную: true — зима, false — обычный режим
const WINTER_MODE = true

function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeTicker winterMode={WINTER_MODE} speedSeconds={30} />
      <InfoSections />
      <CoursesSection />
      <NeonSweepText />
      <TeamSection />
      <NewsSection />
      <ReviewsSection />
      <LibertexPartnerSection />
      <EnrollSection />
      <FaqSection />
    </>
  )
}

export default function App() {
  const [bannerDismissed, setBannerDismissed] = useState(false)

  const promoConfig = {
    isActive: true, // Поставь false, когда объявление не нужно
    badge: 'НАБОР PREMIUM',
    text: 'Открыт набор на онлайн и офлайн формат Premium по XAU/USD',
    targetDate: '2026-12-24T23:59:59',
    ctaText: 'Занять место',
    ctaLink: '/?course=premium#enroll',
  }

  // const promoConfig = {
  //   isActive: true,
  //   type: 'news',
  //   badge: 'US NFP • HIGH IMPACT',
  //   text: 'Публикация Non-Farm Payrolls — ожидаем импульс по XAU/USD',
  //   forecast: '185K',
  //   previous: '210K',
  //   targetDate: '2026-12-18T19:30:00+06:00',
  //   ctaText: 'Разбор в Telegram',
  //   ctaLink: 'https://t.me/...',
  // }

  return (
    <Router>
      <div
        className={`relative flex min-h-screen flex-col text-zinc-100 transition-colors duration-500 selection:bg-amber-400/25 selection:text-amber-200 ${
          WINTER_MODE
            ? 'bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.08),transparent_55%),#09090b]'
            : 'bg-zinc-950'
        }`}
      >
        {/* Падающие снежинки в зимнем режиме */}
        <SnowfallOverlay active={WINTER_MODE} />

        {/* Верхняя закреплённая зона: объявление с таймером + навигация */}
        <div className="sticky top-0 z-50 w-full">
          {!bannerDismissed && (
            <PromoBanner
              config={promoConfig}
              onClose={() => setBannerDismissed(true)}
            />
          )}
          <Navbar winterMode={WINTER_MODE} />
        </div>

        {/* Основной контент */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses/:slug" element={<CourseDetailPage />} />
          </Routes>
        </main>

        {/* Подвал */}
        <Footer winterMode={WINTER_MODE} />
      </div>
    </Router>
  )
}
