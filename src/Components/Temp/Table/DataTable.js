import React, {useState, useEffect} from "react";
import ButtomAddRole from "../../UserManagment/Role/AddRole/ButtomAddRole";
import Table from "./Table";
import {useCountState} from "../../../providers/CountProvider";
import {
    MDBBtn,
    MDBInput,
} from "mdb-react-ui-kit";


const DataTable = (props) => {
    let PageSize = 8;
    const {stateCurrentPage} = useCountState();
    const [currentPage, setCurrentPage] = stateCurrentPage
    const [tags, setTags] = useState([]);
    const [titleFilter, setTitleFilter] = useState("");
    const [selectFilter, setSelectFilter] = useState("DEFAULT");
    const [itemFilter, setItemFilter] = useState([]);
    const [dataFilter, setDataFilter] = useState([]);
    const [showPopconfirm, setShowPopconfirm] = useState(false);
    const [currentTableData, SetCurrentTableData] = useState([]);

    function StartFilter(e) {
        setShowPopconfirm(!showPopconfirm);
        if (titleFilter) {
            if (itemFilter.length !== 0) {
                var statusValid = true;
                for (var r = 0; r < itemFilter.length; r++) {
                    if (
                        itemFilter[r].title === titleFilter.trim() &&
                        itemFilter[r].itemTitle === selectFilter.trim()
                    ) {
                        statusValid = false;
                        break;
                    } else if (itemFilter[r].title === titleFilter.trim()) {
                        statusValid = false;
                        break;
                    }
                }
                if (statusValid) {
                    setTags([...tags, titleFilter]);
                    e.target.value = "";
                    setItemFilter([
                        ...itemFilter,
                        {title: titleFilter, itemTitle: selectFilter},
                    ]);
                }
            } else {
                setTags([...tags, titleFilter]);
                e.target.value = "";
                setItemFilter([
                    ...itemFilter,
                    {title: titleFilter, itemTitle: selectFilter},
                ]);
            }
        }
        setTitleFilter("")
        setSelectFilter("DEFAULT")
    }

    function activeFilter() {
        let list = [];

        for (var i = 0; i < props.data.length; i++) {
            for (var d = 0; d < itemFilter.length; d++) {
                var iteData = itemFilter[d].itemTitle;
                if (props.data[i][iteData].trim() === itemFilter[d].title.trim()) {
                    list.push(props.data[i]);
                }
            }
        }
        if (list.length !== 0) {
            setCurrentPage(1)
            setDataFilter(list);
        }
    }

    useEffect(() => {
        activeFilter();
    }, [itemFilter]);

    function DataOperation() {

        const firstPageIndex = (currentPage - 1) * PageSize;
        const lastPageIndex = firstPageIndex + PageSize;
        if (dataFilter.length !== 0) {

            SetCurrentTableData(dataFilter.slice(firstPageIndex, lastPageIndex));
        } else {
            SetCurrentTableData(props.data.slice(firstPageIndex, lastPageIndex));
        }
    }

    useEffect(() => {
        DataOperation();
    }, [dataFilter, currentPage]);

    function fetchSomething() {
        return new Promise((resolve) => setTimeout(resolve, 100));
    }

    function removeTag(index) {
        setTags(tags.filter((el, i) => i !== index));
        setItemFilter(itemFilter.filter((el, i) => i !== index));
    }

    return (
        <>
            <div className="tags-input-container d-flex justify-content-between ">

                <div>
                    <div className={"wrapper__part-button"}>
                        <MDBBtn
                            className={"me-1"}
                            onClick={() => {
                                setShowPopconfirm(!showPopconfirm);
                            }}
                        >
                            اضافه کردن فیلتر
                        </MDBBtn>
                        <div className={"part__tags d-flex"}>
                            {tags.map((tag, index) => (
                                <div className="tag-item" key={index}>
                                  <span className="close" onClick={() => removeTag(index)}>
                                    &times;
                                  </span>
                                    <span className="text"> {tag} </span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className={`form__popconfirm ${showPopconfirm === true ? "show_popconfirm" : ""}`}>
                        <div className={"wrapper__form-popconfirm"}>
                            <select
                                onChange={(e) => setSelectFilter(e.target.value)}
                                id={"select__filter"}
                                className="form-select"
                                aria-label="Default select example"
                                value={selectFilter}
                            >
                                <option value={"DEFAULT"} disabled="disabled" selected>
                                    عنوان تیتر
                                </option>
                                {props.optionFilter.map((item, index) => (
                                    <option key={index} value={item[0]}>
                                        {item[1]}
                                    </option>
                                ))}
                            </select>
                            <div className={"title__popconfirm"}>
                                <MDBInput
                                    onChange={(e) => setTitleFilter(e.target.value)}
                                    value={titleFilter}
                                    label="عنوان جستجو"
                                    id="form1"
                                    type="text"
                                />
                            </div>
                            <div className={"d-flex part__btn-popconfirm"}>
                                <MDBBtn className="me-1 flex-fill" onClick={StartFilter}>
                                    فیلتر
                                </MDBBtn>
                                <MDBBtn
                                    className="me-1 flex-fill"
                                    color="secondary"
                                    onClick={() => {
                                        setShowPopconfirm(!showPopconfirm);
                                    }}
                                >
                                    حذف
                                </MDBBtn>
                            </div>
                        </div>
                    </div>
                </div>
                <ButtomAddRole/>

            </div>

            {
                currentTableData.length !== 0 &&
                <Table PageSize={PageSize} currentTableData={currentTableData}
                       header={props.header} items={props.items}
                       data={props.data}
                       buttonOperation={props.buttonOperation} currentPage={currentPage} dataFilter={dataFilter}/>
            }
        </>
    );
};
export default DataTable;
