import { useParams } from "react-router-dom";

export default function Team() {
  const { teamId } = useParams();
  return (
    <div>
      <h3>Team</h3>
      <p>id:{teamId}</p>
    </div>
  );
}
