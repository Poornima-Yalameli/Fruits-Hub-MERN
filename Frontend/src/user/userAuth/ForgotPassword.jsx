import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "react-responsive-modal";
import "react-responsive-modal/styles.css";
import "../../popupStyles/Popup.css";

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/resetPassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: newPassword }),
      });
      const data = await res.json();
      alert(data.message);

      setEmail("");
      setNewPassword("");
      navigate("/user/login");
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <Modal
      open={open}
      onClose={() => {
        setOpen(false);
        navigate("/user/allFruits");
      }}
      center
      closeOnOverlayClick={false}
      styles={{
        modal: {
          width: "70vw",
          overflow: "auto",
          padding: "3rem",
          backgroundColor: "#f2f2f2",
        },
        closeButton: {
          fill: "#8b0000",
        },
      }}
    >
      <div>
        <form
          className="needs-validation"
          onSubmit={handleResetPassword}
          noValidate
        >
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              name="email"
              type="email"
              className="form-control single-line-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              New Password
            </label>
            <input
              name="password"
              type="password"
              className="form-control single-line-input"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="btn btn-sm text-uppercase auth-btn"
            >
              Reset Password
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
export default ForgotPassword;
