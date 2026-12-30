import WebsiteLayout from "../WebsiteLayout.jsx";

export default function CancellationAndRefundPolicyPage() {
  return (
    <WebsiteLayout
      title="Cancellation & Refund Policy of Lumos"
      description="Lumos | Cancellation & Refund Policy. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <div className="col-lg-12 col-md-12 col-sm-12 col-12">
          <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700" data-aos-easing="ease-out-cubic">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Cancellation & Refund Policy
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>

    <div className="refund-policy-section">
      <div className="container">
        <h1 className="refund-policy-title">Cancellation & Refund Policy</h1>
        <p className="refund-policy-meta">Last Updated: April 21, 2025</p>
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <div className="refund-policy-content" data-aos="fade-up" data-aos-duration="800">
              <p>
                ANIMIKA STUDIOS PRIVATE LIMITED believes in helping its
                customers as far as possible and therefore has a liberal
                cancellation policy. Under this policy:
              </p>
              <p>
                By using our website and availing the Services, you agree that
                you have read and accepted these{" "}
                <a href="/terms-and-conditions" className="refund-policy-link">Terms & Conditions</a>{" "}
                (including the{" "}
                <a href="/privacy-policy" className="refund-policy-link">Privacy Policy</a>). We reserve the right to modify these Terms at any time
                without assigning any reason. It is your responsibility to
                periodically review these Terms to stay informed of updates.
              </p>
              <p>
                The use of this website or availing of our Services is subject
                to the following terms of use:
              </p>
              <p>
                1. Cancellations will be considered only if the request is made
                immediately after placing the order. However, the cancellation
                request may not be entertained if the orders have already been
                communicated to the vendors/merchants and they have initiated
                the process of shipping.
              </p>
              <p>
                2. ANIMIKA STUDIOS PRIVATE LIMITED does not accept cancellation
                requests for perishable items like flowers or eatables. However,
                a refund/replacement can be made if the customer establishes
                that the quality of the product delivered is not satisfactory.
              </p>
              <p>
                3. In case of receipt of damaged or defective items, please
                report the same to our Customer Service team. The request will
                be entertained once the merchant has checked and confirmed the
                issue at their end. This should be reported within 2 days of
                receipt of the products. If you feel that the product received
                is not as shown on the site or not as per your expectations, you
                must bring it to the notice of our Customer Service team within
                2 days of receiving the product. The Customer Service Team,
                after reviewing your complaint, will take an appropriate
                decision.
              </p>
              <p>
                4. In case of complaints regarding products that come with a
                warranty from manufacturers, please refer the issue to them. In
                case of any refunds approved by ANIMIKA STUDIOS PRIVATE LIMITED,
                it will take 9–15 working days for the refund to be processed to
                the end customer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
