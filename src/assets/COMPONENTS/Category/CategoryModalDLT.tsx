import { useState } from "react";
import { Button, Form, Modal, message } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { DeleteCategories } from "../../API/Category";

interface CatProps {
  cat: number;
}

export const CategoryModaldtl = ({ cat }: CatProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  const onSubmit = async () => {
    try {
      await DeleteCategories(cat);

      message.success("Category deleted successfully");
      setIsModalOpen(false);
    } catch (error) {
      message.error("Error deleting category");
      console.error(error);
    }
  };

  return (
    <>
      <Button danger onClick={showModal}>
        <FontAwesomeIcon icon={faTrash} />
      </Button>

      <Modal
        title="Borrar Categoría"
        open={isModalOpen}
        footer={null}
        onCancel={handleCancel}
      >
        <Form layout="vertical" onFinish={onSubmit}>
          <h3>¿Seguro que quieres eliminar esta categoría?</h3>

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
