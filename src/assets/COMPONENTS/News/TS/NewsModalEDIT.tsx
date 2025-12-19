import { useEffect, useState } from "react";
import { Button, Form, Input, message, Modal, Select } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-solid-svg-icons";
import { GetnewsById, type news } from "../../../API/News";
import { GetReporteros, type reporterresponse } from "../../../API/Reporter";
import { GetPaises, type paisresponse } from "../../../API/Country";
import { GetCategories, type categoryresponse } from "../../../API/Category";
import { Getestatus, type estatusresponse } from "../../../API/estatus";
import { UpdateNewsQuery } from "../../../HOOKS/NewsQuery";

interface Props {
  id: number;
}

export const NewsModalEdit = ({ id }: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notice, setNotice] = useState<news>();

  const updateNews = UpdateNewsQuery();

  const [estatuses, setEstatuses] = useState<estatusresponse>();
  const [reporteros, setReporteros] = useState<reporterresponse>();
  const [paises, setPaises] = useState<paisresponse>();
  const [categorias, setCategorias] = useState<categoryresponse>();

  useEffect(() => {
    Getestatus().then(setEstatuses);
    GetReporteros(1, 500).then(setReporteros);
    GetPaises(1, 500).then(setPaises);
    GetCategories(1, 500).then(setCategorias);
    GetnewsById(id).then(setNotice);
  }, [id]);

  const onSubmit = (values: news) => {
    updateNews.mutate(
      { id, notice: values },
      {
        onSuccess: () => {
          message.success("Noticia actualizada correctamente");
          setIsModalOpen(false);
        },
        onError: () => {
          message.error("Error actualizando noticia");
        },
      }
    );
  };

  return (
    <>
      <Button type="primary" onClick={() => setIsModalOpen(true)}>
        <FontAwesomeIcon icon={faEdit} />
      </Button>

      <Modal
        title="Editar Noticia"
        open={isModalOpen}
        footer={null}
        onCancel={() => setIsModalOpen(false)}
      >
        <Form
          layout="vertical"
          onFinish={onSubmit}
          initialValues={notice}
          key={notice?.noticiaId}
        >
          <Form.Item
            label="Título"
            name="titulo"
            rules={[
              { required: true, message: "El título es obligatorio" },
              { min: 10 },
              { max: 100 },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Resumen"
            name="resumen"
            rules={[{ required: true }]}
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

          <Form.Item label="Imagen" name="imagen" rules={[{ type: "url" }]}>
            <Input />
          </Form.Item>

          <Form.Item
            label="Reportero"
            name="reporteroId"
            rules={[{ required: true }]}
          >
            <Select
              options={reporteros?.data.map((p) => ({
                value: p.reporteroId,
                label: p.nombre,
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
              options={categorias?.data.map((p) => ({
                value: p.categoriaId,
                label: p.nombreCategoria,
              }))}
            />
          </Form.Item>

          <Form.Item
            label="Estatus"
            name="estatusId"
            rules={[{ required: true }]}
          >
            <Select
              options={estatuses?.data.map((p) => ({
                value: p.estatusId,
                label: p.nombre,
              }))}
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            loading={updateNews.isPending}
          >
            Confirmar
          </Button>
          <Button
            danger
            onClick={() => setIsModalOpen(false)}
            style={{ marginLeft: 8 }}
          >
            Cancelar
          </Button>
        </Form>
      </Modal>
    </>
  );
};
