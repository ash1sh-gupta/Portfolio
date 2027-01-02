(() => {
  const SEED_DATA = {
    settings: {
      site_title: 'Ashish Gupta',
      meta_description: 'Ashish Gupta is an aspiring Software Engineer exploring Java backend development, AI integration, and intelligent applications to build practical, scalable software solutions.',
      nav_logo: 'Ashish Gupta',
      talk_label: "Let's talk ↗",
      status_text: 'Open to relocation · Vadodara, India',
      hero_headline: 'Building intelligent\nsoftware, one\n*solution* at a time.',
      hero_lead: "I'm **Ashish Gupta**, an aspiring Software Engineer focused on Java backend development, Spring Boot, database systems, REST APIs, and AI integration.",
      hero_cta_label: 'View my work →',
      hero_cta_url: '#projects',
      hero_image_url: 'assets/img/teaching.webp',
      hero_image_alt: 'Portrait of Ashish Gupta',
      about_kick: 'ABOUT',
      about_heading: 'Engineer, innovator, *builder.*',
      about_image_url: 'assets/img/about.webp',
      about_image_alt: 'Portrait of Ashish Gupta',
      about_paragraphs: [
        "I'm a Computer Science Engineering student at Parul University, focused on software engineering, Java backend development, and AI integration.",
        'I work with Java, Spring Boot, SQL, and REST APIs, while exploring how artificial intelligence can enhance modern software applications. I enjoy building practical projects, strengthening my engineering fundamentals, and continuously learning technologies that shape the future of software development.',
        'My goal is to develop reliable, scalable, and intelligent solutions to real-world problems.'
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
      formspree_endpoint: '',
      footer_text: '© 2026 Ashish Gupta',
      resume_url: '#',
      resume_label: 'Download résumé ↓'
    },
    stats: [
      { value: '4+', label: 'Projects', icon_class: 'fa-solid fa-code', icon_color: '#9333ea' },
      { value: 'Java', label: 'Core', icon_class: 'fa-solid fa-mug-hot', icon_color: '#7c3aed' },
      { value: 'Spring Boot', label: 'Backend', icon_class: 'fa-solid fa-leaf', icon_color: '#16a34a' },
      { value: 'SQL', label: 'Database', icon_class: 'fa-solid fa-database', icon_color: '#2563eb' }
    ],
    badges: [],
    social_links: [],
    skill_categories: [],
    experiences: [],
    education: [],
    publications: [],
    projects: [],
    achievements: [],
    gallery_items: [],
    connect_cards: []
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

  // Safely parses **bold**, *gradient*, and newline markers into DOM nodes (no innerHTML).
  function renderFormattedText(parent, rawText) {
    parent.textContent = ''
    const lines = String(rawText || '').split('\n')
    const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g
    lines.forEach((text, lineIdx) => {
      if (lineIdx > 0) parent.appendChild(document.createElement('br'))
      tokenRegex.lastIndex = 0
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
    })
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
          ; (data.social_links || []).forEach(item => {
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
          ; (data.stats || []).forEach(st => {
            const d = document.createElement('div')
            if (st.icon_class) {
              const icon = el('i', `stat-icon ${sanitizeIconClass(st.icon_class)}`)
              icon.style.color = sanitizeColor(st.icon_color)
              icon.setAttribute('aria-hidden', 'true')
              d.appendChild(icon)
            }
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

          ; (data.badges || []).forEach(b => {
            const pos = b.position === 'bottom' ? 'bottom' : 'top'
            const cap = el('figcaption', `badge ${pos}`)
            cap.appendChild(el('b', null, b.title))
            cap.appendChild(el('span', null, b.subtitle))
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
      const img = aboutSec.querySelector('img.about-photo')
      if (img) {
        img.src = sanitizeUrl(s.about_image_url, 'assets/img/about.webp')
        img.alt = s.about_image_alt || ''
      }
      const lead = aboutSec.querySelector('.lead')
      if (lead) {
        lead.textContent = ''
        const paras = Array.isArray(s.about_paragraphs) ? s.about_paragraphs.filter(Boolean) : []
        paras.forEach((pText, idx) => {
          if (idx === 0) {
            const p = el('p', 'about-intro', pText)
            lead.appendChild(p)
            if (paras.length > 1) lead.appendChild(el('div', 'about-divider'))
          } else if (idx === paras.length - 1 && paras.length >= 2) {
            const box = el('div', 'about-goal')
            const icon = el('span', 'about-goal-icon', '🚀')
            icon.setAttribute('aria-hidden', 'true')
            const p = document.createElement('p')
            const match = String(pText).match(/^(My goal)\b(.*)$/i)
            if (match) {
              p.appendChild(el('strong', 'goal-lead', match[1]))
              p.appendChild(document.createTextNode(match[2]))
            } else {
              p.textContent = pText
            }
            box.appendChild(icon)
            box.appendChild(p)
            lead.appendChild(box)
          } else {
            lead.appendChild(el('p', 'about-body', pText))
          }
        })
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
          ; (data.skill_categories || []).forEach(cat => {
            const card = el('div', 'card')
            card.appendChild(el('h3', null, cat.title))
            const ul = el('ul', 'tags')
              ; (Array.isArray(cat.tags) ? cat.tags : []).forEach(tag => ul.appendChild(el('li', null, tag)))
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
          ; (data.education || []).forEach(ed => {
            const card = el('div', 'card')
            card.appendChild(el('p', 'when', ed.period))
            card.appendChild(el('h3', null, ed.degree))
            card.appendChild(el('p', null, ed.institution))
            if (ed.status === 'Currently Pursuing' || (ed.status && !ed.score)) {
              card.appendChild(el('span', 'edu-status', ed.status))
            }
            if (ed.score) {
              const num = parseFloat(String(ed.score).replace(/[^0-9.]/g, ''))
              const isHigh = !Number.isNaN(num) && (String(ed.score).includes('%') ? num >= 80 : num >= 8)
              card.appendChild(el('p', `edu-score${isHigh ? ' high' : ''}`, ed.score))
            }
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
          ; (data.publications || []).forEach((pub, idx) => {
            const card = el('div', 'card')
            if (idx > 0) card.style.marginTop = '20px'
            if (pub.image_url) {
              const img = document.createElement('img')
              img.className = 'proj-cover'
              img.src = sanitizeUrl(pub.image_url, '')
              img.alt = pub.image_alt || pub.title || ''
              img.loading = 'lazy'
              card.appendChild(img)
            }
            card.appendChild(el('h3', null, pub.title))
            card.appendChild(el('p', null, pub.venue))
            const ul = el('ul', 'points')
              ; (Array.isArray(pub.points) ? pub.points : []).forEach(pt => ul.appendChild(el('li', null, pt)))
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
          const two = el('div', 'grid two proj-grid')
          featured.forEach(p => {
            const card = el('div', 'card proj-card')
            if (p.image_url) {
              const img = document.createElement('img')
              img.className = 'proj-cover'
              img.src = sanitizeUrl(p.image_url, '')
              img.alt = p.image_alt || p.title || ''
              img.loading = 'lazy'
              card.appendChild(img)
            }
            card.appendChild(el('h3', null, p.title))
            if (p.subtitle) {
              card.appendChild(el('p', 'proj-sub', p.subtitle))
            }
            if (p.description) {
              card.appendChild(el('p', 'proj-desc', p.description))
            }
            const hasPoints = Array.isArray(p.points) && p.points.length > 0
            if (hasPoints) {
              const pts = el('ul', 'points')
              p.points.forEach(pt => pts.appendChild(el('li', null, pt)))
              card.appendChild(pts)
            }
            const tagsArr = Array.isArray(p.tags) ? p.tags : []
            if (tagsArr.length) {
              const tags = el('ul', 'tags')
              tagsArr.forEach(t => tags.appendChild(el('li', null, t)))
              card.appendChild(tags)
            }
            const needsToggle = hasPoints || tagsArr.length > 4 || (p.description && p.description.length > 100)
            if (needsToggle) {
              const toggleBtn = el('button', 'proj-toggle')
              toggleBtn.type = 'button'
              toggleBtn.setAttribute('aria-expanded', 'false')
              const labelSpan = el('span', null, 'Read more')
              const icon = el('i', 'fa-solid fa-chevron-down')
              icon.setAttribute('aria-hidden', 'true')
              toggleBtn.append(labelSpan, icon)
              toggleBtn.addEventListener('click', () => {
                const open = card.classList.toggle('expanded')
                toggleBtn.setAttribute('aria-expanded', String(open))
                labelSpan.textContent = open ? 'Show less' : 'Read more'
              })
              card.appendChild(toggleBtn)
            }
            if (p.project_url) {
              const link = el('a', 'btn proj-link', 'View project →')
              applyLinkAttrs(link, p.project_url)
              card.appendChild(link)
            }
            two.appendChild(card)
          })
          wrap.appendChild(two)
        }

        if (mini.length) {
          const four = el('div', 'grid four')
          mini.forEach(p => {
            const a = el(p.project_url ? 'a' : 'div', 'card proj')
            if (p.project_url) applyLinkAttrs(a, p.project_url)
            if (p.image_url) {
              const img = document.createElement('img')
              img.src = sanitizeUrl(p.image_url, '')
              img.alt = p.image_alt || ''
              img.loading = 'lazy'
              a.appendChild(img)
            }
            a.appendChild(el('h3', null, p.title))
            if (Array.isArray(p.tags) && p.tags.length) {
              const tags = el('ul', 'tags')
              p.tags.forEach(t => tags.appendChild(el('li', null, t)))
              a.appendChild(tags)
            }
            if (p.description) a.appendChild(el('p', null, p.description))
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
            if (item.kicker) cap.appendChild(el('p', 'when', item.kicker))
            cap.appendChild(el('h3', null, item.title))
            const meta = [item.issuer, item.date, item.subtitle].filter(Boolean).join(' · ')
            if (meta) cap.appendChild(el('p', null, meta))
            if (item.credential_url) {
              const link = el('a', 'btn', 'Verify credential →')
              link.style.marginTop = '12px'
              applyLinkAttrs(link, item.credential_url)
              cap.appendChild(link)
            }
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
            const meta = [item.issuer, item.date, item.subtitle].filter(Boolean).join(' · ')
            if (meta) card.appendChild(el('p', null, meta))
            if (item.credential_url) {
              const link = el('a', 'btn', 'Verify credential →')
              link.style.marginTop = '12px'
              applyLinkAttrs(link, item.credential_url)
              card.appendChild(link)
            }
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
          ; (data.gallery_items || []).forEach(g => {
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
          ; (data.connect_cards || []).forEach(c => {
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
    const top = el('div', 'exp-top')
    top.appendChild(el('p', 'when', exp.period))
    if (exp.status) top.appendChild(el('span', 'exp-status', exp.status))
    card.appendChild(top)
    card.appendChild(el('h3', null, exp.role))
    card.appendChild(el('p', null, exp.organization))
    if (exp.location_type) card.appendChild(el('p', 'exp-meta', exp.location_type))
    const ul = el('ul', 'points')
      ; (Array.isArray(exp.points) ? exp.points : []).forEach(pt => ul.appendChild(el('li', null, pt)))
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
      let json
      if (window.__contentPromise) {
        json = await window.__contentPromise
      } else {
        const sep = contentPath.includes('?') ? '&' : '?'
        const res = await fetch(`${contentPath}${sep}v=${Date.now()}`, { cache: 'no-store' })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        json = await res.json()
      }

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
