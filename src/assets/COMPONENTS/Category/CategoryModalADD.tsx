import { useState } from "react";
import { Button, Form, Input, message, Modal } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { CreateCategory, type category } from "../../API/Category";

export const CategoryModalADD = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const onSubmit = async (cat: category) => {
    try {
      await CreateCategory(cat);

      message.success("Category creada exitosamente");
      handleOk();
    } catch {
      message.error("Error creando category");
    }
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        <FontAwesomeIcon icon={faPlus}></FontAwesomeIcon> New Category
      </Button>
      <Modal
        title="Category"
        closable={{ "aria-label": "Custom Close Button" }}
        footer={null}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        destroyOnClose
      >
        <Form
          layout="vertical"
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
