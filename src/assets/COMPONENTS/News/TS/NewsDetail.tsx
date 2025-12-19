import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Spin, Typography, Divider } from "antd";
import HeaderNews from "./HeaderNews";
import { GetnewsById, type news } from "../../../API/News";
import "../CSS/NewsDetails.css";

const { Title, Paragraph, Text } = Typography;

export const NewsDetails = () => {
  const params = useParams();
  const [notice, setNotice] = useState<news | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params.id) return;

    GetnewsById(+params.id!)
      .then((data) => setNotice(data))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <>
        <HeaderNews hideControls={true} />
        <div className="news-detail-loading">
          <Spin size="large" />
        </div>
      </>
    );
  }

  if (!notice) {
    return (
      <>
        <HeaderNews hideControls={true} />
        <div className="news-detail-error">
          <Title level={3}>Noticia no encontrada</Title>
        </div>
      </>
    );
  }

  const fecha = new Date(notice.fechaPublicacion).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <HeaderNews hideControls={true} />

      <article className="news-detail-container">
        <Text className="news-detail-category">
          {notice.categoria?.nombreCategoria}
        </Text>

        <Title className="news-detail-title">{notice.titulo}</Title>

        <div className="news-detail-meta">
          <Text>{fecha}</Text>
          <Divider type="vertical" />
          <Text>{notice.pais?.nombrePais}</Text>
        </div>

        {notice.imagen && (
          <div className="news-detail-image-wrapper">
            <img src={notice.imagen} alt={notice.titulo} />
          </div>
        )}

        <Paragraph className="news-detail-summary">{notice.resumen}</Paragraph>

        <Divider />

        <Paragraph className="news-detail-content">
          {notice.contenido}
        </Paragraph>
      </article>
    </>
  );
};
