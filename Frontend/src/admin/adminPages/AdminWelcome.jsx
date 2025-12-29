import "./AdminWelcome.css";

function AdminWelcome() {
  return (
    <div className="admin-hero py-5 text-center">
      <h3 className="fw-bold text-uppercase welcome-head">
        welcome to <br />
        <span className="fw-bold welcome-title">
          <i className="fa-solid fa-apple-whole"></i>
          Fruits-hub
          <i className="fa-solid fa-apple-whole"></i>
        </span>
      </h3>
      <p className="lead">
        Here you can manage fruit stock, update order status, and view
        notifications. All the tools you need to keep the store running smoothly
        are available in this dashboard.
      </p>
    </div>
  );
}
export default AdminWelcome;
