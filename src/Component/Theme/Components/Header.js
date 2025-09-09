import React, { useEffect, useRef, useState } from "react";
import Logo from "../../../images/decidd/gtslogo.png";
// import Logo from "../../../images/impulse/impulseLogo2.png";
import ThemeControls from "../../AllThemesControl";
import '../css/header.css'
import { SideMenuJson } from '../../../modules/menu'
import { MdKeyboardArrowRight, MdMenu } from "react-icons/md";
import {
  useNavigate
} from "react-router-dom";
export default function Header(props) {
  const { useStyles } = ThemeControls;
  const classes = useStyles();
  let navigate = useNavigate();
  const [inactive, setInactive] = useState(false);
  const ref = useRef();
  const [index, setIndex] = React.useState();
  const [childIndex, setChildIndex] = React.useState();
  const [childsIndex, setChildsIndex] = React.useState();
  const [listOpen, setListOpen] = React.useState(false);
  const Name = localStorage.getItem('name');
  const userName = localStorage.getItem('userName');
  function getFirstLetter(str) {
    return str.charAt(0);
  }
  function splitString(str) {
    return str.split(' ')[0];
}
  const firstLetter = getFirstLetter(Name);
  const firstName = splitString(Name);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setInactive(false);
        // setListOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const removeToken = () => {
    window.localStorage.clear();
    window.location.reload(false);
  };

  const menuRoutes = (link, list) => {
    navigate(link);
    if (list) {
      setListOpen(current => !current)
    } else {
      setListOpen(false)
    }
  }
  const menuRoutesChild = (link) => {
    navigate(link);
    setListOpen(false)
    setIndex()
    setChildsIndex()
    setChildIndex()
  }

  function account() {
    // alert("Account")
    setInactive(current => !current)
    setListOpen(false)
  }

  const handleMouseEnter = (index) => {
    setIndex(index)
  };

  const handleMouseLeave = () => {
    setIndex()
  };
  const handleMouseEnter1 = (index) => {
    setChildIndex(index)
  };

  const handleMouseLeave1 = () => {
    setChildIndex()
  };
  const handleMouseEnter2 = (index) => {
    setChildsIndex(index)
  };

  const handleMouseLeave2 = () => {
    setChildsIndex()
  };


  return (

    <div id="app">
      <div className="header">
        <div className="wrapper">
          <div className="header-logo">
            <img src={Logo} alt="logo" />
          </div>
          <div className="app-nav hide-on-mobile">
            {SideMenuJson.menus.map((menu, _i) => (
              <div key={menu.MenuTitle} className="menu-ht">
                {menu.item.map((item, i) => (
                  //console.log(_i),
                  <a
                    key={item.title}
                    className={(index === i) ? 'router-link-exact-active router-link-active' : ''}
                    aria-current="page"
                    onMouseEnter={() => handleMouseEnter(i)} onMouseLeave={handleMouseLeave}
                  >
                    <span onClick={() => { menuRoutes(item.path, item.items); setIndex(i) }}>{item.title}</span>
                    {item.items && (
                      <div className={(index === i) ? "db dropdown-nav reports-dropdown" : "dropdown-nav reports-dropdown"}>
                        <div id="reports_triangle" className="triangle" />
                        <ul className="list-flat dropdown-nav-list">
                          {item.items.map((childItem, _childIndex) => (
                            <li key={childItem.title} onMouseEnter={() => handleMouseEnter1(_childIndex)} onMouseLeave={handleMouseLeave1}>
                              <a onClick={() => { menuRoutesChild(childItem.path); }} className="">
                                <span>{childItem.title}</span>
                                {childItem.items && (<MdKeyboardArrowRight />)}
                              </a>
                              {childItem.items && (
                                <div className={(childIndex === _childIndex) ? "db  sidenav dropdown-nav reports-dropdown" : "dropdown-nav reports-dropdown"}>
                                  <div id="reports_triangle" className="left-triangle" />
                                  <ul className="list-flat dropdown-nav-list">
                                    {childItem.items.map((childItems, _childsIndex) => (
                                      <li key={childItems.title} onMouseEnter={() => handleMouseEnter2(_childsIndex)} onMouseLeave={handleMouseLeave2}>
                                        <a onClick={() => { menuRoutesChild(childItems.path) }} className="">
                                          <span>{childItems.title}</span>
                                          {childItems.items && (<MdKeyboardArrowRight />)}
                                        </a>
                                        {childItems.items && (
                                          <div className={(childsIndex === _childsIndex) ? "db sidenav dropdown-nav reports-dropdown" : "dropdown-nav reports-dropdown"}>
                                            <div id="reports_triangle" className="left-triangle" />
                                            <ul className="list-flat dropdown-nav-list">
                                              {childItems.items.map((lastItem) => (
                                                <li key={lastItem.title}>
                                                  <a onClick={() => { menuRoutesChild(lastItem.path) }} className="">
                                                    <span>{lastItem.title}</span>
                                                  </a>
                                                </li>
                                              ))}
                                            </ul>
                                          </div>
                                        )}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </a>
                ))}
              </div>
            ))}

          </div>

          <div className="right-nav hide-on-mobile" ref={ref}>
            <div className="user-nav perspective " onClick={account}>
              <a className="dropdown-label user-id">
                <div id="avatar-17" className="profile-avatar">
                  <div
                    className="avatarji"
                  >
                    <span>{firstLetter}</span>
                  </div>
                  {/**/}
                </div>
                <span id="userDetails" name="">
                {firstName}
                </span>
              </a>
              <div className={inactive ? "db dropdown-nav" : "dropdown-nav"}>
                <div className="triangle" />
                <div className="dropdown-nav-header">
                  <a className="">
                    <span className="username">{userName}</span>
                  </a>
                </div>
                <hr />
                <ul className="list-flat dropdown-nav-list">
                  <li>
                    <a className="">
                      <span className="icon icon-user" /> My account{" "}
                    </a>
                  </li>
                  <hr />
                  <li>
                    <a className="">
                      {/* <img
                      src="/static/images/refer.svg"
                      className="refer-link-img"
                    /> */}
                      Signin Another Account
                    </a>
                  </li>
                  <hr />
                  {/* <li>
                  <a href="#" className="mobile-refer-label">
                    <img
                      src="/static/images/gift.svg"
                      className="refer-link-img"
                    />{" "}
                    Gift stocks
                  </a>
                </li>
                <hr /> */}
                  <li>
                    <a
                      target="_blank"
                    >
                      <span className="icon icon-help-circle" /> Support
                    </a>
                  </li>
                  <hr />
                  <li>
                    <a target="_self" href="#" onClick={removeToken}>
                      <span className="icon icon-exit" /> Logout
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="show-on-mobile">
            <MdMenu onClick={props.sideMenuOpen}/>
          </div>
        </div>
      </div>
    </div>


  )
}