import { useNavigate } from "react-router-dom";
import type { news } from "../../../API/News";
import "../CSS/NewsCard.css";

interface NewsCardProps {
  card: news;
}

export const Newscard = ({ card }: NewsCardProps) => {
  const navigate = useNavigate();

  const fechaSinHora = new Date(card.fechaPublicacion).toLocaleDateString(
    "es-ES",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const handleClick = () => {
    navigate(`details/${card.noticiaId}`);
  };

  return (
    <article
      className="dl-card"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
    >
      <span className="dl-category">{card.categoria?.nombreCategoria}</span>

      <h2 className="dl-title">{card.titulo}</h2>

      <div className="dl-image-wrapper">
        <img src={card.imagen} alt={card.titulo} />
        <span className="dl-play">▶</span>
      </div>

      <p className="dl-footer">
        <span className="dl-arrow">▶</span>
        {fechaSinHora}
      </p>
    </article>
  );
};
