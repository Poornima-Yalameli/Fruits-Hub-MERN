import "./UserWelcome.css";

function UserWelcome() {
  return (
    <>
      <div className="hero-banner py-5 mb-3">
        <div className="container px-lg-5">
          <div className="row align-items-center text-center">
            <div className="col-lg-4">
              <h3 className="fw-bold text-uppercase welcome-head">
                welcome to <br />
                <span className="fw-bold welcome-title">
                  <i className="fa-solid fa-apple-whole"></i>
                  Fruits-hub
                  <i className="fa-solid fa-apple-whole"></i>
                </span>
              </h3>
              <p className="lead fw-bold welcome-text">
                "Step into the hub of heavenly, fresh fruits – a world of flavor
                and delight in every bite!"
              </p>
            </div>

            <div className="col-lg-8">
              <div className="alert alert-warning" role="alert">
                <h4 className="alert-heading">We're selling!</h4>
                <p className="lead text-justify alert-text">
                  "At{" "}
                  <span className="welcome-title">
                    <i className="fa-solid fa-apple-whole"></i> Fruits Hub,{" "}
                    <i className="fa-solid fa-apple-whole"></i>
                  </span>{" "}
                  we bring you the freshest, most flavorful fruits straight to
                  your door. With unbeatable prices and top-quality produce,
                  it's never been easier to enjoy the taste of nature. Start
                  shopping today and experience the best...!"
                </p>
              </div>
            </div>
          </div>
        </div>
        <h4 className="fw-bold text-uppercase text-center welcome-head my-2">
          <i className="fa-solid fa-apple-whole"></i>
          Seamless Shopping & Reliable Services
          <i className="fa-solid fa-apple-whole"></i>
        </h4>
        <p className="fs-5 fw-bold text-center px-lg-5 welcome-text2">
          Enjoy a smooth shopping experience with easy browsing, secure payment
          options, and timely delivery. We ensure your fruits arrive fresh, with
          a smooth process from start to finish.
        </p>
        <h4 className="text-capitalize del-head px-lg-5 px-md-2 px-2">
          Add to Cart / Buy Now
        </h4>
        <p className="fs-6 text-justify del-text px-lg-5 px-md-2 px-2">
          Shopping for fresh fruits is simple and quick! Browse our selection
          and click <span className="fw-bold del-span">"Add to Cart"</span> for
          items you want to purchase. If you're ready to complete your purchase
          right away, you can click the{" "}
          <span className="fw-bold del-span">"Buy Now"</span> button to skip the
          cart and proceed directly to checkout. You can review and modify your
          cart at any time before finalizing your order.
        </p>
        <h4 className="text-capitalize del-head px-lg-5 px-md-2 px-2">
          Delivery Time
        </h4>
        <p className="fs-6 text-justify del-text px-lg-5 px-md-2 px-2">
          Our dedicated delivery team operates from
          <span className="fw-bold del-span">9 AM to 6 PM</span>, seven days a
          week. We strive to deliver your fruits as quickly as possible,
          ensuring they arrive fresh and in perfect condition. You can expect
          your order to reach you within the same day or the next, depending on
          your location and the time the order is placed.
        </p>

        <h4 className="text-capitalize del-head px-lg-5 px-md-2 px-2">
          How to Pay
        </h4>
        <p className="fs-6 text-justify del-text px-lg-5 px-md-2 px-2">
          Making a payment is simple! Once you're ready to check out, visit the
          payment section on our website. You can choose from various secure
          payment methods. For instance, you can use PhonePe by visiting
          www.phonepe.com, or select any other payment platform like Google Pay
          or Paytm directly on our checkout page. Rest assured, all payments are
          processed safely and securely.
        </p>
        <h4 className="text-capitalize del-head px-lg-5 px-md-2 px-2">
          Payment Options
        </h4>
        <p className="fs-6 text-justify del-text px-lg-5 px-md-2 px-2">
          To make your shopping experience smooth and hassle-free, we offer a
          wide range of secure payment options. You can complete your purchase
          using popular online payment platforms such as PhonePe, Google Pay,
          Paytm, or via Credit/Debit Cards. We ensure that all transactions are
          processed securely, so you can shop with peace of mind.
        </p>
        <h4 className="text-capitalize del-head px-lg-5 px-md-2 px-2">
          Delivery Charge
        </h4>
        <p className="fs-6 text-justify del-text px-lg-5 px-md-2 px-2">
          We charge a nominal delivery fee of{" "}
          <span className="fw-bold del-span">Rs. 200</span> for orders under
          <span className="fw-bold del-span">Rs. 500</span>
          However, if your order exceeds{" "}
          <span class="fw-bold del-span">Rs. 500</span>, we offer
          <span className="fw-bold del-span">free delivery</span> to ensure that
          you get your fresh fruits without worrying about additional charges.
          Our goal is to make your shopping experience as convenient and
          affordable as possible.
        </p>
      </div>
    </>
  );
}
export default UserWelcome;
