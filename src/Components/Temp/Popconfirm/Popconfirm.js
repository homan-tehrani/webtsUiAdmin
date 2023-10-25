import React, {useState} from 'react';

const Popconfirm = () => {
    const [showPopconfirm, setShowPopconfirm] = useState(false);
    return (
        <div className={`form__filter ${showPopconfirm === true ? "show_popconfirm" : ""}`}>
            <div className={"wrapper__form-filter"}>
                <select
                    onChange={(e) => setSelectFilter(e.target.value)}
                    id={"select__filter"}
                    className="form-select"
                    aria-label="Default select example"
                    value={"DEFAULT"}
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
                <div className={"title__filter"}>
                    <MDBInput
                        onChange={(e) => setTitleFilter(e.target.value)}
                        label="عنوان جستجو"
                        id="form1"
                        type="text"
                    />
                </div>
                <div className={"d-flex"}>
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
    );
};

export default Popconfirm;