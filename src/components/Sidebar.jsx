import React from "react";
import SOKLogo from "../assets/icons/Sok.svg";
import CloseIcon from "../assets/icons/close-icon.svg";
import { Nav } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import DeleteIcon from "../assets/icons/delete-icon.svg";
import MyAccount from "../assets/icons/my-account.svg";
import LogOut from "../assets/icons/log-out.svg";

function Sidebar() {
  return (
    <div className="sidebarContainer">
      <div className="sidebarLogo">
        <img src={SOKLogo} alt="Sok-Logo" />
        <img src={CloseIcon} alt="Close-Icon" />
      </div>
      <hr className="noPadding" />

      <div className="navigation-container">
        <Nav as="ul">
          <Nav.Item as="li">
            <NavLink to={"/"}>
              <span className="navigation-alignment">
                <h5>Quick access to customer profiles...</h5>
              </span>
            </NavLink>
          </Nav.Item>

          <Nav.Item as="li">
            <NavLink to={"/Benefits"}>
              <span className="navigation-alignment">
                <h5>Filter by date, transaction type...</h5>
              </span>
            </NavLink>
          </Nav.Item>

          <Nav.Item as="li">
            <NavLink to={"/Personal"}>
              <span className="navigation-alignment">
                <h5>Filter by date, transaction type...</h5>
              </span>
            </NavLink>
          </Nav.Item>

          <Nav.Item as="li">
            <NavLink to={"/AddDependent"}>
              <span className="navigation-alignment">
                <h5>Activate, block, or issue new cards...</h5>
              </span>
            </NavLink>
          </Nav.Item>

          <Nav.Item as="li">
            <NavLink to={"/ClaimsHistory"}>
              <span className="navigation-alignment">
                <h5>Submit or review customer loan...</h5>
              </span>
            </NavLink>
          </Nav.Item>

          <Nav.Item as="li">
            <NavLink to={"/HospitalDirectory"}>
              <span className="navigation-alignment">
                <h5>Prioritize requests and escalate...</h5>
              </span>
            </NavLink>
          </Nav.Item>
          <div className="sidebar-padding"></div>

          <Nav.Item as="li">
            <NavLink to={"fdcgv"}>
              <span className="navigation-alignment">
                <h5>Previous 30 Days History</h5>
              </span>
            </NavLink>
          </Nav.Item>

          <Nav.Item as="li">
            <NavLink to={"/Helpline"}>
              <span className="navigation-alignment">
                <h5>Report suspicious activity or fraud...</h5>
              </span>
            </NavLink>
          </Nav.Item>

          <Nav.Item as="li">
            <NavLink to={"sdfef"}>
              <span className="navigation-alignment">
                <h5>Track the status of customer service...</h5>
              </span>
            </NavLink>
          </Nav.Item>

          <Nav.Item as="li">
            <NavLink to={"asf"}>
              <span className="navigation-alignment">
                <h5>Activate, block, or issue new cards...</h5>
              </span>
            </NavLink>
          </Nav.Item>

          <Nav.Item as="li">
            <NavLink to={"/Faqs"}>
              <span className="navigation-alignment">
                <h5>Access transaction dispute forms...</h5>
              </span>
            </NavLink>
          </Nav.Item>
        <hr className="noPadding "  />

        <Nav.Item as="li">
            <NavLink to={"/Settings"}>
              <span className="navigation-alignment">
                <img src={DeleteIcon} alt="delete-icon"  />
                <h5>Clear History</h5>
              </span>
            </NavLink>
          </Nav.Item>

          <Nav.Item as="li">
            <NavLink to={"/TermsConditions"}>
              <span className="navigation-alignment">
                 <img src={MyAccount} alt="my-account"  />
                <h5>My account</h5>
              </span>
            </NavLink>
          </Nav.Item>

          <Nav.Item as="li">
            <Link>
              <span className="navigation-alignment">
                 <img src={LogOut} alt="log-out"  />
                <h5>Log out</h5>
              </span>
            </Link>
          </Nav.Item>

        </Nav>

       
      </div>
    </div>
  );
}

export default Sidebar;
