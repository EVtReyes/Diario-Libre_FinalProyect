import { useEffect, useState } from "react";
import { Button, Form, Input, message, Modal } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-solid-svg-icons";
import { EditPais, GetPaisById, type pais } from "../../API/Country";

interface EditProps {
  id: number;
}

export const PaisModalEdit = ({ id }: EditProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [paisData, setPaisData] = useState<pais>();

  const showModal = () => setIsModalOpen(true);
  const handleOk = () => setIsModalOpen(false);
  const handleCancel = () => setIsModalOpen(false);

  try {
    useEffect(() => {
      GetPaisById(id).then((data) => {
        setPaisData(data);
      });
    }, [id]);
  } catch {
    message.error("País no encontrado");
  }

  const onSubmit = async (values: pais) => {
    try {
      await EditPais(id, values);

      message.success("País actualizado correctamente");
      setIsModalOpen(false);
    } catch {
      message.error("Error actualizando país");
    }
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        <FontAwesomeIcon icon={faEdit} />
      </Button>

      <Modal
        title="Editar País"
        closable={{ "aria-label": "Custom Close Button" }}
        footer={null}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form
          layout="vertical"
          initialValues={{
            nombrePais: paisData?.nombrePais,
            codigoIso: paisData?.codigoIso,
            codigoTelefonico: paisData?.codigoTelefonico,
            region: paisData?.region,
            estadoId: paisData?.estadoId,
          }}
          onFinish={(values) => onSubmit(values)}
        >
          <Form.Item
            label="Nombre del País"
            name="nombrePais"
            rules={[
              { required: true, message: "El nombre es obligatorio" },
              { min: 3, message: "Nombre mínimo de 3 letras" },
              { max: 100, message: "Nombre máximo de 100 letras" },
            ]}
          >
            <Input type="text" />
          </Form.Item>

          <Form.Item
            label="Código ISO"
            name="codigoIso"
            rules={[
              { required: true, message: "El código ISO es obligatorio" },
              { max: 10, message: "Máximo 10 caracteres" },
            ]}
          >
            <Input type="text" />
          </Form.Item>

          <Form.Item
            label="Código Telefónico"
            name="codigoTelefonico"
            rules={[
              {
                required: true,
                message: "El código telefónico es obligatorio",
              },
              { max: 10, message: "Máximo 10 caracteres" },
            ]}
          >
            <Input type="text" />
          </Form.Item>

          <Form.Item
            label="Región"
            name="region"
            rules={[
              { required: true, message: "La región es obligatoria" },
              { max: 100, message: "Máximo 100 caracteres" },
            ]}
          >
            <Input type="text" />
          </Form.Item>

          {/* <Form.Item
            label="Estado"
            name="estadoId"
            rules={[{ required: true, message: "El estado es obligatorio" }]}
          >
            <Input type="number" />
          </Form.Item> */}

          <Button type="primary" htmlType="submit">
            Confirmar
          </Button>
          <Button type="primary" onClick={handleCancel} danger>
            Cancelar
          </Button>
        </Form>
      </Modal>
    </>
  );
};
