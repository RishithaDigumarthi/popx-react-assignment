import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <div className="signup-content">
        <h1>Create your PopX account</h1>

        <input type="text" placeholder="Full Name*" />
        <input type="text" placeholder="Phone number*" />
        <input type="email" placeholder="Email address*" />
        <input type="password" placeholder="Password*" />
        <input type="text" placeholder="Company name" />

        <div className="radio-group">
  <p>Are you an Agency?*</p>

  <div className="radio-group-options">
    <label>
      <input type="radio" name="agency" defaultChecked />
      Yes
    </label>

    <label>
      <input type="radio" name="agency" />
      No
    </label>
  </div>
</div>

        <button
          className="create-account-btn"
          onClick={() => navigate("/account")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;