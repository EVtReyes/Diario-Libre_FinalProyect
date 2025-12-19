import { Table } from "antd";
import { useEffect, useState } from "react";
import "./CSS/Category.css";

import { CategoryModalADD } from "./CategoryModalADD";
import { CategoryModalEdit } from "./CategoryModalEDIT";
import { GetCategories, type categoryresponse } from "../../API/Category";
import { CategoryModaldtl } from "./CategoryModalDLT";
import "./CSS/Category.css";

export const Category = () => {
  const [pages, setpages] = useState(1);
  const [pagesize, setpagesize] = useState(10);
  const [categorias, setcategorias] = useState<categoryresponse>();

  useEffect(() => {
    GetCategories(pages, pagesize).then((data) => {
      setcategorias(data);
    });
  }, [pages, pagesize]);

  return (
    <>
      <div className="contenido">
        <h1>Categorias</h1>
        <CategoryModalADD />
        <Table
          style={{ marginTop: 10 }}
          pagination={{
            current: categorias?.page,
            pageSize: categorias?.pagesize,
            total: categorias?.total,
            onChange: (pages, pagesize) => {
              setpages(pages);
              setpagesize(pagesize);
            },
          }}
          dataSource={categorias?.data}
          columns={[
            { title: "Categoria", dataIndex: "nombreCategoria" },
            { title: "Descripcion", dataIndex: "descripcion" },
            { title: "Estado", render: (categoria) => categoria.estado.nombre },
            {
              title: "Acciones",
              render: (cat) => (
                <>
                  <CategoryModalEdit id={cat.categoriaId} />
                  <span> </span>
                  <CategoryModaldtl cat={cat.categoriaId} />
                </>
              ),
            },
          ]}
        ></Table>
      </div>
    </>
  );
};
