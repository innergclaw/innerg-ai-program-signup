const form = document.querySelector('form');
const status = document.querySelector('#status');
form.addEventListener('submit', async event => {
  event.preventDefault();
  const button = form.querySelector('button');
  if (button.disabled) return;
  button.disabled = true;
  status.textContent = 'Submitting your request…';
  try {
    const response = await fetch(form.action, {method:'POST',headers:{Accept:'application/json'},body:new FormData(form),signal:AbortSignal.timeout(20000)});
    if (!response.ok) throw new Error();
    form.hidden = true;
    status.textContent = 'Your waitlist request was received. Watch your inbox for the first live dates.';
  } catch {
    status.textContent = 'We couldn’t confirm your signup. Check your connection and try again.';
    button.disabled = false;
  }
});
