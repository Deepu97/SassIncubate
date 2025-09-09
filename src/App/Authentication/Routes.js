import {
    Routes,
    Route
} from "react-router-dom";
import SignUpPage from "./SignUpPage";
import ResetPassword from "./ResetPassword";
import ForgetPassword from "./ForgetPassword";
import LoginPage from "./LoginPage";

const RoutesPage = (props) => {
    return (
        <Routes>
            <Route path="/" element={<LoginPage setToken={props.setToken}/>} />
            <Route path="/forgetPassword" element={<ForgetPassword />} />
            <Route path="/login" element={<LoginPage setToken={props.setToken}/>} />
            <Route path="/signUp" element={<SignUpPage />} />
            <Route path="/home" element={<LoginPage setToken={props.setToken}/>} />
            <Route path="*" element={<LoginPage setToken={props.setToken}/>} />
            <Route path="/api/auth/resetPassword" element={<ResetPassword />} />
        </Routes>
    );
}

export default RoutesPage;