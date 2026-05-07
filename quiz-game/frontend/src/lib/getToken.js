// Read the persisted JWT (if any) from localStorage.
// Tolerant of corrupted/non-JSON storage values: returns null instead of
// throwing, so a bad localStorage entry routes the user back through login
// rather than crashing whichever component tried to read the token.
//
// Original implementation preserved below as comments for reference.
// If a different behaviour is preferred, restore the commented version
// or extend the new one as needed.
//
// export default function getToken() {
//   const temp = JSON.parse(localStorage.getItem('quiz-game-auth'));
//   const token = temp?.token;
//   return token;
// }

export default function getToken() {
  try {
    const raw = localStorage.getItem('quiz-game-auth');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.token ?? null;
  } catch {
    return null;
  }
}
