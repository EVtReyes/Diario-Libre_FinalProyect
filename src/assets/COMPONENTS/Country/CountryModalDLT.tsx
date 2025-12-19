import { useState } from "react";
import { Button, Form, Modal, message } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { DeletePais } from "../../API/Country";

interface PaisProps {
  id: number;
}

export const PaisModalDLT = ({ id }: PaisProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  const onSubmit = async () => {
    try {
      await DeletePais(id);

      message.success("País eliminado correctamente");
      setIsModalOpen(false);
    } catch (error) {
      message.error("Error eliminando país");
      console.error(error);
    }
  };

  return (
    <>
      <Button danger onClick={showModal}>
        <FontAwesomeIcon icon={faTrash} />
      </Button>

      <Modal
        title="Eliminar País"
        open={isModalOpen}
        footer={null}
        onCancel={handleCancel}
      >
        <Form layout="vertical" onFinish={onSubmit}>
          <h3>¿Seguro que quieres eliminar este país?</h3>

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
