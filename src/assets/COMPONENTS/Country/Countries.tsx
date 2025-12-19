import { Table } from "antd";
import { useEffect, useState } from "react";

import { PaisModalEdit } from "./CountryModalEDIT";
import { PaisModalDLT } from "../Country/CountryModalDLT";

import { GetPaises, type paisresponse } from "../../API/Country";
import { PaisModalADD } from "./CountryModalADD";

export const Countries = () => {
  const [pages, setpages] = useState(1);
  const [pagesize, setpagesize] = useState(10);
  const [paises, setpaises] = useState<paisresponse>();

  useEffect(() => {
    GetPaises(pages, pagesize).then((data) => {
      setpaises(data);
    });
  }, [pages, pagesize]);

  return (
    <>
      <div className="contenido">
        <h1>Paises</h1>
        <PaisModalADD />

        <Table
          style={{ marginTop: 10 }}
          pagination={{
            current: paises?.page,
            pageSize: paises?.pagesize,
            total: paises?.total,
            onChange: (pages, pagesize) => {
              setpages(pages);
              setpagesize(pagesize);
            },
          }}
          dataSource={paises?.data}
          rowKey="paisId"
          columns={[
            { title: "País", dataIndex: "nombrePais" },
            { title: "Código ISO", dataIndex: "codigoIso" },
            { title: "Código Telefónico", dataIndex: "codigoTelefonico" },
            { title: "Región", dataIndex: "region" },
            { title: "Estado", render: (pais) => pais.estado.nombre },
            {
              title: "Acciones",
              render: (pais) => (
                <>
                  <PaisModalEdit id={pais.paisId} />
                  <span> </span>
                  <PaisModalDLT id={pais.paisId} />
                </>
              ),
            },
          ]}
        />
      </div>
    </>
  );
};
