import { useState } from "react";
import { Button, Modal, message } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { DeleteNewsQuery } from "../../../HOOKS/NewsQuery";

interface Props {
  id: number;
}

export const NewsModalDLT = ({ id }: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const deleteNews = DeleteNewsQuery();

  const handleDelete = () => {
    deleteNews.mutate(id, {
      onSuccess: () => {
        message.success("Noticia eliminada correctamente");
        setIsModalOpen(false);
      },
      onError: () => {
        message.error("Error eliminando la noticia");
      },
    });
  };

  return (
    <>
      <Button danger onClick={() => setIsModalOpen(true)}>
        <FontAwesomeIcon icon={faTrash} />
      </Button>

      <Modal
        title="Confirmar Eliminación"
        open={isModalOpen}
        onOk={handleDelete}
        onCancel={() => setIsModalOpen(false)}
        okText="Eliminar"
        okButtonProps={{ danger: true, loading: deleteNews.isPending }}
      >
        <p>¿Estás seguro de eliminar esta noticia?</p>
      </Modal>
    </>
  );
};
