const $ = s => document.querySelector(s);
const nav = $('#nav'), menu = $('#menu'), links = $('#links'), top_ = $('#top');
document.documentElement.classList.add('js');

// Mobile menu
const setMenu = open => { links.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!links.classList.contains('open'));
links.onclick = () => setMenu(false);

// Sticky nav, back-to-top, active link
const sections = document.querySelectorAll('main section');
function onScroll() {
  nav.classList.toggle('scrolled', scrollY > 30);
  top_.classList.toggle('on', scrollY > 500);
  let current = 'home';
  sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = 'contact';
  links.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + current));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Scroll reveal (also fills skill bars)
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  items.forEach(el => io.observe(el));
} else items.forEach(el => el.classList.add('show'));

// Typing animation
const roles = ['Full Stack Python Developer', 'Web Development Enthusiast', 'Python Programmer', 'Future Software Engineer'];
let r = 0, n = 0, deleting = false;
(function type() {
  n += deleting ? -1 : 1;
  $('#typed').textContent = roles[r].slice(0, n);
  let wait = deleting ? 40 : 80;
  if (n === roles[r].length) { deleting = true; wait = 1500; }
  else if (n === 0) { deleting = false; r = (r + 1) % roles.length; wait = 300; }
  setTimeout(type, wait);
})();

// Contact form: validate, then open a mailto draft
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const v = {};
  let valid = true;
  ['name', 'email', 'subject', 'message'].forEach(id => {
    v[id] = $('#' + id).value.trim();
    let error = v[id] ? '' : 'Please fill in this field.';
    if (id === 'email' && v[id] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v[id])) error = 'Enter a valid email address.';
    $('#' + id + '-err').textContent = error;
    $('#' + id).setAttribute('aria-invalid', !!error);
    if (error) valid = false;
  });
  if (!valid) return;
  const body = `${v.message}\n\nFrom: ${v.name} (${v.email})`;
  location.href = `mailto:thanu18102007@gmail.com?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
  $('#status').textContent = 'Draft requested. Press send in your email app, or email thanu18102007@gmail.com directly.';
});
$('#year').textContent = new Date().getFullYear();
