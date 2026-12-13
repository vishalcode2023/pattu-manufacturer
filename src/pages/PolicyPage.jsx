import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const POLICIES = {
  privacy: {
    title: "Privacy Policy",
    intro: "How Pattu Pavadas and Ethnic Collections handle information submitted through this website.",
    sections: [
      ["Information we collect", "We may receive contact information you choose to share, including your name, phone number, email address, delivery location, order requirements and message content. We collect only information needed to respond to an enquiry or process an order requested by you."],
      ["How information is used", "Information is used to answer questions, provide quotes, confirm product availability, arrange dispatch, support an order and improve customer assistance. We do not sell personal information."],
      ["WhatsApp and external services", "When you use a WhatsApp or email link, the external service provider receives the information you send. Third-party terms and privacy practices apply to those services."],
      ["Cookies and analytics", "The website may use essential hosting and privacy-conscious analytics features to understand traffic and maintain service reliability. Browser controls may be used to limit optional tracking."],
      ["Retention and requests", "Information is retained only for the period reasonably needed for customer support, order records or legal obligations. Contact us to ask about correction or deletion of information you previously provided."],
      ["Contact", "For privacy questions, email ethniccollections2011@gmail.com or call 9916760001."],
    ],
  },
  terms: {
    title: "Terms of Use",
    intro: "Terms for browsing and placing retail or wholesale enquiries with Pattu Pavadas.",
    sections: [
      ["Website information", "Product descriptions, photographs, prices and availability are informative and may change. A website listing does not create a binding order until the exact product, quantity, price and delivery terms are confirmed in writing."],
      ["Enquiries and orders", "Retail and wholesale orders are confirmed only after product specifications, quantity, price, dispatch estimate and payment instructions are agreed. Custom-made and personalized products may have different cancellation or defect terms."],
      ["Product colour and availability", "Images may vary across screens and production batches may have minor differences. Availability and exact shades should be confirmed before payment."],
      ["Wholesale terms", "Minimum quantity, size mix, current stock, taxes, shipping, customization and payment terms are confirmed separately for each trade order."],
      ["Limitation", "Website content is general information. A confirmed written quote or order message is the controlling source for the details of an individual transaction."],
      ["Contact", "Questions can be sent to ethniccollections2011@gmail.com or 9916760001."],
    ],
  },
  "shipping-returns": {
    title: "Shipping & Returns",
    intro: "Dispatch, delivery, inspection and defect reporting information for Pattu Pavadas orders.",
    sections: [
      ["Dispatch estimates", "Ready-stock orders and made-to-order orders have different timelines. A dispatch estimate is confirmed with the product and order quote; it is separate from courier transit time."],
      ["Delivery", "Shipping charges, courier method, destination and delivery assumptions should be confirmed before payment. Courier delays outside our control may affect the final arrival date."],
      ["Inspection", "Inspect every parcel promptly after delivery. Check quantity, item condition, size and the product against the written order and photographs."],
      ["Defects or shortages", "Report a shortage or defect promptly, retain the outer package, product packaging and clear photographs, and provide the order reference. A remedy is determined after the item and claim are reviewed."],
      ["Returns and cancellations", "Return, exchange or cancellation terms vary for ready-stock, customized, made-to-measure and wholesale orders. Confirm the applicable terms before payment; used or altered products may not qualify."],
      ["Contact", "Email ethniccollections2011@gmail.com or call 9916760001 to report an order issue."],
    ],
  },
};

export default function PolicyPage({ type }) {
  const policy = POLICIES[type] || POLICIES.privacy;
  return (
    <>
      <main id="main-content" className="min-h-screen bg-ivory">
        <Navbar variant="light" />
        <header className="bg-[#EEE4D3] px-5 pb-12 pt-32 sm:px-8 sm:pb-16 sm:pt-40">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="font-body text-sm text-wine">
              <Link to="/">Home</Link>
              <span aria-hidden="true"> / </span>
              {policy.title}
            </nav>
            <h1 className="mt-5 font-display text-4xl leading-tight text-wine-dark sm:text-5xl">
              {policy.title}
            </h1>
            <p className="mt-5 max-w-3xl font-body leading-7 text-charcoal/75">
              {policy.intro}
            </p>
          </div>
        </header>
        <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
          {policy.sections.map(([heading, text]) => (
            <section key={heading} className="mt-8 first:mt-0">
              <h2 className="font-display text-2xl text-wine-dark">{heading}</h2>
              <p className="mt-3 font-body leading-8 text-charcoal/80">{text}</p>
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
