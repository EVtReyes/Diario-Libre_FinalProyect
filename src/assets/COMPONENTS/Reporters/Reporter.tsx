import { Table } from "antd";
import { useEffect, useState } from "react";
import { GetReporteros, type reporterresponse } from "../../API/Reporter";
import { ReporteroModalADD } from "./ReporterModalADD";
import { ReporteroModalEdit } from "./ReporterModalEDIT";
import { ReporteroModalDLT } from "./ReporterModalDLT";

export const Reporters = () => {
  const [pages, setpages] = useState(1);
  const [pagesize, setpagesize] = useState(10);
  const [reporteros, setReporteros] = useState<reporterresponse>();

  useEffect(() => {
    GetReporteros(pages, pagesize).then((data) => setReporteros(data));
  }, [pages, pagesize]);

  return (
    <>
      <div className="contenido">
        <h1>Reporteros</h1>
        <ReporteroModalADD />

        <Table
          style={{ marginTop: 10 }}
          pagination={{
            current: reporteros?.page,
            pageSize: reporteros?.pagesize,
            total: reporteros?.total,
            onChange: (pages, pagesize) => {
              setpages(pages);
              setpagesize(pagesize);
            },
          }}
          rowKey="reporteroId"
          dataSource={reporteros?.data}
          columns={[
            { title: "Nombre", dataIndex: "nombre" },
            {
              title: "Foto",
              render: (r) => (
                <img
                  src={r.fotoPersonal}
                  style={{ width: 50, height: 50, objectFit: "cover" }}
                ></img>
              ),
            },
            { title: "Biografía", dataIndex: "biografia" },
            { title: "Email", dataIndex: "email" },
            { title: "Estado", render: (r) => r.estado?.nombre },
            {
              title: "Acciones",
              render: (r) => (
                <>
                  <ReporteroModalEdit id={r.reporteroId} />
                  <span> </span>
                  <ReporteroModalDLT id={r.reporteroId} />
                </>
              ),
            },
          ]}
        />
      </div>
    </>
  );
};
