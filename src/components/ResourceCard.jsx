import { useNavigate } from "react-router-dom";

function ResourceCard({ resource }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <img src={resource.image} alt={resource.name} />

      <h3>{resource.name}</h3>

      <p className={resource.available ? "available" : "notAvailable"}>
        {resource.available ? "Available" : "Not Available"}
      </p>

      <button
        disabled={!resource.available}
        onClick={() => navigate(`/booking/${resource.id}`)}
      >
        Book
      </button>
    </div>
  );
}

export default ResourceCard;