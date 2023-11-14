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
import { useCountState } from "../../../providers/CountProvider";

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
  // console.log(itemLiset[1])
  return (
    <>
      <MDBModal staticBackdrop tabIndex="-1" show={toggleModalContent}>
        <MDBModalDialog scrollable>
          <MDBModalContent>
            <MDBModalHeader className="d-flex justify-content-between">
              <MDBModalTitle>
                <div>
                  {itemLiset[0] === "add-project" && (
                    <span className="text-white">افزودن گروه پروژه</span>
                  )}
                  {/* {itemLiset[0] === "show-project" && (
                    <span className="text-white"> نمایش پروژه ها </span>
                  )}
                  {itemLiset[0] === "show-Financial" && (
                    <span className="text-white"> مدیریت مالی </span>
                  )} */}
                  {itemLiset[0] === "show" && (
                    <span className="text-white"> مشاهده </span>
                  )}
                </div>
              </MDBModalTitle>
              <MDBModalTitle>
                <div>
                  <MDBBtn
                    className="bg-black border border-white"
                    onClick={() => setToggleModalContent(!toggleModalContent)}
                  >
                    X
                  </MDBBtn>
                </div>
              </MDBModalTitle>
            </MDBModalHeader>
            <MDBModalBody className={"p-2"}>
              {itemLiset[0] === "add-project" && (
                <div className="pt-3">
                  <MDBInput
                    className="p-3"
                    // onChange={(e) => setMobileInput(e.target.value)}
                    // value={mobileInput}
                    label="نام"
                    id="name"
                    type="text"
                  />
                  <MDBInput
                    className="my-3 p-3"
                    // onChange={(e) => setMobileInput(e.target.value)}
                    // value={mobileInput}
                    label="شماره تماس مشتری"
                    id="mobile"
                    type="tel"
                    maxLength={11}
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
              {/* {itemLiset[0] === "show-project" && <>  </>}
              {itemLiset[0] === "show-Financial" && <>مدیریت مالی </>} */}
              {itemLiset[0] === "show" && (
                <>
                  <div className="pt-3">
                    <MDBInput
                      className="p-3"
                      // onChange={(e) => setMobileInput(e.target.value)}
                      value={itemLiset[1].name}
                      label="نام"
                      id="name"
                      type="text"
                    />
                    <MDBInput
                      className="my-3 p-3"
                      // onChange={(e) => setMobileInput(e.target.value)}
                      // value={mobileInput}
                      label="نام مشتری"
                      id="mobile"
                      type="tel"
                      maxLength={11}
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
                </>
              )}
            </MDBModalBody>
            <MDBModalFooter className="d-flex justify-content-around">
              <>
                {itemLiset[0] === "add-project" && (
                  <MDBBtn className="bg-info">ثبت</MDBBtn>
                )}
                {/* {itemLiset[0] === "show-project" && (
                  <MDBBtn className="bg-info">ثبت</MDBBtn>
                )}
                {itemLiset[0] === "show-Financial" && (
                  <MDBBtn className="bg-info">ثبت</MDBBtn>
                )} */}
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
