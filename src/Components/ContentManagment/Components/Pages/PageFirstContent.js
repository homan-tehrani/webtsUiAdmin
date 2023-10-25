import React from 'react';
import {useState, useEffect} from 'react';
import {useCountState} from "../../../../providers/CountProvider";
import {MDBBtn, MDBInput, MDBTextArea} from "mdb-react-ui-kit";
import axios from "axios";
import {ApiContentnative} from "../../../Api/Api";
import {toast} from "react-toastify";
import Select from 'react-select';
import Creatable from 'react-select/creatable';
import {DatePicker} from "zaman";
import {useNavigate, useLocation} from "react-router-dom"
import {Calendar} from "@kasraghoreyshi/calendar";
import "@kasraghoreyshi/calendar/styles.css";
import {TimePicker} from 'react-ios-time-picker';
import Loader from "../../../Temp/Loader/Loader";
import Sidebar from "../../../Sidebar/Sidebar";
import Breadcrumbs from '../../../Temp/Breadcrump/Breadcrump'

const FirstContent = () => {
    document.title = 'محتوای اولیه';
    const navigate = useNavigate()
    const location = useLocation()
    const token = localStorage.getItem('TOKEN')
    const [validationMessages, setValidationMessages] = useState([]);
    const {
        stateStatusPage,
        stateData,
        statelLoaderStatus,
        stateDataEdit,
        stateIdData
    } = useCountState()
    const [idData, setIdData] = stateIdData
    const [data, setData] = stateData
    const [dataEdit, setDataEdit] = stateDataEdit
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [statusPage, setStatusPage] = stateStatusPage;
    const [selectedOption, setSelectedOption] = useState([]);
    const [dateEvent, setDateEvent] = useState('')
    const [dateCreate, setDateCreate] = useState('')
    const [statusEdit, setStatusEdit] = useState(false)
    const [values, setValues] = useState('')
    const [options, setOptions] = useState([])
    const [formData, setFormData] = useState({
        'dateEvent': '',
        'dateCreate': '',
        'timeEvent': '',
        'timeCreate': '',
        'summery': "",
        'label': "",
        'teaser': []
    });
    const onChange = (e, type) => {
        if (type === 'timeEvent')
            setFormData({...formData, ['timeEvent']: e});
        if (type === 'timeCreate')
            setFormData({...formData, ['timeCreate']: e});
    }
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

    useEffect(() => {

        if (statusPage[1] === 'edit') {
            var config = {
                method: 'get',
                url: `${ApiContentnative}api/v1/content/admin/getBaseContent/?contentId=${idData}`,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
            setLoaderStatus(false)
            axios(config)
                .then(function (res) {
                    setLoaderStatus(true)
                    setStatusEdit(true)
                    if (res.data.code === 200) {
                        var listTag = []
                        for (var i = 0; i < res.data.data?.tag?.length; i++) {
                            if (res.data.data?.tag[i].selected)
                                listTag.push({value: res.data.data?.tag[i]?.name, label: res.data.data?.tag[i]?.name})
                        }
                        setSelectedOption(listTag)
                        var itemList = {
                            'dateEvent': "",
                            'dateCreate': "",
                            'timeEvent': "",
                            'timeCreate': "",
                            'summery': "",
                            'label': "",
                            'teaser': []
                        }
                        const publishAt = res.data.data?.publishAt !== null ? res.data.data?.publishAt?.split("T")[0].split("-") : ['2023', '02', '02']
                        const createdAt = res.data.data?.occurrenceAt !== null ? res.data.data?.occurrenceAt?.split("T")[0].split("-") : ['2023', '02', '02']
                        const timeEvent = res.data.data?.publishAt !== null ? res.data.data?.publishAt?.split("T")[1].split(":") : ''
                        const timeCreate = res.data.data?.occurrenceAt !== null ? res.data.data?.occurrenceAt?.split("T")[1].split(":") : ''
                        itemList["dateEvent"] = new Date(parseInt(publishAt[0]), parseInt(publishAt[1]), parseInt(publishAt[2]), 12, 0, 0, 0)
                        itemList["timeEvent"] = timeEvent !== '' ? `${timeEvent[0]}:${timeEvent[1]}` : ''
                        itemList["dateCreate"] = new Date(parseInt(createdAt[0]), parseInt(createdAt[1]), parseInt(createdAt[2]), 12, 0, 0, 0)
                        itemList["timeCreate"] = timeCreate !== '' ? `${timeCreate[0]}:${timeCreate[1]}` : ''
                        itemList["summery"] = res.data.data?.summary
                        itemList["teaser"] = res.data.data?.coverImage ? res.data.data?.coverImage : []
                        setFormData(itemList);
                    }
                })
                .catch(function (error) {
                    // setLoaderStatus(true)
                    // toast.error(error.response.data.message)
                    // setLoaderStatus(true)
                });
        }
    }, [statusPage])
    useEffect(() => {
        if (statusPage[0] !== "primary_content") {
            navigate('/admin/content/list-content?page=1')
        }
        var config1 = {
            method: 'get',
            url: `${ApiContentnative}api/v1/tag/tags/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }

        };
        axios(config1)
            .then(function (res) {
                if (res.data.code === 200) {
                    var option = [];
                    for (var i = 0; i < res.data.data.length; i++) {
                        option.push({value: res.data.data[i].name, label: res.data.data[i].name})
                    }
                    setOptions(option)
                }
            })
            .catch(function (error) {
                console.log(error)
            });

    }, [])
    const handleChange = (target) => {
        if (target.target.name === "teaser") {
            if (target.target.files) {
                setFormData({...formData, [target.target.name]: target.target.files[0]});
            }
        } else {
            setFormData({...formData, [target.target.name]: target.target.value});
        }
    }

    const Previous = () => {
        setLoaderStatus(false)
        navigate('/admin/content/content-category')
        statusPage[0] === "primary_content" && setStatusPage(["content_category", 'edit']);

    }
    const Next = () => {
        var listTag = []
        if (selectedOption.length !== 0) {
            for (var i = 0; i < selectedOption.length; i++) {
                listTag.push(selectedOption[i].value)
            }
        }
        var statusValid = validateForm()
        if (statusValid) {
            var date_time_event = ''
            var date_time_create = ''
            if (typeof formData.dateEvent === "object") {
                date_time_event = formData.dateEvent.getFullYear() + '-' + formData.dateEvent.getMonth() + '-' + formData.dateEvent.getDay() + ' ' + formData.timeEvent
            } else {
                date_time_event = formData.dateEvent + ' ' + formData.timeEvent
            }
            if (typeof formData.dateCreate === "object") {
                date_time_create = formData.dateCreate.getFullYear() + '-' + formData.dateCreate.getMonth() + '-' + formData.dateCreate.getDay() + ' ' + formData.timeCreate
            } else {
                date_time_create = formData.dateCreate + ' ' + formData.timeCreate
            }
            var dataForm = new FormData();
            dataForm.append('occurrenceAt', date_time_event);
            dataForm.append('publishAt', date_time_create);
            listTag.forEach(item => {
                dataForm.append('tags', item);
            });
            if (typeof formData.teaser !== 'string' && formData.teaser.length !== 0)
                dataForm.append('coverImage', formData.teaser);

            dataForm.append('contentId', idData);
            dataForm.append('summary', formData.summery === null ? '':formData.summery);
            var url
            if (statusPage[1] === 'edit') {
                url = `${ApiContentnative}api/v1/content/admin/baseContent/?contentId=${idData}`
            } else {
                url = `${ApiContentnative}api/v1/content/admin/baseContent/`
            }
            var config = {
                method: 'put',
                url: url,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: dataForm
            };
            setLoaderStatus(false)
            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        toast.success("محتوای اولیه با موفقیت ایجاد شد")
                        setData(res.data.data.id)
                        setStatusPage(["additional_content", 'add'])
                        setLoaderStatus(true)
                        navigate('/admin/content/content-management')
                    } else if (res.data.code === 402) {
                        navigate('/Login')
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
        const {dateEvent, dateCreate, summery, tag} = formData;
        setValidationMessages([]);
        let messages = {
            'dateEvent': "",
            'dateCreate': "",
            'summery': "",
            'label': "",
            'timeEvent': "",
            'timeCreate': ""
        };
        if (selectedOption.length === 0) {
            messages["tag"] = "برچسب الزامی است";
        }
        setValidationMessages(messages);
        if (selectedOption.length !== 0) {
            return true
        } else {
            toast.error("فیلد های الزامی را پر کنید")
            return false
        }
    }

    const sedDateTime = (dateTime, type) => {
        if (type === "dateCreate") {
            var dateTimeCreate = dateTime.toString().split(" ")
            var convertDateTime2 = `${dateTimeCreate[3]}-${moon[dateTimeCreate[1]]}-${dateTimeCreate[2]}`
            setFormData({...formData, 'dateCreate': convertDateTime2});
        } else if (type === 'dateEvent') {
            var dateTimeEvent = dateTime.toString().split(" ")
            var convertDateTime = `${dateTimeEvent[3]}-${moon[dateTimeEvent[1]]}-${dateTimeEvent[2]} `
            setFormData({...formData, 'dateEvent': convertDateTime});
        } else if (type === 'timeEvent') {
            var dateTimeEvent = `${dateTime["hour"]}:${dateTime["minute"]}`
            setFormData({...formData, 'timeEvent': dateTimeEvent});
        } else if (type === 'timeCreate') {
            var dateTimeCreate = `${dateTime["hour"]}:${dateTime["minute"]}`
            setFormData({...formData, 'timeCreate': dateTimeCreate});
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
                            <div className={"page__first_content d-flex align-items-end flex-column mt-4"}>
                                <form className={"w-100"} style={{display: 'flex', flexDirection: 'column'}}>
                                    <div className={"row"}>
                                        <div
                                            className={`col-md-6 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.dateEvent ? "error_border" : ""}`}>
                                            <div className={"part__time_event-create required"}>
                                                <label>زمان رخداد</label>
                                                {
                                                    formData.dateEvent !== '' &&
                                                    <DatePicker inputAttributes={{placeholder: "تاریخ"}}
                                                                className={"Class__timeEvent"}
                                                                inputClass={"dateEvent"} locale={"fa"}
                                                                defaultValue={formData.dateEvent}
                                                                onChange={(day) => sedDateTime(day.value, 'dateEvent')}/>
                                                }
                                                {
                                                    formData.dateEvent === '' &&
                                                    <DatePicker inputAttributes={{placeholder: "تاریخ"}}
                                                                className={"Class__timeEvent"}
                                                                inputClass={"dateEvent"} locale={"fa"}
                                                                defaultValue={undefined}
                                                                onChange={(day) => sedDateTime(day.value, 'dateEvent')}/>
                                                }
                                            </div>
                                            <p className={"error_message"}>{validationMessages.dateEvent ? validationMessages.dateEvent : ""}</p>
                                        </div>

                                        <div
                                            className={`col-md-6 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.dateCreate ? "error_border" : ""}`}>
                                            <div className={"part__time_event-create required"}>
                                                <label>زمان انشار</label>
                                                {console.log(formData.dateCreate !== '')}
                                                {
                                                    formData.dateCreate !== '' &&

                                                    <DatePicker
                                                        className={"Class__timeCreate"}
                                                        defaultValue={formData.dateCreate}
                                                        inputClass={"dateCreate"} placeholder={"fa"}
                                                        onChange={(day) => sedDateTime(day.value, 'dateCreate')}
                                                    />
                                                }

                                                {
                                                    formData.dateCreate === '' &&
                                                    <DatePicker
                                                        className={"Class__timeCreate"}
                                                        defaultValue={undefined}
                                                        inputClass={"dateCreate"} placeholder={"fa"}
                                                        onChange={(day) => sedDateTime(day.value, 'dateCreate')}
                                                    />
                                                }
                                            </div>
                                            <p className={"error_message"}>{validationMessages.dateCreate ? validationMessages.dateCreate : ""}</p>
                                        </div>
                                        <div
                                            className={`col-md-6 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.timeEvent ? "error_border" : ""}`}>
                                            <div className={"part__time_event-create required"}>
                                                <label>ساعت رخداد</label>
                                                <TimePicker placeHolder={'انتخاب کنید'} pickerDefaultValue={'00:00'}
                                                            cancelButtonText={'بستن'} name={'timeEvent'}
                                                            saveButtonText={'ذخیره'}
                                                            onChange={(e) => onChange(e, 'timeEvent')}
                                                            value={formData.timeEvent === '' ? '00:00' : formData.timeEvent}
                                                            use12Hours={false}/>
                                            </div>
                                            <p className={"error_message"}>{validationMessages.timeEvent ? validationMessages.timeEvent : ""}</p>
                                        </div>

                                        <div
                                            className={`col-md-6 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.timeCreate ? "error_border" : ""}`}>
                                            <div className={"part__time_event-create required"}>
                                                <label>ساعت انشار</label>
                                                <TimePicker placeHolder={'انتخاب کنید'} pickerDefaultValue={'00:00'}
                                                            cancelButtonText={'بستن'} name={'timeCreate'}
                                                            saveButtonText={'ذخیره'}
                                                            onChange={(e) => onChange(e, 'timeCreate')}
                                                            value={formData.timeCreate === '' ? '00:00' : formData.timeCreate}
                                                            use12Hours={false}/>
                                            </div>
                                            <p className={"error_message"}>{validationMessages.timeCreate ? validationMessages.timeCreate : ""}</p>
                                        </div>
                                        <div
                                            className={`col-md-12 col-lg-12 col-sm-12 col-lx-12 ${validationMessages.tag ? "error_border" : ""}`}>
                                            <div className={"part__select_tag"}>
                                                <label>برچسب</label>
                                                <Creatable
                                                    isMulti
                                                    options={options}
                                                    value={selectedOption}
                                                    onChange={(opt) => setSelectedOption(opt)}
                                                />
                                            </div>
                                            <p className={"error_message"}>{validationMessages.tag ? validationMessages.tag : ""}</p>
                                        </div>

                                        <div className={"col-md-12 col-lg-6 col-sm-12 col-lx-6 mt-4"}>
                                            <div
                                                className={"wrapper__upload d-flex align-items-center  justify-content-between"}>
                                                <div className={"part__upload_image d-flex flex-column"}>
                                                    <label htmlFor={"upload"}> تصویر کاور</label>
                                                    <input accept="image/*," id="upload" name={"teaser"} type="file"
                                                           onChange={(e) => handleChange(e)}
                                                    />
                                                </div>
                                                {
                                                    formData.teaser !== null &&
                                                    formData.teaser.length !== 0 &&
                                                    <div className={"part__show_image"} style={{
                                                        backgroundImage: `url(${typeof formData.teaser === "string" ? formData.teaser : URL.createObjectURL(formData.teaser)})`,
                                                        'backgroundSize': 'contain',
                                                        'backgroundRepeat': 'no-repeat',
                                                        'backgroundPosition': 'center bottom',
                                                    }}>
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                        <div
                                            className={`col-md-12 col-lg-6 col-sm-12 col-lx-6  mt-4 ${validationMessages.summery ? "error_border" : ""}`}>
                                            <MDBTextArea
                                                onChange={(e) => handleChange(e)}
                                                name={"summery"} value={formData.summery || ''}
                                                label='خلاصه'
                                                id='label' rows={4}/>
                                            <p className={"error_message"}>{validationMessages.summery ? validationMessages.summery : ""}</p>
                                        </div>
                                    </div>
                                </form>
                                <div className={"wrapper__footer-content d-flex flex-row-reverse mt-auto"}>
                                    <MDBBtn className={'me-1 btn__next'} onClick={() => Next()}>
                                        <span>گام بعدی</span>
                                    </MDBBtn>
                                    <MDBBtn className={'mx-2 ml-2  btn__back'} color='tertiary' rippleColor='light'
                                            onClick={() => Previous()}>
                                        <span>قبل</span>
                                    </MDBBtn>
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
        ;
}

export default FirstContent;
