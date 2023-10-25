import React, {useEffect, useState, useCallback, useRef} from 'react';
import Sidebar from "../../../Sidebar/Sidebar";
import Breadcrumbs from "../../../Temp/Breadcrump/Breadcrump";
import {ApiNativeTicket} from "../../../Api/Api";
import Modal from "../Modal/Modal";
import profile from '../../../../Assets/image/profile.png'
import {MDBBtn, MDBIcon} from "mdb-react-ui-kit";
import {useParams} from 'react-router-dom';
import axios from "axios";
import jwt_decode from "jwt-decode";
import Loader from "../../../Temp/Loader/Loader";

const Chat = () => {
    document.title = 'صفحه چت';
    let {id} = useParams();
    const token = localStorage.getItem('TOKEN')
    const [lightBox, setLightBox] = useState('')
    const optionFilter = [['name', 'نام'], ['email', 'ایمیل']]
    const [statusActive, setStatusActive] = useState(false)
    const [sendtMessage, setSendtMessage] = useState('')
    const [data, setData] = useState([])
    const isValidUrl = urlString => {
        var urlPattern = new RegExp('^(https?:\\/\\/)?' + // validate protocol
            '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // validate domain name
            '((\\d{1,3}\\.){3}\\d{1,3}))' + // validate OR ip (v4) address
            '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // validate port and path
            '(\\?[;&a-z\\d%_.~+=-]*)?' + // validate query string
            '(\\#[-a-z\\d_]*)?$', 'i'); // validate fragment locator
        return !!urlPattern.test(urlString);
    }
    const messagesEndRef = useRef(null)
    const [keyFile, setKeyFile] = useState(Math.random().toString(36));
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({behavior: "smooth"})
    }
    useEffect(() => {
        scrollToBottom()
    }, [data]);
    const Send = (e) => {
        e.preventDefault();
        var config = {
            method: 'post',
            url: `${ApiNativeTicket}api/message/admin/adminAddMessage/`,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            data: {ticket_id: id, message: sendtMessage}
        }
        setStatusActive(false)
        axios(config)
            .then(function (res) {
                var tokenJWT = jwt_decode(token);
                var dataItem = res.data.data
                var listMess = {
                    "id": dataItem?.expert_id?.username,
                    "name": dataItem?.expert_id?.username,
                    "time": dataItem?.createdAt?.time,
                    "user": "type_admin",
                    "message": dataItem.message
                }
                setData((data) => [...data, listMess])
                setStatusActive(true)
                setSendtMessage('')
            })
            .catch(function (error) {
                setStatusActive(true)
                console.log(error);
            });
    }
    useEffect(() => {
        var config = {
            method: 'get',
            url: `${ApiNativeTicket}api/message/admin/adminMessages/?ticket_id=${id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setStatusActive(false)
        axios(config)
            .then(function (res) {
                var listMess = []
                var dataItem = [...res.data.data].sort((a, b) => a.id - b.id);
                for (var i = 0; i < dataItem.length; i++) {
                    listMess.push({
                        "id": dataItem[i].id,
                        "name": dataItem[i].sender_id !== null ? dataItem[i].sender_id?.username : dataItem[i].expert_id?.username,
                        "time": dataItem[i].createdAt.time,
                        "user": dataItem[i].expert_id === null ? "type_user" : "type_admin",
                        "message": dataItem[i].message !== null ? dataItem[i].message : dataItem[i].path
                    })
                }
                setData(listMess)
                setStatusActive(true)
            })
            .catch(function (error) {
                setStatusActive(true)
                console.log(error);
            });
    }, []);
    const LightBox = (img, type) => {
        console.log(img)
        if (type === "type__image") {
            setLightBox(img)
        }
    }

    const SendFile = useCallback((e) => {
        var formData = new FormData()
        formData.append('path', e.target.files[0])
        formData.append('ticket_id', id)
        var config = {
            method: 'post',
            url: `${ApiNativeTicket}api/message/admin/adminAddMessage/`,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            data: formData
        }
        setStatusActive(false)
        axios(config)
            .then(function (res) {
                setKeyFile(Math.random().toString(36))
                var dataItem = res.data.data
                var listMess = {
                    "id": dataItem.id,
                    "name": dataItem.expert_id.username,
                    "time": dataItem.createdAt.time,
                    "user": "admin",
                    "message": dataItem.path
                }
                setData((data) => [...data, listMess])
                setStatusActive(true)
            })
            .catch(function (error) {
                setStatusActive(true)
                console.log(error);
            });
    }, [])

    return (
        <div className={"row wrapper_page wrapper_chat"}>
            <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                <Sidebar/>
            </div>
            <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                <div className={"part__content p-3"}>
                    <Breadcrumbs Breadcrumb={[['صفحه چت', "#"]]}/>
                    <div className={"wrapper__chat-box"}>
                        <div className={"title_chat-box"}>
                            <h5>سیستم چت</h5>
                        </div>
                        <div className={"part__send-receive"}>
                            {statusActive ? <>
                                    {data.map((item, index) => (
                                        <div key={index}
                                             className={`part__message ${item.user} d-flex`}>
                                            <div className={"part__img-user"}>
                                                <img src={profile} alt=""/>
                                            </div>
                                            <div className={"message__user-name"}>
                                                <div className={"user_name-chat"}>
                                                    <span className={"time-chat"}>{item.time}</span>
                                                    <span className={"name-chat"}>{item.name}</span>
                                                </div>
                                                <div
                                                    className={`message__chat ${isValidUrl(item.message) ? 'type__image  cursor-pointer' : ''}`}
                                                    onClick={() => LightBox(item.message, isValidUrl(item.message) ? 'type__image' : '')}
                                                >
                                                    {isValidUrl(item.message) ?
                                                        <img src={item.message} alt="img"/> : item.message}
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                    }
                                </> :
                                <Loader/>
                            }

                            <div ref={messagesEndRef}/>
                        </div>
                        <form onSubmit={(e) => Send(e)}>
                            <div className={"warpper__input-message d-flex align-items-center"}>
                                <div className={"part__input-message-file d-flex align-items-center  w-100"}>
                                    <div className={'input__message-chat  flex-grow-1'}>
                                        <input value={sendtMessage}
                                               onChange={(e) => setSendtMessage(e.target.value)}
                                               placeholder={"متن پیام را وارد کنید..."} id={"input__message"}
                                               type="text"/>
                                    </div>
                                    <div className={"input__upload-img"}>
                                        <input key={keyFile} onChange={(e) => SendFile(e)} accept="image/*"
                                               id="icon-button-file"
                                               type="file" style={{display: 'none'}}/>
                                        <label className={'cursor-pointer'} htmlFor="icon-button-file">
                                            <MDBIcon far icon="image"/>
                                        </label>
                                    </div>
                                </div>
                                <MDBBtn id={"send_message"}>
                                    <MDBIcon fas icon="angle-double-left"/>
                                </MDBBtn>
                            </div>
                        </form>
                    </div>
                    {
                        lightBox !== '' &&
                        <div className={"wrapper__lightBox"}>
                            <div className={'header__lightBox cursor-pointer'}>
                                <MDBIcon onClick={() => setLightBox('')} fas icon="times"/>
                            </div>
                            <div className={"body__lightBox"}>
                                <img src={lightBox} alt=""/>
                            </div>
                        </div>
                    }
                    <Modal/>
                </div>
            </div>
        </div>
    );
};

export default Chat;