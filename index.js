// --- DATA STORE ---
const teamData = [
  {
    // Person 1: Ethical Hacking & Digital Marketing
    firstName: "Fahim", 
    lastName: "Islam",
    color: "#00D26A", 
    skills: {
      marquee: [
        "Ethical Hacking",
        "Red Teaming",
        "CTF Player",
        "Offensive Security",
        "Lead Generation",
        "Digital Marketing",
        "Linux",
        "Python",
        "Singer",
        "Reconnaissance",
      ],
      grid: [
        {
          icon: "fas fa-user-secret",
          color: "#00D26A",
          name: "Red Teaming Goal",
        },
        {
          icon: "fas fa-bullhorn",
          color: "#FF4D4D",
          name: "Digital Marketing",
        },
        { icon: "fas fa-filter", color: "#FFA500", name: "Lead Gen Expert" },
        {
          icon: "fas fa-terminal",
          color: "#000000",
          name: "Offensive Security",
        },
        { icon: "fas fa-graduation-cap", color: "#4D79FF", name: "CS Diploma" },
      ],
    },
    education: [
      {
        year: "2023 - Present",
        title: "Ethical Hacking & Cyber Security",
        school: "Self-Paced / Certifications",
        desc: "Beginner learner focused on CTF challenges, offensive security methodologies, and Red Teaming goals.",
      },
      {
        year: "2023 - Present",
        title: "Diploma in Computer Science",
        school: "Technology Institute",
        desc: "Solid foundation in computer science principles, networking, and programming.",
      },
      {
        year: "2018 - Present",
        title: "Lead Generation Expert",
        school: "Fiverr / Freelance",
        desc: "Proven track record in digital marketing and B2B lead generation.",
      },
    ],
    services: [
      {
        icon: "fas fa-shield-alt",
        title: "Offensive Security",
        features: [
          "Vulnerability Assessment",
          "Penetration Testing (Basic)",
          "Security Awareness",
        ],
        color: "#00D26A",
      },
      {
        icon: "fas fa-bullseye",
        title: "Digital Marketing",
        features: [
          "B2B Lead Generation",
          "Targeted Email Lists",
          "Market Research",
        ],
        color: "#00D26A",
      },
      {
        icon: "fas fa-laptop-code",
        title: "Tech Consultation",
        features: ["IT Support", "Network Basics", "System Administration"],
        color: "#00D26A",
      },
    ],
    contact: {
      email: "fahimislam01400295041@gmail.com",
      phone: "+880 1400295041",
    },
    socials: [
      { name: "LinkedIn", url: "#", icon: "fab fa-linkedin" },
      { name: "TryHackMe", url: "#", icon: "fas fa-flag" },
      { name: "Fiverr", url: "#", icon: "fas fa-briefcase" },
    ],
  },
  {
    // Person 2: Shopify Developer & GMC Expert
    firstName: "MD", // Placeholder name
    lastName: "Sadit",
    color: "#96bf48", // Shopify Green
    skills: {
      marquee: [
        "Shopify Development",
        "Google Merchant Center",
        "Liquid",
        "E-commerce SEO",
        "Google Ads",
        "Store Optimization",
        "HTML/CSS",
        "JavaScript",
        "Troubleshooting",
      ],
      grid: [
        { icon: "fab fa-shopify", color: "#96bf48", name: "Shopify Dev" },
        { icon: "fab fa-google", color: "#4285F4", name: "GMC Expert" },
        { icon: "fas fa-shopping-cart", color: "#FF9900", name: "E-commerce" },
        { icon: "fas fa-bug", color: "#FF4D4D", name: "Fixing & Audits" },
        { icon: "fas fa-code", color: "#61DAFB", name: "Custom Coding" },
      ],
    },
    education: [
      {
        year: "2021 - Present",
        title: "Shopify Partner",
        school: "Shopify Academy",
        desc: "Certified in theme development and store architecture.",
      },
      {
        year: "2023 - Present",
        title: "Diploma in Computer Science",
        school: "Technology Institute",
        desc: "Solid foundation in computer science principles, networking, and programming.",
      },
      {
        year: "2018 - 2020",
        title: "Frontend Development",
        school: "Web Dev Bootcamp",
        desc: "Mastery of HTML, CSS, and JavaScript for custom e-commerce solutions.",
      },
    ],
    services: [
      {
        icon: "fab fa-shopify",
        title: "Shopify Development",
        features: [
          "Custom Store Setup",
          "Theme Customization",
          "Speed Optimization",
        ],
        color: "#96bf48",
      },
      {
        icon: "fas fa-tools",
        title: "GMC Solutions",
        features: [
          "Suspension Fixing",
          "Misrepresentation Fixes",
          "Product Feed Approval",
        ],
        color: "#96bf48",
      },
      {
        icon: "fas fa-chart-line",
        title: "Store Growth",
        features: ["E-commerce SEO", "Conversion Rate Opt", "Google Ads Setup"],
        color: "#96bf48",
      },
    ],
    contact: {
      email: "mdsadit012@gmail.com",
      phone: "+880 1884291776",
    },
    socials: [
      { name: "LinkedIn", url: "#", icon: "fab fa-linkedin" },
      { name: "Shopify", url: "#", icon: "fab fa-shopify" },
      { name: "Twitter", url: "#", icon: "fab fa-twitter" },
    ],
  },
  {
    // Person 3: Trading & Business Management
    firstName: "MD", // Placeholder name
    lastName: "Siam",
    color: "#4D79FF", // Corporate Blue
    skills: {
      marquee: [
        "Financial Trading",
        "Business Management",
        "Risk Analysis",
        "Market Strategy",
        "Forex",
        "Stocks",
        "Leadership",
        "Economics",
        "Portfolio Mgmt",
      ],
      grid: [
        { icon: "fas fa-chart-bar", color: "#4D79FF", name: "Market Analysis" },
        { icon: "fas fa-briefcase", color: "#333333", name: "Business Mgmt" },
        { icon: "fas fa-hand-holding-usd", color: "#00D26A", name: "Trading" },
        { icon: "fas fa-balance-scale", color: "#FFA500", name: "Risk Mgmt" },
        { icon: "fas fa-users", color: "#FF4D4D", name: "Leadership" },
      ],
    },
    education: [
      {
        year: "2023 - Present",
        title: "Diploma in Computer Science",
        school: "Technology Institute",
        desc: "Solid foundation in computer science principles, networking, and programming.",
      },
      {
        year: "2020 - Present",
        title: "Professional Trader",
        school: "Independent / Mentorship",
        desc: "Active trading in Forex and Stock markets with a focus on technical analysis.",
      },
      {
        year: "2023",
        title: "Financial Analysis",
        school: "CFA Institute (Level 1)",
        desc: "Candidate for Chartered Financial Analyst, focusing on investment tools.",
      },
    ],
    services: [
      {
        icon: "fas fa-chart-line",
        title: "Trading Strategy",
        features: [
          "Technical Analysis",
          "Market Forecasting",
          "Investment Planning",
        ],
        color: "#4D79FF",
      },
      {
        icon: "fas fa-building",
        title: "Business Mgmt",
        features: [
          "Strategic Planning",
          "Operational Efficiency",
          "Team Leadership",
        ],
        color: "#4D79FF",
      },
      {
        icon: "fas fa-piggy-bank",
        title: "Financial Consult",
        features: [
          "Portfolio Management",
          "Risk Assessment",
          "Capital Allocation",
        ],
        color: "#4D79FF",
      },
    ],
    contact: {
      email: "mdsitam12@gmail.com",
      phone: "880 1306917947",
    },
    socials: [
      { name: "LinkedIn", url: "#", icon: "fab fa-linkedin" },
      { name: "TradingView", url: "#", icon: "fas fa-chart-area" },
      { name: "Twitter", url: "#", icon: "fab fa-twitter" },
    ],
  },
];

