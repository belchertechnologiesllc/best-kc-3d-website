import { Link } from 'react-router-dom'
import { LegalLayout } from '../../components/layout/LegalLayout'

export function Terms() {
  return (
    <LegalLayout title="Terms & Conditions" lastUpdated="October 28, 2025">
      <p>
        Company: Belcher Event Services Team, LLC (&ldquo;BEST-KC,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
        &ldquo;our&rdquo;)
        <br />
        Website: www.best-kc.com
      </p>

      <h2>1. Acceptance of Terms</h2>
      <p>
        By accessing or using our website, submitting an inquiry, or engaging our services, you agree to be bound
        by these Terms and Conditions and our Privacy Policy. If you do not agree, please do not use our site or
        services.
      </p>

      <h2>2. Services</h2>
      <p>
        BEST-KC provides event planning, coordination, floral design, and related décor and rental services
        throughout the Kansas City metropolitan area. All services are subject to availability, and specific
        deliverables are defined in signed proposals or contracts.
      </p>
      <p>We reserve the right to modify or discontinue services, pricing, or product availability at any time without prior notice.</p>

      <h2>3. Booking &amp; Payments</h2>
      <ul>
        <li>A non-refundable $200 deposit is required to book and hold your event date.</li>
        <li>Final payment deadlines are outlined in your service agreement.</li>
        <li>Accepted payment methods are cash or Venmo.</li>
        <li>Late payments may incur fees or result in cancellation of services.</li>
        <li>No event date is considered confirmed until a signed agreement and the $200 deposit are received.</li>
      </ul>

      <h2>4. Cancellations &amp; Refunds</h2>
      <p>
        The $200 date-hold deposit and all floral pre-orders are non-refundable due to advance planning and
        product procurement. If cancellation occurs after floral orders have been placed or services have begun,
        the client remains responsible for all non-recoverable costs. BEST-KC reserves the right to cancel a
        contract in cases of non-payment, unsafe event conditions, or force majeure (natural disasters,
        emergencies, etc.).
      </p>

      <h2>5. Client Responsibilities</h2>
      <p>
        Clients are responsible for providing accurate event details, timely communication, and access to the
        event venue as outlined in the agreement.
      </p>
      <p>Delays, incomplete information, or last-minute changes may affect service delivery and result in additional fees.</p>

      <h2>6. Floral &amp; Décor Substitutions</h2>
      <p>
        Due to seasonal availability, market conditions, and supply chain factors, substitutions of flowers,
        containers, or décor items may be made at our discretion while maintaining the overall style, theme, and
        value of your order.
      </p>

      <h2>7. Photography &amp; Marketing Use</h2>
      <p>
        By engaging our services, you grant BEST-KC permission to photograph, film, and share images of event
        designs and setups for marketing, website, and social media purposes unless otherwise requested in writing
        prior to the event.
      </p>

      <h2>8. Limitation of Liability</h2>
      <p>
        While we take every precaution to ensure your event runs smoothly, BEST-KC shall not be held liable for
        circumstances beyond our control, including but not limited to: weather, vendor performance, transportation
        issues, or venue restrictions.
      </p>
      <p>Our liability for any claim shall not exceed the amount paid for the services rendered.</p>

      <h2>9. Intellectual Property</h2>
      <p>
        All website content, images, branding, and materials created by BEST-KC are owned by Belcher Event
        Services Team, LLC and may not be copied, reproduced, or distributed without written consent.
      </p>

      <h2>10. Governing Law</h2>
      <p>
        These Terms shall be governed by and construed in accordance with the laws of the State of Missouri. Any
        disputes shall be handled in the appropriate state or federal courts located in Clay County, Missouri.
      </p>

      <h2>11. Updates to Terms</h2>
      <p>
        BEST-KC reserves the right to revise these Terms &amp; Conditions at any time. Updates will be posted on
        this page with a revised &ldquo;Last Updated&rdquo; date. Continued use of our website or services
        indicates acceptance of any changes.
      </p>

      <h2>12. Contact Us</h2>
      <p>If you have any questions about these Terms &amp; Conditions, please contact us:</p>
      <p>
        Email: <a href="mailto:kristin@best-kc.com">kristin@best-kc.com</a>
        <br />
        Web: <Link to="/contact">www.best-kc.com/contact</Link>
      </p>
    </LegalLayout>
  )
}
