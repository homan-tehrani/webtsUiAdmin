import React, { useState } from "react";
import { MDBBtn } from "mdb-react-ui-kit";
import LoginBack from "../../Assets/image/Login.png";
import logo from "../../Assets/image/logoLogin_1.png";
import { ApiNativeauth } from "../Api/Api";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  document.title = "صفحه ورود";
  const navigate = useNavigate();
  const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
  const [errorMessagesUser, setErrorMessagesUser] = useState({
    user: "",
    pass: "",
  });
  const [errorMessages, setErrorMessages] = useState();
  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessages("");
    const index = event.currentTarget.elements.name.value.trim();
    const password = event.currentTarget.elements.pass.value;
    const dataError = {
      user: index ? "" : "نام کاربری را وارد کنید",
      pass: password ? "" : "رمز عبور را وارد کنید",
    };
    setErrorMessagesUser(dataError);

    if (!index || !password) {
      toast.warning("موارد الزامی را وارد کنید.");
      return;
    }

    setStatusLoaderinPage(["checkLogin", true]);
    try {
      const { data: response } = await axios.post(
        `${ApiNativeauth}v1/user/userApi/loginPassword/`,
        { index, password },
        { headers: { "Content-Type": "application/json" } }
      );
      const { token, refreshToken } = response?.data || {};

      if (response?.code === 200 && token && refreshToken) {
        localStorage.setItem("TOKEN", token);
        localStorage.setItem("refreshToken", refreshToken);
        navigate("/admin/financial-management");
        toast.success("با موفقیت وارد شدید");
      } else {
        const message = response?.message || "ورود ناموفق بود";
        setErrorMessages(message);
        toast.error(message);
      }
    } catch (error) {
      const message = error.response?.data?.message || "ارتباط با سرویس ورود برقرار نشد";
      setErrorMessages(message);
      toast.error(message);
    } finally {
      setStatusLoaderinPage(["checkLogin", false]);
    }
  };
  return (
    <div
      className="d-flex flex-column page__login"
      style={{
        backgroundImage: `url(${LoginBack})`,
        backgroundSize: "cover",
      }}
    >
      <div
        className={"wrapper__form-user wrapper__form-login d-flex  flex-column my-auto"}
      >
        <div className={"part__logo"}>
          <img src={logo} alt="logo" />
        </div>
        <div className="form">
          <small className={"error_message"}>
            {errorMessages && errorMessages}
          </small>
          <form onSubmit={handleSubmit}>
            <div className="input-container">
              <label htmlFor="name">نام کاربری یا ایمیل:</label>
              <input type="text" id="name" name="name" autoComplete="username" />
              <small className={"error_message"}>
                {errorMessagesUser.user && errorMessagesUser.user}
              </small>
            </div>
            <div className="input-container">
              <label htmlFor="pass">رمز عبور:</label>
              <input type="password" id="pass" name="pass" autoComplete="current-password" />
              <small className={"error_message"}>
                {errorMessagesUser.pass && errorMessagesUser.pass}
              </small>
            </div>
            <div className={"wrapper__btn-login"}>
              <MDBBtn
                disabled={
                  statusLoaderinPage[0] === "checkLogin" &&
                  statusLoaderinPage[1] === true
                }
                className="flex-fill mt-2 btn-success btn__login"
              >
                {statusLoaderinPage[0] === "checkLogin" &&
                statusLoaderinPage[1] === true ? (
                  <span className={"button--loading"}>ورود</span>
                ) : (
                  <div className={"d-flex align-items-center "}>
                    <span className={"w-100"}>ورود</span>
                  </div>
                )}
              </MDBBtn>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default Login;
