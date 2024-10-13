import React, {useState, createContext, useContext} from "react";

const CountContext = createContext()

const CountProvider = ({children}) => {
    const [toggleModal, setToggleModal] = useState(false)
    const [toggleModalContent, setToggleModalContent] = useState(false)
    const [toggleModalTime, setToggleModalTime] = useState(false)
    const [toggleModalUser, setToggleModalUser] = useState(false)
    const [idOperation, setIdOperation] = useState(false)
    const [loaderStatus, setLoaderStatus] = useState(false)
    // const [currentPage, setCurrentPage] = useState(1);
    const [itemLiset, setItemLiset] = useState([]);
    const [itemLisetTime, setItemLisetTime] = useState([]);
    const [dataForm, setDataForm] = useState([]);
    const [data, setData] = useState([]);
    const [idData, setIdData] = useState([]);
    const [key, setKey] = useState();
    const [paramFilter, setParamFilter] = useState({});
    const [singleDataContent, setSingleDataContent] = useState([]);
    const [singleDataUser, setSingleDataUser] = useState([]);
    const [singleDataRole, setSingleDataRole] = useState([]);
    const [listRoles, setListRoles] = useState([]);
    const [dataEdit, setDataEdit] = useState([]);
    // const [callFunc, setCallFunc] = useState(false)
    const [disabled, setDisabled] = useState(true);
    // const [dataFirst, setDataFirst] = useState([]);
    const [dataListContent, setDataListContent] = useState([]);
    const [dataListComment, setDataListComment] = useState([]);
    const [dataListUser, setDataListUser] = useState([]);
    const [dataListRole, setDataListRole] = useState([]);
    const [dataListPortal, setDataListPortal] = useState([]);
    const [dataListSurvey, setDataListSurvey] = useState([]);
    const [dataListUserSurvey, setDataListUserSurvey] = useState([]);
    const [dataListQuestions, setDataListQuestions] = useState([]);
    const [dataListTeacher, setDataListTeacher] = useState([]);
    const [dataListTicket, setDataListTicket] = useState([]);
    const [dataListGroup, setDataListGroup] = useState([]);
    const [dataListAdvantage, setDataListAdvantage] = useState([]);
    const [dataListInvitations, setDataListInvitations] = useState([]);
    const [statusPage, setStatusPage] = useState(['content_category', 'add'])
    const [projectId,setProjectId] = useState("")
    const [dataupdate,setDataupdate] = useState(false)
    const [load,setLoad] = useState(false)
    return (
        <CountContext.Provider value={{
            stateLoad: [load, setLoad],
            stateModal: [toggleModal, setToggleModal],
            stateModalContent: [toggleModalContent, setToggleModalContent],
            stateModalTime: [toggleModalTime, setToggleModalTime],
            stateModalUser: [toggleModalUser, setToggleModalUser],
            stateOperation: [idOperation, setIdOperation],
            // stateCurrentPage: [currentPage, setCurrentPage],
            stateItemLiset: [itemLiset, setItemLiset],
            stateItemLisetTime: [itemLisetTime, setItemLisetTime],
            stateDataForm: [dataForm, setDataForm],
            stateData: [data, setData],
            stateDataEdit: [dataEdit, setDataEdit],
            stateIdData: [idData, setIdData],
            stateListRoles: [listRoles, setListRoles],
            stateKey: [key, setKey],
            stateParamFilter: [paramFilter, setParamFilter],
            // stateCallFunc: [callFunc,setCallFunc],
            stateSingleDataRole: [singleDataRole, setSingleDataRole],
            stateSingleDataUser: [singleDataUser, setSingleDataUser],
            stateSingleDataContent: [singleDataContent, setSingleDataContent],
            stateDisabled: [disabled, setDisabled],
            stateStatusPage: [statusPage, setStatusPage],
            statelLoaderStatus: [loaderStatus, setLoaderStatus],
            // statelDataCategory: [dataCategory, setDataCategory],
            // statelDataFirst: [dataFirst, setDataFirst]
            statelDataListContent: [dataListContent, setDataListContent],
            statelDataListComment: [dataListComment, setDataListComment],
            statelDataListUser: [dataListUser, setDataListUser],
            statelDataListRole: [dataListRole, setDataListRole],
            statelDataListPortal: [dataListPortal, setDataListPortal],
            statelDataListSurvey: [dataListSurvey, setDataListSurvey],
            statelDataListUserSurvey: [dataListUserSurvey, setDataListUserSurvey],
            statelDataListQuestions: [dataListQuestions, setDataListQuestions],
            statelDataListTeacher: [dataListTeacher, setDataListTeacher],
            statelDataListTicket: [dataListTicket, setDataListTicket],
            statelDataListGroup: [dataListGroup, setDataListGroup],
            statelDataListAdvantage: [dataListAdvantage, setDataListAdvantage],
            statelDataListInvitations: [dataListInvitations, setDataListInvitations],
            stateIdProject : [projectId,setProjectId],
            stateUpdate : [dataupdate,setDataupdate],
        }}>
            {children}
        </CountContext.Provider>
    )
}
const useCountState = () => {
    return useContext(CountContext)
}

export {useCountState}
export default CountProvider