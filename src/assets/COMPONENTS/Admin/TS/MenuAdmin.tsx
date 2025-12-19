import { Button } from "antd";
import {
  faGlobe,
  faNewspaper,
  faSignOutAlt,
  faTachometerAlt,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import logo from "../../../Image/Diario libre2.png";
import "../CSS/MenuAdmin.css";
import { faTags } from "@fortawesome/free-solid-svg-icons/faTags";
import { faUserTie } from "@fortawesome/free-solid-svg-icons/faUserTie";

import { Outlet, useNavigate } from "react-router-dom";


export const Menuadmin = () => {
  const navegate = useNavigate();

  return (
    <div className="admin-container">
      <div className="admin-header-bar">
        <div className="header-left">
          <h1>Panel de Administración</h1>
        </div>
        <div className="header-right">
          <span className="user-name">ADMIN</span>
          <span className="user-email">Admin@gmail.com</span>
        </div>
      </div>

      <div className="admin-sidebar">
        <div className="sidebar-header">
          <img src={logo} alt="Diario Libre" className="sidebar-logo" />
          <h2>Panel de Control</h2>
        </div>

        <div className="sidebar-menu">
          <Button
            type="text"
            className="menu-btn"
            onClick={() => {
              navegate("dashboard");
            }}
          >
            <FontAwesomeIcon icon={faTachometerAlt} className="menu-icon" />
            Dashboard
          </Button>

          <Button
            type="text"
            className="menu-btn"
            onClick={() => {
              navegate("news-control");
            }}
          >
            <FontAwesomeIcon icon={faNewspaper} className="menu-icon" />
            Noticias
          </Button>

          <Button
            type="text"
            className="menu-btn"
            onClick={() => {
              navegate("categoria");
            }}
          >
            <FontAwesomeIcon icon={faTags} className="menu-icon" />
            Categorías
          </Button>

          <Button
            type="text"
            className="menu-btn"
            onClick={() => {
              navegate("pais");
            }}
          >
            <FontAwesomeIcon icon={faGlobe} className="menu-icon" />
            Países
          </Button>

          <Button
            type="text"
            className="menu-btn"
            onClick={() => {
              navegate("reportero");
            }}
          >
            <FontAwesomeIcon icon={faUserTie} className="menu-icon" />
            Reporteros
          </Button>

          <Button
            type="text"
            className="menu-btn logout-btn"
            onClick={() => {
              navegate("/");
            }}
          >
            <FontAwesomeIcon icon={faSignOutAlt} className="menu-icon" />
            Salir
          </Button>
        </div>
      </div>

      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
};
