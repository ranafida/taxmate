/* ============================================================
   TaxMate.pk — interactivity
   Reimplements the original Claude Design component logic
   in dependency-free vanilla JS.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- Header: pill-on-scroll ---------- */
  var header = document.getElementById('site-header');
  function onScroll() {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  function setMenu(open) {
    mobileNav.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  toggle.addEventListener('click', function () {
    setMenu(mobileNav.hidden);
  });
  mobileNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  // Close the mobile menu if we grow to desktop width
  window.matchMedia('(min-width:1010px)').addEventListener('change', function (e) {
    if (e.matches) setMenu(false);
  });

  /* ---------- Process timeline ---------- */
  var STEP_MS = 5200;
  var TICK = 80;
  var steps = Array.prototype.slice.call(document.querySelectorAll('.step'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-step-panel]'));
  var fills = steps.map(function (s) { return s.querySelector('.step-fill'); });
  var procStep = 0, procProgress = 0, procPaused = false, procTimer = null;

  function renderProcess() {
    steps.forEach(function (s, i) {
      s.classList.toggle('active', i === procStep);
    });
    panels.forEach(function (p) {
      p.hidden = parseInt(p.getAttribute('data-step-panel'), 10) !== procStep;
    });
    fills.forEach(function (fill, i) {
      var h;
      if (i === procStep) h = procProgress;
      else if (i < procStep) h = 100;
      else h = 0;
      fill.style.height = h + '%';
    });
  }

  function startProcess() {
    clearInterval(procTimer);
    procTimer = setInterval(function () {
      if (procPaused) return;
      var next = procProgress + (TICK / STEP_MS) * 100;
      if (next >= 100) { procStep = (procStep + 1) % 3; procProgress = 0; }
      else procProgress = next;
      renderProcess();
    }, TICK);
  }

  steps.forEach(function (s) {
    s.addEventListener('click', function () {
      procPaused = false;
      procStep = parseInt(s.getAttribute('data-step'), 10);
      procProgress = 0;
      renderProcess();
    });
  });

  var procGrid = document.getElementById('process-grid');
  procGrid.addEventListener('mouseenter', function () { procPaused = true; });
  procGrid.addEventListener('mouseleave', function () { procPaused = false; });

  renderProcess();
  if (reduceMotion) { procStep = 0; procProgress = 100; renderProcess(); }
  else startProcess();

  /* ---------- Team carousel ---------- */
  var MEMBERS = [
    { name: 'Hanan', role: 'Founder · Tax & compliance', bio: 'Leads tax matters — return preparation, notices and departmental correspondence.', tags: ['Returns', 'Notices', 'FBR'] },
    { name: 'Hassan', role: 'Founder · Registrations', bio: 'Handles NTN, STRN and SECP registrations, and keeps client filings on schedule.', tags: ['NTN', 'STRN', 'SECP'] },
    { name: 'Abdullah', role: 'Founder · Client & operations', bio: 'Your first point of contact — scoping, documentation and keeping every case moving.', tags: ['Scoping', 'Documents', 'Follow-up'] }
  ];
  var TEAM_MS = 4200;
  var member = 2, teamPaused = false, teamTimer = null;
  var teamMembers = Array.prototype.slice.call(document.querySelectorAll('.team-member'));
  var elTags = document.getElementById('team-tags');
  var elName = document.getElementById('team-name');
  var elRole = document.getElementById('team-role');
  var elBio = document.getElementById('team-bio');
  var elCount = document.getElementById('team-count');

  function renderTeam() {
    teamMembers.forEach(function (m, i) {
      m.classList.toggle('active', i === member);
    });
    var d = MEMBERS[member];
    elTags.innerHTML = '';
    d.tags.forEach(function (t) {
      var s = document.createElement('span');
      s.textContent = t;
      elTags.appendChild(s);
    });
    elName.textContent = d.name;
    elRole.textContent = d.role;
    elBio.textContent = d.bio;
    elCount.textContent = '0' + (member + 1) + '/03';
  }

  function startTeam() {
    clearInterval(teamTimer);
    teamTimer = setInterval(function () {
      if (teamPaused) return;
      member = (member + 1) % 3;
      renderTeam();
    }, TEAM_MS);
  }

  function pickMember(i) {
    member = (i + 3) % 3;
    renderTeam();
    if (!reduceMotion) startTeam();
  }

  teamMembers.forEach(function (m) {
    m.addEventListener('click', function () {
      pickMember(parseInt(m.getAttribute('data-member'), 10));
    });
  });
  document.getElementById('team-prev').addEventListener('click', function () { pickMember(member - 1); });
  document.getElementById('team-next').addEventListener('click', function () { pickMember(member + 1); });

  var teamRow = document.getElementById('team-row');
  teamRow.addEventListener('mouseenter', function () { teamPaused = true; });
  teamRow.addEventListener('mouseleave', function () { teamPaused = false; });

  renderTeam();
  if (!reduceMotion) startTeam();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('tm-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('tm-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    revealEls.forEach(function (el) { io.observe(el); });
  }
})();
