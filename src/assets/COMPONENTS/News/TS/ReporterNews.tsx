import { useEffect, useState } from "react";
import HeaderNews from "./HeaderNews";
import { Button, Card, Form, Input, message, Select, Row, Col } from "antd";

import { GetPaises, type paisresponse } from "../../../API/Country";
import { GetCategories, type categoryresponse } from "../../../API/Category";
import { CreateNews, type news } from "../../../API/News";
import { useNavigate, useParams } from "react-router-dom";
import "../CSS/ReporterNews.css";

export const ReporterNews = () => {
  // const [reporteros, setReporteros] = useState<reporterresponse>();
  const [paises, setPaises] = useState<paisresponse>();
  const [categorias, setCategorias] = useState<categoryresponse>();

  const navigate = useNavigate();
  const params = useParams();

  useEffect(() => {
    GetPaises(1, 500).then(setPaises);
    GetCategories(1, 500).then(setCategorias);
  }, []);

  const onSubmit = async (values: news) => {
    const payload: news = {
      ...values,
      estatusId: 2,
      reporteroId: +params.id!,
    };

    try {
      await CreateNews(payload);
      message.success("Noticia creada correctamente");
      navigate("/");
    } catch {
      message.error("Error creando noticia");
    }
  };

  return (
    <>
      <HeaderNews hideControls />

      <div className="news-form-page">
        <Card className="news-form-card">
          <h2 className="news-form-title">Crear nueva noticia</h2>

          <Form layout="vertical" onFinish={onSubmit}>
            <Row gutter={16}>
              <Col xs={24} md={16}>
                <Form.Item
                  label="Título"
                  name="titulo"
                  rules={[
                    { required: true, message: "El título es obligatorio" },
                    { min: 10, message: "Mínimo 10 caracteres" },
                    { max: 100, message: "Máximo 100 caracteres" },
                  ]}
                >
                  <Input placeholder="Título de la noticia" />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item
                  label="Imagen (URL)"
                  name="imagen"
                  rules={[{ type: "url", message: "Debe ser una URL válida" }]}
                >
                  <Input placeholder="https://..." />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label="Resumen"
              name="resumen"
              rules={[
                { required: true, message: "El resumen es obligatorio" },
                { min: 20, message: "Mínimo 20 caracteres" },
                { max: 500, message: "Máximo 500 caracteres" },
              ]}
            >
              <Input.TextArea rows={3} />
            </Form.Item>

            <Form.Item
              label="Contenido"
              name="contenido"
              rules={[
                { required: true, message: "El contenido es obligatorio" },
              ]}
            >
              <Input.TextArea rows={6} />
            </Form.Item>

            <Row gutter={16}>
              {/* <Col xs={24} md={6}>
                <Form.Item
                  label="Reportero"
                  name="reporteroId"
                  rules={[
                    { required: true, message: "Seleccione un reportero" },
                  ]}
                >
                  <Select
                    placeholder="Reportero"
                    options={reporteros?.data.map((r) => ({
                      value: r.reporteroId,
                      label: r.nombre,
                    }))}
                  />
                </Form.Item>
              </Col> */}

              <Col xs={24} md={6}>
                <Form.Item
                  label="País"
                  name="paisId"
                  rules={[{ required: true, message: "Seleccione un país" }]}
                >
                  <Select
                    placeholder="País"
                    options={paises?.data.map((p) => ({
                      value: p.paisId,
                      label: p.nombrePais,
                    }))}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={6}>
                <Form.Item
                  label="Categoría"
                  name="categoriaId"
                  rules={[
                    { required: true, message: "Seleccione una categoría" },
                  ]}
                >
                  <Select
                    placeholder="Categoría"
                    options={categorias?.data.map((c) => ({
                      value: c.categoriaId,
                      label: c.nombreCategoria,
                    }))}
                  />
                </Form.Item>
              </Col>
            </Row>

            <div className="news-form-actions">
              <Button danger onClick={() => navigate("/")}>
                Cancelar
              </Button>
              <Button type="primary" htmlType="submit">
                Publicar noticia
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </>
  );
};
