import { useEffect, useState } from "react";
import { Layout, Row, Col, Card, Statistic, Spin } from "antd";
import { Pie, Column, Bar } from "@ant-design/charts";

import { GetNews, type newsResponse } from "../../../API/News";
import { GetCategories, type categoryresponse } from "../../../API/Category";
import { GetPaises, type paisresponse } from "../../../API/Country";
import { GetReporteros, type reporterresponse } from "../../../API/Reporter";

const { Header, Content } = Layout;

export const DashboardAntCharts = () => {
  const [loading, setLoading] = useState(true);
  const [news, setNews] = useState<newsResponse>();
  const [categories, setCategories] = useState<categoryresponse>();
  const [countries, setCountries] = useState<paisresponse>();
  const [reporters, setReporters] = useState<reporterresponse>();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const newsData = await GetNews(1, 1000);
      const categoriesData = await GetCategories(1, 1000);
      const countriesData = await GetPaises(1, 1000);
      const reportersData = await GetReporteros(1, 1000);

      setNews(newsData);
      setCategories(categoriesData);
      setCountries(countriesData);
      setReporters(reportersData);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) return <Spin size="large" style={{ marginTop: 100 }} />;

  // Datos para gráficos
  const newsByCategory = categories?.data.map((cat) => ({
    type: cat.nombreCategoria,
    value:
      news?.data.filter((n) => n.categoriaId === cat.categoriaId).length || 0,
  }));

  const newsByCountry = countries?.data.map((c) => ({
    country: c.nombrePais,
    value: news?.data.filter((n) => n.paisId === c.paisId).length || 0,
  }));

  const newsByReporter = reporters?.data.map((r) => ({
    reporter: r.nombre,
    value:
      news?.data.filter((n) => n.reporteroId === r.reporteroId).length || 0,
  }));

  // Configuración de gráficos Ant Charts
  const pieConfig = {
    appendPadding: 10,
    data: newsByCategory,
    angleField: "value",
    colorField: "type",
    radius: 0.8,
    label: {
      type: "outer",
      content: "{name} ({percentage})",
    },
    interactions: [{ type: "element-active" }],
  };

  const columnConfig = {
    data: newsByCountry,
    xField: "country",
    yField: "value",
    label: {
      position: "middle",
      style: {
        fill: "#FFFFFF",
        opacity: 0.6,
      },
    },
    meta: {
      country: { alias: "País" },
      value: { alias: "Noticias" },
    },
  };

  const barConfig = {
    data: newsByReporter,
    xField: "value",
    yField: "reporter",
    seriesField: "reporter",
    label: {
      position: "middle",
      layout: [{ type: "interval-adjust-position" }],
    },
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ color: "white", fontSize: 24 }}>
        Dashboard de Noticias
      </Header>
      <Content style={{ margin: 16 }}>
        <Row gutter={16}>
          <Col span={6}>
            <Card>
              <Statistic title="Total Noticias" value={news?.total || 0} />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="Total Categorías"
                value={categories?.total || 0}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic title="Total Países" value={countries?.total || 0} />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="Total Reporteros"
                value={reporters?.total || 0}
              />
            </Card>
          </Col>
        </Row>

        <Row gutter={16} style={{ marginTop: 24 }}>
          <Col span={12}>
            <Card title="Noticias por Categoría">
              <Pie {...pieConfig} />
            </Card>
          </Col>

          <Col span={12}>
            <Card title="Noticias por País">
              <Column {...columnConfig} />
            </Card>
          </Col>
        </Row>

        <Row gutter={16} style={{ marginTop: 24 }}>
          <Col span={24}>
            <Card title="Noticias por Reportero">
              <Bar {...barConfig} />
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};