document.addEventListener("DOMContentLoaded", () => {
  // --- DOM ELEMENTS ---
  const slides = document.querySelectorAll(".slide-container");
  const indicators = document.querySelectorAll(".indicator");
  const blob = document.getElementById("hero-blob");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");
  // Mobile Nav Buttons (Optional if needed in future, currently handled by same logic if IDs match)
  const nextBtnMobile = document.getElementById("nextBtnMobile");
  const prevBtnMobile = document.getElementById("prevBtnMobile");

  // Dynamic Containers
  const brandNameElement = document.getElementById("brand-name");
  const skillsContainer = document.getElementById("skills-container");
  const educationTimeline = document.getElementById("education-timeline");
  const servicesContainer = document.getElementById("services-container");
  const contactInfo = document.getElementById("contact-info");
  const formHeader = document.getElementById("form-header");
  const footerSocials = document.getElementById("footer-socials");
  const contentWrappers = document.querySelectorAll(".fade-content");

  // Mobile Menu Logic
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
    });
  });

  let currentIndex = 0;
  let isAnimating = false;

  // --- RENDER FUNCTION ---
  function renderDynamicContent(index) {
    const data = teamData[index];

    // 1. UPDATE BRAND LOGO (Left Navigation)
    // Updates "TRIAD" to "ELENA", "MARCUS", etc.
    brandNameElement.innerText = data.firstName.toUpperCase();

    // 2. Fade Out
    contentWrappers.forEach((el) => el.classList.remove("visible"));

    setTimeout(() => {
      // 3. Update Content

      // Skills (Marquee & Grid)
      let marqueeHTML = `<div class="ticker-wrap opacity-60 hover:opacity-100 transition-opacity duration-500 mb-16"><div class="ticker font-display text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-600 to-white/50">`;
      const marqueeItems = [...data.skills.marquee, ...data.skills.marquee];
      marqueeItems.forEach((item) => {
        marqueeHTML += `<span class="ticker-item">${item}</span>`;
      });
      marqueeHTML += `</div></div>`;

      // Use flex-wrap instead of rigid grid-cols-4 to allow any number of items
      let skillsGridHTML = `<div class="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">`;
      data.skills.grid.forEach((skill) => {
        skillsGridHTML += `
                            <div class="flex-grow-0 flex-shrink-0 w-[calc(50%-1.5rem)] sm:w-[calc(33.333%-1.5rem)] md:w-[calc(25%-1.5rem)] lg:w-[calc(20%-1.5rem)] min-w-[140px] p-4 border border-white/10 rounded-xl bg-white/5 flex items-center gap-3 hover:bg-white/10 transition-colors justify-center md:justify-start">
                                <i class="${skill.icon} text-2xl" style="color: ${skill.color}"></i> 
                                <span class="text-sm font-medium whitespace-nowrap">${skill.name}</span>
                            </div>
                        `;
      });
      skillsGridHTML += `</div>`;

      skillsContainer.innerHTML = marqueeHTML + skillsGridHTML;

      // Update Education
      let timelineHTML = '<div class="timeline-line bg-white/10"></div>';
      data.education.forEach((edu, i) => {
        timelineHTML += `
                            <div class="timeline-card mb-12 relative group">
                                <div class="timeline-dot" style="background: ${data.color}"></div>
                                <div class="bg-[#171717] p-6 rounded-2xl border border-white/5 hover:border-[${data.color}] transition-all duration-300 shadow-lg transform group-hover:translate-x-2">
                                    <span class="text-xs font-bold tracking-widest uppercase mb-2 block" style="color: ${data.color}">${edu.year}</span>
                                    <h3 class="text-xl font-bold font-display mb-1">${edu.title}</h3>
                                    <div class="text-sm text-gray-400 mb-4 italic">${edu.school}</div>
                                    <p class="text-gray-500 text-sm leading-relaxed">${edu.desc}</p>
                                </div>
                            </div>
                        `;
      });
      educationTimeline.innerHTML = timelineHTML;

      // Update Services (BULLET POINTS RENDER)
      let servicesHTML = "";
      data.services.forEach((srv) => {
        // Generate LI elements
        let featuresList = "";
        srv.features.forEach((feature) => {
          featuresList += `<li class="flex items-start text-sm text-gray-400"><span class="mr-2 text-[${data.color}]" style="color:${data.color}">•</span> ${feature}</li>`;
        });

        servicesHTML += `
                            <div class="bg-dark p-8 md:p-10 border border-white/5 hover:border-[${srv.color}] transition-all duration-500 group rounded-xl">
                                <div class="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center mb-8 group-hover:bg-[${srv.color}] transition-colors" style="background-color: rgba(255,255,255,0.05)">
                                    <i class="${srv.icon} text-white text-xl"></i>
                                </div>
                                <h3 class="text-2xl font-bold mb-6 font-display">${srv.title}</h3>
                                <ul class="space-y-3">
                                    ${featuresList}
                                </ul>
                            </div>
                        `;
      });
      servicesContainer.innerHTML = servicesHTML;

      // Update Contact
      contactInfo.innerHTML = `
                         <a href="mailto:${data.contact.email}" class="text-2xl md:text-3xl font-display font-bold text-white hover:text-[${data.color}] transition-colors flex items-center gap-3">
                            <i class="far fa-envelope text-xl"></i> ${data.contact.email}
                        </a>
                        <a href="tel:${data.contact.phone}" class="text-xl text-gray-400 hover:text-white transition-colors flex items-center gap-3">
                            <i class="fas fa-phone text-sm"></i> ${data.contact.phone}
                        </a>
                    `;
      formHeader.innerHTML = `Send Message to <span style="color: ${data.color}">${data.firstName}</span>`;

      // Update Footer Socials
      let socialsHTML = "";
      data.socials.forEach((social) => {
        socialsHTML += `<a href="${social.url}" class="hover:text-white transition-colors flex items-center gap-2"><i class="${social.icon}"></i> ${social.name}</a>`;
      });
      footerSocials.innerHTML = socialsHTML;

      // 4. Fade In
      contentWrappers.forEach((el) => el.classList.add("visible"));
    }, 400);
  }

  // --- HERO SLIDER LOGIC ---
  function updateSlide(index) {
    if (isAnimating) return;
    isAnimating = true;

    // Hero Slider Visuals
    slides.forEach((slide) => slide.classList.remove("active"));
    indicators.forEach((ind) => {
      ind.style.opacity = "0.2";
      ind.style.width = "3rem";
    });

    slides[index].classList.add("active");
    const currentInd = document.getElementById(`ind-${index}`);
    currentInd.style.opacity = "1";
    currentInd.style.width = "5rem";

    // Update Blob Color
    const color = slides[index].getAttribute("data-color");
    blob.style.background = `radial-gradient(circle, ${color} 0%, rgba(0,0,0,0) 70%)`;

    // TRIGGER CONTENT UPDATE
    renderDynamicContent(index);

    setTimeout(() => {
      isAnimating = false;
    }, 800);
  }

  // Event Listeners for Desktop and Mobile Arrows
  const handleNext = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlide(currentIndex);
  };

  const handlePrev = () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlide(currentIndex);
  };

  if (nextBtn) nextBtn.addEventListener("click", handleNext);
  if (prevBtn) prevBtn.addEventListener("click", handlePrev);
  if (nextBtnMobile) nextBtnMobile.addEventListener("click", handleNext);
  if (prevBtnMobile) prevBtnMobile.addEventListener("click", handlePrev);

  // Initialize First View
  updateSlide(0);

  // --- SCROLL ANIMATION LOGIC ---
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll(".reveal");
  revealElements.forEach((el) => observer.observe(el));
});
