const passwordInput = document.getElementById('password');
const strengthDisplay = document.getElementById('strength');
const suggestionsList = document.getElementById('suggestions');

passwordInput.addEventListener('input', () => {
  const password = passwordInput.value;
  checkPassword(password);
});

function checkPassword(password) {
  let strength = '';
  let suggestions = [];

  if (password.length < 6) {
    strength = 'Weak';
    suggestions.push("Use at least 8 characters");
  } else if (!/[A-Z]/.test(password)) {
    strength = 'Medium';
    suggestions.push("Add uppercase letters");
  } else if (!/[0-9]/.test(password)) {
    strength = 'Medium';
    suggestions.push("Add numbers");
  } else if (!/[!@#$%^&*]/.test(password)) {
    strength = 'Medium';
    suggestions.push("Add special characters (!@#$)");
  } else {
    strength = 'Strong';
    suggestions.push("✅ Good password!");
  }

  // Update UI
  strengthDisplay.textContent = `Strength: ${strength}`;
  strengthDisplay.className = strength.toLowerCase();

  suggestionsList.innerHTML = '';
  suggestions.forEach(s => {
    const li = document.createElement('li');
    li.textContent = s;
    suggestionsList.appendChild(li);
  });
}
