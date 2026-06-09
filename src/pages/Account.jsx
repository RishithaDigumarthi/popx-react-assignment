function Account() {
  return (
    <div className="mobile-container">
      <div className="account-header">
        <h2>Account Settings</h2>
      </div>

      <div className="account-content">
        <div className="profile-section">
          <img
            src="https://i.pravatar.cc/100?img=5"
            alt="Profile"
            className="profile-image"
          />

          <div>
            <h3>Marry Doe</h3>
            <p>MarryDoe@example.com</p>
          </div>
        </div>

        <p className="description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat, Sed Diam.
        </p>
      </div>
    </div>
  );
}

export default Account;