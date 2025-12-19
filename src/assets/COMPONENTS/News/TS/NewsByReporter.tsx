import { Spin, Table, Tag, Typography } from "antd";
import { useEffect, useState } from "react";
import { GetNewsbyreporteroid, type newsResponse } from "../../../API/News";
import { NewsModalEdit } from "./NewsModalEDIT";
import { NewsModalDLT } from "./NewsModalDLT";
import "../CSS/NewsByReporter.css";
import { useParams } from "react-router-dom";

const { Title } = Typography;

export const NewsByReporter = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [data, setData] = useState<newsResponse>();
  const [loading, setLoading] = useState(true);
  const params = useParams();

  useEffect(() => {
    if (!params.id) return;

    GetNewsbyreporteroid(+params.id!, page, pageSize)
      .then(setData)
      .finally(() => setLoading(false));
  }, [page, pageSize, params.id]);

  if (loading) {
    return (
      <>
        <div className="news-detail-loading">
          <Spin size="large" />
        </div>
      </>
    );
  }

  return (
    <div className="reporter-container">
      <div className="reporter-header">
        <Title level={2}>Mis Noticias</Title>
      </div>

      <Table
        className="reporter-table"
        rowKey="noticiaId"
        pagination={{
          current: data?.page,
          pageSize: data?.pagesize,
          total: data?.total,
          onChange: (p, s) => {
            setPage(p);
            setPageSize(s);
          },
        }}
        dataSource={data?.data}
        columns={[
          {
            title: "Título",
            dataIndex: "titulo",
            render: (t) => <strong>{t}</strong>,
            width: 200,
          },
          {
            title: "Resumen",
            dataIndex: "resumen",
            width: 250,
          },
          {
            title: "Imagen",
            render: (n) => (
              <img src={n.imagen} className="news-image" alt="noticia" />
            ),
            width: 120,
          },
          {
            title: "Fecha",
            dataIndex: "fechaPublicacion",
            width: 160,
          },
          {
            title: "Categoría",
            render: (n) => (
              <Tag color="blue">{n.categoria?.nombreCategoria}</Tag>
            ),
            width: 150,
          },
          {
            title: "Estado",
            render: (n) =>
              n.estatusId === 2 ? (
                <Tag color="green">Publicada</Tag>
              ) : (
                <Tag color="orange">Borrador</Tag>
              ),
            width: 120,
          },
          {
            title: "Acciones",
            render: (n) => (
              <div className="actions">
                <NewsModalEdit id={n.noticiaId} />
                <NewsModalDLT id={n.noticiaId} />
              </div>
            ),
            width: 160,
          },
        ]}
      />
    </div>
  );
};
