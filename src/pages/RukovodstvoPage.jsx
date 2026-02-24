import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProfileCard from '../components/ProfileCard'
import ceoImage from '../assets/ceo.png'

export default function RukovodstvoPage() {
  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('animate-in')
      })
    }, observerOptions)
    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll')
    elementsToAnimate.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="team page-team">
      <div className="container">
        <nav className="page-breadcrumb animate-on-scroll">
          <Link to="/">Главная</Link>
          <span className="page-breadcrumb-sep">/</span>
          <span>Руководство</span>
        </nav>
        <h1 className="section-title page-title animate-on-scroll">Руководство</h1>
        <p className="section-subtitle animate-on-scroll">
          Люди, которые создают умные решения для вашего бизнеса
        </p>
        <div className="team-cards animate-on-scroll">
          <ProfileCard
            name="Александр Филиппов"
            title="технический директор"
            handle="ceo"
            status="Онлайн"
            contactText="Написать"
            avatarUrl={ceoImage}
            email="ceo@smartsolutions.example"
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={true}
            behindGlowEnabled
            innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
          />
        </div>
      </div>
    </section>
  )
}
