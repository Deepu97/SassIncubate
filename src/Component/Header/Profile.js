import React from 'react';
import {
    useNavigate
} from "react-router-dom";
import ThemeControls from "../ThemesControl/Config";

function Profile(props) {
    let navigate = useNavigate();
    const { useStyles, img } = ThemeControls;
    const classes = useStyles();
    const [userData, setUserData] = React.useState(localStorage.getItem("userData") || "{}");

    React.useEffect(() => {
        const storedData = JSON.parse(localStorage.getItem("userData") || "{}");
        setUserData(storedData)
    }, []);

    function getFirstLetter(str) {
        console.log(str)
        return str?.charAt(0);
    }
    function splitString(str) {
        return str.split(' ')[0];
    }

    const removeToken = () => {
        window.localStorage.clear();
        window.location.reload(false);
    };
    const handlenavigate = (path) => {
        navigate(path);
    }

    return (
        <div className={classes.profile}>
            <div className="profile-drawrer-image">
                <div className={img.Admin?'avatar':'avatar avatar_1'}>
                    {img.Admin?<img src={img.Admin} alt="avatar" />:<h1>{getFirstLetter(userData?.name)}</h1>}
                </div>
                <div className="adminList">
                    <span>{userData?.name}</span>
                    <p>{userData?.username}</p>
                </div>
            </div>
            <hr/>
            <div className="profile-drawrer-list">
                <ul>
                <li onClick={()=>handlenavigate("/my-profile")}>
                        My Profile
                    </li>
                    <li onClick={()=>handlenavigate("/change-password")}>
                        Change Password
                    </li>
                    <li onClick={removeToken}>
                        Signin Another Account
                    </li>
                </ul>
            </div>
            <hr/>
            <div className="profileLogout">
                <button onClick={removeToken}>
                    Logout
                </button>
            </div>
        </div>

    );
}
export default Profile;

