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
import { BsUiChecksGrid } from "react-icons/bs";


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
        <Link to={"/admin/manage-skills"} className="rounded">
          <div className="d-flex align-items-center px-2 text-white">
            <BsUiChecksGrid />
            <span>مدیریت مهارت ها</span>
          </div>
        </Link>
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
