import { APP_VERSION, BUILD_ID } from '../config/version.js'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h4>School Information and Resource Portal</h4>
          <p>Email: info@schoolportal.edu | Phone: +254 700 000 000</p>
          <p>Location: Uganda</p>
        </div>
        <div>
          <p>Version {APP_VERSION} (Build: {BUILD_ID})</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
