import { Button, Form, Dropdown } from "antd";
import { faList } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { ProfileResponse } from "../../../API/GetProfilebytoken";
import diarioLibreLogo from "../../../Image/Diario libre.png";
import "../CSS/NewsHeader.css";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  profile?: ProfileResponse;
  hideControls?: boolean;
}

export default function HeaderNews({ profile, hideControls }: HeaderProps) {
  const navegate = useNavigate();
  const fechaFormateada = new Date().toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <Form className="top-bar">
        <FontAwesomeIcon icon={faList} />
        <p>{fechaFormateada}</p>

        {!hideControls && (
          <div className="user">
            <Dropdown
              trigger={["click"]}
              menu={{
                items: profile
                  ? [
                      { key: "email", label: "EMAIL: " + profile.email },
                      { key: "username", label: "USER: " + profile.userName },
                      profile.roles?.some(
                        (role) => role.name === "Administrador"
                      )
                        ? {
                            key: "admin",
                            label: "Panel de Control",
                            onClick: () => navegate(`/admin`),
                          }
                        : null,
                      profile.roles?.some((role) => role.name === "Reportero")
                        ? {
                            key: "reportero",
                            label: "Crear noticia",
                            onClick: () =>
                              navegate(`/Reporter-news/${profile.reporteroId}`),
                          }
                        : null,
                      profile.roles?.some((role) => role.name === "Reportero")
                        ? {
                            key: "reportero noticias",
                            label: "Ver mis noticias",
                            onClick: () =>
                              navegate(
                                `/Reporter-newslist/${profile.reporteroId}`
                              ),
                          }
                        : null,
                      { type: "divider" },
                      { key: "edit", label: "Editar perfil" },
                      {
                        key: "logout",
                        label: (
                          <span style={{ color: "red" }}>Cerrar sesión</span>
                        ),
                        onClick: () => {
                          localStorage.removeItem("token");
                          navegate("/");
                          window.location.reload();
                        },
                      },
                    ]
                  : [
                      {
                        key: "login",
                        label: "Iniciar sesión",
                        onClick: () => navegate("/login"),
                      },
                      {
                        key: "Registrarse",
                        label: "Registrarse",
                        onClick: () => navegate("/register"),
                      },
                    ],
              }}
            >
              <Button style={{ backgroundColor: "green", color: "white" }}>
                MIDL
              </Button>
            </Dropdown>
          </div>
        )}
      </Form>

      <div className="main-header">
        <div></div>
        <img src={diarioLibreLogo} alt="Diario Libre" />
        <div></div>
      </div>

      <Form className="main-menu">
        <Button type="text" onClick={() => navegate(`/news/${2}`)}>
          Última Hora
        </Button>

        <Button
          type="text"
          onClick={() => navegate("/news?categoria=Actualidad")}
        >
          Actualidad
        </Button>

        <Button
          type="text"
          onClick={() => navegate("/news?categoria=Política")}
        >
          Política
        </Button>

        <Button type="text" onClick={() => navegate("/news?categoria=Mundo")}>
          Mundo
        </Button>

        <Button
          type="text"
          onClick={() => navegate("/news?categoria=Economía")}
        >
          Economía
        </Button>

        <Button type="text" onClick={() => navegate("/news?categoria=Revista")}>
          Revista
        </Button>

        <Button
          type="text"
          onClick={() => navegate("/news?categoria=Deportes")}
        >
          Deportes
        </Button>

        <Button type="text" onClick={() => navegate("/news?categoria=Opinión")}>
          Opinión
        </Button>

        <Button type="text" onClick={() => navegate("/news?categoria=Planeta")}>
          Planeta
        </Button>

        <Button type="text" onClick={() => navegate("/news?categoria=Videos")}>
          Videos
        </Button>
      </Form>

      <Form className="sub-menu">
        <Button type="text">Políticas pensionadas</Button>
        <Button type="text">Coerción Senasa</Button>
        <Button type="text">Violencia</Button>
        <Button type="text">Remesas</Button>
        <Button type="text">Lidom</Button>
        <Button type="text">Ruta navideña</Button>
        <Button type="text">Accidentes</Button>
        <Button type="text">Defensa Pública</Button>
      </Form>
    </>
  );
}
