import { useState } from "react";
import { Button, Form, Input, message, Modal } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { CreateReportero, type reporter } from "../../API/Reporter";

export const ReporteroModalADD = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  const onSubmit = async (reportero: reporter) => {
    try {
      await CreateReportero(reportero);
      message.success("Reportero creado correctamente");
      setIsModalOpen(false);
    } catch {
      message.error("Error creando reportero");
    }
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        <FontAwesomeIcon icon={faPlus} /> Nuevo Reportero
      </Button>

      <Modal
        title="Nuevo Reportero"
        open={isModalOpen}
        footer={null}
        onCancel={handleCancel}
        destroyOnClose
      >
        <Form layout="vertical" onFinish={onSubmit}>
          <Form.Item
            label="Nombre"
            name="nombre"
            rules={[
              { required: true, message: "El nombre es obligatorio" },
              { max: 100, message: "Máximo 100 caracteres" },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Foto Personal (URL)"
            name="fotoPersonal"
            rules={[{ type: "url", message: "Debe ser una URL válida" }]}
          >
            <Input type={"url"} />
          </Form.Item>

          <Form.Item
            label="Biografía"
            name="biografia"
            rules={[{ max: 1000, message: "Máximo 1000 caracteres" }]}
          >
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "El email es obligatorio" },
              { type: "email", message: "Debe ser un email válido" },
            ]}
          >
            <Input type={"email"} />
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Confirmar
          </Button>
          <Button style={{ marginLeft: 8 }} onClick={handleCancel} danger>
            Cancelar
          </Button>
        </Form>
      </Modal>
    </>
  );
};
