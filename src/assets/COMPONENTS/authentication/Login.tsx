import { Button, Form, Input, message } from "antd";
import { tryLogin, type LoginRequest } from "../../API/Login";
import { useNavigate } from "react-router-dom";
import HeaderNews from "../News/TS/HeaderNews";
import "./CSS/Login.css";

export const Login = () => {
  const navigate = useNavigate();

  const handleSubmit = async (values: LoginRequest) => {
    try {
      const data = await tryLogin(values.email, values.password);
      localStorage.setItem("token", data.accessToken);
      navigate(`/`);
    } catch {
      message.error("Email o contraseña incorrectas");
    }
  };

  return (
    <>
      <HeaderNews hideControls={true} />
      <div className="login-container">
        <div className="login-form-container">
          <Form
            className="login-form"
            layout="vertical"
            onFinish={handleSubmit}
          >
            <h1>Inicia sesión</h1>

            <Form.Item
              name="email"
              rules={[{ required: true, message: "El email es obligatorio" }]}
            >
              <Input type="email" placeholder="Email" />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: "La contraseña es obligatoria" },
              ]}
            >
              <Input.Password placeholder="Contraseña" />
            </Form.Item>

            <Form.Item className="login-actions">
              <Button className="login-button" type="primary" htmlType="submit">
                INICIAR SESIÓN
              </Button>

              <a
                onClick={() => {
                  navigate("/register");
                }}
                className="register-link"
              >
                Regístrate
              </a>
            </Form.Item>
          </Form>

          <div className="login-social">
            <h2>Inicia con Redes</h2>
            <Button className="facebook-btn">CONTINUAR CON FACEBOOK</Button>
            <Button className="google-btn">CONTINUAR CON GOOGLE</Button>
          </div>
        </div>
      </div>
    </>
  );
};
