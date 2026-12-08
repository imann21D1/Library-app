import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState.jsx";

function NotFoundPage() {
  return (
    <EmptyState icon="🧭" title="Сторінку не знайдено" text="Схоже, такої сторінки не існує.">
      <Link to="/" className="btn btn-primary">
        На головну
      </Link>
    </EmptyState>
  );
}

export default NotFoundPage;
