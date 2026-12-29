(() => {
  const SEED_DATA = {
    settings: {
      site_title: 'Prof. Vishal Singh',
      meta_description: 'Prof. Vishal Singh, Assistant Professor in CSE at Parul University, Vadodara. Cloud computing, AWS, virtualization and cloud security.',
      nav_logo: 'Prof. Vishal Singh',
      talk_label: "Let's talk ↗",
      status_text: 'Open to relocation · Vadodara, India',
      hero_headline: 'Building *cloud* engineers, one class at a time.',
      hero_lead: "I'm **Vishal Kumar Singh**, Assistant Professor (CSE) at Parul University. I work on AWS, virtualization and cloud security.",
      hero_cta_label: 'View my work →',
      hero_cta_url: '#projects',
      hero_image_url: 'assets/img/teaching.webp',
      hero_image_alt: 'Vishal teaching an Information Security class at Parul University',
      about_kick: 'ABOUT',
      about_heading: 'Teacher, researcher, *builder.*',
      about_image_url: 'assets/img/about.webp',
      about_image_alt: 'Portrait of Vishal Kumar Singh',
      about_paragraphs: [
        'I am an Assistant Professor in Computer Science & Engineering at Parul University, specializing in Cloud Computing, AWS, Virtualization and Cloud Security.',
        'I am an M.Tech graduate and MCA Gold Medalist & University Topper, with a Scopus-indexed research publication. I have delivered AWS Academy curriculum and hands-on training, and led internship coordination for 1,500+ students with an 85% placement rate.'
      ],
      skills_kick: 'SKILLS',
      skills_heading: 'What I work with',
      experience_kick: 'EXPERIENCE',
      experience_heading: 'Work & education',
      research_kick: 'RESEARCH',
      research_heading: 'Publication',
      projects_kick: 'PROJECTS',
      projects_heading: 'Selected work',
      achievements_kick: 'ACHIEVEMENTS',
      achievements_heading: 'Milestones that *matter.*',
      gallery_kick: 'GALLERY',
      gallery_heading: 'Beyond the *classroom.*',
      contact_kick: 'CONNECT',
      contact_heading: "Let's stay *connected.*",
      formspree_endpoint: 'https://formspree.io/f/xyyozeaq',
      footer_text: '© 2026 Vishal Kumar Singh',
      resume_url: 'assets/Vishal-Kumar-Singh-Resume.pdf',
      resume_label: 'Download résumé ↓'
    },
    stats: [
      { value: '1,500+', label: 'Students coordinated' },
      { value: '85%', label: 'Placement rate' },
      { value: '9.23', label: 'MCA CGPA, Gold Medal' },
      { value: 'Scopus', label: 'Indexed publication' }
    ],
    badges: [
      { title: 'AWS Cloud', subtitle: 'EC2 · S3 · Lambda · IAM', position: 'top' },
      { title: '🏅 Gold Medalist', subtitle: 'University Topper, MCA', position: 'bottom' }
    ],
    social_links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/imvishalkrsingh/', icon_class: 'fa-brands fa-linkedin-in', badge_number: null },
      { label: 'GitHub', url: 'https://github.com/imvishalkrsingh', icon_class: 'fa-brands fa-github', badge_number: null },
      { label: 'Twitter / X', url: 'https://twitter.com/imvishalkrsingh/', icon_class: 'fa-brands fa-x-twitter', badge_number: null },
      { label: 'Instagram', url: 'https://www.instagram.com/imvishalkrsingh/', icon_class: 'fa-brands fa-instagram', badge_number: null },
      { label: 'Email', url: 'mailto:vishalkumarsingh162@gmail.com', icon_class: 'fa-solid fa-envelope', badge_number: null },
      { label: 'WhatsApp channel: Prof. Vishal Singh', url: 'https://whatsapp.com/channel/0029VbBIUOyLdQebCav93g2v', icon_class: 'fa-brands fa-whatsapp', badge_number: '1' },
      { label: 'WhatsApp channel: The Cloud Classroom', url: 'https://whatsapp.com/channel/0029VbB8Q1v9cDDVuC01sc0W', icon_class: 'fa-brands fa-whatsapp', badge_number: '2' }
    ],
    skill_categories: [
      { title: 'Cloud Computing', tags: ['AWS', 'EC2', 'S3', 'Lambda', 'IAM', 'VPC', 'SNS', 'DynamoDB', 'Cloud Architecture', 'Serverless'] },
      { title: 'Virtualization & Security', tags: ['VMware / Hypervisor concepts', 'Cloud Virtualization', 'AES-256', 'HMAC-SHA256', 'Secure Cloud Transmission'] },
      { title: 'Networking & OS', tags: ['TCP/IP', 'DNS', 'HTTP', 'Subnetting', 'Linux', 'Shell Scripting'] },
      { title: 'Programming & Tools', tags: ['Python', 'JavaScript', 'SQL', 'Git', 'GitHub', 'VS Code', 'Postman', 'Curriculum Design', 'Research Mentorship'] }
    ],
    experiences: [
      {
        period: 'April 2024 – Present',
        role: 'Assistant Professor',
        organization: 'Parul University, Vadodara',
        points: [
          'Teach Cloud Computing, Virtualization and Software Engineering to B.Tech students.',
          'Deliver AWS Cloud Foundations, Linux, Networking and Git & GitHub training.',
          'Conducted a Masterclass on Cloud Computing & AWS.',
          'Authored the undergraduate Virtualization and Cloud Computing curriculum with hands-on AWS labs.',
          'Led internship coordination for 1,500 students with an 85% placement rate.',
          'Guide final-year students on projects, research papers and viva preparation.',
          'Maintain UGC, NAAC and IQAC compliance documentation.'
        ]
      }
    ],
    education: [
      { period: '2024 – 2026', degree: 'M.Tech, Computer Science (Cloud Computing)', institution: 'Gyanveer University, Sagar' },
      { period: '2022 – 2024', degree: 'MCA, Cloud Computing', institution: 'SAGE University, Bhopal · CGPA 9.23 · Gold Medalist' },
      { period: '2018 – 2021', degree: 'Bachelor of Computer Applications', institution: 'IGNOU' },
      { period: '2016 – 2018', degree: 'Senior Secondary School', institution: 'BSEB, Patna' }
    ],
    publications: [
      {
        title: 'Real-Time Secure Cloud Transmission Framework for Agricultural Surveillance',
        venue: 'Journal of Applied Science and Technology Trends, Vol. 6, Special Issue, pp. 15–24, 2025 · Scopus indexed',
        points: [
          'Edge-to-cloud model combining YOLOv5 detection, AES-256 encryption and HMAC-SHA256 integrity checks.',
          '98.5% mAP@0.5 on 8,000 agricultural images; 0.17 s average encryption per image; SSIM 1.00.'
        ],
        paper_url: 'https://doi.org/10.38094/jastt605582',
        button_label: 'Read paper →'
      }
    ],
    projects: [
      {
        kind: 'featured',
        title: 'Scalable Serverless Document Processor',
        tags: ['AWS Lambda', 'S3', 'DynamoDB', 'SNS'],
        points: [
          'Event-driven pipeline that processes, resizes and secures uploaded documents.',
          'Real-time admin notifications, with access controlled by IAM roles and S3 bucket policies.'
        ]
      },
      {
        kind: 'featured',
        title: 'StudyNotion: EdTech Platform',
        tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Redux'],
        points: [
          'Role-based access for admins, instructors and students.',
          'REST APIs, payment gateway and Redux-driven content.'
        ]
      },
      {
        kind: 'mini',
        title: 'Password Generator',
        description: 'Choose a length, check strength and copy.',
        image_url: 'assets/img/password-generator.webp',
        image_alt: '',
        project_url: 'https://imvishalkrsingh.github.io/Password-Generator/'
      },
      {
        kind: 'mini',
        title: 'Weather App',
        description: 'Temperature, humidity and wind for any place.',
        image_url: 'assets/img/weather-app.webp',
        image_alt: '',
        project_url: 'https://imvishalkrsingh.github.io/weather-app/'
      },
      {
        kind: 'mini',
        title: 'Dev Detective',
        description: 'Look up GitHub user profiles and stats.',
        image_url: 'assets/img/dev-detective.webp',
        image_alt: '',
        project_url: 'https://imvishalkrsingh.github.io/Dev-detective/'
      },
      {
        kind: 'mini',
        title: 'Tic-Tac-Toe',
        description: 'A two-player game in HTML, CSS and JavaScript.',
        image_url: 'assets/img/tic-tac-toe.webp',
        image_alt: '',
        project_url: 'https://imvishalkrsingh.github.io/Tic-Tac-Toe/'
      }
    ],
    achievements: [
      {
        kind: 'photo',
        title: 'MCA Gold Medalist & University Topper',
        subtitle: 'SAGE University, Bhopal · Cloud Computing',
        image_url: 'assets/img/convocation.webp',
        image_alt: 'MCA Gold Medalist & University Topper',
        is_landscape: false
      },
      {
        kind: 'photo',
        title: 'Professional Competence in Sustainability',
        subtitle: 'Certificate · Parul University',
        image_url: 'assets/img/certificate.webp',
        image_alt: 'Professional Competence in Sustainability',
        is_landscape: true
      },
      {
        kind: 'text',
        kicker: 'ELIGIBILITY',
        title: 'Bihar STET Qualified',
        subtitle: 'Paper 2, Computer Science · District Top 4 rank'
      },
      {
        kind: 'text',
        kicker: 'RESEARCH',
        title: 'Scopus-indexed paper',
        subtitle: 'JASTT, 2025'
      },
      {
        kind: 'text',
        kicker: 'CERTIFICATIONS',
        title: 'AWS · Oracle · Cisco',
        subtitle: 'AWS Academy Cloud Foundations, OCI Foundations, Cybersecurity Essentials'
      }
    ],
    gallery_items: [
      { image_url: 'assets/img/campus.webp', caption: 'On campus', alt: 'On campus' },
      { image_url: 'assets/img/parul.webp', caption: 'Parul University', alt: 'Parul University' },
      { image_url: 'assets/img/cafe.webp', caption: 'Beyond work', alt: 'Beyond work' },
      { image_url: 'assets/img/car.webp', caption: 'Life outside class', alt: 'Life outside class' }
    ],
    connect_cards: [
      { title: 'Instagram', subtitle: '@imvishalkrsingh', url: 'https://www.instagram.com/imvishalkrsingh/', icon_class: 'fa-brands fa-instagram', icon_color: '#ff6a9e' },
      { title: 'LinkedIn', subtitle: 'in/imvishalkrsingh', url: 'https://www.linkedin.com/in/imvishalkrsingh/', icon_class: 'fa-brands fa-linkedin', icon_color: '#5aa9ff' },
      { title: 'Twitter / X', subtitle: '@imvishalkrsingh', url: 'https://twitter.com/imvishalkrsingh/', icon_class: 'fa-brands fa-x-twitter', icon_color: '#ffffff' },
      { title: 'GitHub', subtitle: 'imvishalkrsingh', url: 'https://github.com/imvishalkrsingh', icon_class: 'fa-brands fa-github', icon_color: '#c9c5ff' },
      { title: 'Prof. Vishal Singh', subtitle: 'WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VbBIUOyLdQebCav93g2v', icon_class: 'fa-brands fa-whatsapp', icon_color: '#4ade80' },
      { title: 'The Cloud Classroom', subtitle: 'WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VbB8Q1v9cDDVuC01sc0W', icon_class: 'fa-brands fa-whatsapp', icon_color: '#4ade80' },
      { title: 'Email', subtitle: 'vishalkumarsingh162@gmail.com', url: 'mailto:vishalkumarsingh162@gmail.com', icon_class: 'fa-solid fa-envelope', icon_color: '#ffb86b' },
      { title: 'Online meet', subtitle: 'Schedule a 30-minute call', url: 'https://calendly.com/imvishalkrsingh/30min', icon_class: 'fa-solid fa-calendar-days', icon_color: '#8b7bff' }
    ]
  }

  function sanitizeUrl(raw, fallback = '#') {
    const val = String(raw || '').trim()
    if (!val) return fallback
    if (val.startsWith('#')) return val
    if (val.startsWith('//')) return fallback
    if (val.startsWith('/') || !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(val)) return val
    if (/^(https:|mailto:)/i.test(val)) return val
    return fallback
  }

  function isExternalHttps(url) {
    return /^https:/i.test(url)
  }

  function sanitizeIconClass(raw) {
    const cleaned = String(raw || '')
      .split(/\s+/)
      .filter(cls => /^fa-[a-z0-9-]+$/i.test(cls))
      .join(' ')
    return cleaned || 'fa-solid fa-link'
  }

  function sanitizeColor(raw) {
    const val = String(raw || '').trim()
    return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(val) ? val : '#8b7bff'
  }

  function el(tag, className, text) {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined && text !== null) node.textContent = text
    return node
  }

  // Safely parses **bold** and *gradient* markers into DOM nodes (no innerHTML).
  function renderFormattedText(parent, rawText) {
    parent.textContent = ''
    const text = String(rawText || '')
    const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g
    let lastIndex = 0
    let match
    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)))
      }
      const token = match[0]
      if (token.startsWith('**') && token.endsWith('**')) {
        parent.appendChild(el('strong', null, token.slice(2, -2)))
      } else {
        parent.appendChild(el('span', 'g', token.slice(1, -1)))
      }
      lastIndex = tokenRegex.lastIndex
    }
    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)))
    }
  }

  function applyLinkAttrs(anchor, rawUrl) {
    const safe = sanitizeUrl(rawUrl)
    anchor.setAttribute('href', safe)
    if (isExternalHttps(safe)) {
      anchor.setAttribute('target', '_blank')
      anchor.setAttribute('rel', 'noopener')
    } else {
      anchor.removeAttribute('target')
      anchor.removeAttribute('rel')
    }
    return safe
  }

  function renderPortfolio(data) {
    const s = { ...SEED_DATA.settings, ...(data.settings || {}) }

    if (s.site_title) document.title = s.site_title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc && s.meta_description) metaDesc.setAttribute('content', s.meta_description)

    const logoEl = document.querySelector('header .logo')
    if (logoEl) logoEl.textContent = s.nav_logo

    const talkEl = document.querySelector('header .talk')
    if (talkEl) talkEl.textContent = s.talk_label

    // Hero
    const heroSection = document.getElementById('home')
    if (heroSection) {
      const pill = heroSection.querySelector('.pill')
      if (pill) {
        pill.textContent = ''
        pill.appendChild(el('i'))
        pill.appendChild(document.createTextNode(s.status_text))
      }

      const h1 = heroSection.querySelector('h1')
      if (h1) renderFormattedText(h1, s.hero_headline)

      const lead = heroSection.querySelector('.lead')
      if (lead) renderFormattedText(lead, s.hero_lead)

      const actions = heroSection.querySelector('.actions')
      if (actions) {
        actions.textContent = ''
        const cta = el('a', 'btn solid', s.hero_cta_label)
        applyLinkAttrs(cta, s.hero_cta_url)
        actions.appendChild(cta)

        const resumeBtn = el('a', 'btn', s.resume_label)
        applyLinkAttrs(resumeBtn, s.resume_url)
        resumeBtn.setAttribute('download', '')
        actions.appendChild(resumeBtn)
      }

      const rail = heroSection.querySelector('.rail')
      if (rail) {
        rail.textContent = ''
        ;(data.social_links || []).forEach(item => {
          const a = document.createElement('a')
          applyLinkAttrs(a, item.url)
          a.setAttribute('aria-label', item.label || '')
          a.setAttribute('title', item.label || '')
          const icon = el('i', sanitizeIconClass(item.icon_class))
          icon.setAttribute('aria-hidden', 'true')
          a.appendChild(icon)
          if (item.badge_number) {
            a.appendChild(el('sup', null, String(item.badge_number)))
          }
          rail.appendChild(a)
        })
      }

      const statsEl = heroSection.querySelector('.stats')
      if (statsEl) {
        statsEl.textContent = ''
        ;(data.stats || []).forEach(st => {
          const d = document.createElement('div')
          d.appendChild(el('b', null, st.value))
          d.appendChild(el('span', null, st.label))
          statsEl.appendChild(d)
        })
      }

      const shot = heroSection.querySelector('.shot')
      if (shot) {
        shot.textContent = ''
        const img = document.createElement('img')
        img.src = sanitizeUrl(s.hero_image_url, 'assets/img/teaching.webp')
        img.alt = s.hero_image_alt || ''
        img.width = 1122
        img.height = 1402
        shot.appendChild(img)

        ;(data.badges || []).forEach(b => {
          const pos = b.position === 'bottom' ? 'bottom' : 'top'
          const cap = el('figcaption', `badge ${pos}`)
          cap.appendChild(el('b', null, b.title))
          cap.appendChild(document.createTextNode(b.subtitle))
          shot.appendChild(cap)
        })
      }
    }

    // About
    const aboutSec = document.getElementById('about')
    if (aboutSec) {
      const kick = aboutSec.querySelector('.kick')
      if (kick) kick.textContent = s.about_kick
      const h2 = aboutSec.querySelector('h2')
      if (h2) renderFormattedText(h2, s.about_heading)
      const img = aboutSec.querySelector('img.round')
      if (img) {
        img.src = sanitizeUrl(s.about_image_url, 'assets/img/about.webp')
        img.alt = s.about_image_alt || ''
      }
      const lead = aboutSec.querySelector('.lead')
      if (lead) {
        lead.textContent = ''
        const paras = Array.isArray(s.about_paragraphs) ? s.about_paragraphs : []
        paras.forEach(pText => lead.appendChild(el('p', null, pText)))
      }
    }

    // Skills
    const skillsSec = document.getElementById('skills')
    if (skillsSec) {
      const kick = skillsSec.querySelector('.kick')
      if (kick) kick.textContent = s.skills_kick
      const h2 = skillsSec.querySelector('h2')
      if (h2) renderFormattedText(h2, s.skills_heading)
      const grid = skillsSec.querySelector('.grid.two')
      if (grid) {
        grid.textContent = ''
        ;(data.skill_categories || []).forEach(cat => {
          const card = el('div', 'card')
          card.appendChild(el('h3', null, cat.title))
          const ul = el('ul', 'tags')
          ;(Array.isArray(cat.tags) ? cat.tags : []).forEach(tag => ul.appendChild(el('li', null, tag)))
          card.appendChild(ul)
          grid.appendChild(card)
        })
      }
    }

    // Experience & Education
    const expSec = document.getElementById('experience')
    if (expSec) {
      const kick = expSec.querySelector('.kick')
      if (kick) kick.textContent = s.experience_kick
      const h2 = expSec.querySelector('h2')
      if (h2) renderFormattedText(h2, s.experience_heading)
      const outerGrid = expSec.querySelector('.wrap > .grid.two')
      if (outerGrid) {
        outerGrid.textContent = ''

        const expList = data.experiences || []
        if (expList.length <= 1) {
          expList.forEach(exp => outerGrid.appendChild(buildExperienceCard(exp)))
        } else {
          const expCol = el('div', 'grid')
          expList.forEach(exp => expCol.appendChild(buildExperienceCard(exp)))
          outerGrid.appendChild(expCol)
        }

        const eduCol = el('div', 'grid')
        ;(data.education || []).forEach(ed => {
          const card = el('div', 'card')
          card.appendChild(el('p', 'when', ed.period))
          card.appendChild(el('h3', null, ed.degree))
          card.appendChild(el('p', null, ed.institution))
          eduCol.appendChild(card)
        })
        outerGrid.appendChild(eduCol)
      }
    }

    // Research
    const resSec = document.getElementById('research')
    if (resSec) {
      const wrap = resSec.querySelector('.wrap')
      if (wrap) {
        wrap.textContent = ''
        wrap.appendChild(el('p', 'kick', s.research_kick))
        const h2 = document.createElement('h2')
        renderFormattedText(h2, s.research_heading)
        wrap.appendChild(h2)
        ;(data.publications || []).forEach((pub, idx) => {
          const card = el('div', 'card')
          if (idx > 0) card.style.marginTop = '20px'
          card.appendChild(el('h3', null, pub.title))
          card.appendChild(el('p', null, pub.venue))
          const ul = el('ul', 'points')
          ;(Array.isArray(pub.points) ? pub.points : []).forEach(pt => ul.appendChild(el('li', null, pt)))
          card.appendChild(ul)
          if (pub.paper_url) {
            const btn = el('a', 'btn', pub.button_label || 'Read paper →')
            applyLinkAttrs(btn, pub.paper_url)
            card.appendChild(btn)
          }
          wrap.appendChild(card)
        })
      }
    }

    // Projects
    const projSec = document.getElementById('projects')
    if (projSec) {
      const wrap = projSec.querySelector('.wrap')
      if (wrap) {
        wrap.textContent = ''
        wrap.appendChild(el('p', 'kick', s.projects_kick))
        const h2 = document.createElement('h2')
        renderFormattedText(h2, s.projects_heading)
        wrap.appendChild(h2)

        const featured = (data.projects || []).filter(p => p.kind === 'featured')
        const mini = (data.projects || []).filter(p => p.kind === 'mini')

        if (featured.length) {
          const two = el('div', 'grid two')
          featured.forEach(p => {
            const card = el('div', 'card')
            card.appendChild(el('h3', null, p.title))
            const tags = el('ul', 'tags')
            ;(Array.isArray(p.tags) ? p.tags : []).forEach(t => tags.appendChild(el('li', null, t)))
            card.appendChild(tags)
            const pts = el('ul', 'points')
            ;(Array.isArray(p.points) ? p.points : []).forEach(pt => pts.appendChild(el('li', null, pt)))
            card.appendChild(pts)
            two.appendChild(card)
          })
          wrap.appendChild(two)
        }

        if (mini.length) {
          const four = el('div', 'grid four')
          mini.forEach(p => {
            const a = el('a', 'card proj')
            applyLinkAttrs(a, p.project_url || '#')
            const img = document.createElement('img')
            img.src = sanitizeUrl(p.image_url, '')
            img.alt = p.image_alt || ''
            img.loading = 'lazy'
            a.appendChild(img)
            a.appendChild(el('h3', null, p.title))
            a.appendChild(el('p', null, p.description || ''))
            four.appendChild(a)
          })
          wrap.appendChild(four)
        }
      }
    }

    // Achievements
    const achSec = document.getElementById('achievements')
    if (achSec) {
      const wrap = achSec.querySelector('.wrap')
      if (wrap) {
        wrap.textContent = ''
        wrap.appendChild(el('p', 'kick', s.achievements_kick))
        const h2 = document.createElement('h2')
        renderFormattedText(h2, s.achievements_heading)
        wrap.appendChild(h2)

        const photos = (data.achievements || []).filter(a => a.kind === 'photo')
        const texts = (data.achievements || []).filter(a => a.kind === 'text')

        if (photos.length) {
          const two = el('div', 'grid two')
          photos.forEach(item => {
            const fig = el('figure', 'card photo')
            const img = document.createElement('img')
            img.src = sanitizeUrl(item.image_url, '')
            img.alt = item.image_alt || item.title || ''
            img.loading = 'lazy'
            if (item.is_landscape) img.className = 'landscape'
            fig.appendChild(img)
            const cap = document.createElement('figcaption')
            cap.appendChild(el('h3', null, item.title))
            cap.appendChild(el('p', null, item.subtitle))
            fig.appendChild(cap)
            two.appendChild(fig)
          })
          wrap.appendChild(two)
        }

        if (texts.length) {
          const three = el('div', 'grid three')
          texts.forEach(item => {
            const card = el('div', 'card')
            if (item.kicker) card.appendChild(el('p', 'when', item.kicker))
            card.appendChild(el('h3', null, item.title))
            card.appendChild(el('p', null, item.subtitle))
            three.appendChild(card)
          })
          wrap.appendChild(three)
        }
      }
    }

    // Gallery
    const galSec = document.getElementById('gallery')
    if (galSec) {
      const kick = galSec.querySelector('.kick')
      if (kick) kick.textContent = s.gallery_kick
      const h2 = galSec.querySelector('h2')
      if (h2) renderFormattedText(h2, s.gallery_heading)
      const grid = galSec.querySelector('.grid.four.gallery')
      if (grid) {
        grid.textContent = ''
        ;(data.gallery_items || []).forEach(g => {
          const fig = document.createElement('figure')
          const img = document.createElement('img')
          img.src = sanitizeUrl(g.image_url, '')
          img.alt = g.alt || g.caption || ''
          img.loading = 'lazy'
          fig.appendChild(img)
          fig.appendChild(el('figcaption', null, g.caption))
          grid.appendChild(fig)
        })
      }
    }

    // Contact & Footer
    const contactSec = document.getElementById('contact')
    if (contactSec) {
      const kick = contactSec.querySelector('.kick')
      if (kick) kick.textContent = s.contact_kick
      const h2 = contactSec.querySelector('h2')
      if (h2) renderFormattedText(h2, s.contact_heading)
      const grid = contactSec.querySelector('.merged > .grid.two')
      if (grid) {
        grid.textContent = ''
        ;(data.connect_cards || []).forEach(c => {
          const a = el('a', 'card social')
          applyLinkAttrs(a, c.url)
          const icon = el('i', sanitizeIconClass(c.icon_class))
          icon.style.color = sanitizeColor(c.icon_color)
          icon.setAttribute('aria-hidden', 'true')
          a.appendChild(icon)

          const span = document.createElement('span')
          span.appendChild(el('b', null, c.title))
          const small = document.createElement('small')
          const sub = String(c.subtitle || '')
          const atIdx = sub.indexOf('@')
          if (atIdx > 0 && sub.includes('.')) {
            small.appendChild(document.createTextNode(sub.slice(0, atIdx)))
            small.appendChild(document.createElement('wbr'))
            small.appendChild(document.createTextNode(sub.slice(atIdx)))
          } else {
            small.textContent = sub
          }
          span.appendChild(small)
          a.appendChild(span)
          grid.appendChild(a)
        })
      }
      const form = contactSec.querySelector('form')
      if (form && s.formspree_endpoint) {
        form.setAttribute('action', sanitizeUrl(s.formspree_endpoint, 'https://formspree.io/f/xyyozeaq'))
      }
    }

    const footerWrap = document.querySelector('footer .wrap')
    if (footerWrap) footerWrap.textContent = s.footer_text
  }

  function buildExperienceCard(exp) {
    const card = el('div', 'card')
    card.appendChild(el('p', 'when', exp.period))
    card.appendChild(el('h3', null, exp.role))
    card.appendChild(el('p', null, exp.organization))
    const ul = el('ul', 'points')
    ;(Array.isArray(exp.points) ? exp.points : []).forEach(pt => ul.appendChild(el('li', null, pt)))
    card.appendChild(ul)
    return card
  }

  function visibleOnly(list) {
    return Array.isArray(list) ? list.filter(item => item && item.is_visible !== false) : []
  }

  async function loadPortfolio() {
    const cfg = window.PORTFOLIO_CONFIG || {}
    const contentPath = cfg.CONTENT_PATH || 'assets/data/content.json'

    try {
      const sep = contentPath.includes('?') ? '&' : '?'
      const res = await fetch(`${contentPath}${sep}v=${Date.now()}`, { cache: 'no-store' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = await res.json()

      renderPortfolio({
        settings: json.settings || SEED_DATA.settings,
        stats: visibleOnly(json.stats),
        badges: visibleOnly(json.badges),
        social_links: visibleOnly(json.social_links),
        skill_categories: visibleOnly(json.skill_categories),
        experiences: visibleOnly(json.experiences),
        education: visibleOnly(json.education),
        publications: visibleOnly(json.publications),
        projects: visibleOnly(json.projects),
        achievements: visibleOnly(json.achievements),
        gallery_items: visibleOnly(json.gallery_items),
        connect_cards: visibleOnly(json.connect_cards)
      })
    } catch (err) {
      console.warn('Could not load content.json, using built-in seed content:', err)
      renderPortfolio(SEED_DATA)
    } finally {
      document.documentElement.classList.remove('loading')
      if (typeof window.initPortfolioObservers === 'function') window.initPortfolioObservers()
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadPortfolio)
  } else {
    loadPortfolio()
  }
})()
