var e=`(() => {\r
  const root = document.querySelector('[data-carousel="banners"]');\r
  if (!root) return;\r
\r
  if (root.dataset.carouselInitialized === '1') return;\r
  root.dataset.carouselInitialized = '1';\r
\r
  const intervalMs = Number(root.dataset.interval || 5000);\r
  const items = Array.from(root.querySelectorAll('.banners .item'));\r
  const bullets = Array.from(root.querySelectorAll('.nav-bullets [data-bullet]'));\r
  const prevBtn = root.querySelector('[data-carousel-prev]');\r
  const nextBtn = root.querySelector('[data-carousel-next]');\r
\r
  if (!items.length) return;\r
\r
  let index = 0;\r
  let timer = null;\r
\r
  const setActive = (newIndex) => {\r
    index = (newIndex + items.length) % items.length;\r
\r
    items.forEach((el, i) => {\r
      const active = i === index;\r
\r
      el.classList.toggle('active', active);\r
      el.setAttribute('aria-hidden', active ? 'false' : 'true');\r
\r
      if(!active) {\r
        jQuery(el).hide();\r
      } else {\r
        jQuery(el).fadeIn();\r
      }\r
\r
      const video = el.querySelector('video');\r
      if (video) {\r
        if (active) {\r
          requestAnimationFrame(() => {\r
            try { video.currentTime = 0; } catch (_) {}\r
            const p = video.play();\r
            if (p && typeof p.catch === 'function') p.catch(() => {});\r
          });\r
        } else {\r
          video.pause();\r
        }\r
      }\r
    });\r
\r
    bullets.forEach((b, i) => b.classList.toggle('active', i === index));\r
  };\r
\r
  const next = () => setActive(index + 1);\r
  const prev = () => setActive(index - 1);\r
\r
  const stop = () => {\r
    if (timer) clearTimeout(timer);\r
    timer = null;\r
  };\r
\r
  const schedule = () => {\r
    stop();\r
    timer = setTimeout(() => {\r
      next();\r
      schedule();\r
    }, intervalMs);\r
  };\r
\r
  const restart = () => {\r
    schedule();\r
  };\r
\r
  prevBtn?.addEventListener('click', () => {\r
    prev();\r
    restart();\r
  });\r
\r
  nextBtn?.addEventListener('click', () => {\r
    next();\r
    restart();\r
  });\r
\r
  bullets.forEach((b, i) => {\r
    b.addEventListener('click', () => {\r
      setActive(i);\r
      restart();\r
    });\r
\r
    b.addEventListener('keydown', (e) => {\r
      if (e.key === 'Enter' || e.key === ' ') {\r
        e.preventDefault();\r
        setActive(i);\r
        restart();\r
      }\r
    });\r
  });\r
\r
  let pointerDown = false;\r
  let startX = 0;\r
  let startY = 0;\r
  let dx = 0;\r
  let dy = 0;\r
  const threshold = 40;\r
\r
  const onPointerDown = (e) => {\r
    pointerDown = true;\r
    startX = e.clientX;\r
    startY = e.clientY;\r
    dx = 0;\r
    dy = 0;\r
    stop();\r
  };\r
\r
  const onPointerMove = (e) => {\r
    if (!pointerDown) return;\r
    dx = e.clientX - startX;\r
    dy = e.clientY - startY;\r
  };\r
\r
  const onPointerUp = () => {\r
    if (!pointerDown) return;\r
    pointerDown = false;\r
\r
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > threshold) {\r
      if (dx < 0) next();\r
      else prev();\r
    }\r
\r
    restart();\r
  };\r
\r
  const track = root.querySelector('.banners');\r
  if (track) {\r
    track.style.touchAction = 'pan-y';\r
    track.addEventListener('pointerdown', onPointerDown, { passive: true });\r
    track.addEventListener('pointermove', onPointerMove, { passive: true });\r
    track.addEventListener('pointerup', onPointerUp, { passive: true });\r
    track.addEventListener('pointercancel', onPointerUp, { passive: true });\r
    track.addEventListener('pointerleave', onPointerUp, { passive: true });\r
  }\r
\r
  root.addEventListener('mouseenter', stop);\r
  root.addEventListener('mouseleave', schedule);\r
\r
  setActive(0);\r
  schedule();\r
})();\r
`;export{e as default};