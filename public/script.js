(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile navigation.
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  // Muted clip controls. Respect reduced-motion by leaving clips paused.
  document.querySelectorAll('.clip-shell').forEach((shell) => {
    const video = shell.querySelector('video');
    const button = shell.querySelector('.clip-toggle');
    if (!video || !button) return;

    video.loop = true;

    const updateLabel = () => {
      button.textContent = video.paused ? 'Play clip' : 'Pause clip';
      button.setAttribute('aria-pressed', String(!video.paused));
    };

    if (reduceMotion) {
      video.autoplay = false;
      video.removeAttribute('autoplay');
      video.pause();
    }

    button.addEventListener('click', () => {
      if (video.paused) {
        const attempt = video.play();
        if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
      } else {
        video.pause();
      }
    });

    video.addEventListener('play', updateLabel);
    video.addEventListener('pause', updateLabel);
    updateLabel();
  });

  // Copy email buttons.
  const email = 'hire.travis.french@gmail.com';
  document.querySelectorAll('[data-copy-email]').forEach((button) => {
    button.addEventListener('click', async () => {
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          copied = true;
        }
      } catch (error) {
        copied = false;
      }

      if (!copied) {
        const area = document.createElement('textarea');
        area.value = email;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        try {
          copied = document.execCommand('copy');
        } catch (error) {
          copied = false;
        }
        area.remove();
      }

      const status = document.querySelector('[data-copy-status]');
      const original = button.dataset.label || button.textContent;
      button.dataset.label = original;
      button.textContent = copied ? 'Copied' : 'Copy failed';
      if (status) {
        status.textContent = copied
          ? 'Email copied. Paste it into your mail app.'
          : 'Could not copy. Select the email address above.';
      }
      window.setTimeout(() => {
        button.textContent = original;
      }, 2200);
    });
  });

  // One-button build demo on the RAPID DESCENT case study.
  const buildRun = document.querySelector('[data-build-demo]');
  if (buildRun) {
    const fill = document.querySelector('[data-build-fill]');
    const status = document.querySelector('[data-build-status]');
    const steps = [
      'Compiling scripts and checking the project...',
      'Baking scenes and collecting art...',
      'Building Windows and Mac players...',
      'Collecting assets for notes and Jira cards...',
      'Packaging the weekly build...',
    ];

    buildRun.addEventListener('click', () => {
      if (buildRun.disabled) return;
      buildRun.disabled = true;
      buildRun.textContent = 'Building...';
      let step = 0;
      let progress = 0;
      if (status) status.textContent = steps[0];

      if (reduceMotion) {
        if (fill) fill.style.width = '100%';
        if (status) {
          status.textContent =
            'Done in one click. The real script cut the process from about 30 minutes to about 5.';
        }
        buildRun.textContent = 'Run it again';
        buildRun.disabled = false;
        return;
      }

      const timer = window.setInterval(() => {
        progress += 4;
        if (fill) fill.style.width = `${Math.min(progress, 100)}%`;
        const nextStep = Math.min(Math.floor(progress / 20), steps.length - 1);
        if (nextStep !== step && status) {
          step = nextStep;
          status.textContent = steps[step];
        }
        if (progress >= 100) {
          window.clearInterval(timer);
          if (status) {
            status.textContent =
              'Done in one click. The real script cut the process from about 30 minutes to about 5.';
          }
          buildRun.textContent = 'Run it again';
          buildRun.disabled = false;
        }
      }, 150);
    });
  }

  // Keep the footer year current.
  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
})();
