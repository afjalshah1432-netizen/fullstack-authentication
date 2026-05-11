
import { Link } from 'react-router-dom'
function ErrorPage() {
  return (
    <div className='error-page'>
      <h1>error page</h1>
      <p>go back to <Link to="/login">login</Link></p>
    </div>
  )
}

export default ErrorPage
