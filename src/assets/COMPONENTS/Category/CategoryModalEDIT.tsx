import { useEffect, useState } from "react";
import { Button, Form, Input, message, Modal } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-solid-svg-icons";
import {
  EditCategory,
  GetCategoriesbuId,
  type category,
} from "../../API/Category";

interface edit {
  id: number;
}

export const CategoryModalEdit = ({ id }: edit) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categoria, setcategoria] = useState<category>();

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  try {
    useEffect(() => {
      GetCategoriesbuId(id).then((data) => {
        setcategoria(data);
      });
    }, [id]);
  } catch {
    message.error("categoria no encontrada");
  }

  const onSubmit = async (values: category) => {
    try {
      await EditCategory(id, values);

      message.success("Categoria actualizada correctamente");
      setIsModalOpen(false);
    } catch {
      message.error("Error actualizando categoria");
    }
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        <FontAwesomeIcon icon={faEdit}></FontAwesomeIcon>
      </Button>
      <Modal
        title="Editar Categoria"
        closable={{ "aria-label": "Custom Close Button" }}
        footer={null}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form
          layout="vertical"
          initialValues={{
            nombreCategoria: categoria?.nombreCategoria,
            descripcion: categoria?.descripcion,
          }}
          onFinish={(values) => {
            onSubmit(values);
          }}
        >
          <Form.Item
            label="Nombre Categoria"
            name={"nombreCategoria"}
            rules={[
              { required: true, message: "el nombre es obligatorio" },
              { min: 10, message: "Nombre minimo de 10 letras" },
              { max: 300, message: "Nombre Maximo de 300 letras" },
            ]}
          >
            <Input type={"text"}></Input>
          </Form.Item>

          <Form.Item
            label="Descripcion"
            name={"descripcion"}
            rules={[
              { required: true, message: "la categoria es obligatorio" },
              { min: 20, message: "Descripcion minimo de 20 letras" },
              { max: 300, message: "Descripcion Maximo de 300 letras" },
            ]}
          >
            <Input type={"text"}></Input>
          </Form.Item>
          <Button type="primary" htmlType="submit" onClick={handleOk}>
            confirm
          </Button>
          <Button type="primary" onClick={handleCancel} danger>
            Cancel
          </Button>
        </Form>
      </Modal>
    </>
  );
};
