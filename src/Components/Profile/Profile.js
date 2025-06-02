import {useCountState} from "../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {MDBBtn, MDBIcon, MDBInput, MDBSwitch, MDBTextArea} from "mdb-react-ui-kit";
import React, {useEffect, useState} from "react";
import proImg from '../../Assets/image/profile.png'
import {ApiNativeauth} from "../Api/Api";
import Sidebar from "../Sidebar/Sidebar";
import Loader from "../Temp/Loader/Loader";
import Breadcrumbs from "../Temp/Breadcrump/Breadcrump";
import axios from "axios";
import {toast} from "react-toastify";
import {DatePicker} from "zaman";
import SelectSearch from 'react-select-search';
import 'react-select-search/style.css'
import moment from 'jalali-moment'

const Profile = () => {
    document.title = 'مدیریت کاربران';
    const navigate = useNavigate()
    const token = localStorage.getItem('TOKEN')
    const [birthdayLoaderinPage, setbirthdayLoaderinPage] = useState([]);
    const [loaderStatus, setLoaderStatus] = useState([]);
    const [statusLoading, setStatusLoading] = useState(false);
    const [validationMessages, setValidationMessages] = useState([]);
    const [dataProfile, setDataProfile] = useState([]);
    const [statusPageProfile, setStatusPageProfile] = useState('editProfile');
    const [keyFile, setKeyFile] = useState(Math.random().toString(36));
    const options = [
        {name: 'افغانستان', value: '1'},
        {name: 'جزایر الند', value: '2'},
        {name: 'آلبانی', value: '3'},
        {name: 'الجزایر', value: '4'},
        {name: 'ساموآی آمریکا', value: '5'},
        {name: 'آندورا', value: '6'},
        {name: 'آنگولا', value: '7'},
        {name: 'آنگویلا', value: '8'},
        {name: 'آنتیگوآ و باربودا', value: '9'},
        {name: 'آرژانتین', value: '10'},
        {name: 'ارمنستان', value: '11'},
        {name: 'آروبا', value: '12'},
        {name: 'استرالیا', value: '13'},
        {name: 'اتریش', value: '14'},
        {name: 'آذربایجان', value: '15'},
        {name: 'باهاما', value: '16'},
        {name: 'بحرین', value: '17'},
        {name: 'بنگلادش', value: '18'},
        {name: 'باربادوس', value: '19'},
        {name: 'بلاروس', value: '20'}
    ]
    const [formData, setFormData] = useState({
        'avatarUrl': '',
        'name': "",
        'pass1Pass': "",
        'pass2Pass': "",
        'nationality': "",
        'nationalCode': "",
        'birthday': '',
        'username': '',
        'usernamePass': '',
    });
    var moon = {
        "Jan": '1',
        "Feb": '2',
        "Mar": '3',
        "Apr": '4',
        "May": '5',
        "Jun": '6',
        "Jul": '7',
        "Aug": '8',
        "Sep": '9',
        "Oct": '10',
        "Nov": '11',
        "Dec": '12'
    }

    const sendDateTime = (dateTime) => {
        var dateTimeCreate = dateTime?.toString()?.split(" ")
        var convertDateTime = `${dateTimeCreate[3]}-${moon[dateTimeCreate[1]]}-${dateTimeCreate[2]}`
        var contver = ConvertDate('miladi', convertDateTime)
        setFormData({...formData, 'birthday': contver});

    }
    const ConvertDate = (type, date) => {
        if (type === 'jalali')
            return moment(date, 'jYYYY/jMM/jDD').locale('en').format('YYYY/MM/DD')
        if (type === 'miladi')
            return moment(date, 'YYYY-MM-DD').locale('fa').format('jYYYY-jMM-jDD')
    }
    useEffect(() => {
        var config = {
            method: 'get',
            url: `${ApiNativeauth}api/v1/user/user/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        axios(config)
            .then(function (res) {

                var itemData = res.data.data
                itemData['avatarUrl'] = itemData.avatarUrl === '' ? proImg : itemData.avatarUrl
                itemData['nationality'] = itemData.nationality?.code
                var birds = ConvertDate('jalali', res.data.data.birthday)?.split('/')
                itemData['birthday'] = new Date(parseInt(birds[0]), parseInt(birds[1]), parseInt(birds[2]), 12, 0, 0, 0)
                setDataProfile(itemData)
                setFormData(itemData)
                setStatusLoading(true)
            })
            .catch(function (error) {
                console.log(error)
                toast.error(error.response?.data?.message)
                if (error.response?.status === 403)
                    navigate('/Login')
            });
    }, []);

    const handleChange = (e) => {
        if (e.target.name === "avatarUrl") {
            if (e.target.files) {
                setFormData({...formData, [e.target.name]: e.target.files[0]});
            }
        } else if (e.target.type === "checkbox") {
            setFormData({...formData, [e.target.name]: e.target.checked});
        } else {
            setFormData({...formData, [e.target.name]: e.target.value});
        }
    }
    const handleClick = (type) => {
        if (validateForm(type)) {
            var dataForm = new FormData();
            var config = {}
            if (type === 'profile') {
                dataForm.append('username', formData.username);
                dataForm.append('name', formData.name);
                dataForm.append('nationalCode', formData.nationalCode);
                dataForm.append('nationality', formData.nationality);
                if (typeof formData.avatarUrl !== 'string')
                    dataForm.append('avatarUrl', formData.avatarUrl);
                if (typeof formData.birthday === 'object') {
                    var dateTimeCreate = formData.birthday?.toString()?.split(" ")
                    var convertDateTime = `${dateTimeCreate[3]}-${moon[dateTimeCreate[1]]}-${dateTimeCreate[2]}`
                    var contver = ConvertDate('miladi', convertDateTime)
                    dataForm.append('birthday', contver);
                } else {
                    dataForm.append('birthday', formData.birthday);
                }
                dataForm.append('birthday', formData.birthday);
                config = {
                    method: 'put',
                    url: `${ApiNativeauth}api/v1/user/editProfile/`,
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    data: dataForm
                };
            } else if (type === 'pass') {
                dataForm.append('username', formData.username);
                dataForm.append('pass1Pass', formData.name);
                dataForm.append('pass2Pass', formData.nationalCode);
            }
            setbirthdayLoaderinPage(['form', true])
            axios(config)
                .then(function (res) {
                    setbirthdayLoaderinPage(['form', false])
                    if (res.data.code === 200) {
                        toast.success(res.data.message)
                        if (type === 'profile') {
                            var birds = ConvertDate('jalali',formData.birthday)?.split('/')
                            formData['birthday'] = new Date(parseInt(birds[0]), parseInt(birds[1]), parseInt(birds[2]), 12, 0, 0, 0)
                            setDataProfile(formData)
                        }
                    } else if (res.data.code === 402) {
                        toast.error(res.data.message)
                        navigate('/Login')
                    } else {
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    toast.error(error.response.data.message)
                    setbirthdayLoaderinPage(['form', false])
                });

        }

    }
    const validateForm = (type) => {
        const {
            username,
            name,
            birthday,
            avatarUrl,
            nationalCode,
            nationality,
            pass1Pass,
            pass2Pass
        } = formData;
        setValidationMessages([]);
        let messages = {
            'username': '',
            'name': '',
            'birthday': '',
            'avatarUrl': '',
            'nationalCode': '',
            'nationality': '',
            'pass1Pass': '',
            'pass2Pass': ''
        };
        if (type === 'profile') {
            return true
            if (!username) {
                messages["username"] = "نام کاربری الزامی است.";
            }
            if (!name) {
                messages["name"] = "نام الزامی است";
            }
            if (!birthday) {
                messages["birthday"] = "تاریخ تولد الزامی است";
            }
            if (!nationalCode) {
                messages["nationalCode"] = "کد ملی الزامی است";
            }
            if (!nationality) {
                messages["nationality"] = "ملیت الزامی است";
            }
            if (avatarUrl === '') {
                messages["avatarUrl"] = "تصویر الزامی است";
            }
            if (username !== '' && name !== '' && birthday !== '' && nationalCode !== '' && nationality !== '' && avatarUrl !== '') {
                return true
            } else {
                toast.error("موارد الزامی را پر کنید")
            }
        } else if (type === 'pass') {
            if (!username) {
                messages["usernamePass"] = "نام کاربری الزامی است.";
            }
            var statusPass = true
            if (!pass2Pass || !pass1Pass) {
                if (!pass2Pass)
                    messages["pass2Pass"] = "تکرار پسورد الزامی است.";
                if (!pass1Pass)
                    messages["pass1Pass"] = "پسورد الزامی است.";
                statusPass = false
            } else {
                if (pass2Pass !== pass1Pass) {
                    messages["pass2Pass"] = "نباید با رمز عبور جدید متفاوت باشند.";
                    statusPass = false
                    }
            }
            if (username !== '' && statusPass) {
                return true
            } else {
                toast.error("موارد الزامی را پر کنید")
            }
        }
        setValidationMessages(messages);
    }
    const EditStatus = (type) => {
        if (type === 'profile') {
            setFormData(dataProfile)
        } else if (type === 'pass') {
            setFormData([])
        }
        setStatusPageProfile(type === 'profile' ? 'editProfile' : type === 'pass' ? 'editPassword' : '')
    }
    const Exit = () => {

    }
    return (
        <>
            {statusLoading ?
                <div className={"row wrapper_page"}>
                    <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                        <Sidebar/>
                    </div>
                    <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                        <div className={"part__content p-3"}>
                            <Breadcrumbs Breadcrumb={[['مدیریت کاربری', "/admin/advertising"]]}/>
                            <div className={'row w-75 m-auto'}>
                                <div className={"col-xl-3 col-lg-3 col-md-3 col-sm-12"}>
                                    <div className={"manager__profile d-flex flex-column"}>
                                        <ul className={'p-0'}>
                                            <li className={'cursor-pointer d-flex align-items-center'}
                                                onClick={() => EditStatus('profile')}>
                                                <MDBIcon fas icon="user"/>
                                                <span className={'m-2'}>ویرایش پروفایل</span>
                                            </li>
                                            <li className={'cursor-pointer d-flex align-items-center'}
                                                onClick={() => EditStatus('pass')}>
                                                <MDBIcon fas icon="key"/>
                                                <span className={'m-2'}>ویرایش گذرواژه</span>

                                            </li>
                                        </ul>
                                        <div className={'mt-auto d-flex justify-content-end'}>
                                            <MDBBtn color={'danger'} onClick={() => Exit()}>
                                                <MDBIcon fas icon="sign-out-alt"/> خروج
                                            </MDBBtn>
                                        </div>
                                    </div>
                                </div>
                                <div className={"col-xl-9 col-lg-9 col-md-9 col-sm-12"}>
                                    {statusPageProfile === 'editProfile' &&
                                        <div className={'wrapper__form-profile'}>
                                            <form className={"w-100"}
                                                  style={{display: 'flex', flexDirection: 'column'}}>
                                                <div className={'row'}>
                                                    <div
                                                        className={`col-md-12 col-sm-12 col-lg-12 col-xl-12 ${validationMessages.avatarUrl ? "error_border" : ""}`}>
                                                        <div className={"part__img-profilr"}>
                                                            <div className={"input__upload-img cursor-pointer"}>
                                                                <input accept="avatarUrl/*" id="icon-button-file"
                                                                       type="file" style={{display: 'none'}}
                                                                       name={'avatarUrl'}
                                                                       key={keyFile}
                                                                       onChange={(e) => handleChange(e)}
                                                                />

                                                                <label htmlFor="icon-button-file">
                                                                    <div className={"part__item-img"}>
                                                                        {
                                                                            <img
                                                                                src={typeof formData?.avatarUrl === "string" ? formData?.avatarUrl : URL.createObjectURL(formData?.avatarUrl)}
                                                                                alt="img"/>
                                                                        }
                                                                        <MDBIcon fas icon="pencil-alt"/>
                                                                    </div>
                                                                </label>
                                                            </div>
                                                        </div>
                                                        <p className={"error_message"}>{validationMessages.avatarUrl ? validationMessages.avatarUrl : ""}</p>
                                                    </div>
                                                    <div
                                                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.username ? "error_border" : ""}`}>
                                                        <MDBInput label='نام کاربری' id='username' type='text'
                                                                  name={'username'}
                                                                  className={validationMessages.username ? "error_input" : ""}
                                                                  value={formData.username || ''}
                                                                  onChange={(e) => handleChange(e)}/>
                                                        <p className={"error_message"}>{validationMessages.username ? validationMessages.username : ""}</p>
                                                    </div>
                                                    <div
                                                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.name ? "error_border" : ""}`}>
                                                        <MDBInput label='نام و نام خانوادگی' id='name' type='text'
                                                                  className={validationMessages.name ? "error_input" : ""}
                                                                  value={formData.name || ''}
                                                                  name={'name'}
                                                                  onChange={(e) => handleChange(e)}/>
                                                        <p className={"error_message"}>{validationMessages.name ? validationMessages.name : ""}</p>
                                                    </div>
                                                    <div
                                                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.nationalCode ? "error_border" : ""}`}>
                                                        <MDBInput label='کد ملی' id='nationalCode' type='number'
                                                                  className={validationMessages.nationalCode ? "error_input" : ""}
                                                                  value={formData.nationalCode || ''}
                                                                  name={'nationalCode'}
                                                                  onChange={(e) => handleChange(e)}/>
                                                        <p className={"error_message"}>{validationMessages.nationalCode ? validationMessages.nationalCode : ""}</p>
                                                    </div>
                                                    <div
                                                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.nationality ? "error_border" : ""}`}>
                                                        <SelectSearch
                                                            search={true}
                                                            onChange={(v, i) => setFormData({
                                                                ...formData,
                                                                ['nationality']: v
                                                            })}
                                                            options={options} value={formData.nationality}
                                                            name="language"
                                                            placeholder="ملیت"/>

                                                        <p className={"error_message"}>{validationMessages.nationality ? validationMessages.nationality : ""}</p>
                                                    </div>
                                                    <div
                                                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 wrapper__birthday ${validationMessages.birthday ? "error_border" : ""}`}>
                                                        <div className={"input__birthday"}>
                                                            <DatePicker
                                                                className={"Class__timeCreate"}
                                                                defaultValue={formData.birthday}
                                                                inputClass={"dateCreate"} placeholder={"fa"}
                                                                onChange={(day) => sendDateTime(day.value)}
                                                            />
                                                        </div>
                                                        <p className={"error_message"}>{validationMessages.birthday ? validationMessages.birthday : ""}</p>
                                                    </div>

                                                </div>
                                            </form>
                                            <div className={"part__buttom d-flex "}>
                                                <MDBBtn disabled={birthdayLoaderinPage[1] === true ? "disabled" : ""}
                                                        id={'save'}
                                                        color='success'
                                                        onClick={() => handleClick('profile')}>
                                                    {
                                                        birthdayLoaderinPage[0] === "form" &&
                                                        birthdayLoaderinPage[1] === true ?
                                                            <span className={"button--loading"}>ویرایش</span>
                                                            :
                                                            "ویرایش"
                                                    }</MDBBtn>
                                            </div>
                                        </div>
                                    }
                                    {statusPageProfile === 'editPassword' &&
                                        <div className={'wrapper__form-profile'}>
                                            <form className={'w-100'}>
                                                <div className={'row'}>

                                                    <div
                                                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.usernamePass ? "error_border" : ""}`}>
                                                        <MDBInput label='نام کاربری' id='usernamePass' type='text'
                                                                  name={'usernamePass'}
                                                                  className={validationMessages.usernamePass ? "error_input" : ""}
                                                                  value={formData.usernamePass || ''}
                                                                  onChange={(e) => handleChange(e)}
                                                        />
                                                        <p className={"error_message"}>{validationMessages.usernamePass ? validationMessages.usernamePass : ""}</p>
                                                    </div>
                                                    <div
                                                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.pass1Pass ? "error_border" : ""}`}>
                                                        <MDBInput label='رمز عبور جدید' id='pass1Pass' type='password'
                                                                  className={validationMessages.pass1Pass ? "error_input" : ""}
                                                                  value={formData.pass1Pass || ''}
                                                                  name={'pass1Pass'}
                                                            onChange={(e) => handleChange(e)}
                                                        />
                                                        <p className={"error_message"}>{validationMessages.pass1Pass ? validationMessages.pass1Pass : ""}</p>
                                                    </div>
                                                    <div
                                                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.pass2Pass ? "error_border" : ""}`}>
                                                        <MDBInput label='تکرار رمز عبور جدید' id='pass2Pass' type='password'
                                                                  className={validationMessages.pass2Pass ? "error_input" : ""}
                                                                  value={formData.pass2Pass || ''}
                                                                  name={'pass2Pass'}
                                                                  onChange={(e) => handleChange(e)}/>
                                                        <p className={"error_message"}>{validationMessages.pass2Pass ? validationMessages.pass2Pass : ""}</p>
                                                    </div>
                                                </div>
                                            </form>
                                            <div className={"part__buttom d-flex "}>
                                                <MDBBtn
                                                    disabled={birthdayLoaderinPage[1] === true ? "disabled" : ""}
                                                    id={'save'}
                                                    color='success'
                                                    onClick={(e) => handleClick('pass')}>
                                                    {
                                                        birthdayLoaderinPage[0] === "form" &&
                                                        birthdayLoaderinPage[1] === true ?
                                                            <span className={"button--loading"}>ویرایش</span>
                                                            :
                                                            "ویرایش"
                                                    }</MDBBtn>
                                            </div>

                                        </div>
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                :
                <Loader/>
            }
        </>
    )
}

export default Profile;