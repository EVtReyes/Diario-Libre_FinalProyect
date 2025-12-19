import { useEffect, useState } from "react";
import { Button, Form, Input, message, Modal, Select } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

import { GetReporteros, type reporterresponse } from "../../../API/Reporter";
import { GetPaises, type paisresponse } from "../../../API/Country";
import { GetCategories, type categoryresponse } from "../../../API/Category";
import { Getestatus, type estatusresponse } from "../../../API/estatus";
import type { news } from "../../../API/News";
import { CreateNewsQuery } from "../../../HOOKS/NewsQuery";

export const NewsModalADD = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [estatuses, setEstatuses] = useState<estatusresponse>();
  const [reporteros, setReporteros] = useState<reporterresponse>();
  const [paises, setPaises] = useState<paisresponse>();
  const [categorias, setCategorias] = useState<categoryresponse>();

  const createNews = CreateNewsQuery();

  useEffect(() => {
    Getestatus().then(setEstatuses);
    GetReporteros(1, 500).then(setReporteros);
    GetPaises(1, 500).then(setPaises);
    GetCategories(1, 500).then(setCategorias);
  }, []);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  const onSubmit = (notice: news) => {
    createNews.mutate(notice, {
      onSuccess: () => {
        message.success("Noticia creada correctamente");
        handleCancel();
      },
      onError: () => {
        message.error("Error creando noticia");
      },
    });
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        <FontAwesomeIcon icon={faPlus} /> Nueva Noticia
      </Button>

      <Modal
        title="Nueva Noticia"
        open={isModalOpen}
        footer={null}
        onCancel={handleCancel}
        destroyOnClose
      >
        <Form layout="vertical" onFinish={onSubmit}>
          <Form.Item
            label="Título"
            name="titulo"
            rules={[
              { required: true, message: "El título es obligatorio" },
              { min: 10, message: "Mínimo 10 caracteres" },
              { max: 100, message: "Máximo 100 caracteres" },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Resumen"
            name="resumen"
            rules={[
              { required: true, message: "El resumen es obligatorio" },
              { min: 20 },
              { max: 500 },
            ]}
          >
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item
            label="Contenido"
            name="contenido"
            rules={[{ required: true }]}
          >
            <Input.TextArea rows={5} />
          </Form.Item>

          <Form.Item label="Imagen (URL)" name="imagen">
            <Input />
          </Form.Item>

          <Form.Item
            label="Reportero"
            name="reporteroId"
            rules={[{ required: true }]}
          >
            <Select
              options={reporteros?.data.map((r) => ({
                value: r.reporteroId,
                label: r.nombre,
              }))}
            />
          </Form.Item>

          <Form.Item label="País" name="paisId" rules={[{ required: true }]}>
            <Select
              options={paises?.data.map((p) => ({
                value: p.paisId,
                label: p.nombrePais,
              }))}
            />
          </Form.Item>

          <Form.Item
            label="Categoría"
            name="categoriaId"
            rules={[{ required: true }]}
          >
            <Select
              options={categorias?.data.map((c) => ({
                value: c.categoriaId,
                label: c.nombreCategoria,
              }))}
            />
          </Form.Item>

          <Form.Item
            label="Estatus"
            name="estatusId"
            rules={[{ required: true }]}
          >
            <Select
              options={estatuses?.data.map((e) => ({
                value: e.estatusId,
                label: e.nombre,
              }))}
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            loading={createNews.isPending}
          >
            Confirmar
          </Button>
          <Button danger onClick={handleCancel} style={{ marginLeft: 8 }}>
            Cancelar
          </Button>
        </Form>
      </Modal>
    </>
  );
};
