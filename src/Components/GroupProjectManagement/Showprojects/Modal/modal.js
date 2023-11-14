import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
  MDBIcon,
  MDBInput,
  MDBTextArea,
} from "mdb-react-ui-kit";
import { useCountState } from "../../../../providers/CountProvider";
import { projectts } from "../../../Api/Api";
const Modal = (props) => {
  const token = localStorage.getItem("TOKEN");
  const {
    stateDataForm,
    stateModalContent,
    stateItemLiset,
    stateIdData,
    stateSingleDataContent,
  } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [sizeModal, setSizeModal] = useState("");
  const [updata, setUpdata] = useState({});

  useEffect(() => {
    if (itemLiset[0] === "show") {
      setUpdata(itemLiset[1]);
    }
  }, [itemLiset]);

  console.log(updata, "خخخخخخخخخخخخخخخخ");
  function handleChange(e) {
    let value = e.target.value;
    setUpdata({
      ...updata,
      [e.target.name]: value,
    });
  }
  console.log(updata, "u");

  // useEffect(() => {
  //   const token = localStorage.getItem('TOKEN')

  //   var config2 = {
  //     method: "put",
  //     url: `${projectts}v1/project/projectAdminApi/editProjectAdmin/?id=${updata.id}`,
  //     data : updata ,
  //     headers: {
  //       Authorization: `Bearer ${token}`,
  //     },
  //   };
  //   axios(config2)
  //     .then(function (res) {
  //       console.log("2", res.data);
  //       // setData(res.data.data);
  //     })
  //     .catch(function (error) {
  //       console.log(error);
  //     });
  // }, []);
  const sendData = () => {
    var config = {};
    const token = localStorage.getItem("TOKEN");
    if (itemLiset[0] === "show") {
      config = {
        method: "put",
        url: `${projectts}v1/project/projectAdminApi/editProjectAdmin/`,
        data: {
          name: updata.name,
          content_id: updata.contentId,
          status: updata.status,
          expireAt: updata.expireAt,
          tag_id: updata.id,
          startAt: updata.startAt,
          type: parseInt(updata.type),
          categoryType: parseInt(updata.categoryType),
          manageUser_id: updata.creatorUser_id,
          gitHubAddress: updata.gitHubAddress,
          logUrl: updata.logUrl,
          devUrl: updata.devUrl,
          proUrl: updata.proUrl,
          gitToken: updata.gitToken,
          id: updata.id,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
    }
    axios(config)
      .then(function (res) {
        // toast.success(res.data.message);
        console.log(res.data.data);
      })
      .catch(function (error) {
        console.log(error);
        // toast.error(error.response?.data?.message)
      });
  };
  console.log(updata, "hhhh");

  return (
    <>
      <MDBModal staticBackdrop tabIndex="-1" show={toggleModalContent}>
        <MDBModalDialog scrollable size="lg">
          <MDBModalContent>
            <MDBModalHeader className="d-flex justify-content-between">
              <MDBModalTitle>
                <div>
                  {itemLiset[0] === "add-project" && (
                    <span className="text-white">افزودن پروژه</span>
                  )}
                  {itemLiset[0] === "show" && (
                    <span className="text-white">مشاهده پروژه</span>
                  )}
                </div>
              </MDBModalTitle>
              <MDBModalTitle>
                <div className="d-flex">
                  {itemLiset[0] === "show" && (
                    <div className="mx-3 px-2 bg-warning rounded">
                      <span
                        className="text-black  "
                        style={{ fontSize: "13px" }}
                      >
                        ویرایش <i class="fas fa-pencil"></i>
                      </span>
                    </div>
                  )}
                  <div>
                    <MDBBtn
                      className="bg-black border border-white"
                      onClick={() => setToggleModalContent(!toggleModalContent)}
                    >
                      X
                    </MDBBtn>
                  </div>
                </div>
              </MDBModalTitle>
            </MDBModalHeader>
            <MDBModalBody className={"p-2"}>
              {itemLiset[0] === "add-project" && (
                <div className="pt-3">
                  {/*  ---------------     one     ---------------  */}
                  <div className="d-flex w-100">
                    <div className="w-100 me-1">
                      <MDBInput
                        className="p-3"
                        // onChange={(e) => setMobileInput(e.target.value)}
                        // value={mobileInput}
                        label="نام"
                        id="name"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        className="p-3"
                        // onChange={(e) => setMobileInput(e.target.value)}
                        // value={mobileInput}
                        label="شماره موبایل مدیر"
                        id="name"
                        type="tel"
                        maxLength={11}
                      />
                    </div>
                  </div>
                  {/*  ---------------     two     ---------------  */}
                  <div className="d-flex w-100 mt-3">
                    <div className="w-100 me-1">
                      <MDBInput
                        className="p-3"
                        // onChange={(e) => setMobileInput(e.target.value)}
                        // value={mobileInput}
                        label="توکن گیت"
                        id="name"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        className="p-3"
                        // onChange={(e) => setMobileInput(e.target.value)}
                        // value={mobileInput}
                        label="آدرس دیباگ"
                        id="name"
                        type="text"
                      />
                    </div>
                  </div>
                  {/*  ---------------     thre     ---------------  */}
                  <div className="d-flex w-100 mt-3">
                    <div className="w-100 me-1">
                      <MDBInput
                        className="p-3"
                        // onChange={(e) => setMobileInput(e.target.value)}
                        // value={mobileInput}
                        label="آدرس لاگ"
                        id="name"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        className="p-3"
                        // onChange={(e) => setMobileInput(e.target.value)}
                        // value={mobileInput}
                        label="آدرس محصول"
                        id="name"
                        type="text"
                      />
                    </div>
                  </div>

                  <div className="d-flex w-100 mt-3">
                    <div className="w-100 me-1">
                      <MDBInput
                        className="p-3"
                        // onChange={(e) => setMobileInput(e.target.value)}
                        // value={mobileInput}
                        label="آدرس لاگ"
                        id="name"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        className="p-3"
                        // onChange={(e) => setMobileInput(e.target.value)}
                        // value={mobileInput}
                        label="آدرس محصول"
                        id="name"
                        type="text"
                      />
                    </div>
                  </div>
                  {/*  ---------------     fore     ---------------  */}
                  <div className="d-flex w-100 my-3">
                    <select
                      // onChange={(e) => SelectFil(e)}
                      id={"select__filter"}
                      className="form-select me-1 p-3"
                      aria-label="Default select example"
                      // defaultValue={selectFilter}
                      // value={selectFilter}
                    >
                      <option value={"DEFAULT"} disabled="disabled">
                        نام گروه
                      </option>
                      <option value={"DEFAULT"}> گروه ۱</option>
                      <option value={"DEFAULT"}> گروه ۲</option>
                      <option value={"DEFAULT"}> گروه ۳</option>
                      {/* {props.optionFilter.map((item, index) => (
                          <option disabled={listKey[item[0]] && "disabled"} key={index} value={item[0]}>
                              {item[1]}
                          </option>
                      ))} */}
                    </select>
                    {/* <small className={"error_message"}>{messageError.selectFilter ? messageError.selectFilter : ''}</small> */}

                    <select
                      // onChange={(e) => SelectFil(e)}
                      id={"select__filter"}
                      className="form-select ms-1 p-3 "
                      aria-label="Default select example"
                      // defaultValue={selectFilter}
                      // value={selectFilter}
                    >
                      <option
                        className="p-2"
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        وضعیت
                      </option>
                      <option className="p-2" value={"DEFAULT"}>
                        {" "}
                        غیر فعال{" "}
                      </option>
                      <option className="p-2" value={"DEFAULT"}>
                        {" "}
                        رد شده{" "}
                      </option>
                      <option className="p-2" value={"DEFAULT"}>
                        {" "}
                        انجام شده{" "}
                      </option>
                      {/* {props.optionFilter.map((item, index) => (
                          <option className="p-2" disabled={listKey[item[0]] && "disabled"} key={index} value={item[0]}>
                              {item[1]}
                          </option>
                      ))} */}
                    </select>
                    {/* <small className={"error_message"}>{messageError.selectFilter ? messageError.selectFilter : ''}</small> */}
                  </div>

                  <MDBInput
                    className="p-3 mb-3"
                    // onChange={(e) => setMobileInput(e.target.value)}
                    // value={mobileInput}
                    label="آدرس گیت "
                    id="name"
                    type="text"
                  />

                  <MDBTextArea
                    // onChange={(e) => setMobileInput(e.target.value)}
                    // value={mobileInput}
                    label="توضیحات"
                    id="discription"
                    type="textarea"
                    rows={3}
                  />
                </div>
              )}
              {itemLiset[0] === "show" && (
                <div className="pt-3">
                  {/*  ---------------     one     ---------------  */}
                  <div className="d-flex w-100">
                    <div className="w-100 me-1">
                      <MDBInput
                        className="p-3"
                        onChange={(e) => handleChange(e)}
                        value={updata.name ? updata.name : ""}
                        label="نام"
                        name="name"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        className="p-3"
                        onChange={(e) => handleChange(e)}
                        // value={updata.number}
                        label="شماره موبایل مدیر"
                        name="tel"
                        type="tel"
                        maxLength={11}
                      />
                    </div>
                  </div>
                  {/*  ---------------     two     ---------------  */}
                  <div className="d-flex w-100 mt-3">
                    <div className="w-100 me-1">
                      <MDBInput
                        className="p-3"
                        onChange={(e) => handleChange(e)}
                        value={updata.gitToken ? updata.gitToken : ""}
                        label="توکن گیت"
                        name="gitToken"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        className="p-3"
                        onChange={(e) => handleChange(e)}
                        value={updata.devUrl ? updata.devUrl : ""}
                        label="آدرس دیباگ"
                        name="devUrl"
                        type="text"
                      />
                    </div>
                  </div>
                  {/*  ---------------     thre     ---------------  */}
                  <div className="d-flex w-100 mt-3">
                    <div className="w-100 me-1">
                      <MDBInput
                        className="p-3"
                        onChange={(e) => handleChange(e)}
                        value={updata.logUrl ? updata.logUrl : ""}
                        label="آدرس لاگ"
                        name="logUrl"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        className="p-3"
                        onChange={(e) => handleChange(e)}
                        value={updata.proUrl ? updata.proUrl : ""}
                        label="آدرس محصول"
                        name="proUrl"
                        type="text"
                      />
                    </div>
                  </div>
                  {/*  ---------------     fore     ---------------  */}
                  <div className="d-flex w-100 my-3">
                    <select
                      // onChange={(e) => SelectFil(e)}
                      id={"select__filter"}
                      className="form-select me-1 p-3"
                      aria-label="Default select example"
                      // defaultValue={selectFilter}
                      // value={selectFilter}
                    >
                      <option value={"DEFAULT"} disabled="disabled">
                        نام گروه
                      </option>
                      <option value={updata?.group?.name}>
                        {updata?.group?.name}
                      </option>
                      {/* {itemLiset[1].group.map((item, index) => (
                          <option disabled={listKey[item[0]] && "disabled"} key={index} value={item[0]}>
                              {item[1]}
                          </option>
                      ))} */}
                    </select>
                    <select
                      // onChange={(e) => SelectFil(e)}
                      id={"select__filter"}
                      className="form-select ms-1 p-3 "
                      aria-label="Default select example"
                      // defaultValue={selectFilter}
                      // value={selectFilter}
                    >
                      <option
                        className="p-2"
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        وضعیت
                      </option>
                      <option className="p-2" value={"DEFAULT"}>
                        {itemLiset[1].status === 1 ? "فعال" : " غیر فعال"}
                      </option>

                      {/* {props.optionFilter.map((item, index) => (
                          <option className="p-2" disabled={listKey[item[0]] && "disabled"} key={index} value={item[0]}>
                              {item[1]}
                          </option>
                      ))} */}
                    </select>
                  </div>

                  <div className="d-flex w-100 my-3">
                    <select
                      onChange={(e) => handleChange(e)}
                      id={"select__filter"}
                      className="form-select ms-1 p-3 "
                      aria-label="Default select example"
                      name="categoryType"
                      // defaultValue={selectFilter}
                      // value={selectFilter}
                    >
                      <option
                        className="p-2"
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                      نوع استک
                      </option>
                      <option
                        className="p-2"
                        value={1}
                        selected={itemLiset[1].categoryType == 1}
                      >
                        backend
                      </option>
                      <option
                        className="p-2"
                        value={2}
                        selected={itemLiset[1].categoryType == 2}
                      >
                        frontend
                      </option>
                      {/* {props.optionFilter.map((item, index) => (
                          <option className="p-2" disabled={listKey[item[0]] && "disabled"} key={index} value={item[0]}>
                              {item[1]}
                          </option>
                      ))} */}
                    </select>
                    <select
                      onChange={(e) => handleChange(e)}
                      id={"select__filter"}
                      className="form-select ms-1 p-3 "
                      aria-label="Default select example"
                      name="type"
                      // defaultValue={selectFilter}
                      // value={selectFilter}
                    >
                      <option
                        className="p-2"
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        نوع گروه
                      </option>
                      <option
                        className="p-2"
                        value={0}
                        selected={itemLiset[1].categoryType == 0}
                      >
                        django
                      </option>
                      <option
                        className="p-2"
                        value={1}
                        selected={itemLiset[1].categoryType == 1}
                      >
                        fast api
                      </option>
                      <option
                        className="p-2"
                        value={2}
                        selected={itemLiset[1].categoryType == 2}
                      >
                        laravel
                      </option>
                      <option
                        className="p-2"
                        value={3}
                        selected={itemLiset[1].categoryType == 3}
                      >
                        react
                      </option>
                      <option
                        className="p-2"
                        value={4}
                        selected={itemLiset[1].categoryType == 4}
                      >
                        flutter
                      </option>
                      {/* {props.optionFilter.map((item, index) => (
                          <option className="p-2" disabled={listKey[item[0]] && "disabled"} key={index} value={item[0]}>
                              {item[1]}
                          </option>
                      ))} */}
                    </select>
                  </div>

                  <MDBInput
                    className="p-3 mb-3"
                    onChange={(e) => handleChange(e)}
                    value={updata.gitHubAddress ? updata.gitHubAddress : ""}
                    label="آدرس گیت "
                    name="name"
                    type="text"
                  />
                  <MDBTextArea
                    onChange={(e) => handleChange(e)}
                    // value={mobileInput}
                    label="توضیحات"
                    name="discription"
                    type="textarea"
                    rows={3}
                  />
                </div>
              )}
            </MDBModalBody>
            <MDBModalFooter className="d-flex justify-content-around">
              <>
                {itemLiset[0] === "add-project" && (
                  <MDBBtn className="bg-info">ثبت</MDBBtn>
                )}
                {itemLiset[0] === "show" && (
                  <MDBBtn className="bg-info" onClick={sendData}>
                    ثبت
                  </MDBBtn>
                )}
              </>

              <MDBBtn
                className="bg-info"
                onClick={() => setToggleModalContent(!toggleModalContent)}
              >
                انصراف
              </MDBBtn>
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default Modal;
