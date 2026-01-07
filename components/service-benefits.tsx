export default function ServiceBenefits() {
  return (
    <section className="service-benefits">
      <div className="service-benefits-container">
        {/* Fast delivery or pickup */}
        <div className="service-benefit">
          <div className="service-benefit-icon">
            <img
              src="/images/design-mode/truck-box-elevated-dark.png"
              alt="Delivery truck icon"
              className="w-full h-full"
            />
          </div>
          <h3 className="service-benefit-title">Fast delivery or pickup</h3>
          <p className="service-benefit-description">
            Enjoy two-hour delivery from an Apple Store, free delivery, or easy pickup.
          </p>
          <a href="#" className="service-benefit-link">
            Learn more
          </a>
        </div>

        {/* Free and easy returns */}
        <div className="service-benefit">
          <div className="service-benefit-icon">
            <img
              src="/images/design-mode/shippingbox-and-arrow-backward-elevated-dark.png"
              alt="Return box icon"
              className="w-full h-full"
            />
          </div>
          <h3 className="service-benefit-title">Free and easy returns</h3>
          <p className="service-benefit-description">Complete your return online or take it to an Apple Store.</p>
          <a href="#" className="service-benefit-link">
            Learn more
          </a>
        </div>

        {/* Shop with Apple Card */}
        <div className="service-benefit">
          <div className="service-benefit-icon">
            <svg
              viewBox="0 0 36 36"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="w-full h-full text-[#1d1d1f] dark:text-white"
            >
              <path d="M26.25 4.5H9.75A5.25 5.25 0 0 0 4.5 9.75v16.5a5.25 5.25 0 0 0 5.25 5.25h16.5a5.25 5.25 0 0 0 5.25-5.25V9.75a5.25 5.25 0 0 0-5.25-5.25zm3.75 21.75a3.75 3.75 0 0 1-3.75 3.75H9.75A3.75 3.75 0 0 1 6 26.25V9.75A3.75 3.75 0 0 1 9.75 6h16.5A3.75 3.75 0 0 1 30 9.75v16.5z" />
              <path d="M12 15h12v1.5H12V15zm0 4.5h12V21H12v-1.5z" />
            </svg>
          </div>
          <h3 className="service-benefit-title">Shop with Apple Card.</h3>
          <p className="service-benefit-description">Get 3% Daily Cash back when you shop at Apple with Apple Card.</p>
          <a href="#" className="service-benefit-link">
            Learn more
          </a>
        </div>

        {/* Make them yours */}
        <div className="service-benefit">
          <div className="service-benefit-icon">
            <img
              src="/images/design-mode/icon-engraving-2018.png"
              alt="Engraving icon"
              className="w-full h-full"
            />
          </div>
          <h3 className="service-benefit-title">Make them yours</h3>
          <p className="service-benefit-description">
            Engrave your AirPods with your initials or favorite emoji — free. Only at Apple.
          </p>
          <a href="#" className="service-benefit-link">
            Learn more
          </a>
        </div>
      </div>
    </section>
  )
}
