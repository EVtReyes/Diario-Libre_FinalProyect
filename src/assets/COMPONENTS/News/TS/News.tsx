import { Table, Spin } from "antd";
import { useState } from "react";

import { NewsModalADD } from "./NewsModalADD";
import "../CSS/News.css";
import { NewsModalEdit } from "./NewsModalEDIT";
import { NewsModalDLT } from "./NewsModalDLT";
import { GetNewsQuery } from "../../../HOOKS/NewsQuery";

export const News = () => {
  const [pages, setPages] = useState(1);
  const [pagesize, setPagesize] = useState(10);

  const { data: notices, isLoading } = GetNewsQuery(pages, pagesize);

  if (isLoading) {
    return (
      <div className="news-loading">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <>
      <h1>Noticias</h1>
      <NewsModalADD />

      <div className="contenido">
        <Table
          rowKey="noticiaId"
          pagination={{
            current: notices?.page,
            pageSize: notices?.pagesize,
            total: notices?.total,
            onChange: (page, size) => {
              setPages(page);
              setPagesize(size);
            },
          }}
          dataSource={notices?.data}
          columns={[
            { title: "Título", dataIndex: "titulo", width: 150 },
            { title: "Resumen", dataIndex: "resumen", width: 200 },
            { title: "Contenido", dataIndex: "contenido" },
            {
              title: "Imagen",
              render: (r) => (
                <img
                  src={r.imagen}
                  style={{
                    width: 100,
                    height: 100,
                    objectFit: "cover",
                  }}
                />
              ),
            },
            {
              title: "Fecha",
              dataIndex: "fechaPublicacion",
              width: 200,
            },
            {
              title: "Reportero",
              render: (n) => n.reportero?.nombre,
              width: 120,
            },
            {
              title: "País",
              render: (n) => n.pais?.nombrePais,
              width: 125,
            },
            {
              title: "Categoría",
              render: (n) => n.categoria?.nombreCategoria,
              width: 150,
            },
            {
              title: "Acciones",
              render: (n) => (
                <>
                  <NewsModalEdit id={n.noticiaId} />
                  <span> </span>
                  <NewsModalDLT id={n.noticiaId} />
                </>
              ),
              width: 150,
            },
          ]}
        />
      </div>
    </>
  );
};
