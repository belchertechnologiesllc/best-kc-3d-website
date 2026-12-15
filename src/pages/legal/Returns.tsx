import { Link } from 'react-router-dom'
import { LegalLayout } from '../../components/layout/LegalLayout'

export function Returns() {
  return (
    <LegalLayout title="Returns & Exchanges Policy" lastUpdated="November 3, 2025">
      <p>
        Company: Belcher Event Services Team, LLC (&ldquo;BEST-KC,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo;
        &ldquo;our&rdquo;)
        <br />
        Website: www.best-kc.com
      </p>

      <h2>Our Policy at a Glance</h2>
      <p>We do not accept returns or exchanges on any products or services.</p>
      <p>
        Because our floral designs are custom, perishable, and created to order for specific dates—and our
        planning/coordination services reserve team time in advance—all sales are final once an order is confirmed
        or a service agreement is signed.
      </p>

      <h2>Order Changes &amp; Cancellations</h2>
      <p>
        <strong>Floral Orders:</strong> Changes may be possible until product procurement begins (often 5–10
        business days before fulfillment). After procurement, all payments are non-refundable.
      </p>
      <p>
        <strong>Event Services:</strong> The $200 date-hold deposit and booking fees are non-refundable. Milestone
        payments follow your service agreement and are non-refundable once work is performed or dates are reserved.
      </p>

      <h2>Damaged or Incorrect Items (Rare Exceptions)</h2>
      <p>While returns/exchanges aren&rsquo;t accepted, we stand behind our work. If there&rsquo;s an issue with your order on arrival:</p>
      <ul>
        <li>Notify us within 24 hours of delivery or pickup.</li>
        <li>Include your order number and clear photos showing the concern.</li>
        <li>We&rsquo;ll review and, if approved at our sole discretion, provide a reasonable remedy (e.g., repair, replacement, or partial credit).</li>
      </ul>
      <p>Remedies are limited to the affected item(s) and will not exceed the amount paid for those items.</p>
      <p>We cannot address issues reported beyond 24 hours due to the perishable nature of florals.</p>

      <h2>Substitutions</h2>
      <p>
        To ensure freshness and quality, we may make reasonable flower or container substitutions due to
        seasonality or market conditions while honoring the overall style, color palette, and value of your order.
      </p>

      <h2>Non-Returnable / Non-Refundable Items &amp; Services</h2>
      <ul>
        <li>Custom floral designs, bouquets, centerpieces, installations, and décor</li>
        <li>Special-order product and rental items</li>
        <li>Event planning, coordination, and design services (including consultation time)</li>
        <li>Delivery fees, rush fees, or after-hours service fees</li>
        <li>Retainers/booking fees and any third-party costs already incurred on your behalf</li>
      </ul>

      <h2>Delivery &amp; Pickup</h2>
      <p>Please ensure accurate delivery addresses, access instructions, and recipient availability.</p>
      <p>For pickups, please arrive during your scheduled window; missed pickups may not be transferable to new times.</p>
      <p>Once delivered or picked up, proper care (cool environment, fresh water, away from heat/sun) is the customer&rsquo;s responsibility.</p>

      <h2>How to Report an Issue</h2>
      <p>Email <a href="mailto:kristin@best-kc.com">kristin@best-kc.com</a> within 24 hours of receipt with:</p>
      <ul>
        <li>Order number</li>
        <li>Description of the concern</li>
        <li>Photos (close-ups and full arrangement)</li>
      </ul>
      <p>We&rsquo;ll review quickly and get back to you with next steps.</p>

      <h2>Questions</h2>
      <p>
        We&rsquo;re here to help. Contact us at:
        <br />
        Email: <a href="mailto:kristin@best-kc.com">kristin@best-kc.com</a>
        <br />
        Web: <Link to="/contact">www.best-kc.com/contact</Link>
      </p>
    </LegalLayout>
  )
}
