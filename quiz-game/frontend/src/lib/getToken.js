export default function getToken() {
  const temp = JSON.parse(localStorage.getItem('quiz-game-auth'));
  const token = temp?.token;
  return token;
}