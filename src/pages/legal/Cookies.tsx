import { LegalLayout } from '../../components/layout/LegalLayout'

export function Cookies() {
  return (
    <LegalLayout title="Cookie Policy" lastUpdated="October 28, 2025">
      <p>
        Company: Belcher Event Services Team, LLC
        <br />
        Website: www.best-kc.com
      </p>

      <h2>1. What Are Cookies?</h2>
      <p>Cookies are small text files stored on your device that help our site function effectively and improve your browsing experience.</p>

      <h2>2. How We Use Cookies</h2>
      <p>We use cookies to:</p>
      <ul>
        <li>Enable website functionality (contact forms, inquiries, etc.)</li>
        <li>Remember your preferences and improve site performance</li>
        <li>Analyze site traffic via tools such as Google Analytics</li>
        <li>Personalize content and ads based on browsing behavior</li>
      </ul>

      <h2>3. Types of Cookies We Use</h2>
      <ul>
        <li><strong>Essential Cookies:</strong> Required for the website to function (cannot be disabled).</li>
        <li><strong>Performance Cookies:</strong> Help us analyze how visitors use our site.</li>
        <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertising content (only if enabled).</li>
      </ul>

      <h2>4. Managing Cookies</h2>
      <p>Most web browsers allow you to manage or delete cookies through your settings.</p>
      <p>If you disable cookies, some parts of our website may not function properly.</p>
      <p>
        You can learn more about managing cookies at{' '}
        <a href="https://www.allaboutcookies.org" target="_blank" rel="noreferrer">
          www.allaboutcookies.org
        </a>
        .
      </p>

      <h2>5. Consent</h2>
      <p>By continuing to browse our website, you consent to the use of cookies in accordance with this policy.</p>
      <p>You may adjust your cookie preferences at any time through your browser.</p>
    </LegalLayout>
  )
}
