import { Link } from 'react-router-dom'
import { LegalLayout } from '../../components/layout/LegalLayout'

export function Accessibility() {
  return (
    <LegalLayout title="Accessibility Statement">
      <p>
        Belcher Event Services Team, LLC is committed to ensuring digital accessibility for all visitors, including
        people with disabilities.
      </p>

      <h2>1. Our Commitment</h2>
      <p>
        We strive to make our website as accessible and user-friendly as possible, aligning with the Web Content
        Accessibility Guidelines (WCAG) 2.1, Level AA standards.
      </p>

      <h2>2. Accessibility Features</h2>
      <ul>
        <li>Clear navigation and readable fonts</li>
        <li>Alt text for all meaningful images</li>
        <li>Proper heading structures for screen readers</li>
        <li>High color contrast for text and backgrounds</li>
        <li>Compatibility with modern assistive technologies</li>
      </ul>

      <h2>3. Ongoing Efforts</h2>
      <p>We regularly test our website for accessibility improvements and work to ensure new content meets these standards.</p>

      <h2>4. Feedback</h2>
      <p>We welcome feedback on the accessibility of our website and services.</p>
      <p>If you experience any difficulty accessing content, please contact us:</p>
      <p>
        Email: <a href="mailto:kristin@best-kc.com">kristin@best-kc.com</a>
        <br />
        Phone: <a href="tel:18163988286">(816) 398-8286</a>
        <br />
        Web: <Link to="/contact">www.best-kc.com/contact</Link>
      </p>
      <p>We&rsquo;ll do our best to provide the content or assistance you need promptly.</p>
    </LegalLayout>
  )
}
