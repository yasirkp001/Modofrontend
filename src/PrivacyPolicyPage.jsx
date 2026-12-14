import React from 'react';

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="font-serif text-[#111111] text-xl mb-4">{title}</h2>
    <div className="text-sm text-[#555555] font-sans font-light leading-relaxed space-y-3">
      {children}
    </div>
  </div>
);

const PrivacyPolicyPage = () => (
  <div className="bg-[#FFFFFF] min-h-screen">
    {/* Hero */}
    <div className="bg-[#111111] py-16 px-6 text-center">
      <p className="text-sm tracking-[0.1em] uppercase text-white/50 mb-3 font-sans">Legal</p>
      <h1 className="font-serif text-white text-4xl md:text-5xl">Privacy Policy</h1>
      <p className="text-white/50 font-sans font-light text-sm mt-4">Last updated: January 2026</p>
    </div>

    {/* Content */}
    <div className="max-w-3xl mx-auto px-6 md:px-10 py-16">

      <Section title="1. Information We Collect">
        <p>We collect information you provide directly when you place an order, contact us, or subscribe to our newsletter. This includes your name, email address, phone number, shipping address, and payment information.</p>
        <p>We also automatically collect certain technical data when you visit our website, such as your IP address, browser type, pages visited, and time spent on the site.</p>
      </Section>

      <Section title="2. How We Use Your Information">
        <p>We use the information we collect to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Process and fulfil your orders</li>
          <li>Communicate with you about your purchase</li>
          <li>Send you promotional materials (only with your consent)</li>
          <li>Improve our website and customer experience</li>
          <li>Comply with legal obligations</li>
        </ul>
      </Section>

      <Section title="3. Sharing Your Information">
        <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business — such as delivery partners and payment processors — provided they agree to keep this information confidential.</p>
      </Section>

      <Section title="4. Cookies">
        <p>Our website uses cookies to enhance your browsing experience. Cookies are small files stored on your device that help us remember your preferences and understand how you use our site.</p>
        <p>You can choose to disable cookies through your browser settings. Note that some features of our website may not function properly without cookies.</p>
      </Section>

      <Section title="5. Data Security">
        <p>We implement industry-standard security measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. All payment transactions are encrypted using SSL technology.</p>
      </Section>

      <Section title="6. Data Retention">
        <p>We retain your personal data only for as long as necessary to fulfil the purposes for which it was collected, including legal, accounting, or reporting requirements.</p>
      </Section>

      <Section title="7. Your Rights">
        <p>You have the right to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Access the personal data we hold about you</li>
          <li>Request correction of inaccurate data</li>
          <li>Request deletion of your data</li>
          <li>Withdraw consent for marketing communications at any time</li>
          <li>Lodge a complaint with your local data protection authority</li>
        </ul>
      </Section>

      <Section title="8. Third-Party Links">
        <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies.</p>
      </Section>

      <Section title="9. Children's Privacy">
        <p>Our website is not directed at children under 16 years of age. We do not knowingly collect personal data from children.</p>
      </Section>

      <Section title="10. Changes to This Policy">
        <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.</p>
      </Section>

      <Section title="11. Contact Us">
        <p>If you have any questions about this Privacy Policy or how we handle your data, please contact us at:</p>
        <p className="mt-2">
          <strong className="text-[#111111]">Modo Mattress</strong><br />
          Email: <a href="mailto:admin@modomattress.com" className="text-[#626262] hover:underline">admin@modomattress.com</a>
        </p>
      </Section>

    </div>
  </div>
);

export default PrivacyPolicyPage;
