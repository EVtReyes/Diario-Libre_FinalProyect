/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Button, Checkbox, Form, Input, message } from "antd";
import { useNavigate } from "react-router-dom";
import HeaderNews from "../News/TS/HeaderNews";
import "./CSS/Login.css";
import { CreateReportero, type reporter } from "../../API/Reporter";
import {
  Createregister,
  type RegisterRequest,
  type RegisterResponse,
} from "../../API/Register";
import { setrole } from "../../API/Role";

export const Register = () => {
  const navigate = useNavigate();
  const [isReportero, setIsReportero] = useState(false);

  const handleSubmit = async (values:any) => {
    try {
      const registerData: RegisterRequest = {
        Email: values.email,
        Password: values.Password,
      };

      const registerResponse: RegisterResponse = await Createregister(
        registerData
      );
      const userId = registerResponse.id;

      if (isReportero) {
        await setrole({
          Email: values.email,
          Role: "Reportero",
        });
        const reporterData: reporter = {
          nombre: values.Nombre,
          fotoPersonal: values.FotoPersonal,
          biografia: values.Biografia,
          email: values.email,
          userId: userId,
        };

        await CreateReportero(reporterData);
      } else {
        await setrole({
          Email: values.email,
          Role: "Espectador",
        });
      }

      message.success("Registro completado");
      navigate("/");
    } catch {
      message.error("Error al registrar: ");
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
            <h1>Registrarse</h1>

            <Form.Item
              name="email"
              rules={[{ required: true, message: "El email es obligatorio" }]}
            >
              <Input type="email" placeholder="Email" />
            </Form.Item>

            <Form.Item
              name="Usuario"
              rules={[{ required: true, message: "El usuario es obligatorio" }]}
            >
              <Input type="text" placeholder="Username" />
            </Form.Item>

            <Form.Item
              name="Password"
              rules={[
                { required: true, message: "La contraseña es obligatoria" },
                {
                  pattern: /[A-Z]/,
                  message: "Debe contener al menos una letra mayúscula",
                },
                {
                  pattern: /[0-9]/,
                  message: "Debe contener al menos un número",
                },
                {
                  pattern: /[^A-Za-z0-9]/,
                  message: "Debe contener al menos un signo especial (!@#$%&*)",
                },
              ]}
            >
              <Input.Password placeholder="Contraseña" />
            </Form.Item>

            <Form.Item name="PhoneNumber">
              <Input type="text" placeholder="Número" />
            </Form.Item>

            <Checkbox
              style={{ marginBottom: 20 }}
              checked={isReportero}
              onChange={(e) => setIsReportero(e.target.checked)}
            >
              Quiere habilitar el modo reportero??
            </Checkbox>

            {/* Inputs de reportero solo si el checkbox está activo */}
            {isReportero && (
              <div className="conteiner-reportero">
                <Form.Item name="Nombre">
                  <Input type="text" placeholder="Nombre" />
                </Form.Item>
                <Form.Item name="FotoPersonal">
                  <Input type="url" placeholder="Foto" />
                </Form.Item>
                <Form.Item name="Biografia">
                  <Input.TextArea placeholder="Biografía" />
                </Form.Item>
              </div>
            )}

            <Form.Item className="login-actions">
              <Button className="login-button" type="primary" htmlType="submit">
                Registrarse
              </Button>
              <a className="register-link" onClick={() => navigate("/login")}>
                Iniciar sesión
              </a>
            </Form.Item>
          </Form>

          {/* Botones de redes sociales */}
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
