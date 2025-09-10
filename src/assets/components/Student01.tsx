import { useParams } from "react-router-dom";

export default function Student01() {
  const { name } = useParams();
  return (
    <div>
      <h1>Student:{name}</h1>
    </div>
  );
}
