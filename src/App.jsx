import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const featuresRef = useRef(null)
  const aboutRef = useRef(null)
  const contactRef = useRef(null)

  const features = [
    {
      icon: '🔧',
      title: '1С и автоматизация',
      description: 'Внедрение 1С:Предприятие, интеграция с сайтами, электронный документооборот, бухгалтерское и ИТ-сопровождение'
    },
    {
      icon: '📹',
      title: 'Видеонаблюдение и СКУД',
      description: 'IP и аналоговые системы, машинное зрение, контроль доступа, учёт рабочего времени, интеграция с кассами'
    },
    {
      icon: '🛡️',
      title: 'Информационная безопасность',
      description: 'Защита от DDoS, DLP, аудит ИБ, защита виртуальных сред, банкоматов и инфраструктуры, обучение персонала'
    },
    {
      icon: '🌐',
      title: 'Инфраструктура и сети',
      description: 'Проектирование и монтаж корпоративных сетей, облака SaaS, виртуализация, резервное копирование'
    }
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    // Intersection Observer для анимаций при скролле
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
        }
      })
    }, observerOptions)

    // Наблюдаем за элементами с классом animate-on-scroll
    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll')
    elementsToAnimate.forEach((el) => observer.observe(el))

    window.addEventListener('scroll', handleScroll)

    // Анимация статистики
    const animatedStats = new Set()

    const animateStat = (statElement) => {
      if (animatedStats.has(statElement)) return
      animatedStats.add(statElement)

      const target = parseInt(statElement.getAttribute('data-target') || '0')
      const suffix = statElement.textContent.replace(/\d/g, '')
      let current = 0
      const increment = target / 50
      const duration = 1500
      const stepTime = duration / 50

      const timer = setInterval(() => {
        current += increment
        if (current >= target) {
          current = target
          clearInterval(timer)
        }
        statElement.textContent = Math.floor(current) + suffix
      }, stepTime)
    }

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
          const statNumber = entry.target.querySelector('.stat-number')
          if (statNumber) {
            setTimeout(() => animateStat(statNumber), 200)
          }
        }
      })
    }, { threshold: 0.5 })

    const statItems = document.querySelectorAll('.stat-item')
    statItems.forEach((item) => statsObserver.observe(item))

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
      statsObserver.disconnect()
    }
  }, [])
  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">SmartSolutions</span>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Главная</a></li>
            <li><a href="#features">Направления</a></li>
            <li><a href="#about">О компании</a></li>
            <li><a href="#contact">Контакты</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="gradient-blob blob-1"></div>
          <div className="gradient-blob blob-2"></div>
          <div className="gradient-blob blob-3"></div>
        </div>
        <div className="container hero-content">
          <h1 className="hero-title animate-on-scroll">
            <span className="gradient-text">Умные решения</span>
            <br />для вашего бизнеса
          </h1>
          <p className="hero-description animate-on-scroll">
            Поставщик лицензионного ПО и системный интегратор. 1С, видеонаблюдение, СКУД, информационная безопасность,
            корпоративные сети — от проектирования до сопровождения. Ясные мысли. Свежие идеи. Умные решения.
          </p>
          <div className="hero-buttons animate-on-scroll">
            <button className="btn btn-primary">Начать работу</button>
            <button className="btn btn-secondary">Узнать больше</button>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features" ref={featuresRef}>
        <div className="container">
          <h2 className="section-title animate-on-scroll">Наши направления</h2>
          <p className="section-subtitle animate-on-scroll">
            Комплексный подход к ИТ-инфраструктуре — от лицензий и оборудования до внедрения и поддержки
          </p>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div
                key={index}
                className="feature-card animate-on-scroll"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Company Section — как на gk-ur.ru */}
      <section id="about" className="about-company" ref={aboutRef}>
        <div className="container">
          <h2 className="section-title animate-on-scroll">О компании</h2>

          {/* Блок 1: Кто мы такие */}
          <div className="company-block animate-on-scroll">
            <div className="company-block-icon">👥</div>
            <div className="company-block-content">
              <h3 className="company-block-title">Кто мы такие?</h3>
              <p>
                ГК «Умные решения» (SmartSolutions) — широкопрофильный системный интегратор в сфере информационных технологий, информационной и физической безопасности. Работаем на рынке с 2010 года. Основная экспертиза — создание, защита, модернизация и автоматизация ИТ-инфраструктуры компаний любых масштабов. Мы комплексно подходим к решению задач наших клиентов: от самой идеи до её полноценной реализации — и остаёмся с вами на всех этапах.
              </p>
            </div>
          </div>

          {/* Блок 2: Что мы делаем */}
          <div className="company-block company-block-reverse animate-on-scroll">
            <div className="company-block-icon">⚙️</div>
            <div className="company-block-content">
              <h3 className="company-block-title">Что мы делаем?</h3>
              <p>
                Подбираем лицензионное ПО и оборудование, поставляем, привозим и увозим технику. Проектируем и монтируем сети, проводим кабели, подключаем системы. Ремонтируем, обновляем, меняем компоненты. Консультируем по выбору решений, обучаем персонал, проектируем и внедряем системы автоматизации. Настраиваем, дорабатываем под ваши процессы, тестируем и запускаем в эксплуатацию. Демонстрируем, рассказываем и показываем — как это работает и почему это выгодно. Если ваш вопрос связан с компьютером, ПО или инфраструктурой — скорее всего, мы сможем на него ответить. Это служба одного окна в мире программного обеспечения и компьютерного оборудования.
              </p>
            </div>
          </div>

          {/* Блок 3: Чего мы добились */}
          <div className="company-block animate-on-scroll">
            <div className="company-block-icon">🏆</div>
            <div className="company-block-content">
              <h3 className="company-block-title">Чего мы добились?</h3>
              <p>
                Слаженная команда и доверие партнёров — это то, чем мы можем гордиться уже сейчас. Нашу команду признали лучшим игроком-интегратором в IT-отрасли в Приволжском федеральном округе. Мы долго к этому шли и останавливаться ещё слишком рано. Выполнено более 500 проектов: внедрение 1С, видеонаблюдение, СКУД, информационная безопасность, корпоративные сети, облачные решения. Среди клиентов — госструктуры, промышленность, ритейл и малый бизнес. Останавливаться на достигнутом не планируем.
              </p>
            </div>
          </div>

          {/* Статистика */}
          <div className="company-stats animate-on-scroll">
            <div className="company-stat-item">
              <span className="company-stat-value">15+ лет</span>
              <span className="company-stat-label">На рынке ИТ-услуг и системной интеграции</span>
            </div>
            <div className="company-stat-divider"></div>
            <div className="company-stat-item">
              <span className="company-stat-value">500+</span>
              <span className="company-stat-label">Реализованных проектов в разных отраслях</span>
            </div>
            <div className="company-stat-divider"></div>
            <div className="company-stat-item">
              <span className="company-stat-value">100+</span>
              <span className="company-stat-label">Партнёров и лицензий ведущих вендоров</span>
            </div>
          </div>

          {/* Блок 4: Чем можем помочь */}
          <div className="company-block company-block-reverse company-block-cta animate-on-scroll">
            <div className="company-block-icon">🤝</div>
            <div className="company-block-content">
              <h3 className="company-block-title">Чем можем помочь вам?</h3>
              <p>
                Мы всегда готовы принять участие в новых увлекательных проектах, так или иначе связанных с ИТ-отраслью. Готовы оказать консультационную поддержку и подключиться на любом этапе развития вашего бизнеса: аудит текущей инфраструктуры, выбор решений, проектирование, внедрение, обучение, абонентское обслуживание. Каждый клиент — от простого предпринимателя до ИТ-директора крупной организации — узнает от нас о всех возможностях, которые предоставляют информационные технологии.
              </p>
            </div>
          </div>

          {/* CTA блок */}
          <div className="company-cta animate-on-scroll">
            <div className="company-cta-text">
              <h4>Мы всегда рады новым знакомствам!</h4>
              <p>Подберём решения для вашей задачи. Просто расскажите нам о ней — оставим заявку или позвоним.</p>
            </div>
            <div className="company-cta-action">
              <a href="#contact" className="btn btn-primary">Перезвонить вам?</a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact" ref={contactRef}>
        <div className="container">
          <h2 className="section-title animate-on-scroll">Свяжитесь с нами</h2>
          <p className="section-subtitle animate-on-scroll">
            Оставьте заявку — мы перезвоним, обсудим задачу и подберём оптимальное решение
          </p>
          <div className="contact-form-wrapper animate-on-scroll">
            <form className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="Ваше имя" className="form-input" />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Телефон" className="form-input" />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email" className="form-input" />
              </div>
              <div className="form-group">
                <textarea
                  placeholder="Опишите вашу задачу или вопрос"
                  rows="5"
                  className="form-input"
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-large">
                Отправить сообщение
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="logo">
                <span className="logo-icon">⚡</span>
                <span className="logo-text">SmartSolutions</span>
              </div>
              <p>Поставщик проверенный временем. Подберём решения для вашей задачи — просто расскажите нам о ней!</p>
            </div>
            <div className="footer-section">
              <h4>Навигация</h4>
              <ul>
                <li><a href="#home">Главная</a></li>
                <li><a href="#features">Направления</a></li>
                <li><a href="#about">О компании</a></li>
                <li><a href="#contact">Контакты</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Контакты</h4>
              <ul>
                <li>📧 kzn@gk-ur.ru</li>
                <li>📱 +7 (843) 210-26-05</li>
                <li>📍 Казань, пр. Ямашева, 37А</li>
                <li>🕐 8:00 — 18:00</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 ГК «Умные решения». Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App