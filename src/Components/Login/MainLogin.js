import React, {useState} from "react";
import {MDBBtn, MDBInput} from "mdb-react-ui-kit";
import LoginBack from '../../Assets/image/Login.png'
import logo from '../../Assets/image/logoLogin_1.png'
import {ApiNativeauth} from "../Api/Api";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import {toast} from 'react-toastify';

const Login = () => {
    document.title = 'صفحه ورود';
    const navigate = useNavigate();
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([])
    const [errorMessagesUser, setErrorMessagesUser] = useState({"user": "", "pass": ""});
    const [errorMessages, setErrorMessages] = useState();
    var dataError = {"user": "", "pass": "", "message": ""}
    const handleSubmit = (event) => {
        setErrorMessages("")
        event.preventDefault();
        var dataJson = {"username": "", "password": ""}

        if (event.target.name.value !== '') {
            dataJson.username = event.target.name.value
            dataError.user = ""
        } else {
            dataError.user = "نام کاربری را وارد کنید"
        }
        if (event.target.pass.value !== '') {
            dataJson.password = event.target.pass.value
            dataError.pass = ""
        } else {
            dataError.pass = "پسورد را وارد کنید"
        }

        if (event.target.pass.value !== '' && event.target.name.value !== '') {
            var dataForm = new FormData();
            dataForm.append('username', event.target.name.value);
            dataForm.append('password', event.target.pass.value);
            var config = {
                method: 'post',
                url: `${ApiNativeauth}api/v1/user/loginUsername/`,
                data: dataForm
            };
            setStatusLoaderinPage(['checkLogin', true])
            axios(config)
                .then(function (res) {
                    if (res.data.code == 200) {
                        localStorage.setItem("TOKEN", res.data.data[0].token)
                        localStorage.setItem("tokenExpiration", res.data.data[0].refreshTokenLifeTime)
                        localStorage.setItem("refreshToken", res.data.data[0].refreshToken)
                        navigate("/admin/content/list-content?page=1");
                        toast.success("با موفقیت وارد شدید")
                        setStatusLoaderinPage(['checkLogin', false])
                    } else {
                        setErrorMessages(res.message)
                        toast.error(res.message)
                        setStatusLoaderinPage(['checkLogin', false])
                    }
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['checkLogin', false])
                    toast.error(error.response.data.message)
                });
        } else {
            toast.warning("موارد الزامی را وارد کنید.")
        }
        setErrorMessagesUser(dataError)
    };
    return (
        <div className="d-flex flex-column page__login" style={{
            backgroundImage: `url(${LoginBack})`, 'backgroundSize': 'cover'
        }}>
            <div className={"wrapper__form-user wrapper__form-login d-flex  flex-column"}>
                <div className={"part__logo"}>
                    <img src={logo} alt="logo"/>
                </div>
                <div className="form">
                    <small className={"error_message"}>{errorMessages && errorMessages}</small>
                    <form onSubmit={handleSubmit}>
                        <div className="input-container">
                            <label htmlFor="name">نام کاربری:</label>
                            <input type="text" id="name" name="name"/>
                            {/*<MDBInput label='نام کاربری' id='name' type='text' size='lg' autoFocus*/}
                            {/*          name={"name"}*/}
                            {/*/>*/}
                            <small
                                className={"error_message"}>{errorMessagesUser.user && errorMessagesUser.user}</small>
                        </div>
                        <div className="input-container">
                            <label htmlFor="pass">رمز عبور:</label>
                            <input type="password" id="pass" name="pass"/>
                            {/*<MDBInput label='رمز عبور' id='pass' type='password' size='lg' autoFocus*/}
                            {/*          name={"pass"}/>*/}
                            <small
                                className={"error_message"}>{errorMessagesUser.pass && errorMessagesUser.pass}</small>
                        </div>
                        <div className={"wrapper__btn-login"}>
                            <MDBBtn
                                disabled={statusLoaderinPage[0] === "checkLogin" && statusLoaderinPage[1] === true && "disabled"}
                                className="flex-fill mt-2 btn-success btn__login">

                                {statusLoaderinPage[0] === "checkLogin" &&
                                statusLoaderinPage[1] === true ?
                                    <span className={"button--loading"}>ورود</span>
                                    :
                                    <div className={"d-flex align-items-center "}>
                                        <span className={"w-100"}>ورود</span>
                                    </div>
                                }
                            </MDBBtn>
                        </div>
                    </form>
                </div>
            </div>
        </div>


    )
}
export default Login;