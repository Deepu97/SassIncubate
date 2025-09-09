// import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import LoginPage from "./LoginPage";
import SignUpPage from "./SignUpPage";
import ResetPassword from "./ResetPassword";
import ForgetPassword from "./ForgetPassword";

// const AuthRoutes = ({ funcLogin }) => {
//   return (
//     <Layout>
//       <Routes>
//         <Route path="/" element={<LoginPage funcLogin={funcLogin} />} />
//         <Route path="/login" element={<LoginPage funcLogin={funcLogin} />} />
//         <Route path="/forgetPassword" element={<ForgetPassword />} />
//         <Route path="/signUp" element={<SignUpPage />} />
//         <Route path="/resetPassword" element={<ResetPassword />} />
//         <Route path="*" element={<LoginPage funcLogin={funcLogin} />} />
//       </Routes>
//     </Layout>
//   );
// };

// export default AuthRoutes;

import { useRoutes } from "react-router-dom";


const AuthRoutes = () => {
  const authRoutes = useRoutes([
    {
      path: "/",
      element: <Layout />, // Auth Layout Wrapper (Left Image + Right Forms)
      children: [
        { index: true, element: <LoginPage /> }, // Default route "/"
        { path: "login", element: <LoginPage /> },
        { path: "forgetPassword", element: <ForgetPassword /> },
        { path: "signUp", element: <SignUpPage /> },
        { path: "resetPassword", element: <ResetPassword /> },
        { path: "*", element: <LoginPage /> }, // Catch-all route
      ],
    },
  ]);

  return authRoutes;
};

export default AuthRoutes;
