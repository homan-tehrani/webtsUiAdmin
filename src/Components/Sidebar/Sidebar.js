import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../../Assets/image/LogoSid.png";
import { useCountState } from "../../providers/CountProvider";
import {
  TbCoins,
  TbColumns3,
  TbUsersGroup,
  TbUserCode,
  TbUserCircle,
  TbArrowBarRight,
  TbHome,
} from "react-icons/tb";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { stateModal, stateOperation } = useCountState();
  const [toggleModal, setToggleModal] = stateModal;
  const [idOperation, setIdOperation] = stateOperation;
  const Exit = () => {
    setToggleModal(true);
    setIdOperation("exit");
  };
  var refreshToken = localStorage.getItem("refreshToken");

  useEffect(() => {
    if (!refreshToken) {
      navigate("/Login");
    }
  }, [location]);
  const RemoveParam = (text) => {
    let result = text.lastIndexOf("/");
    return text.slice(0, result);
  };
  return (
    <div
      className={
        "part__sidebar_items d-flex align-items-start flex-column px-2"
      }
    >
      <div className={"wrapper__logo_side mb-4 d-flex mx-auto mt-4"}>
        <img src={logo} alt="Logo" style={{ width: "150px" }} />
      </div>
      <ul className={"d-flex flex-column warpper__link_side w-100 pr-0"}>
        <Link to={"/"} className="rounded">
          <div className="d-flex align-items-center px-2 text-white">
            <TbHome />
            <span>صفحه اصلی</span>
          </div>
        </Link>
        <Link to={"/admin/financial-management"} className="rounded">
          <div className="d-flex align-items-center px-2 text-white">
            <TbCoins />
            <span>مدیریت مالی</span>
          </div>
        </Link>
        <Link to={"/admin/group-project-management"} className="rounded">
          <div className="d-flex align-items-center px-2 text-white">
            <TbColumns3 />
            <span>مدیریت گروه پروژه ها</span>
          </div>
        </Link>
        <Link to={"/admin/team-management"} className="rounded">
          <div className="d-flex align-items-center px-2 text-white">
            <TbUsersGroup />
            <span>مدیریت تیم ها</span>
          </div>
        </Link>
        <Link to={"/admin/flow-group-management"} className="rounded">
          <div className="d-flex align-items-center px-2 text-white">
            <TbUserCode />
            <span>مدیریت گروه جریانی</span>
          </div>
        </Link>
        {/* <Link to={"/admin/portal/portal-management"}>
          <div className=" d-flex  align-items-center px-2 text-white">
            <TbColumns3 />
            <span> مدیریت پورتال </span>
          </div>
        </Link> */}
        {/* <Link
          className={`p-2 
                        ${
                          location.pathname ===
                            "/admin/content/content-management" && "action"
                        } 
                        ${
                          location.pathname ===
                            "/admin/content/first-content" && "action"
                        } 
                        ${
                          location.pathname ===
                            "/admin/content/content-category" && "action"
                        } 
                        ${
                          location.pathname === "/admin/content/list-content" &&
                          "action"
                        }`}
          to={"/admin/content/list-content"}
        >
          <div className={" d-flex  align-items-center"}>
            <img className={`icon__link_sid `} src={check} alt="" />
            <span>مدیریت محتوا</span>
          </div>
        </Link> */}
        {/* <Link
          className={`p-2 ${
            location.pathname === "/admin/user/user-management" && "action"
          }`}
          to={"/admin/user/user-management"}
        >
          <div className={" d-flex  align-items-center"}>
            <img className={"icon__link_sid"} src={userEdit} alt="" />
            <span>مدیریت کاربران</span>
          </div>
        </Link> */}
        {/* <Link
          className={`p-2 ${
            location.pathname === "/admin/user/role" && "action"
          }`}
          to={"/admin/user/role"}
        >
          <div className={" d-flex  align-items-center"}>
            <img className={"icon__link_sid"} src={check} alt="" />
            <span> مدیریت نقش</span>
          </div>
        </Link> */}
        {/* <Link
          className={`p-2 ${
            location.pathname === "/admin/portal/portal-management" && "action"
          }`}
          to={"/admin/portal/portal-management"}
        >
          <div className={" d-flex  align-items-center"}>
            <img className={"icon__link_sid"} src={check} alt="" />
            <span>مدیریت پورتال</span>
          </div>
        </Link> */}
        {/* <Link
          className={`p-2 
                    ${location.pathname === "/admin/survey" && "action"}
                    ${
                      RemoveParam(location.pathname) ===
                        "/admin/survey/manage-questions" && "action"
                    }
                    ${
                      RemoveParam(location.pathname) ===
                        "/admin/survey/manage-User" && "action"
                    }`}
          to={"/admin/survey"}
        >
          <div className={"d-flex align-items-center"}>
            <img
              className={"icon__link_sid"}
              src={check}
              alt="مدیریت نظرسنجی ها"
            />
            <span>مدیریت نظرسنجی ها</span>
          </div>
        </Link> */}
        {/* <Link
          className={`p-2 
                        ${location.pathname === "/admin/professor" && "action"}
                        ${
                          RemoveParam(location.pathname) ===
                            "/admin/professor/invitations-managment" && "action"
                        }`}
          to={"/admin/professor"}
        >
          <div className={" d-flex  align-items-center"}>
            <img className={"icon__link_sid"} src={check} alt="" />
            <span>مدیریت اساتید</span>
          </div>
        </Link> */}
        {/* <Link
          className={`p-2
                      ${location.pathname === "/admin/group" && "action"}
                      ${
                        RemoveParam(location.pathname) ===
                          "/admin/group/ticket" && "action"
                      }
                      ${
                        RemoveParam(location.pathname) ===
                          "/admin/group/ticket/chat" && "action"
                      }`}
          to={"/admin/group"}
        >
          <div className={" d-flex  align-items-center"}>
            <img className={"icon__link_sid"} src={check} alt="" />
            <span>مدیریت تیکتینگ</span>
          </div>
        </Link> */}
        {/* <Link
          className={`p-2
                      ${
                        location.pathname === "/admin/advertising" && "action"
                      }`}
          to={"/admin/advertising"}
        >
          <div className={" d-flex  align-items-center"}>
            <img className={"icon__link_sid"} src={check} alt="" />
            <span>مدیریت تبلیغات</span>
          </div>
        </Link>
        <div className="p-2 disabled" to={"/admin/portal/portal-management"}>
          <div className={" d-flex  align-items-center"}>
            <img className={"icon__link_sid"} src={check} alt="" />
            <span>مدیریت امتیازات</span>
          </div>
        </div>
        <div className="p-2 disabled" to={"/admin/portal/portal-management"}>
          <div className={" d-flex  align-items-center"}>
            <img className={"icon__link_sid"} src={seting} alt="" />
            <span>تنظیمات</span>
          </div>
        </div> */}
      </ul>
      <ul
        className={"d-flex flex-column warpper__link_side mt-auto w-100 pr-0"}
      >
        <Link
          className={`p-2 rounded  ${
            location.pathname === "/user/profile" && "action"
          }`}
          to={"/user/profile"}
        >
          <div className={" d-flex align-items-center text-white"}>
            <TbUserCircle />
            <span>پروفایل</span>
          </div>
        </Link>
        <Link className="p-2 mt-1 bg-danger rounded" to={"#"}>
          <div
            onClick={() => Exit()}
            className={" d-flex  align-items-center cursor-pointer text-white"}
          >
            <TbArrowBarRight />
            <span>خروج</span>
          </div>
        </Link>
      </ul>
    </div>
  );
};

export default Sidebar;
