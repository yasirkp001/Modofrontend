import React from 'react';

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="font-serif text-[#111111] text-xl mb-4">{title}</h2>
    <div className="text-sm text-[#555555] font-sans font-light leading-relaxed space-y-3">
      {children}
    </div>
  </div>
);

const Highlight = ({ icon, title, desc }) => (
  <div className="flex gap-4 p-5 bg-white border border-[#DADADA]">
    <span className="text-2xl shrink-0">{icon}</span>
    <div>
      <p className="text-sm font-sans font-medium text-[#111111] mb-1">{title}</p>
      <p className="text-sm text-[#555555] font-sans font-light">{desc}</p>
    </div>
  </div>
);

const ReturnPolicyPage = () => (
  <div className="bg-[#FFFFFF] min-h-screen">
    {/* Hero */}
    <div className="bg-[#111111] py-16 px-6 text-center">
      <p className="text-sm tracking-[0.1em] uppercase text-white/50 mb-3 font-sans">Legal</p>
      <h1 className="font-serif text-white text-4xl md:text-5xl">Return & Refund Policy</h1>
      <p className="text-white/50 font-sans font-light text-sm mt-4">Last updated: January 2026</p>
    </div>

    {/* Quick summary cards */}
    <div className="max-w-3xl mx-auto px-6 md:px-10 pt-12 pb-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        <Highlight icon="📦" title="30-Day Returns" desc="Return most items within 30 days of delivery." />
        <Highlight icon="🔄" title="Free Exchange" desc="Exchange for a different size or model at no extra cost." />
        <Highlight icon="💳" title="Full Refund" desc="Receive a full refund to your original payment method." />
      </div>
    </div>

    {/* Content */}
    <div className="max-w-3xl mx-auto px-6 md:px-10 pb-16">

      <Section title="1. Return Eligibility">
        <p>We accept returns within <strong className="text-[#111111]">30 days</strong> of the delivery date, provided the item meets the following conditions:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>The item is in its original condition — unused, unassembled (where applicable), and undamaged</li>
          <li>Original packaging is intact</li>
          <li>Proof of purchase is provided</li>
        </ul>
        <p>Items marked as <strong className="text-[#111111]">non-returnable</strong> (custom-made or bespoke orders) cannot be returned unless they arrive damaged or defective.</p>
      </Section>

      <Section title="2. How to Initiate a Return">
        <p>To begin a return, please contact our team:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Email us at <a href="mailto:admin@modomattress.com" className="text-[#626262] hover:underline">admin@modomattress.com</a></li>
          <li>Include your order number and reason for return</li>
          <li>Our team will respond within 1–2 business days with return instructions</li>
        </ul>
        <p>Do not ship items back without first receiving a return authorisation from our team.</p>
      </Section>

      <Section title="3. Return Shipping">
        <p>For standard returns, the cost of return shipping is the responsibility of the customer unless the item arrived damaged or we made an error with your order.</p>
        <p>We recommend using a trackable shipping service. We are not responsible for items lost in transit during the return process.</p>
      </Section>

      <Section title="4. Refunds">
        <p>Once we receive and inspect your returned item, we will notify you of the approval or rejection of your refund.</p>
        <p>Approved refunds are processed within <strong className="text-[#111111]">5–7 business days</strong> and will be credited to your original payment method. Please allow additional time for your bank or credit card company to process the refund.</p>
      </Section>

      <Section title="5. Exchanges">
        <p>We offer free exchanges for the same item in a different size or colour, subject to availability. If you wish to exchange for a different model, any price difference will be charged or refunded accordingly.</p>
        <p>To request an exchange, follow the same process as a return and indicate your preferred replacement item.</p>
      </Section>

      <Section title="6. Damaged or Defective Items">
        <p>If your item arrives damaged or defective, please contact us within <strong className="text-[#111111]">48 hours</strong> of delivery with:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Your order number</li>
          <li>Clear photos of the damage or defect</li>
          <li>A brief description of the issue</li>
        </ul>
        <p>We will arrange a free replacement or full refund at no cost to you, including return shipping.</p>
      </Section>

      <Section title="7. Bespoke & Custom Orders">
        <p>Custom-made and bespoke items are crafted specifically to your specifications and are therefore <strong className="text-[#111111]">non-refundable and non-exchangeable</strong>, except in the case of a manufacturing defect or delivery damage.</p>
        <p>Please review all specifications carefully before confirming a bespoke order.</p>
      </Section>

      <Section title="8. Mattresses">
        <p>For hygiene reasons, mattresses that have been used (removed from packaging and slept on) cannot be returned unless they are defective. Unused mattresses in original sealed packaging are eligible for the standard 30-day return policy.</p>
      </Section>

      <Section title="9. Contact Us">
        <p>For any questions about returns or refunds, please get in touch:</p>
        <p className="mt-2">
          <strong className="text-[#111111]">Modo Mattress</strong><br />
          Email: <a href="mailto:admin@modomattress.com" className="text-[#626262] hover:underline">admin@modomattress.com</a>
        </p>
      </Section>

    </div>
  </div>
);

export default ReturnPolicyPage;
