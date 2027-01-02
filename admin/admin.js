(() => {
  const cfg = window.PORTFOLIO_CONFIG || {}
  const CONTENT_PATH = cfg.CONTENT_PATH || 'assets/data/content.json'
  const SESSION_KEY = 'portfolio_gh_auth'

  const loginView = document.getElementById('login-view')
  const appView = document.getElementById('app-view')
  const loginForm = document.getElementById('login-form')
  const loginOwner = document.getElementById('login-owner')
  const loginRepo = document.getElementById('login-repo')
  const loginBranch = document.getElementById('login-branch')
  const loginToken = document.getElementById('login-token')
  const loginError = document.getElementById('login-error')
  const loginBtn = document.getElementById('login-btn')
  const logoutBtn = document.getElementById('logout-btn')
  const statusBanner = document.getElementById('status-banner')
  const tabContent = document.getElementById('tab-content')
  const sidebar = document.getElementById('sidebar')
  const sidebarToggle = document.getElementById('sidebar-toggle')
  const sideNav = document.getElementById('side-nav')

  const confirmModal = document.getElementById('confirm-modal')
  const confirmMessage = document.getElementById('confirm-message')
  const confirmOk = document.getElementById('confirm-ok')
  const confirmCancel = document.getElementById('confirm-cancel')

  let auth = null // { owner, repo, branch, token }
  let currentTab = 'profile'
  let contentCache = null
  let contentSha = null

  // Theme
  function applyTheme(mode) {
    document.documentElement.dataset.theme = mode
    const iconClass = 'fa-solid fa-' + (mode === 'light' ? 'moon' : 'sun')
    document.querySelectorAll('#theme-login i, #theme-app i').forEach(i => { i.className = iconClass })
  }
  applyTheme(document.documentElement.dataset.theme || 'dark')
  document.querySelectorAll('#theme-login, #theme-app').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
      applyTheme(next)
      try { localStorage.setItem('theme', next) } catch (e) { }
    })
  })

  // Mobile sidebar
  sidebarToggle.addEventListener('click', () => {
    const open = !sidebar.classList.contains('open')
    sidebar.classList.toggle('open', open)
    sidebarToggle.setAttribute('aria-expanded', String(open))
  })

  // Status messages
  function showStatus(msg, type = 'success') {
    statusBanner.textContent = msg
    statusBanner.className = `alert ${type}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  function clearStatus() {
    statusBanner.textContent = ''
    statusBanner.className = 'alert hidden'
  }

  // Confirmation modal
  function confirmDelete(message) {
    return new Promise(resolve => {
      confirmMessage.textContent = message
      confirmModal.classList.remove('hidden')
      const cleanup = result => {
        confirmModal.classList.add('hidden')
        confirmOk.removeEventListener('click', onOk)
        confirmCancel.removeEventListener('click', onCancel)
        resolve(result)
      }
      const onOk = () => cleanup(true)
      const onCancel = () => cleanup(false)
      confirmOk.addEventListener('click', onOk)
      confirmCancel.addEventListener('click', onCancel)
    })
  }

  // Validation & DOM helpers
  function sanitizeUrl(raw, allowEmpty = false) {
    const val = String(raw || '').trim()
    if (!val) return allowEmpty ? '' : null
    if (val.startsWith('#')) return val
    if (val.startsWith('//')) return null
    if (val.startsWith('/') || !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(val)) return val
    if (/^(https:|mailto:)/i.test(val)) return val
    return null
  }

  function el(tag, className, text) {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined && text !== null) node.textContent = text
    return node
  }

  function field(labelText, inputEl, hintText) {
    const lbl = document.createElement('label')
    lbl.textContent = labelText
    lbl.appendChild(inputEl)
    if (hintText) lbl.appendChild(el('span', 'hint', hintText))
    return lbl
  }

  function textInput(value, placeholder = '', type = 'text') {
    const i = document.createElement('input')
    i.type = type
    i.value = value || ''
    if (placeholder) i.placeholder = placeholder
    return i
  }

  function textArea(value, placeholder = '', rows = 4) {
    const t = document.createElement('textarea')
    t.rows = rows
    t.value = value || ''
    if (placeholder) t.placeholder = placeholder
    return t
  }

  function linesToArray(str) {
    return String(str || '').split('\n').map(s => s.trim()).filter(Boolean)
  }

  function commaToArray(str) {
    return String(str || '').split(',').map(s => s.trim()).filter(Boolean)
  }

  function uid(prefix = 'id') {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
  }

  // GitHub API helpers
  function ghHeaders() {
    return {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${auth.token}`,
      'Content-Type': 'application/json'
    }
  }

  function encodeRepoPath(path) {
    return path.split('/').map(encodeURIComponent).join('/')
  }

  function toBase64Utf8(str) {
    const bytes = new TextEncoder().encode(str)
    let bin = ''
    bytes.forEach(b => { bin += String.fromCharCode(b) })
    return btoa(bin)
  }

  function fromBase64Utf8(b64) {
    const bin = atob(b64.replace(/\n/g, ''))
    const bytes = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
    return new TextDecoder().decode(bytes)
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onerror = () => reject(new Error('Failed to encode file.'))
      reader.onload = () => {
        const res = String(reader.result || '')
        resolve(res.slice(res.indexOf(',') + 1))
      }
      reader.readAsDataURL(blob)
    })
  }

  async function verifyGitHubAccess(creds) {
    const url = `https://api.github.com/repos/${encodeURIComponent(creds.owner)}/${encodeURIComponent(creds.repo)}`
    const res = await fetch(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${creds.token}`
      }
    })
    if (!res.ok) {
      if (res.status === 401) throw new Error('Invalid GitHub token.')
      if (res.status === 404) throw new Error('Repository not found (or token lacks access).')
      throw new Error(`GitHub error (${res.status}).`)
    }
    const repoInfo = await res.json()
    if (!repoInfo.permissions || !repoInfo.permissions.push) {
      throw new Error('This token does not have write (Contents: Read & Write) permission on the repository.')
    }
  }

  async function loadContentFromGitHub() {
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(auth.owner)}/${encodeURIComponent(auth.repo)}/contents/${encodeRepoPath(CONTENT_PATH)}?ref=${encodeURIComponent(auth.branch)}`
    const res = await fetch(apiUrl, { headers: ghHeaders(), cache: 'no-store' })
    if (res.ok) {
      const data = await res.json()
      contentSha = data.sha
      contentCache = JSON.parse(fromBase64Utf8(data.content))
      return contentCache
    }
    if (res.status === 404) {
      // Fallback to local content.json if not yet pushed
      const localRes = await fetch(`../${CONTENT_PATH}`, { cache: 'no-store' })
      if (!localRes.ok) throw new Error('Could not find assets/data/content.json in repo or locally.')
      contentSha = null
      contentCache = await localRes.json()
      return contentCache
    }
    throw new Error(`Failed to load content.json (${res.status}).`)
  }

  async function saveContentToGitHub(message) {
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(auth.owner)}/${encodeURIComponent(auth.repo)}/contents/${encodeRepoPath(CONTENT_PATH)}`
    const body = {
      message: message || 'Update portfolio content via admin',
      content: toBase64Utf8(JSON.stringify(contentCache, null, 2) + '\n'),
      branch: auth.branch
    }
    if (contentSha) body.sha = contentSha

    const res = await fetch(apiUrl, {
      method: 'PUT',
      headers: ghHeaders(),
      body: JSON.stringify(body)
    })
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}))
      throw new Error(errData.message || `GitHub save failed (${res.status}).`)
    }
    const result = await res.json()
    contentSha = result.content.sha
  }

  async function getFileSha(repoPath) {
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(auth.owner)}/${encodeURIComponent(auth.repo)}/contents/${encodeRepoPath(repoPath)}?ref=${encodeURIComponent(auth.branch)}`
    const res = await fetch(apiUrl, { headers: ghHeaders(), cache: 'no-store' })
    if (!res.ok) return null
    const data = await res.json()
    return data.sha || null
  }

  async function uploadFileToGitHub(repoPath, blob, commitMessage) {
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(auth.owner)}/${encodeURIComponent(auth.repo)}/contents/${encodeRepoPath(repoPath)}`
    const existingSha = await getFileSha(repoPath)
    const body = {
      message: commitMessage,
      content: await blobToBase64(blob),
      branch: auth.branch
    }
    if (existingSha) body.sha = existingSha

    const res = await fetch(apiUrl, {
      method: 'PUT',
      headers: ghHeaders(),
      body: JSON.stringify(body)
    })
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}))
      throw new Error(errData.message || `GitHub upload failed (${res.status}).`)
    }
  }

  async function removeOldRepoFileIfManaged(oldPath) {
    if (!oldPath) return
    const normalized = String(oldPath).replace(/^\/+/, '')
    if (!normalized.startsWith('assets/img/upload-') && !normalized.startsWith('assets/resume-')) return
    const sha = await getFileSha(normalized)
    if (!sha) return
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(auth.owner)}/${encodeURIComponent(auth.repo)}/contents/${encodeRepoPath(normalized)}`
    await fetch(apiUrl, {
      method: 'DELETE',
      headers: ghHeaders(),
      body: JSON.stringify({
        message: `Remove replaced asset ${normalized}`,
        sha,
        branch: auth.branch
      })
    })
  }

  // Image compression to WebP
  function compressImageToWebP(file) {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    if (!allowed.includes(file.type)) {
      throw new Error('Only JPG, PNG, WebP, or GIF images are allowed.')
    }
    if (file.size > 10 * 1024 * 1024) {
      throw new Error('Image must be smaller than 10 MB.')
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onerror = () => reject(new Error('Failed to read image file.'))
      reader.onload = () => {
        const img = new Image()
        img.onerror = () => reject(new Error('Invalid image file.'))
        img.onload = () => {
          const maxDim = 1600
          let { width, height } = img
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height / width) * maxDim)
              width = maxDim
            } else {
              width = Math.round((width / height) * maxDim)
              height = maxDim
            }
          }
          const canvas = document.createElement('canvas')
          canvas.width = width
          canvas.height = height
          canvas.getContext('2d').drawImage(img, 0, 0, width, height)
          canvas.toBlob(blob => {
            if (!blob) return reject(new Error('WebP conversion failed.'))
            resolve(blob)
          }, 'image/webp', 0.84)
        }
        img.src = reader.result
      }
      reader.readAsDataURL(file)
    })
  }

  async function uploadWebPImage(file, folder, oldUrl) {
    const blob = await compressImageToWebP(file)
    const repoPath = `assets/img/upload-${folder}-${Date.now()}.webp`
    await uploadFileToGitHub(repoPath, blob, `Upload ${repoPath}`)
    if (oldUrl && oldUrl !== repoPath) {
      await removeOldRepoFileIfManaged(oldUrl)
    }
    return repoPath
  }

  async function uploadPdfFile(file, oldUrl) {
    if (file.type !== 'application/pdf') {
      throw new Error('Only PDF files are allowed for the résumé.')
    }
    if (file.size > 15 * 1024 * 1024) {
      throw new Error('PDF must be smaller than 15 MB.')
    }
    const safeBase = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
    const repoPath = `assets/resume-${Date.now()}-${safeBase}`
    await uploadFileToGitHub(repoPath, file, `Upload résumé ${repoPath}`)
    if (oldUrl && oldUrl !== repoPath) {
      await removeOldRepoFileIfManaged(oldUrl)
    }
    return repoPath
  }

  function createImageUploader(initialUrl, folder, onUrlChange) {
    let currentUrl = initialUrl || ''
    let pendingFile = null

    const box = el('div', 'upload-box')
    const preview = document.createElement('img')
    preview.className = 'upload-preview'
    if (currentUrl) {
      preview.src = currentUrl.startsWith('http') ? currentUrl : `../${currentUrl}`
    } else {
      preview.classList.add('hidden')
    }

    const urlInput = textInput(currentUrl, 'assets/img/example.webp')
    urlInput.addEventListener('input', () => {
      currentUrl = urlInput.value.trim()
      onUrlChange(currentUrl)
    })

    const row = el('div', 'upload-row')
    const fileInput = document.createElement('input')
    fileInput.type = 'file'
    fileInput.accept = 'image/jpeg,image/png,image/webp,image/gif'

    const uploadBtn = el('button', 'btn sm', 'Compress & Upload to GitHub')
    uploadBtn.type = 'button'
    uploadBtn.disabled = true

    fileInput.addEventListener('change', () => {
      const f = fileInput.files[0]
      if (!f) { pendingFile = null; uploadBtn.disabled = true; return }
      pendingFile = f
      uploadBtn.disabled = false
      const reader = new FileReader()
      reader.onload = () => {
        preview.src = reader.result
        preview.classList.remove('hidden')
      }
      reader.readAsDataURL(f)
    })

    uploadBtn.addEventListener('click', async () => {
      if (!pendingFile) return
      uploadBtn.disabled = true
      uploadBtn.textContent = 'Compressing & uploading…'
      try {
        const newPath = await uploadWebPImage(pendingFile, folder, currentUrl)
        currentUrl = newPath
        urlInput.value = newPath
        preview.src = URL.createObjectURL(pendingFile)
        preview.classList.remove('hidden')
        pendingFile = null
        fileInput.value = ''
        onUrlChange(newPath)
        showStatus('Image compressed to WebP and committed to GitHub. Click Save to update content.json.', 'success')
      } catch (err) {
        showStatus(err.message || 'Image upload failed.', 'error')
      } finally {
        uploadBtn.textContent = 'Compress & Upload to GitHub'
        uploadBtn.disabled = !pendingFile
      }
    })

    row.append(fileInput, uploadBtn)
    box.append(preview, urlInput, row, el('span', 'hint', 'JPG/PNG/WebP/GIF up to 10 MB. Compressed to WebP and stored in assets/img/ in your GitHub repo.'))

    return {
      node: box,
      getUrl: () => urlInput.value.trim()
    }
  }

  // Section headings helper
  function renderHeadingCard(title, kickKey, headingKey) {
    const s = contentCache.settings
    const card = el('form', 'card form-grid')
    card.style.marginBottom = '1.5rem'
    card.appendChild(el('h3', null, title))
    const row = el('div', 'form-row')
    const kickIn = textInput(s[kickKey])
    const headIn = textInput(s[headingKey])
    row.append(field('Section label (uppercase)', kickIn), field('Section heading (*word* = gradient)', headIn))
    card.appendChild(row)
    const btn = el('button', 'btn solid', 'Save heading')
    btn.type = 'submit'
    btn.style.justifySelf = 'start'
    card.appendChild(btn)

    card.addEventListener('submit', async e => {
      e.preventDefault()
      btn.disabled = true
      try {
        contentCache.settings[kickKey] = kickIn.value.trim()
        contentCache.settings[headingKey] = headIn.value.trim()
        await saveContentToGitHub(`Update ${title}`)
        showStatus('Heading saved & committed to GitHub. Pages will update in ~30–60s.')
      } catch (err) {
        showStatus(err.message, 'error')
      } finally {
        btn.disabled = false
      }
    })
    return card
  }

  // Generic list manager
  async function renderListManager(opts) {
    const {
      listKey,
      heading,
      subtitle,
      headingSettings,
      emptyLabel,
      describeItem,
      getThumbnail,
      buildFormFields,
      onDeleteItem
    } = opts

    tabContent.textContent = ''
    const head = el('div', 'panel-head')
    const titleWrap = document.createElement('div')
    titleWrap.appendChild(el('h2', null, heading))
    if (subtitle) titleWrap.appendChild(el('p', 'muted', subtitle))
    head.appendChild(titleWrap)

    const addBtn = el('button', 'btn solid', '+ Add new')
    addBtn.type = 'button'
    head.appendChild(addBtn)
    tabContent.appendChild(head)

    if (headingSettings) {
      tabContent.appendChild(renderHeadingCard(headingSettings.title, headingSettings.kickKey, headingSettings.headingKey))
    }

    const editorSlot = document.createElement('div')
    tabContent.appendChild(editorSlot)

    const listWrap = el('div', 'item-list')
    tabContent.appendChild(listWrap)

    if (!Array.isArray(contentCache[listKey])) contentCache[listKey] = []
    const items = contentCache[listKey]

    function openEditor(existing = null, existingIdx = -1) {
      editorSlot.textContent = ''
      const form = el('form', 'card form-grid')
      form.style.marginBottom = '1.5rem'
      form.appendChild(el('h3', null, existing ? 'Edit item' : 'Add new item'))

      const builder = buildFormFields(existing)
      form.appendChild(builder.node)

      const visLabel = el('label', 'check-row')
      const visCheck = document.createElement('input')
      visCheck.type = 'checkbox'
      visCheck.checked = existing ? existing.is_visible !== false : true
      visLabel.append(visCheck, document.createTextNode('Visible on public site'))
      form.appendChild(visLabel)

      const btnRow = el('div', 'upload-row')
      const saveBtn = el('button', 'btn solid', existing ? 'Save changes' : 'Create item')
      saveBtn.type = 'submit'
      const cancelBtn = el('button', 'btn', 'Cancel')
      cancelBtn.type = 'button'
      cancelBtn.addEventListener('click', () => { editorSlot.textContent = '' })
      btnRow.append(saveBtn, cancelBtn)
      form.appendChild(btnRow)

      form.addEventListener('submit', async e => {
        e.preventDefault()
        saveBtn.disabled = true
        try {
          const payload = builder.getPayload()
          payload.is_visible = visCheck.checked
          if (existing && existingIdx >= 0) {
            payload.id = existing.id || uid(listKey)
            items[existingIdx] = payload
            await saveContentToGitHub(`Update item in ${listKey}`)
            showStatus('Item updated & committed to GitHub.')
          } else {
            payload.id = uid(listKey)
            items.push(payload)
            await saveContentToGitHub(`Add item to ${listKey}`)
            showStatus('Item added & committed to GitHub.')
          }
          editorSlot.textContent = ''
          renderItems()
        } catch (err) {
          showStatus(err.message || 'Save failed.', 'error')
        } finally {
          saveBtn.disabled = false
        }
      })

      editorSlot.appendChild(form)
      form.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }

    addBtn.addEventListener('click', () => openEditor(null, -1))

    function renderItems() {
      listWrap.textContent = ''
      if (!items.length) {
        const empty = el('div', 'card')
        empty.appendChild(el('p', 'muted', emptyLabel || 'No items yet. Click "+ Add new" to create one.'))
        listWrap.appendChild(empty)
        return
      }

      items.forEach((item, idx) => {
        const visible = item.is_visible !== false
        const card = el('div', `card item-card${visible ? '' : ' is-hidden'}`)

        if (getThumbnail) {
          const thumbUrl = getThumbnail(item)
          if (thumbUrl) {
            const img = document.createElement('img')
            img.className = 'thumb'
            img.src = thumbUrl.startsWith('http') ? thumbUrl : `../${thumbUrl}`
            img.alt = ''
            card.appendChild(img)
          }
        }

        const meta = el('div', 'item-meta')
        const info = describeItem(item)
        meta.appendChild(el('h3', null, info.title))
        if (info.subtitle) meta.appendChild(el('p', null, info.subtitle))
        const badges = el('div', 'item-badges')
        badges.appendChild(el('span', `chip${visible ? '' : ' off'}`, visible ? 'Visible' : 'Hidden'))
          ; (info.chips || []).forEach(c => badges.appendChild(el('span', 'chip', c)))
        meta.appendChild(badges)
        card.appendChild(meta)

        const actions = el('div', 'item-actions')

        const upBtn = el('button', 'btn sm', '↑')
        upBtn.type = 'button'
        upBtn.title = 'Move up'
        upBtn.disabled = idx === 0
        upBtn.addEventListener('click', async () => {
          [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]]
          await saveContentToGitHub(`Reorder ${listKey}`)
          renderItems()
          showStatus('Order saved to GitHub.')
        })

        const downBtn = el('button', 'btn sm', '↓')
        downBtn.type = 'button'
        downBtn.title = 'Move down'
        downBtn.disabled = idx === items.length - 1
        downBtn.addEventListener('click', async () => {
          [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]]
          await saveContentToGitHub(`Reorder ${listKey}`)
          renderItems()
          showStatus('Order saved to GitHub.')
        })

        const visBtn = el('button', 'btn sm', visible ? 'Hide' : 'Show')
        visBtn.type = 'button'
        visBtn.addEventListener('click', async () => {
          item.is_visible = !visible
          await saveContentToGitHub(`Toggle visibility in ${listKey}`)
          renderItems()
          showStatus(item.is_visible ? 'Item shown & committed.' : 'Item hidden & committed.')
        })

        const editBtn = el('button', 'btn sm', 'Edit')
        editBtn.type = 'button'
        editBtn.addEventListener('click', () => openEditor(item, idx))

        const delBtn = el('button', 'btn sm danger', 'Delete')
        delBtn.type = 'button'
        delBtn.addEventListener('click', async () => {
          const ok = await confirmDelete(`Delete "${info.title}"? This cannot be undone.`)
          if (!ok) return
          if (onDeleteItem) await onDeleteItem(item)
          items.splice(idx, 1)
          await saveContentToGitHub(`Delete item from ${listKey}`)
          renderItems()
          showStatus('Item deleted & committed to GitHub.')
        })

        actions.append(upBtn, downBtn, visBtn, editBtn, delBtn)
        card.appendChild(actions)
        listWrap.appendChild(card)
      })
    }

    renderItems()
  }

  // Tab renderers
  async function renderProfileTab() {
    const s = contentCache.settings
    tabContent.textContent = ''
    const head = el('div', 'panel-head')
    head.appendChild(el('h2', null, 'Profile & Hero'))
    tabContent.appendChild(head)

    const form = el('form', 'card form-grid')
    const row1 = el('div', 'form-row')
    const siteTitle = textInput(s.site_title)
    const navLogo = textInput(s.nav_logo)
    row1.append(field('Browser tab title', siteTitle), field('Navbar logo text', navLogo))

    const metaDesc = textArea(s.meta_description, '', 2)
    const row2 = el('div', 'form-row')
    const talkLabel = textInput(s.talk_label)
    const statusText = textInput(s.status_text)
    row2.append(field('Navbar CTA button', talkLabel), field('Hero status pill', statusText))

    const headline = textArea(s.hero_headline, '', 3)
    const lead = textArea(s.hero_lead, '', 3)

    const row3 = el('div', 'form-row')
    const ctaLabel = textInput(s.hero_cta_label)
    const ctaUrl = textInput(s.hero_cta_url)
    row3.append(field('Primary CTA label', ctaLabel), field('Primary CTA link', ctaUrl))

    const heroAlt = textInput(s.hero_image_alt)
    const uploader = createImageUploader(s.hero_image_url, 'hero', () => { })

    const saveBtn = el('button', 'btn solid', 'Save Profile & Hero')
    saveBtn.type = 'submit'
    saveBtn.style.justifySelf = 'start'

    form.append(
      row1,
      field('Meta description', metaDesc),
      row2,
      field('Hero headline (*word* = gradient)', headline),
      field('Hero intro (**word** = bold)', lead),
      row3,
      field('Hero photo', uploader.node),
      field('Hero photo alt text', heroAlt),
      saveBtn
    )

    form.addEventListener('submit', async e => {
      e.preventDefault()
      const safeCta = sanitizeUrl(ctaUrl.value)
      if (!safeCta) return showStatus('Primary CTA link must be https:, mailto:, or a local/anchor link.', 'error')
      const safeImg = sanitizeUrl(uploader.getUrl())
      if (!safeImg) return showStatus('Hero photo URL is invalid.', 'error')
      saveBtn.disabled = true
      try {
        Object.assign(contentCache.settings, {
          site_title: siteTitle.value.trim(),
          meta_description: metaDesc.value.trim(),
          nav_logo: navLogo.value.trim(),
          talk_label: talkLabel.value.trim(),
          status_text: statusText.value.trim(),
          hero_headline: headline.value.trim(),
          hero_lead: lead.value.trim(),
          hero_cta_label: ctaLabel.value.trim(),
          hero_cta_url: safeCta,
          hero_image_url: safeImg,
          hero_image_alt: heroAlt.value.trim()
        })
        await saveContentToGitHub('Update Profile & Hero')
        showStatus('Profile & Hero saved & committed to GitHub. Pages will update in ~30–60s.')
      } catch (err) {
        showStatus(err.message, 'error')
      } finally {
        saveBtn.disabled = false
      }
    })

    tabContent.appendChild(form)
  }

  async function renderAboutTab() {
    const s = contentCache.settings
    tabContent.textContent = ''
    const head = el('div', 'panel-head')
    head.appendChild(el('h2', null, 'About'))
    tabContent.appendChild(head)

    const form = el('form', 'card form-grid')
    const row = el('div', 'form-row')
    const kick = textInput(s.about_kick)
    const heading = textInput(s.about_heading)
    row.append(field('Section label', kick), field('Heading (*word* = gradient)', heading))

    const uploader = createImageUploader(s.about_image_url, 'about', () => { })
    const alt = textInput(s.about_image_alt)
    const paras = textArea((s.about_paragraphs || []).join('\n\n'), 'One paragraph per line', 6)

    const saveBtn = el('button', 'btn solid', 'Save About')
    saveBtn.type = 'submit'
    saveBtn.style.justifySelf = 'start'

    form.append(
      row,
      field('Portrait photo', uploader.node),
      field('Portrait alt text', alt),
      field('Paragraphs (one per line)', paras),
      saveBtn
    )

    form.addEventListener('submit', async e => {
      e.preventDefault()
      const safeImg = sanitizeUrl(uploader.getUrl())
      if (!safeImg) return showStatus('Portrait URL is invalid.', 'error')
      saveBtn.disabled = true
      try {
        Object.assign(contentCache.settings, {
          about_kick: kick.value.trim(),
          about_heading: heading.value.trim(),
          about_image_url: safeImg,
          about_image_alt: alt.value.trim(),
          about_paragraphs: linesToArray(paras.value)
        })
        await saveContentToGitHub('Update About section')
        showStatus('About section saved & committed to GitHub.')
      } catch (err) {
        showStatus(err.message, 'error')
      } finally {
        saveBtn.disabled = false
      }
    })

    tabContent.appendChild(form)
  }

  async function renderResumeTab() {
    const s = contentCache.settings
    tabContent.textContent = ''
    const head = el('div', 'panel-head')
    head.appendChild(el('h2', null, 'Resume'))
    tabContent.appendChild(head)

    const form = el('form', 'card form-grid')
    const labelIn = textInput(s.resume_label)
    const urlIn = textInput(s.resume_url)

    const uploadBox = el('div', 'upload-box')
    const fileIn = document.createElement('input')
    fileIn.type = 'file'
    fileIn.accept = 'application/pdf'
    const uploadBtn = el('button', 'btn sm', 'Upload PDF to GitHub')
    uploadBtn.type = 'button'
    uploadBtn.disabled = true

    fileIn.addEventListener('change', () => {
      uploadBtn.disabled = !fileIn.files[0]
    })

    uploadBtn.addEventListener('click', async () => {
      const f = fileIn.files[0]
      if (!f) return
      uploadBtn.disabled = true
      uploadBtn.textContent = 'Uploading PDF…'
      try {
        const newPath = await uploadPdfFile(f, urlIn.value.trim())
        urlIn.value = newPath
        fileIn.value = ''
        showStatus('PDF committed to GitHub. Click "Save Resume" to update content.json.', 'success')
      } catch (err) {
        showStatus(err.message, 'error')
      } finally {
        uploadBtn.textContent = 'Upload PDF to GitHub'
        uploadBtn.disabled = !fileIn.files[0]
      }
    })

    const row = el('div', 'upload-row')
    row.append(fileIn, uploadBtn)
    uploadBox.append(urlIn, row, el('span', 'hint', 'PDF up to 15 MB. Stored directly in assets/ in your GitHub repo.'))

    const saveBtn = el('button', 'btn solid', 'Save Resume')
    saveBtn.type = 'submit'
    saveBtn.style.justifySelf = 'start'

    form.append(
      field('Button label', labelIn),
      field('Resume PDF file or URL', uploadBox),
      saveBtn
    )

    form.addEventListener('submit', async e => {
      e.preventDefault()
      const safeUrl = sanitizeUrl(urlIn.value)
      if (!safeUrl) return showStatus('Resume URL must be https: or a local path.', 'error')
      saveBtn.disabled = true
      try {
        contentCache.settings.resume_label = labelIn.value.trim()
        contentCache.settings.resume_url = safeUrl
        await saveContentToGitHub('Update Resume')
        showStatus('Resume saved & committed to GitHub.')
      } catch (err) {
        showStatus(err.message, 'error')
      } finally {
        saveBtn.disabled = false
      }
    })

    tabContent.appendChild(form)
  }

  async function renderTab(tab) {
    currentTab = tab
    clearStatus()
    document.querySelectorAll('.side-link').forEach(b => b.classList.toggle('active', b.dataset.tab === tab))
    sidebar.classList.remove('open')
    sidebarToggle.setAttribute('aria-expanded', 'false')

    try {
      if (!contentCache) await loadContentFromGitHub()

      switch (tab) {
        case 'profile':
          await renderProfileTab()
          break
        case 'stats':
          await renderListManager({
            listKey: 'stats',
            heading: 'Stats',
            subtitle: 'The 4 key metrics displayed in the hero.',
            describeItem: i => ({ title: i.value, subtitle: i.label }),
            buildFormFields: existing => {
              const wrap = el('div', 'form-grid')
              const row1 = el('div', 'form-row')
              const valIn = textInput(existing?.value, '4+')
              const lblIn = textInput(existing?.label, 'Projects')
              row1.append(field('Value', valIn), field('Label', lblIn))
              const row2 = el('div', 'form-row')
              const iconIn = textInput(existing?.icon_class || '', 'fa-solid fa-code')
              const colorIn = textInput(existing?.icon_color || '#9333ea', '#9333ea', 'color')
              row2.append(field('Font Awesome icon class', iconIn), field('Icon colour', colorIn))
              wrap.append(row1, row2)
              return {
                node: wrap,
                getPayload: () => {
                  if (!valIn.value.trim() || !lblIn.value.trim()) throw new Error('Value and label are required.')
                  return {
                    value: valIn.value.trim(),
                    label: lblIn.value.trim(),
                    icon_class: iconIn.value.trim() || null,
                    icon_color: colorIn.value
                  }
                }
              }
            }
          })
          break
        case 'badges':
          await renderListManager({
            listKey: 'badges',
            heading: 'Hero Badges',
            subtitle: 'Floating badges around the hero photo.',
            describeItem: i => ({ title: i.title, subtitle: i.subtitle, chips: [i.position] }),
            buildFormFields: existing => {
              const wrap = el('div', 'form-grid')
              const row = el('div', 'form-row')
              const titleIn = textInput(existing?.title, 'AWS Cloud')
              const subIn = textInput(existing?.subtitle, 'EC2 · S3 · Lambda · IAM')
              row.append(field('Title', titleIn), field('Subtitle', subIn))
              const posSel = document.createElement('select')
                ;['top', 'bottom'].forEach(p => {
                  const o = document.createElement('option')
                  o.value = p
                  o.textContent = p === 'top' ? 'Top right' : 'Bottom left'
                  if ((existing?.position || 'top') === p) o.selected = true
                  posSel.appendChild(o)
                })
              wrap.append(row, field('Position', posSel))
              return {
                node: wrap,
                getPayload: () => ({
                  title: titleIn.value.trim(),
                  subtitle: subIn.value.trim(),
                  position: posSel.value
                })
              }
            }
          })
          break
        case 'social':
          await renderListManager({
            listKey: 'social_links',
            heading: 'Social Links (Hero Rail)',
            subtitle: 'Vertical rail on desktop, horizontal row on smaller screens.',
            describeItem: i => ({
              title: i.label,
              subtitle: i.url,
              chips: i.badge_number ? [`Badge ${i.badge_number}`] : []
            }),
            buildFormFields: existing => {
              const wrap = el('div', 'form-grid')
              const row1 = el('div', 'form-row')
              const lblIn = textInput(existing?.label, 'LinkedIn')
              const urlIn = textInput(existing?.url, 'https://... or mailto:...')
              row1.append(field('Label / Tooltip', lblIn), field('URL', urlIn))
              const row2 = el('div', 'form-row')
              const iconIn = textInput(existing?.icon_class, 'fa-brands fa-linkedin-in')
              const badgeIn = textInput(existing?.badge_number, 'Optional (e.g. 1 or 2)')
              row2.append(field('Font Awesome icon class', iconIn), field('Badge superscript', badgeIn))
              wrap.append(row1, row2)
              return {
                node: wrap,
                getPayload: () => {
                  const safe = sanitizeUrl(urlIn.value)
                  if (!safe) throw new Error('URL must be https:, mailto:, or local.')
                  return {
                    label: lblIn.value.trim(),
                    url: safe,
                    icon_class: iconIn.value.trim(),
                    badge_number: badgeIn.value.trim() || null
                  }
                }
              }
            }
          })
          break
        case 'about':
          await renderAboutTab()
          break
        case 'skills':
          await renderListManager({
            listKey: 'skill_categories',
            heading: 'Skills',
            headingSettings: { title: 'Section heading', kickKey: 'skills_kick', headingKey: 'skills_heading' },
            describeItem: i => ({ title: i.title, subtitle: (i.tags || []).join(' · ') }),
            buildFormFields: existing => {
              const wrap = el('div', 'form-grid')
              const titleIn = textInput(existing?.title, 'Cloud Computing')
              const tagsIn = textArea((existing?.tags || []).join(', '), 'AWS, EC2, S3, Lambda', 3)
              wrap.append(field('Category title', titleIn), field('Tags (comma-separated)', tagsIn))
              return {
                node: wrap,
                getPayload: () => ({
                  title: titleIn.value.trim(),
                  tags: commaToArray(tagsIn.value)
                })
              }
            }
          })
          break
        case 'experience':
          await renderListManager({
            listKey: 'experiences',
            heading: 'Experience',
            headingSettings: { title: 'Work & Education heading', kickKey: 'experience_kick', headingKey: 'experience_heading' },
            describeItem: i => ({
              title: `${i.role} — ${i.organization}`,
              subtitle: [i.period, i.location_type].filter(Boolean).join(' · '),
              chips: i.status ? [i.status] : []
            }),
            buildFormFields: existing => {
              const wrap = el('div', 'form-grid')
              const row1 = el('div', 'form-row')
              const periodIn = textInput(existing?.period, 'DEC 2026 – MAR 2027')
              const roleIn = textInput(existing?.role, 'Java Full Stack Developer Intern')
              row1.append(field('Period', periodIn), field('Role', roleIn))
              const row2 = el('div', 'form-row')
              const orgIn = textInput(existing?.organization, 'Kodesphere IT Solutions Pvt. Ltd.')
              const locIn = textInput(existing?.location_type, 'Bengaluru, India · Internship')
              row2.append(field('Organization', orgIn), field('Location & type (optional)', locIn))
              const statusSel = document.createElement('select')
                ;[
                  ['', 'None'],
                  ['IN PROGRESS', 'IN PROGRESS'],
                  ['COMPLETED', 'COMPLETED']
                ].forEach(([val, lbl]) => {
                  const o = document.createElement('option')
                  o.value = val
                  o.textContent = lbl
                  if ((existing?.status || '') === val) o.selected = true
                  statusSel.appendChild(o)
                })
              const ptsIn = textArea((existing?.points || []).join('\n'), 'One bullet point per line', 6)
              wrap.append(row1, row2, field('Status badge (optional)', statusSel), field('Bullet points (one per line)', ptsIn))
              return {
                node: wrap,
                getPayload: () => ({
                  period: periodIn.value.trim(),
                  role: roleIn.value.trim(),
                  organization: orgIn.value.trim(),
                  location_type: locIn.value.trim() || null,
                  status: statusSel.value || null,
                  points: linesToArray(ptsIn.value)
                })
              }
            }
          })
          break
        case 'education':
          await renderListManager({
            listKey: 'education',
            heading: 'Education',
            subtitle: 'Displayed in the right column of the Work & Education section.',
            describeItem: i => ({
              title: i.degree,
              subtitle: [i.period, i.institution, i.score].filter(Boolean).join(' · '),
              chips: i.status ? [i.status] : []
            }),
            buildFormFields: existing => {
              const wrap = el('div', 'form-grid')
              const row1 = el('div', 'form-row')
              const periodIn = textInput(existing?.period, '2022 – 2024')
              const degIn = textInput(existing?.degree, 'MCA, Cloud Computing')
              row1.append(field('Period', periodIn), field('Degree / Program', degIn))
              const instIn = textInput(existing?.institution, 'SAGE University, Bhopal')
              const row2 = el('div', 'form-row')
              const scoreIn = textInput(existing?.score, 'e.g. 85.75%')
              const statusSel = document.createElement('select')
                ;[
                  ['', 'Select status (optional)'],
                  ['Currently Pursuing', 'Currently Pursuing'],
                  ['Completed', 'Completed']
                ].forEach(([val, lbl]) => {
                  const o = document.createElement('option')
                  o.value = val
                  o.textContent = lbl
                  if ((existing?.status || '') === val) o.selected = true
                  statusSel.appendChild(o)
                })
              row2.append(field('Percentage / CGPA', scoreIn), field('Education Status', statusSel))
              wrap.append(row1, field('Institution & details', instIn), row2)
              return {
                node: wrap,
                getPayload: () => ({
                  period: periodIn.value.trim(),
                  degree: degIn.value.trim(),
                  institution: instIn.value.trim(),
                  score: scoreIn.value.trim() || null,
                  status: statusSel.value || null
                })
              }
            }
          })
          break
        case 'research':
          await renderListManager({
            listKey: 'publications',
            heading: 'Research & Publications',
            headingSettings: { title: 'Section heading', kickKey: 'research_kick', headingKey: 'research_heading' },
            getThumbnail: i => i.image_url || null,
            describeItem: i => ({ title: i.title, subtitle: i.venue }),
            onDeleteItem: async i => { if (i.image_url) await removeOldRepoFileIfManaged(i.image_url) },
            buildFormFields: existing => {
              const wrap = el('div', 'form-grid')
              const uploader = createImageUploader(existing?.image_url, 'research', () => {})
              const altIn = textInput(existing?.image_alt || '')
              const titleIn = textInput(existing?.title)
              const venueIn = textInput(existing?.venue)
              const ptsIn = textArea((existing?.points || []).join('\n'), 'One bullet point per line', 4)
              const row = el('div', 'form-row')
              const urlIn = textInput(existing?.paper_url, 'https://doi.org/...')
              const btnIn = textInput(existing?.button_label || 'Read paper →')
              row.append(field('Paper URL', urlIn), field('Button label', btnIn))
              wrap.append(
                field('Publication photo (optional)', uploader.node),
                field('Photo alt text', altIn),
                field('Paper title', titleIn),
                field('Journal / Venue', venueIn),
                field('Highlights (one per line)', ptsIn),
                row
              )
              return {
                node: wrap,
                getPayload: () => {
                  const safe = sanitizeUrl(urlIn.value)
                  if (!safe) throw new Error('Paper URL must be https: or local.')
                  const safeImg = sanitizeUrl(uploader.getUrl(), true)
                  if (safeImg === null) throw new Error('Image URL is invalid.')
                  return {
                    image_url: safeImg || null,
                    image_alt: altIn.value.trim(),
                    title: titleIn.value.trim(),
                    venue: venueIn.value.trim(),
                    points: linesToArray(ptsIn.value),
                    paper_url: safe,
                    button_label: btnIn.value.trim() || 'Read paper →'
                  }
                }
              }
            }
          })
          break
        case 'projects':
          await renderListManager({
            listKey: 'projects',
            heading: 'Projects (Featured & Mini)',
            headingSettings: { title: 'Section heading', kickKey: 'projects_kick', headingKey: 'projects_heading' },
            getThumbnail: i => i.image_url || null,
            describeItem: i => ({
              title: i.title,
              subtitle: i.subtitle || i.description || (i.tags || []).join(' · '),
              chips: [i.kind === 'featured' ? 'Featured' : 'Mini card']
            }),
            onDeleteItem: async i => { if (i.image_url) await removeOldRepoFileIfManaged(i.image_url) },
            buildFormFields: existing => {
              const wrap = el('div', 'form-grid')
              const row1 = el('div', 'form-row')
              const kindSel = document.createElement('select')
                ;[['featured', 'Featured (2-column card)'], ['mini', 'Mini (4-column card)']].forEach(([val, lbl]) => {
                  const o = document.createElement('option')
                  o.value = val
                  o.textContent = lbl
                  if ((existing?.kind || 'featured') === val) o.selected = true
                  kindSel.appendChild(o)
                })
              const titleIn = textInput(existing?.title)
              row1.append(field('Project layout', kindSel), field('Title', titleIn))

              const subIn = textInput(existing?.subtitle || '', 'Short subtitle under title (optional)')
              const uploader = createImageUploader(existing?.image_url, 'projects', () => { })
              const altIn = textInput(existing?.image_alt || '')
              const tagsIn = textInput((existing?.tags || []).join(', '), 'Java, Spring Boot, PostgreSQL, Gemini API')
              const descIn = textArea(existing?.description || '', 'Project description', 3)
              const ptsIn = textArea((existing?.points || []).join('\n'), 'Optional bullet points (one per line)', 4)
              const urlIn = textInput(existing?.project_url || '', 'https://... (optional)')

              wrap.append(
                row1,
                field('Subtitle (optional)', subIn),
                field('Project photo (optional)', uploader.node),
                field('Photo alt text', altIn),
                field('Technology used (comma-separated)', tagsIn),
                field('Project description', descIn),
                field('Bullet points (one per line, optional)', ptsIn),
                field('Live / GitHub URL (optional)', urlIn)
              )
              return {
                node: wrap,
                getPayload: () => {
                  const safeUrl = sanitizeUrl(urlIn.value, true)
                  if (safeUrl === null) throw new Error('Project URL must be https: or local.')
                  const safeImg = sanitizeUrl(uploader.getUrl(), true)
                  if (safeImg === null) throw new Error('Image URL is invalid.')
                  return {
                    kind: kindSel.value,
                    title: titleIn.value.trim(),
                    subtitle: subIn.value.trim() || null,
                    description: descIn.value.trim() || null,
                    tags: commaToArray(tagsIn.value),
                    points: linesToArray(ptsIn.value),
                    project_url: safeUrl || null,
                    image_url: safeImg || null,
                    image_alt: altIn.value.trim()
                  }
                }
              }
            }
          })
          break
        case 'achievements':
          await renderListManager({
            listKey: 'achievements',
            heading: 'Achievements (Awards, Hackathons & Certifications)',
            subtitle: 'Reserve this for awards, hackathon wins, rankings, certifications, or formal recognitions.',
            headingSettings: { title: 'Section heading', kickKey: 'achievements_kick', headingKey: 'achievements_heading' },
            getThumbnail: i => i.kind === 'photo' ? i.image_url : null,
            describeItem: i => ({
              title: i.title,
              subtitle: [i.issuer, i.date, i.subtitle].filter(Boolean).join(' · '),
              chips: [
                i.kind === 'photo' ? (i.is_landscape ? 'Photo (Landscape 3:2)' : 'Photo') : 'Text',
                ...(i.kicker ? [i.kicker] : [])
              ]
            }),
            onDeleteItem: async i => { if (i.image_url) await removeOldRepoFileIfManaged(i.image_url) },
            buildFormFields: existing => {
              const wrap = el('div', 'form-grid')
              const row1 = el('div', 'form-row')
              const kindSel = document.createElement('select')
                ;[['photo', 'Photo card'], ['text', 'Text card']].forEach(([val, lbl]) => {
                  const o = document.createElement('option')
                  o.value = val
                  o.textContent = lbl
                  if ((existing?.kind || 'photo') === val) o.selected = true
                  kindSel.appendChild(o)
                })
              const kickerIn = textInput(existing?.kicker || '', 'AWARD, HACKATHON WIN, RANKING, CERTIFICATION...')
              kickerIn.setAttribute('list', 'ach-kicker-list')
              const dl = document.createElement('datalist')
              dl.id = 'ach-kicker-list'
              ;['AWARD', 'HACKATHON WIN', 'RANKING', 'CERTIFICATION', 'FORMAL RECOGNITION', 'RESEARCH', 'ELIGIBILITY'].forEach(k => {
                const opt = document.createElement('option')
                opt.value = k
                dl.appendChild(opt)
              })
              const kickerWrap = field('Category / Kicker (uppercase label)', kickerIn)
              kickerWrap.appendChild(dl)
              row1.append(field('Card type', kindSel), kickerWrap)

              const titleIn = textInput(existing?.title, 'e.g. 1st Place — Smart India Hackathon')
              const row2 = el('div', 'form-row')
              const issuerIn = textInput(existing?.issuer || '', 'e.g. AWS / Parul University / SIH')
              const dateIn = textInput(existing?.date || '', 'e.g. 2026 or Dec 2026')
              row2.append(field('Issuing organization / Event (optional)', issuerIn), field('Date / Year (optional)', dateIn))

              const subIn = textInput(existing?.subtitle, 'e.g. National Winner · Cloud Track')
              const credIn = textInput(existing?.credential_url || '', 'https://... (optional verification / certificate link)')

              const photoGroup = el('div', 'form-grid')
              const uploader = createImageUploader(existing?.image_url, 'achievements', () => { })
              const altIn = textInput(existing?.image_alt)
              const landLabel = el('label', 'check-row')
              const landCheck = document.createElement('input')
              landCheck.type = 'checkbox'
              landCheck.checked = !!existing?.is_landscape
              landLabel.append(landCheck, document.createTextNode('Landscape aspect ratio (3:2 on mobile, e.g. certificates)'))
              photoGroup.append(field('Photo / Certificate image', uploader.node), field('Alt text', altIn), landLabel)

              const syncKind = () => {
                const isPhoto = kindSel.value === 'photo'
                photoGroup.classList.toggle('hidden', !isPhoto)
              }
              kindSel.addEventListener('change', syncKind)
              syncKind()

              wrap.append(
                row1,
                field('Title', titleIn),
                row2,
                field('Details / Subtitle', subIn),
                field('Credential / Verification URL (optional)', credIn),
                photoGroup
              )
              return {
                node: wrap,
                getPayload: () => {
                  const kind = kindSel.value
                  const safeCred = sanitizeUrl(credIn.value, true)
                  if (safeCred === null) throw new Error('Credential URL must be https: or local.')
                  const common = {
                    kind,
                    kicker: kickerIn.value.trim().toUpperCase() || null,
                    title: titleIn.value.trim(),
                    issuer: issuerIn.value.trim() || null,
                    date: dateIn.value.trim() || null,
                    subtitle: subIn.value.trim(),
                    credential_url: safeCred || null
                  }
                  if (kind === 'text') {
                    return {
                      ...common,
                      image_url: null,
                      image_alt: null,
                      is_landscape: false
                    }
                  }
                  const safeImg = sanitizeUrl(uploader.getUrl())
                  if (!safeImg) throw new Error('Valid photo URL is required.')
                  return {
                    ...common,
                    image_url: safeImg,
                    image_alt: altIn.value.trim() || titleIn.value.trim(),
                    is_landscape: landCheck.checked
                  }
                }
              }
            }
          })
          break
        case 'gallery':
          await renderListManager({
            listKey: 'gallery_items',
            heading: 'Gallery',
            headingSettings: { title: 'Section heading', kickKey: 'gallery_kick', headingKey: 'gallery_heading' },
            getThumbnail: i => i.image_url,
            describeItem: i => ({ title: i.caption, subtitle: i.alt }),
            onDeleteItem: async i => { if (i.image_url) await removeOldRepoFileIfManaged(i.image_url) },
            buildFormFields: existing => {
              const wrap = el('div', 'form-grid')
              const uploader = createImageUploader(existing?.image_url, 'gallery', () => { })
              const row = el('div', 'form-row')
              const capIn = textInput(existing?.caption, 'On campus')
              const altIn = textInput(existing?.alt, 'On campus')
              row.append(field('Caption pill', capIn), field('Alt text', altIn))
              wrap.append(field('Photo (2:3 portrait recommended)', uploader.node), row)
              return {
                node: wrap,
                getPayload: () => {
                  const safeImg = sanitizeUrl(uploader.getUrl())
                  if (!safeImg) throw new Error('Valid photo URL is required.')
                  return {
                    image_url: safeImg,
                    caption: capIn.value.trim(),
                    alt: altIn.value.trim() || capIn.value.trim()
                  }
                }
              }
            }
          })
          break
        case 'contact':
          await renderListManager({
            listKey: 'connect_cards',
            heading: 'Contact & Footer',
            subtitle: 'Cards 7 and onward automatically span full width. Reorder to control layout.',
            describeItem: i => ({ title: i.title, subtitle: i.subtitle, chips: [i.icon_class] }),
            buildFormFields: existing => {
              const wrap = el('div', 'form-grid')
              const row1 = el('div', 'form-row')
              const titleIn = textInput(existing?.title, 'LinkedIn')
              const subIn = textInput(existing?.subtitle, 'in/your-handle')
              row1.append(field('Title', titleIn), field('Subtitle', subIn))
              const urlIn = textInput(existing?.url, 'https://... or mailto:...')
              const row2 = el('div', 'form-row')
              const iconIn = textInput(existing?.icon_class, 'fa-brands fa-linkedin')
              const colorIn = textInput(existing?.icon_color || '#8b7bff', '#8b7bff', 'color')
              row2.append(field('Font Awesome icon class', iconIn), field('Icon colour (dark mode)', colorIn))
              wrap.append(row1, field('URL', urlIn), row2)
              return {
                node: wrap,
                getPayload: () => {
                  const safe = sanitizeUrl(urlIn.value)
                  if (!safe) throw new Error('URL must be https:, mailto:, or local.')
                  return {
                    title: titleIn.value.trim(),
                    subtitle: subIn.value.trim(),
                    url: safe,
                    icon_class: iconIn.value.trim(),
                    icon_color: colorIn.value
                  }
                }
              }
            }
          })
          {
            const s = contentCache.settings
            const form = el('form', 'card form-grid')
            form.style.marginBottom = '1.5rem'
            form.appendChild(el('h3', null, 'Section Heading, Formspree & Footer'))
            const row1 = el('div', 'form-row')
            const kickIn = textInput(s.contact_kick)
            const headIn = textInput(s.contact_heading)
            row1.append(field('Section label', kickIn), field('Heading (*word* = gradient)', headIn))
            const row2 = el('div', 'form-row')
            const formIn = textInput(s.formspree_endpoint, 'https://formspree.io/f/...')
            const footIn = textInput(s.footer_text, '© 2026 Ashish Gupta')
            row2.append(field('Formspree endpoint', formIn), field('Footer text', footIn))
            const saveBtn = el('button', 'btn solid', 'Save Contact & Footer')
            saveBtn.type = 'submit'
            saveBtn.style.justifySelf = 'start'
            form.append(row1, row2, saveBtn)
            form.addEventListener('submit', async e => {
              e.preventDefault()
              const safeEp = sanitizeUrl(formIn.value)
              if (!safeEp) return showStatus('Formspree endpoint must be a valid https: URL.', 'error')
              saveBtn.disabled = true
              try {
                Object.assign(contentCache.settings, {
                  contact_kick: kickIn.value.trim(),
                  contact_heading: headIn.value.trim(),
                  formspree_endpoint: safeEp,
                  footer_text: footIn.value.trim()
                })
                await saveContentToGitHub('Update Contact & Footer')
                showStatus('Contact & Footer saved & committed to GitHub.')
              } catch (err) {
                showStatus(err.message, 'error')
              } finally {
                saveBtn.disabled = false
              }
            })
            tabContent.insertBefore(form, tabContent.children[1])
          }
          break
        case 'resume':
          await renderResumeTab()
          break
      }
    } catch (err) {
      showStatus(err.message || 'Failed to load data.', 'error')
    }
  }

  sideNav.addEventListener('click', e => {
    const btn = e.target.closest('.side-link')
    if (!btn) return
    renderTab(btn.dataset.tab)
  })

  // Auth & Boot
  function prefillLoginFields() {
    let saved = {}
    try { saved = JSON.parse(localStorage.getItem('portfolio_gh_repo') || '{}') } catch (e) { }
    const defOwner = cfg.GITHUB_OWNER && !cfg.GITHUB_OWNER.includes('YOUR_') ? cfg.GITHUB_OWNER : ''
    const defRepo = cfg.GITHUB_REPO && !cfg.GITHUB_REPO.includes('YOUR_') ? cfg.GITHUB_REPO : ''
    loginOwner.value = saved.owner || defOwner
    loginRepo.value = saved.repo || defRepo
    loginBranch.value = saved.branch || cfg.GITHUB_BRANCH || 'main'
  }

  async function bootWithAuth(creds) {
    auth = creds
    loginError.classList.add('hidden')
    loginView.classList.add('hidden')
    appView.classList.remove('hidden')
    await loadContentFromGitHub()
    await renderTab(currentTab)
  }

  loginForm.addEventListener('submit', async e => {
    e.preventDefault()
    loginError.classList.add('hidden')
    loginBtn.disabled = true
    loginBtn.textContent = 'Connecting…'
    try {
      const creds = {
        owner: loginOwner.value.trim(),
        repo: loginRepo.value.trim(),
        branch: loginBranch.value.trim() || 'main',
        token: loginToken.value.trim()
      }
      await verifyGitHubAccess(creds)
      try {
        localStorage.setItem('portfolio_gh_repo', JSON.stringify({ owner: creds.owner, repo: creds.repo, branch: creds.branch }))
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(creds))
      } catch (e) { }
      await bootWithAuth(creds)
    } catch (err) {
      loginError.textContent = err.message || 'Sign in failed.'
      loginError.classList.remove('hidden')
    } finally {
      loginBtn.disabled = false
      loginBtn.textContent = 'Connect & Sign in →'
    }
  })

  logoutBtn.addEventListener('click', () => {
    auth = null
    contentCache = null
    contentSha = null
    try { sessionStorage.removeItem(SESSION_KEY) } catch (e) { }
    loginToken.value = ''
    loginView.classList.remove('hidden')
    appView.classList.add('hidden')
  })

  async function init() {
    prefillLoginFields()
    let sessionCreds = null
    try { sessionCreds = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null') } catch (e) { }
    if (sessionCreds && sessionCreds.owner && sessionCreds.repo && sessionCreds.token) {
      try {
        await verifyGitHubAccess(sessionCreds)
        await bootWithAuth(sessionCreds)
        return
      } catch (e) {
        try { sessionStorage.removeItem(SESSION_KEY) } catch (err) { }
      }
    }
  }

  init()
})()
