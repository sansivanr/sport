import React, { useState } from "react";
import "./Adnav.css";
import { Link } from "react-router-dom";

function Adnav({ userProfile, handleLogout }) {
  const [isProfileVisible, setIsProfileVisible] = useState(false);

  const toggleProfileVisibility = () => {
    setIsProfileVisible((prev) => !prev);
  };

  return (
    <div>
      <div className="navbar">
        <div className="navbar-start">
          <Link to="" className="btn btn-ghost text-xl">
            NITK SPORTS HUB
          </Link>
        </div>
        <div className="navbar-end">
          {userProfile ? (
            <div className="relative">
              <button
                onClick={toggleProfileVisibility}
                className="btn profile-btn"
                aria-expanded={isProfileVisible}
              >
                Profile
              </button>
              {isProfileVisible && (
                <div className="user-profile-box">
                  <div className="user-profile-content">
                    <span className="label">Name:</span>
                    <span className="username">{userProfile.name}</span>
                    <span className="label">Email:</span>
                    <span className="email">{userProfile.email}</span>
                    <button onClick={handleLogout} className="logout-btn">
                      Logout
                    </button>
                  </div>             
                </div>
              )}
            </div>
          ) : (
            <Link to="/" className="btn custom-btn">
              LOGIN
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Adnav;
