import { useState } from "react";
import { Button, Form, Modal, message } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { DeleteReportero } from "../../API/Reporter";

interface Props {
  id: number;
}

export const ReporteroModalDLT = ({ id }: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  const onSubmit = async () => {
    try {
      await DeleteReportero(id);
      message.success("Reportero eliminado correctamente");
      setIsModalOpen(false);
    } catch {
      message.error("Error eliminando reportero");
    }
  };

  return (
    <>
      <Button danger onClick={showModal}>
        <FontAwesomeIcon icon={faTrash} />
      </Button>

      <Modal
        title="Eliminar Reportero"
        open={isModalOpen}
        footer={null}
        onCancel={handleCancel}
      >
        <Form layout="vertical" onFinish={onSubmit}>
          <h3>¿Seguro que quieres eliminar este reportero?</h3>

          <Button type="primary" htmlType="submit" danger>
            Confirmar
          </Button>
          <Button style={{ marginLeft: 8 }} onClick={handleCancel}>
            Cancelar
          </Button>
        </Form>
      </Modal>
    </>
  );
};
