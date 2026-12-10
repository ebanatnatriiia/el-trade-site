import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PromoBanner from './components/PromoBanner'
import Navbar from './components/Navbar'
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

function HomePage() {
  return (
    <>
      <Hero />
      <InfoSections />
      <CoursesSection />
      <TeamSection />
      <ReviewsSection />
      <NewsSection />
      <EnrollSection />
      <FaqSection />
    </>
  )
}

export default function App() {
  const [bannerDismissed, setBannerDismissed] = useState(false)

  const promoConfig = {
    isActive: true, // Поставь false, когда объявление не нужно
    badge: 'НОВЫЙ ПОТОК',
    text: 'Практикум по торговле золотом XAU/USD — старт набора',
    targetDate: '2026-12-25T18:00:00',
    ctaText: 'Записаться',
    ctaLink: '/#enroll',
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-amber-400/25 selection:text-amber-200">
        {/* Верхняя закреплённая зона: объявление с таймером + навигация */}
        <div className="sticky top-0 z-50 w-full">
          {!bannerDismissed && (
            <PromoBanner
              config={promoConfig}
              onClose={() => setBannerDismissed(true)}
            />
          )}
          <Navbar />
        </div>

        {/* Основной контент */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses/:slug" element={<CourseDetailPage />} />
          </Routes>
        </main>

        {/* Подвал */}
        <Footer />
      </div>
    </Router>
  )
}
