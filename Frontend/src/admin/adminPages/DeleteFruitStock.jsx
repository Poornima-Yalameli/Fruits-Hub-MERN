import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function DeleteFruitStock() {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const deleteFruitStock = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        await fetch(`/api/fruits/${id}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        navigate("/admin/allFruits");
      } catch (err) {
        console.error("Error deleting fruit:", err);
      }
    };
    deleteFruitStock();
  }, [id, navigate]);
  return <div>Deleting fruit.......</div>;
}
export default DeleteFruitStock;
