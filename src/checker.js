const COMMON = ["password", "123456", "12345678", "qwerty", "abc123", "111111", "password1", "iloveyou", "admin", "letmein"];

/**
 * Score a password from 0 (very weak) to 4 (strong) and explain how to improve it.
 * Runs fully offline - the password never leaves the user's device.
 */
function checkPassword(password) {
  const feedback = [];
  if (typeof password !== "string" || password.length === 0) {
    return { score: 0, label: "Very weak", feedback: ["Enter a password."] };
  }
  if (COMMON.includes(password.toLowerCase())) {
    return { score: 0, label: "Very weak", feedback: ["This is one of the most common passwords. Never use it."] };
  }
  let score = 0;
  if (password.length >= 8) score += 1; else feedback.push("Use at least 8 characters.");
  if (password.length >= 12) score += 1; else if (password.length >= 8) feedback.push("12+ characters is much stronger.");
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1; else feedback.push("Mix uppercase and lowercase letters.");
  if (/\d/.test(password)) score += 1; else feedback.push("Add a number.");
  if (/[^A-Za-z0-9]/.test(password) && score < 4) score += 1;
  if (!/[^A-Za-z0-9]/.test(password)) feedback.push("Add a symbol such as !, @ or #.");
  if (/(.)\1\1/.test(password)) { score = Math.max(0, score - 1); feedback.push("Avoid repeating the same character three times."); }
  score = Math.min(4, score);
  const labels = ["Very weak", "Weak", "Fair", "Good", "Strong"];
  return { score, label: labels[score], feedback };
}

module.exports = { checkPassword };
