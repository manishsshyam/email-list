// ✅ Your configured URLs
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbymh-KbSrHvncynPtlN7BGfVN-T7Kiunzkrx337Ifepb1tKCd9RyQ5wvQZm_RB4K4s/exec';
const TELEGRAM_REDIRECT_URL = 'https://t.me/datajobsinsight';

// DOM Elements
const form = document.getElementById('subscription-form');
const emailInput = document.getElementById('email');
const submitButton = document.getElementById('submit-button');

/**
 * Set the loading state on the submit button.
 * @param {boolean} isLoading
 */
function setButtonLoading(isLoading) {
  if (!submitButton) return;

  if (isLoading) {
    submitButton.dataset.originalText = submitButton.textContent || '';
    submitButton.textContent = 'Joining...';
    submitButton.disabled = true;
  } else {
    const original = submitButton.dataset.originalText;
    if (original) {
      submitButton.textContent = original;
    }
    submitButton.disabled = false;
  }
}

/**
 * Basic email format validation.
 * @param {string} value
 * @returns {boolean}
 */
function isValidEmail(value) {
  if (!value) return false;
  const trimmed = value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(trimmed);
}

// Main Event Listener
if (form && emailInput && submitButton) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const emailValue = emailInput.value.trim();

    // 1. Validate Email
    if (!isValidEmail(emailValue)) {
      alert('Please enter a valid email address.');
      emailInput.focus();
      return;
    }

    // 2. Security Check (Optional warning)
    if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes('PASTE_YOUR')) {
      console.warn('GOOGLE_SCRIPT_URL is not configured properly.');
    }

    try {
      setButtonLoading(true);

      // 3. Send Data (The FIX: using no-cors and text/plain)
      // This tells the browser: "Send the data, but don't wait for a JSON receipt."
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', 
        headers: {
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify({ email: emailValue }),
      });

      // 4. Success! Redirect immediately.
      // Since 'no-cors' gives an opaque response, we assume success if no network error occurred.
      window.location.href = TELEGRAM_REDIRECT_URL;

    } catch (error) {
      // 5. Handle Network Errors
      console.error('Submission error:', error);
      alert('Something went wrong. Please check your internet and try again.');
      setButtonLoading(false);
    }
  });
}