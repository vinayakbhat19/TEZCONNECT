// Mobile menu toggle
function toggleMobileMenu() {
  const mobileNav = document.getElementById("mobileNav")
  mobileNav.classList.toggle("active")
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }

    // Close mobile menu if open
    const mobileNav = document.getElementById("mobileNav")
    mobileNav.classList.remove("active")
  })
})

// Form submission
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault()

  // Get form data
  const formData = new FormData(this)
  const name = formData.get("name")
  const email = formData.get("email")
  const message = formData.get("message")

  // Simple validation
  if (!name || !email || !message) {
    alert("Please fill in all fields")
    return
  }

  // Simulate form submission
  alert("Thank you for your message! We will get back to you soon.")
  this.reset()
})

// Language selector functionality
document.querySelector(".language-select").addEventListener("change", (e) => {
  const selectedLanguage = e.target.value

  // Simple language switching (you would implement actual translation logic here)
  const translations = {
    en: {
      subtitle: "Connecting Blue Collar Workers with Opportunities",
      description:
        "Find skilled workers or discover your next job opportunity. TEZ-CONNECT bridges the gap between talented blue collar professionals and employers who need their expertise.",
      findWorkers: "Find Workers",
      joinWorker: "Join as Worker",
    },
    es: {
      subtitle: "Conectando Trabajadores con Oportunidades",
      description:
        "Encuentra trabajadores calificados o descubre tu próxima oportunidad laboral. TEZ-CONNECT conecta profesionales talentosos con empleadores que necesitan su experiencia.",
      findWorkers: "Encontrar Trabajadores",
      joinWorker: "Unirse como Trabajador",
    },
    fr: {
      subtitle: "Connecter les Travailleurs avec les Opportunités",
      description:
        "Trouvez des travailleurs qualifiés ou découvrez votre prochaine opportunité d'emploi. TEZ-CONNECT fait le lien entre les professionnels talentueux et les employeurs qui ont besoin de leur expertise.",
      findWorkers: "Trouver des Travailleurs",
      joinWorker: "Rejoindre en tant que Travailleur",
    },
  }

  if (translations[selectedLanguage]) {
    const lang = translations[selectedLanguage]
    document.querySelector(".hero-subtitle").textContent = lang.subtitle
    document.querySelector(".hero-description").textContent = lang.description
    document.querySelector(".btn-primary").textContent = lang.findWorkers
    document.querySelector(".btn-secondary").textContent = lang.joinWorker
  }
})

// Add scroll effect to navbar
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(255, 255, 255, 0.95)"
    navbar.style.backdropFilter = "blur(10px)"
  } else {
    navbar.style.background = "white"
    navbar.style.backdropFilter = "none"
  }
})
