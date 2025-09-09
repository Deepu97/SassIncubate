import React from 'react';
import '../css/ProfileCss.css'
import {
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

function Profile (props){
  let navigate = useNavigate();
    // const [token, setToken]= React.useState;
    // const logoutUser = () => {
    //     window.localStorage.clear();
    //  }
     const removeToken = () => {
        window.localStorage.clear();
        window.location.reload(false);
    };
    const changePasswordRoute = () => {
      navigate("/ChangePassword");
  }

return(
<div className={`profileDrawrer ${props.inactive ? "inactive" : " "}`}>
  <div className="profile-drawrer-image">
    <img src={AVATAR} alt="avatar" />
    <div className="adminList">
      <ul>
        <li>Admin</li>
        <li>Admin Manager</li>
      </ul>
    </div>
  </div>
  <div className="profile-drawrer-list">
    <ul className="">
      <li onClick={changePasswordRoute}>
        Change Password
      </li>
      <li onClick={removeToken}>
        Signin Another Account
      </li>
      {/* <li>
        <svg>
          <use href="#settings" />
        </svg>
        Settings
      </li> */}
    </ul>
  </div>
  <div className="profileLogout">
    <span onClick={removeToken}>
      Logout
    </span>
  </div>
  <div className="profilePrivacy">
    <li>Privacy Policy</li>
    <li>Terms of Service</li>
  </div>
</div>

);
}
export default Profile;