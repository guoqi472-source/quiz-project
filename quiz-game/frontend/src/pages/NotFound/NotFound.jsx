import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()
  
  return (
    <section className="panel-card">
      <h2>Page not found</h2>
      <p>The route you asked for does not exist in this build.</p>
      <button onClick={() => navigate(-1)}> Go Back </button>
    </section>
  )
}

export default NotFound
