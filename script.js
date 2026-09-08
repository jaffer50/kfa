const preloader=document.querySelector('.preloader');
window.addEventListener('load',()=>setTimeout(()=>preloader.classList.add('hide'),450));

const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting) entry.target.classList.add('visible')});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const topBtn=document.querySelector('.top-btn');
window.addEventListener('scroll',()=>topBtn.classList.toggle('show',window.scrollY>500));
topBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

const form = document.getElementById('registrationForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  const originalText = 'REQUEST A TRIAL <span>→</span>';

  submitButton.disabled = true;
  submitButton.innerHTML = 'SENDING… <span>→</span>';
  formStatus.className = 'form-status show';
  formStatus.textContent = 'Sending your trial request…';

  try {
    const data = Object.fromEntries(new FormData(form).entries());

    const response = await fetch('https://formsubmit.co/ajax/fatmj812@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(data)
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok || result.success === false) {
      throw new Error(result.message || 'The form service could not accept the request.');
    }

    form.reset();
    formStatus.className = 'form-status success';
    formStatus.textContent = '✓ Trial request sent successfully. KFA will receive it at fatmj812@gmail.com.';
  } catch (error) {
    formStatus.className = 'form-status error';
    formStatus.textContent = 'Could not send the request right now. Please make sure the site is online and that the KFA email has been activated with FormSubmit. You can also contact the academy directly.';
    console.error('KFA trial form error:', error);
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalText;
  }
});
