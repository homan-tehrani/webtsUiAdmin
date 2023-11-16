import React, { useState } from "react";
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
  const { stateModalContent, stateItemLiset } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;

  return (
    <>
      <MDBModal staticBackdrop tabIndex="-1" show={toggleModalContent}>
        <MDBModalDialog>
          <MDBModalContent>
            <MDBModalHeader
              className={`${
                itemLiset[0] === "show" ? "bg-white" : "bg-primary"
              }`}
            >
              <MDBModalTitle
                className={`${itemLiset[0] === "show" && "text-secondary"}`}
              >
                {itemLiset[0] === "add-project"
                  ? "افزودن گروه پروژه"
                  : itemLiset[0] === "show"
                  ? "مشاهده پروژه"
                  : "ویرایش پروژه"}
              </MDBModalTitle>
              {itemLiset[0] === "show" && (
                <MDBBtn
                  color="warning"
                  className="mx-4"
                  size="sm"
                  onClick={() => setItemLiset(["edit-project", itemLiset[1]])}
                >
                  ویرایش
                </MDBBtn>
              )}
              <MDBBtn
                className={`btn-close ${
                  itemLiset[0] !== "show" && "btn-close-white"
                } `}
                color="none"
                onClick={() => setToggleModalContent(!toggleModalContent)}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody>
              {itemLiset[0] === "add-project" && (
                <div>
                  <MDBInput
                    // onChange={(e) => setMobileInput(e.target.value)}
                    // value={mobileInput}
                    label="نام"
                    id="name"
                    type="text"
                  />
                  <MDBInput
                    className="my-3"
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
                    id="description"
                    type="textarea"
                    rows={3}
                  />
                </div>
              )}
              {itemLiset[0] === "show" && (
                <>
                  <div className="pt-3">
                    <MDBInput
                      // onChange={(e) => setMobileInput(e.target.value)}
                      value={itemLiset[1].name ? itemLiset[1].name : ""}
                      label="نام"
                      id="name"
                      type="text"
                      disabled
                    />
                    <MDBInput
                      className="my-3"
                      // onChange={(e) => setMobileInput(e.target.value)}
                      value={itemLiset[1].phone ? itemLiset[1].phone : ""}
                      label="نام مشتری"
                      id="phone"
                      type="tel"
                      maxLength={11}
                      disabled
                    />
                    <MDBTextArea
                      // onChange={(e) => setMobileInput(e.target.value)}
                      value={
                        itemLiset[1].description ? itemLiset[1].description : ""
                      }
                      label="توضیحات"
                      id="description"
                      type="textarea"
                      rows={3}
                      disabled
                    />
                  </div>
                </>
              )}
              {itemLiset[0] === "edit-project" && (
                <>
                  <div className="pt-3">
                    <MDBInput
                      // onChange={(e) => setMobileInput(e.target.value)}
                      value={itemLiset[1].name ? itemLiset[1].name : ""}
                      label="نام"
                      id="name"
                      type="text"
                    />
                    <MDBInput
                      className="my-3"
                      // onChange={(e) => setMobileInput(e.target.value)}
                      value={itemLiset[1].phone ? itemLiset[1].phone : ""}
                      label="نام مشتری"
                      id="phone" ////////////???????????????
                      type="tel" /// ?????????????????
                      maxLength={11}
                    />
                    <MDBTextArea
                      // onChange={(e) => setMobileInput(e.target.value)}
                      value={
                        itemLiset[1].description ? itemLiset[1].description : ""
                      }
                      label="توضیحات"
                      id="description"
                      type="textarea"
                      rows={3}
                    />
                  </div>
                </>
              )}
            </MDBModalBody>
            <MDBModalFooter>
              {itemLiset[0] === "add-project" && <MDBBtn>ثبت</MDBBtn>}
              {itemLiset[0] === "show" && <MDBBtn disabled>ثبت</MDBBtn>}
              {itemLiset[0] === "edit-project" && <MDBBtn>ثبت</MDBBtn>}
              <MDBBtn
                color="secondary"
                onClick={() => setToggleModalContent(!toggleModalContent)}
                disabled={itemLiset[0] === "show" && true}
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
