import React, {useState, useEffect} from 'react';
import {useCountState} from "../../../../providers/CountProvider";
import {ApiContentnative, ApiPortalnativ} from "../../../Api/Api";
import axios from "axios";
import {MDBBtn, MDBIcon, MDBInput} from "mdb-react-ui-kit";
import {Link} from "react-router-dom";
import {toast} from 'react-toastify';
import Loader from "../../../Temp/Loader/Loader";
import Sidebar from "../../../Sidebar/Sidebar";
import Breadcrumbs from '../../../Temp/Breadcrump/Breadcrump'
import {useNavigate} from "react-router-dom"

const ContentCategory = () => {
    document.title = 'دسته بندی محتوا';
    const navigate = useNavigate()
    const token = localStorage.getItem('TOKEN')
    const [validationMessages, setValidationMessages] = useState([]);
    const [portalParent, setPortalParent] = useState('DEFAULT');
    const [portalItem, setPortalItem] = useState([]);
    const [portals, setPortals] = useState([])
    const {
        stateStatusPage,
        stateData,
        statelLoaderStatus,
        stateDataEdit,
        stateItemLiset,
        stateModalContent,
        stateIdData
    } = useCountState()
    const [dataEdit, setDataEdit] = stateDataEdit
    const [idData, setIdData] = stateIdData
    const [data, setData] = stateData
    const [statusPage, setStatusPage] = stateStatusPage;
    const [dataCategory, setDataCategory] = useState([]);
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;

    const [formData, setFormData] = useState({
        "title": '',
        'priority': "DEFAULT",
        'portal': "DEFAULT",
        "category": "DEFAULT",
        "status": "DEFAULT",
        "contentType": "DEFAULT",
        "portalParent": "DEFAULT"
    });
    useEffect(() => {
        if (statusPage[1] === 'edit' && portals.length !== 0) {
            var config2 = {
                method: 'get',
                url: `${ApiContentnative}api/v1/content/admin/showContentStart/?contentId=${idData}`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
            };
            axios(config2)
                .then(function (res) {
                    setFormData({
                        "title": res.data.data?.title ? res.data.data?.title : '',
                        'priority': res.data.data?.priority ? res.data.data?.priority : "DEFAULT",
                        'portal': res.data.data?.category_id.id ? res.data.data?.category_id.id : "DEFAULT",
                        "status": res.data.data?.status ? res.data.data?.status : "DEFAULT",
                        "contentType": res.data.data?.contentType ? res.data.data?.contentType : "DEFAULT",
                        "portalParent": res.data.data?.portal_id.id ? res.data.data?.portal_id.id : "DEFAULT"
                    })
                    for (var i = 0; i < portals.length; i++) {
                        if (portals[i].id === parseInt(res.data.data?.portal_id.id)) {
                            setPortalItem(portals[i].categories)
                        }
                    }
                    setLoaderStatus(true)
                })
                .catch(function (error) {
                    console.log(error)
                    setLoaderStatus(true)
                });
        }
    }, [portals])


    useEffect(() => {
        console.log('useEffect Status Page')
        if (statusPage[1] === 'edit') {
            var config = {
                method: 'get',
                url: `${ApiPortalnativ}api/v1/portal/admin/userPortals/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            };
            axios(config)
                .then(function (res) {
                    setPortals(res.data.data);
                    if (dataCategory?.portalParent)
                        for (var i = 0; i < res.data.data.length; i++) {
                            if (res.data.data[i].id === parseInt(dataCategory?.portalParent)) {
                                setPortalItem(res.data.data[i].categories)
                            }
                        }
                })
                .catch(function (error) {
                    console.log(error)
                    setLoaderStatus(true)
                });

        } else {
            setFormData({
                "title": dataCategory?.title ? dataCategory?.title : '',
                'priority': dataCategory?.priority ? dataCategory?.priority : "DEFAULT",
                'portal': dataCategory?.portal ? dataCategory?.portal : "DEFAULT",
                "status": dataCategory?.status ? dataCategory?.status : "DEFAULT",
                "contentType": dataCategory?.contentType ? dataCategory?.contentType : "DEFAULT",
                "portalParent": dataCategory?.portalParent ? dataCategory?.portalParent : "DEFAULT"
            })
        }

    }, [statusPage])
    useEffect(() => {
        if (statusPage[0] !== "content_category") {
            navigate('/admin/content/list-content?page=1')
        }
        if (statusPage[1] !== 'edit') {
            var config = {
                method: 'get',
                url: `${ApiPortalnativ}api/v1/portal/admin/userPortals/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            };
            axios(config)
                .then(function (res) {
                    setPortals(res.data.data);
                    if (dataCategory?.portalParent)
                        for (var i = 0; i < res.data.data.length; i++) {
                            if (res.data.data[i].id === parseInt(dataCategory?.portalParent)) {
                                setPortalItem(res.data.data[i].categories)
                            }
                        }
                    setLoaderStatus(true)
                })
                .catch(function (error) {
                    console.log(error)
                    setLoaderStatus(true)
                });
        }
    }, [])
    // useEffect(() => {
    //
    //     var itemList = {
    //         "title": "",
    //         'priority': "DEFAULT",
    //         'portal': "DEFAULT",
    //         "category": "DEFAULT",
    //         "contentType": "DEFAULT",
    //         "status": "DEFAULT"
    //     }
    //
    //     if (dataEdit?.length !== 0) {
    //         itemList["category"] = dataEdit.category[0].id.toString()
    //         itemList["portal"] = dataEdit.portal[0].id.toString()
    //         itemList["title"] = dataEdit.title
    //         itemList["contentType"] = dataEdit.contentType
    //         itemList["priority"] = dataEdit.priority
    //         itemList["status"] = dataEdit.status === true ? "1" : "0"
    //     }
    //     setFormData(itemList);
    //
    // }, [dataEdit])
    const handleChange = ({target}) => {
        setFormData({...formData, [target.name]: target.value});
    }

    const Previous = () => {

        statusPage[0] === "primary_content" && setStatusPage(["content_category", 'add']);
        statusPage[0] === "additional_content" && setStatusPage(["primary_content", 'add'])
    }

    const Next = () => {

        var statusValid = validateForm()
        if (statusValid) {
            var dataItem = new FormData();
            dataItem.append('title', formData.title);
            dataItem.append('portalId', formData.portalParent);
            dataItem.append('categoryId', formData.portal);
            dataItem.append('contentType', formData.contentType);
            dataItem.append('status', formData.status);
            dataItem.append('priority', formData.priority);
            if (statusPage[1] === 'edit') {
                dataItem.append('id', idData);
            } else {
                dataItem.append('occurrenceAt', '2023-03-19 17:09:21.509043');
                dataItem.append('publishAt', '2023-03-19 17:09:21.509043');
            }

            var config = {}
            if (statusPage[1] === 'edit') {
                // const dataJson = JSON.stringify({
                //     id: data,
                //     title: formData.title,
                //     portalId: formData.portalParent,
                //     categoryId: formData.portal,
                //     contentType: formData.contentType,
                //     status: formData.status,
                //     priority: formData.priority
                // });
                config = {
                    method: 'put',
                    url: `${ApiContentnative}api/v1/content/admin/updateContentStart/`,
                    data: dataItem,
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            } else {
                config = {
                    method: 'post',
                    url: `${ApiContentnative}api/v1/content/admin/contentStart/`,
                    data: dataItem,
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            }

            setLoaderStatus(false)
            axios(config)
                .then(function (res) {
                    setDataCategory(formData)
                    if (res.data.code === 200) {
                        setPortalItem([])
                        setPortalParent("DEFAULT")
                        setIdData(res.data.data.id)
                        if (statusPage[1] === 'edit') {
                            setStatusPage(["primary_content", 'edit'])
                        }else {
                            setStatusPage(["primary_content", 'add'])
                        }
                        setLoaderStatus(true)
                        navigate("/admin/content/first-content")
                        toast.success("دسته بندی محتوا با موفقیت انجام شد")
                    } else {
                        setLoaderStatus(true)
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    toast.error(error.response.data.message)
                    setLoaderStatus(true)
                });
        }
    }
    const validateForm = () => {
        const {title, priority, portal, status, contentType} = formData;
        setValidationMessages([]);
        let messages = {"title": "", "priority": "", "portal": "", "contentType": "", "status": ""};
        if (!title) {
            messages["title"] = "عنوان الزامی است";
        }
        if (priority === "DEFAULT" || !priority) {
            messages["priority"] = "اولویت الزامی است";
        }
        if (portal === "DEFAULT" || !portal) {
            messages["portal"] = "پورتال الزامی است";
        }
        if (status === "DEFAULT" || !status) {
            messages["status"] = "وضعیت الزامی است";
        }
        if (contentType === "DEFAULT" || !contentType) {
            messages["contentType"] = "دسته بندی الزامی است";
        }
        setValidationMessages(messages);
        if (title && priority && portal && contentType && status) {
            return true
        } else {
            toast.error("موارد الزامی را پر کنید.")
            return false
        }
    }
    const SePortal = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
        for (var i = 0; i < portals.length; i++) {
            if (portals[i].id === parseInt(e.target.value)) {
                setPortalItem(portals[i].categories)
            }
        }
    }

    return (
        <>
            {loaderStatus ?
                <div className={" row wrapper_page"}>
                    <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                        <Sidebar/>
                    </div>
                    <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                        <div className={"part__content p-3"}>
                            <Breadcrumbs Breadcrumb={[['مدیریت محتوا', "/admin/content/content-management"]]}/>
                            <div className='mt-4 mb-3 wrapper__header-page'>
                                <div className={"part__Breadcrumbs-content"}>
                                    <ul className={"d-flex justify-content-between Breadcrumbs__items"}>
                                        <li className={`Breadcrumbs__item flex-fill ${statusPage[0] === "content_category" ? "active" : ""} ${statusPage[0] !== "content_category" ? "success" : ""}`}>
                                            <div className={"Breadcrumbs__item-text"}>1-دسته بندی محتوا</div>
                                            <div className={"border__bottom"}></div>
                                        </li>
                                        <li className={`Breadcrumbs__item flex-fill ${statusPage[0] === "primary_content" ? "active" : ""} ${statusPage[0] === "additional_content" ? "success" : ""}`}>
                                            <div className={"Breadcrumbs__item-text"}>2-محتوا اولیه</div>
                                            <div className={"border__bottom"}></div>
                                        </li>
                                        <li className={`Breadcrumbs__item flex-fill ${statusPage[0] === "additional_content" ? "active" : ""}`}>
                                            <div className={"Breadcrumbs__item-text"}>3-محتوا تکمیلی</div>
                                            <div className={"border__bottom"}></div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className={"page__category_content d-flex align-items-end flex-column"}>
                                <form className={"w-100"} style={{display: 'flex', flexDirection: 'column'}}>
                                    <div className={"row"}>
                                        <div
                                            className={`col-md-6 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.title ? "error_border" : ""}`}>
                                            <div className={"required"}>
                                                <MDBInput label='تیتر' id='title' type='text'
                                                          name={"title"}
                                                          value={formData.title ? formData.title : ''}
                                                          onChange={handleChange}/>
                                            </div>
                                            <p className={"error_message"}>{validationMessages.title ? validationMessages.title : ""}</p>
                                        </div>
                                        <div className={"col-md-6 col-lg-6 col-sm-12 col-lx-6"}>
                                            <div
                                                className={`required ${validationMessages.contentType ? "error_border" : ""}`}>
                                                <select
                                                    onChange={handleChange}
                                                    id={"contentType"}
                                                    name={"contentType"}
                                                    className={`form-select `}
                                                    aria-label="Default select example"
                                                    placeholder={"نوع محتوا"}
                                                    value={formData.contentType ? formData.contentType : ''}
                                                >
                                                    <option value={"DEFAULT"} disabled="disabled">
                                                        انتخاب نوع محتوا
                                                    </option>
                                                    <option value={1}>
                                                        تصویر
                                                    </option>
                                                    <option value={2}>
                                                        ویدیو
                                                    </option>
                                                    <option value={3}>
                                                        صوت
                                                    </option>
                                                    <option value={4}>
                                                        متن
                                                    </option>
                                                </select>
                                            </div>
                                            <p className={"error_message"}>{validationMessages.portal ? validationMessages.portal : ""}</p>
                                        </div>
                                        <div className={"col-md-6 col-lg-6 col-sm-12 col-lx-6"}>
                                            <div
                                                className={`required  ${validationMessages.status ? "error_border" : ""}`}>
                                                <select
                                                    onChange={handleChange}
                                                    id={"status"}
                                                    name={"status"}
                                                    className={`form-select`}
                                                    aria-label="Default select example"
                                                    value={formData.status ? formData.status : ''}
                                                >
                                                    <option value={"DEFAULT"} disabled="disabled">
                                                        وضعیت
                                                    </option>
                                                    <option value={0}>
                                                        غیر فعال
                                                    </option>
                                                    <option value={1}>
                                                        فعال
                                                    </option>
                                                    <option value={2}>
                                                        پیشنویس
                                                    </option>

                                                </select>
                                            </div>
                                            <p className={"error_message"}>{validationMessages.status ? validationMessages.status : ""}</p>
                                        </div>
                                        <div className={"col-md-6 col-lg-6 col-sm-12 col-lx-6"}>
                                            <div
                                                className={`required  ${validationMessages.priority ? "error_border" : ""}`}>
                                                <select
                                                    onChange={handleChange}
                                                    id={"priority"}
                                                    name={"priority"}
                                                    className={`form-select`}
                                                    aria-label="Default select example"
                                                    value={formData.priority ? formData.priority : ''}
                                                >
                                                    <option value={"DEFAULT"} disabled="disabled">
                                                        اولویت
                                                    </option>
                                                    <option value={1}>
                                                        پایین
                                                    </option>
                                                    <option value={2}>
                                                        متوسط
                                                    </option>
                                                    <option value={3}>
                                                        بالا
                                                    </option>

                                                </select>
                                            </div>
                                            <p className={"error_message"}>{validationMessages.priority ? validationMessages.priority : ""}</p>
                                        </div>
                                        <div className={"col-md-6 col-lg-6 col-sm-12 col-lx-6"}>
                                            <div className={`wrapper__portal-item `}>
                                                <div
                                                    className={`required ${validationMessages.portal ? "error_border" : ""}`}>
                                                    <select
                                                        onChange={(e) => SePortal(e)}
                                                        id={"portalParent"}
                                                        name={"portalParent"}
                                                        className={`form-select `}
                                                        aria-label="Default select example"
                                                        placeholder={"انتخاب پورتال"}
                                                        value={formData.portalParent ? formData.portalParent : ''}
                                                    >
                                                        <option value={"DEFAULT"} disabled="disabled">
                                                            انتخاب پورتال
                                                        </option>
                                                        {portals.length !== 0 &&
                                                            portals.map((item, index) => (
                                                                <option key={index} value={item.id}>
                                                                    {item.name}
                                                                </option>
                                                            ))}

                                                    </select>
                                                </div>
                                                {portalItem.length !== 0 ?
                                                    <div
                                                        className={`required mt-2  ${validationMessages.portal ? "error_border" : ""}`}>
                                                        <select
                                                            onChange={handleChange}
                                                            id={"portal"}
                                                            name={"portal"}
                                                            className={`form-select`}
                                                            aria-label="Default select example"
                                                            placeholder={"انتخاب پورتال"}
                                                            value={formData.portal ? formData.portal : ''}
                                                        >
                                                            <option value={"DEFAULT"} disabled="disabled">
                                                                دسته بندی پورتال
                                                            </option>
                                                            {portalItem.length !== 0 &&
                                                                portalItem.map((item, index) => (
                                                                    <option key={index} value={item.id}>
                                                                        {item.name}
                                                                    </option>
                                                                ))}

                                                        </select>
                                                    </div>
                                                    :
                                                    <div className={"empty__poratl"}></div>
                                                }
                                                <p className={"error_message"}>{validationMessages.portal ? validationMessages.portal : ""}</p>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                                <div className={"wrapper__footer-content d-flex flex-row-reverse mt-auto"}>
                                    <MDBBtn className={'me-1  btn__next'} onClick={() => Next()}>
                                        <span>گام بعدی</span>
                                    </MDBBtn>
                                    <Link
                                        className={"ripple ripple-surface ripple-surface-light btn btn-tertiary mx-2 ml-2  btn__back"}
                                        to={'/admin/content/list-content?page=1'}>انصراف</Link>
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
export default ContentCategory;