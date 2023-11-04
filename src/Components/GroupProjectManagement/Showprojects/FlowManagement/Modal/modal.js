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
import { useCountState } from "../../../../../providers/CountProvider";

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
        <MDBModalDialog scrollable size="md">
          <MDBModalContent>
            <MDBModalHeader className="d-flex justify-content-between">
              <MDBModalTitle>
                <div>
                  {itemLiset[0] === "Team-assignment" && (
                    <span className="text-white">اختصاص تیم </span>
                  )}
                  {itemLiset[0] === "add-flow" && (
                    <span className="text-white"> افزودن جریان </span>
                  )}
                  {itemLiset[0] === "show" && (
                    <span className="text-white">مشاهده جریان</span>
                  )}
                </div>
              </MDBModalTitle>
              <MDBModalTitle>
                <div className="d-flex">
                  {itemLiset[0] === "show" && (
                    <div className="mx-3 px-2 bg-warning rounded">
                      <span
                        className="text-white "
                        style={{ fontSize: "13px" }}
                      >
                        ویرایش ++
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
              {itemLiset[0] === "Team-assignment" && (
                <div className="pt-3">
                  <MDBInput
                    className="p-3 mb-3"
                    // onChange={(e) => setMobileInput(e.target.value)}
                    // value={mobileInput}
                    label="نام تیم"
                    id="name"
                    type="text"
                  />
                  <MDBInput
                    className="p-3 mb-3"
                    // onChange={(e) => setMobileInput(e.target.value)}
                    // value={mobileInput}
                    label="وزن"
                    id="name"
                    type="number"
                  />
                </div>
              )}
              {itemLiset[0] === "add-flow" && (
                <div className="pt-3">
                  <MDBInput
                    className="p-3 mb-3"
                    // onChange={(e) => setMobileInput(e.target.value)}
                    // value={mobileInput}
                    label="جریان"
                    id="name"
                    type="text"
                  />
                  <MDBInput
                    className="p-3 mb-3"
                    // onChange={(e) => setMobileInput(e.target.value)}
                    // value={mobileInput}
                    label="وزن"
                    id="name"
                    type="number"
                  />
                </div>
              )}
              {itemLiset[0] === "show" && (
                <div className="pt-3">
                  <MDBInput
                    className="p-3 mb-3"
                    // onChange={(e) => setMobileInput(e.target.value)}
                    // value={mobileInput}
                    label="جریان"
                    id="name"
                    type="text"
                  />
                  <MDBInput
                    className="p-3 mb-3"
                    // onChange={(e) => setMobileInput(e.target.value)}
                    // value={mobileInput}
                    label="وزن"
                    id="name"
                    type="number"
                  />
                </div>
              )}
              {itemLiset[0] === "delete" && (
                <div className=" m-4">
                  <span>آیا از حذف کردن درخواست مطمعن هستید ؟</span>
                </div>
              )}
            </MDBModalBody>
            <MDBModalFooter className="d-flex justify-content-around">
              <>
                {itemLiset[0] === "Team-assignment" && (
                  <MDBBtn className="bg-info">ثبت</MDBBtn>
                )}
                {itemLiset[0] === "show" && (
                  <MDBBtn className="bg-info">ثبت</MDBBtn>
                )}
                {itemLiset[0] === "add-flow" && (
                  <MDBBtn className="bg-info">ثبت</MDBBtn>
                )}
                {itemLiset[0] === "delete" && (
                  <MDBBtn className="bg-danger">بله حذف کن </MDBBtn>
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
