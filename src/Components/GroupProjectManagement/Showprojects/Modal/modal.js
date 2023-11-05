import React, { useEffect, useState } from "react";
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

const Modal = () => {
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
                        ویرایش  <i class="fas fa-pencil"></i>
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
                      <option className="p-2" value={"DEFAULT"} disabled="disabled">
                        وضعیت
                      </option>
                      <option className="p-2" value={"DEFAULT"}> غیر فعال   </option>
                      <option className="p-2" value={"DEFAULT"}> رد شده     </option>
                      <option className="p-2" value={"DEFAULT"}> انجام شده  </option>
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
                      <option className="p-2" value={"DEFAULT"} disabled="disabled">
                        وضعیت
                      </option>
                      <option className="p-2" value={"DEFAULT"}> غیر فعال   </option>
                      <option className="p-2" value={"DEFAULT"}> رد شده     </option>
                      <option className="p-2" value={"DEFAULT"}> انجام شده  </option>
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
            </MDBModalBody>
            <MDBModalFooter className="d-flex justify-content-around">
              <>
                {itemLiset[0] === "add-project" && (
                  <MDBBtn className="bg-info">ثبت</MDBBtn>
                )}
                {itemLiset[0] === "show" && (
                  <MDBBtn className="bg-info">ثبت</MDBBtn>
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
