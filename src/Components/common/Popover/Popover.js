import React, { useState, useRef, useEffect } from "react";

const Popover = ({
  children,
  content,
  position = "top",
  align = "center",
  arrow = false,
  color = "#fff",
  shadow = false,
  disabled = false,
  closePopover = false
}) => {
  
  const [isVisible, setIsVisible] = useState(false);
  const popoverRef = useRef(null);
  const buttonRef = useRef(null);

  const togglePopover = (e) => {
    setIsVisible(!isVisible);
    e.stopPropagation();
  };

  const handleClickOutside = (event) => {
    if (
      popoverRef.current &&
      !popoverRef.current.contains(event.target) &&
      !buttonRef.current.contains(event.target)
    ) {
      setIsVisible(false);
    }
  };

  useEffect(()=>{
    if(closePopover)
      setIsVisible(false);
  },[closePopover])

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const containerStyle = {
    position: "relative",
    display: "inline-block",
    width:"100%"
  };

  const getPopoverStyle = () => {
    const style = {
      position: "absolute",
      padding: "15px",
      background: color,
      borderRadius: "10px",
      zIndex: 2000,
      boxShadow: shadow && "0 2px 10px rgba(0, 0, 0, 0.1)",
    };

    switch (position) {
      case "top":
        style.bottom = "100%";
        style.marginBottom = arrow ? "20px" : "10px";
        break;
      case "bottom":
        style.top = "100%";
        style.marginTop = arrow ? "20px" : "10px";
        break;
      case "left":
        style.right = "100%";
        style.marginRight = arrow ? "20px" : "10px";
        break;
      case "right":
        style.left = "100%";
        style.marginLeft = arrow ? "20px" : "10px";
        break;
      default:
        break;
    }

    switch (align) {
      case "start":
        if (position === "top" || position === "bottom") {
          style.left = "0";
          style.transform = "none";
        } else if (position === "left" || position === "right") {
          style.top = "0";
          style.transform = "none";
        }
        break;
      case "end":
        if (position === "top" || position === "bottom") {
          style.right = "0";
          style.left = "auto";
          style.transform = "none";
        } else if (position === "left" || position === "right") {
          style.bottom = "0";
          style.top = "auto";
          style.transform = "none";
        }
        break;
      case "center":
        if (position === "top" || position === "bottom") {
          style.left = "50%";
          style.transform = "translateX(-50%)";
        } else if (position === "left" || position === "right") {
          style.top = "50%";
          style.transform = "translateY(-50%)";
        }
        break;
      default:
        break;
    }

    return style;
  };

  const getArrowStyle = () => {
    const style = {
      position: "absolute",
      width: "0",
      height: "0",
      borderStyle: "solid",
    };

    switch (position) {
      case "top":
        style.borderWidth = "10px 10px 0 10px";
        style.borderColor = `${color} transparent transparent transparent`;
        style.bottom = "-8px";
        break;
      case "bottom":
        style.borderWidth = "0 10px 10px 10px";
        style.borderColor = `transparent transparent ${color} transparent`;
        style.top = "-8px";
        break;
      case "left":
        style.borderWidth = "10px 0 10px 10px";
        style.borderColor = `transparent transparent transparent ${color}`;
        style.right = "-8px";
        break;
      case "right":
        style.borderWidth = "10px 10px 10px 0";
        style.borderColor = `transparent ${color} transparent transparent`;
        style.left = "-8px";
        break;
      default:
        break;
    }

    switch (align) {
      case "start":
        if (position === "top" || position === "bottom") {
          style.left = "10px";
          style.transform = "none";
        } else if (position === "left" || position === "right") {
          style.top = "10px";
          style.transform = "none";
        }
        break;
      case "end":
        if (position === "top" || position === "bottom") {
          style.right = "10px";
          style.left = "auto";
          style.transform = "none";
        } else if (position === "left" || position === "right") {
          style.bottom = "10px";
          style.top = "auto";
          style.transform = "none";
        }
        break;
      case "center":
        if (position === "top" || position === "bottom") {
          style.left = "50%";
          style.transform = "translateX(-50%)";
        } else if (position === "left" || position === "right") {
          style.top = "50%";
          style.transform = "translateY(-50%)";
        }
        break;
      default:
        break;
    }

    return style;
  };

  return (
    <div style={containerStyle}>
      <button ref={buttonRef} onClick={togglePopover} disabled={disabled} style={{width:"100%",border:"0",backgroundColor:"transparent"}}>
        {children}
      </button>
      {isVisible && (
        <div ref={popoverRef} style={getPopoverStyle()}>
          {content}
          {arrow && <div style={getArrowStyle()} />}
        </div>
      )}
    </div>
  );
};

export default Popover;
