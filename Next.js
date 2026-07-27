// Toggle signup form when "Log In" is clicked
const loginLink = document.getElementById('loginLink');
const signupForm = document.getElementById('signupForm');

loginLink.addEventListener('click', (e) => {
  e.preventDefault();
  signupForm.classList.toggle('show');
});

// Pricing plan click effect + redirect to login form
const plans = document.querySelectorAll('.plan');
plans.forEach(plan => {
  plan.addEventListener('click', () => {
    // Remove active class from all plans
    plans.forEach(p => p.classList.remove('active'));
    // Add active class to clicked plan
    plan.classList.add('active');

    // Show login form and scroll to hero
    signupForm.classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Smooth scroll for navbar links
const navLinks = document.querySelectorAll('.navbar a');
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});