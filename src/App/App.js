import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext";
import LoginPage from "./Login/Login.js";
import { MasterContext } from "../services/MasterContext";
import HomePage from "../layout/Mainlayout";
import AdminPage from '../layout/Adminlayout';
import Onboarding from '../modules/Onboarding/View.js';

// Meeting context
import ContextChild from '../modules/MyMetting/ContextChild.js';
import ImageUpload from "../AI/PhotoUpload.js";
import AuthRoutes from "./Login/Routes";

const PrivateRoute = ({ element }) => {
    const { token } = useAuth();
    return token ? element : <Navigate to="/login" />;
};

function App() {
    const [masterData, setMasterData] = React.useState({});
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    console.log("isLoggedIn", isLoggedIn);
    return (
        <MasterContext.Provider value={{ masterData }}>
            <ContextChild>
                <AuthProvider>
                    <Router>
                        <Routes>
                            {/* <Route path="/*" element={<AuthRoutes />} /> */}
                            {/* <Route path="/*" element={<PrivateRoute element={<HomePage />} />} /> */}
                            {/* <Route path="/login" element={
                                isLoggedIn ? <Navigate to="/dashboard" /> : <LoginPage setIsLoggedIn={setIsLoggedIn} />
                            } /> */}

                            {
                                isLoggedIn ? (
                                    <Route path="/*" element={<HomePage/>} />
                                ) : (
                                    <>
                                        <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
                                        <Route path="/*" element={<Navigate to="/login" />} />
                                    </>
                                )
                            }

                            {/* <Route path="/*" element={<HomePage />} /> */}

                            <Route path="/onboarding" element={<Onboarding />} />
                        </Routes>
                    </Router>
                </AuthProvider>
            </ContextChild>
        </MasterContext.Provider>
    );
}

export default App;
