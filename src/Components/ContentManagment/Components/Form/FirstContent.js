import React from 'react';
import {useState, useEffect} from 'react';
import {useCountState} from "../../../../providers/CountProvider";
import {MDBBtn, MDBInput, MDBTextArea} from "mdb-react-ui-kit";
import axios from "axios";
import {ApiContentnative} from "../../../Api/Api";
import {toast} from "react-toastify";
import Select from 'react-select';
import Creatable from 'react-select/creatable';
import jalaali from 'jalaali-js';
import {DatePicker} from "zaman";
import {useNavigate} from "react-router-dom"
import {Calendar} from "@kasraghoreyshi/calendar";
import "@kasraghoreyshi/calendar/styles.css";
import {TimePicker} from 'react-ios-time-picker';

const FirstContent = (props) => {
    const navigate = useNavigate()
    const token = localStorage.getItem('TOKEN')
    const [validationMessages, setValidationMessages] = useState([]);
    const {stateStatusPage, stateData, statelLoaderStatus, stateDataEdit, statelDataFirst} = useCountState()
    const [data, setData] = stateData
    const [dataEdit, setDataEdit] = stateDataEdit
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [statusPage, setStatusPage] = stateStatusPage;
    const [dataFirst, setDataFirst] = statelDataFirst;
    const [selectedOption, setSelectedOption] = useState([]);
    const [dateEvent, setDateEvent] = useState('')
    const [dateCreate, setDateCreate] = useState('')
    const [statusEdit, setStatusEdit] = useState(false)
    const [values, setValues] = useState('')
    const [options, setOptions] = useState([])
    const [formData, setFormData] = useState({
        'dateEvent': "",
        'dateCreate': '',
        'timeEvent': '00:00',
        'timeCreate': '00:00',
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
            console.log(dataEdit)
        }
    }, [statusPage])
    useEffect(() => {
        var option = [];
        for (var i = 0; i < props.tag.length; i++) {
            option.push({value: props.tag[i].name, label: props.tag[i].name})
        }
        setOptions(option)
    }, [props])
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
        statusPage[0] === "primary_content" && setStatusPage(["content_category", 'add']);
        statusPage[0] === "additional_content" && setStatusPage(["primary_content", 'add'])
    }
    const Next = () => {
        var listTag = []
        if (selectedOption.length !== 0) {
            for (var i = 0; i < selectedOption.length; i++) {
                listTag.push(selectedOption[i].value)
            }
        }
        statusPage[0] === "content_category" && setStatusPage(["primary_content", 'add']);
        if (statusPage[0] === "primary_content") {
            var statusValid = validateForm()
            if (statusValid) {
                var date_time_event = ''
                var date_time_create = ''
                date_time_event = formData.dateEvent + ' ' + formData.timeEvent

                date_time_create = formData.dateCreate + ' ' + formData.timeCreate

                var dataForm = new FormData();
                dataForm.append('occurrenceAt', date_time_event);
                dataForm.append('publishAt', date_time_create);
                listTag.forEach(item => {
                    dataForm.append('tags', item);
                });
                dataForm.append('coverImage', formData.teaser);
                dataForm.append('contentId', data);
                dataForm.append('summary', formData.summery);
                var config = {
                    method: 'put',
                    url: `${ApiContentnative}api/v1/content/admin/baseContent/`,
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
    }
    const validateForm = () => {
        const {dateEvent, dateCreate} = formData;
        setValidationMessages([]);
        let messages = {
            'dateEvent': "",
            'dateCreate': "",
            'summery': "",
            'label': "",
            'timeEvent': "",
            'timeCreate': ""
        };
        if (!dateEvent) {
            messages["dateEvent"] = "تاریخ رخداد الزامی است";
        }
        if (!dateCreate) {
            messages["dateCreate"] = "تاریخ انتشار الزامی است";
        }
        setValidationMessages(messages);
        if (dateEvent && dateCreate) {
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
        <div className={"page__first_content d-flex align-items-end flex-column mt-4"}>
            <form className={"w-100"} style={{display: 'flex', flexDirection: 'column'}}>
                <div className={"row"}>
                    <div
                        className={`col-md-6 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.dateEvent ? "error_input" : ""}`}>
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
                                            defaultValue={new Date()}
                                            onChange={(day) => sedDateTime(day.value, 'dateEvent')}/>
                            }
                        </div>
                        <p className={"error_message"}>{validationMessages.dateEvent ? validationMessages.dateEvent : ""}</p>
                    </div>

                    <div
                        className={`col-md-6 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.dateCreate ? "error_input" : ""}`}>
                        <div className={"part__time_event-create required"}>
                            <label>زمان انشار</label>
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
                                    defaultValue={new Date()}
                                    inputClass={"dateCreate"} placeholder={"fa"}
                                    onChange={(day) => sedDateTime(day.value, 'dateCreate')}
                                />
                            }
                        </div>
                        <p className={"error_message"}>{validationMessages.dateCreate ? validationMessages.dateCreate : ""}</p>
                    </div>
                    {
                        formData.timeEvent !== '' &&

                        <div
                            className={`col-md-6 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.timeEvent ? "error_input" : ""}`}>
                            <div className={"part__time_event-create required"}>
                                <label>ساعت رخداد</label>
                                <TimePicker placeHolder={'انتخاب کنید'} pickerDefaultValue={'00:00'}
                                            cancelButtonText={'بستن'} name={'timeEvent'} saveButtonText={'ذخیره'}
                                            onChange={(e) => onChange(e, 'timeEvent')} value={formData.timeEvent}
                                            use12Hours={false}/>
                            </div>
                            <p className={"error_message"}>{validationMessages.timeEvent ? validationMessages.timeEvent : ""}</p>
                        </div>
                    }
                    <div
                        className={`col-md-6 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.timeCreate ? "error_input" : ""}`}>
                        <div className={"part__time_event-create required"}>
                            <label>ساعت انشار</label>
                            <TimePicker placeHolder={'انتخاب کنید'} pickerDefaultValue={'00:00'}
                                        cancelButtonText={'بستن'} name={'timeCreate'} saveButtonText={'ذخیره'}
                                        onChange={(e) => onChange(e, 'timeCreate')} value={formData.timeCreate}
                                        use12Hours={false}/>
                        </div>
                        <p className={"error_message"}>{validationMessages.timeCreate ? validationMessages.timeCreate : ""}</p>
                    </div>
                    <div className={"col-md-12 col-lg-12 col-sm-12 col-lx-12"}>
                        <div className={"part__select_tag"}>
                            <label>برچسب</label>
                            <Creatable
                                isMulti
                                options={options}
                                value={selectedOption}
                                onChange={(opt) => setSelectedOption(opt)}
                            />
                        </div>
                    </div>

                    <div className={"col-md-12 col-lg-6 col-sm-12 col-lx-6 mt-4"}>
                        <div className={"wrapper__upload d-flex align-items-center  justify-content-between"}>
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
                    <div className={"col-md-12 col-lg-6 col-sm-12 col-lx-6  mt-4"}>
                        <MDBTextArea
                            onChange={(e) => handleChange(e)}
                            name={"summery"} value={formData.summery || ''}
                            label='خلاصه'
                            id='label' rows={4}/>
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
        </div>);
}

export default FirstContent;
