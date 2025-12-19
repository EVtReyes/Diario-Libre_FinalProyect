import { useState, useEffect } from "react";
import { Button, Form, Input, message, Modal } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-solid-svg-icons";
import {
  EditReportero,
  GetReporteroById,
  type reporter,
} from "../../API/Reporter";

interface EditProps {
  id: number;
}

export const ReporteroModalEdit = ({ id }: EditProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reporteroData, setReporteroData] = useState<reporter>();

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  useEffect(() => {
    GetReporteroById(id)
      .then(setReporteroData)
      .catch(() => message.error("Reportero no encontrado"));
  }, [id]);

  const onSubmit = async (values: reporter) => {
    try {
      await EditReportero(id, values);
      message.success("Reportero actualizado correctamente");
      setIsModalOpen(false);
    } catch {
      message.error("Error actualizando reportero");
    }
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        <FontAwesomeIcon icon={faEdit} />
      </Button>

      <Modal
        title="Editar Reportero"
        open={isModalOpen}
        footer={null}
        onCancel={handleCancel}
      >
        <Form
          layout="vertical"
          initialValues={{
            nombre: reporteroData?.nombre,
            fotoPersonal: reporteroData?.fotoPersonal,
            biografia: reporteroData?.biografia,
            email: reporteroData?.email,
            estadoId: reporteroData?.estadoId,
          }}
          onFinish={onSubmit}
        >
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
          <Button onClick={handleCancel} danger>
            Cancelar
          </Button>
        </Form>
      </Modal>
    </>
  );
};
