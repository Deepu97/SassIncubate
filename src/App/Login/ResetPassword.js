import React from "react";
import { useNavigate } from "react-router-dom";

function ResetPassword() {
    let navigate = useNavigate();
    const loginRoute = () => {
        navigate("/login");
    } ;
      return (
                  <><div className="container_wrapper">
                  <div className="row">
                    <div className="col_6">
                    <div className="tac">
                            <h2>CONSENTICA</h2>
                            <p>Consent &amp; Preference Management Platform</p>
                        </div>
                      <div className="img_box df jcc">
                        <img src="/images/login.png" alt="" />
                      </div>
                    </div>
                    <hr />
                    <div className="col_6">
                      <div className="tabs m-0 pl_54">
                        <div className="buttons">
                          <button className="tab-1 active" >Reset Password</button>
                        </div>
                      </div>
                      <div className="wrap jcc df">
                        <div className="form_wrapper content-1 active">
                          <form action="javascript:void(0)" method="post">
                            <p className="terms">
                              Enter your new password below, we're just being extra safe
                            </p>
                            <div className="login_input">
                              <label htmlFor="password">New Password</label>
                              <input type="password" id name />
                            </div>
                            <div className="login_input">
                              <label htmlFor="password">Confirm Password</label>
                              <input type="password" id name />
                            </div>
                            <div className="btn_wrap">
                              <button className="login_btn">Reset Password</button>             
                            </div>
                          </form>
                        </div>        
                      </div> 
                    </div>
                  </div>
                </div>
                </>            
      );
    }
    export default ResetPassword;