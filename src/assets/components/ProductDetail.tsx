import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  return (
    <div>
      <h1>ProductDetail</h1>
      <h3>Id:{id}</h3>
    </div>
  );
}
