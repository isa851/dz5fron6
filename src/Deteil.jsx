import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Deteil() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);


  return (
    <div>
      <p><b>First name:</b> {user?.name?.firstname}</p>
      <p><b>Username:</b> {user?.username}</p>
      <p><b>Email:</b> {user?.email}</p>
      <p><b>Phone:</b> {user?.phone}</p>

      <button onClick={() => navigate("/")}>
        Go back
      </button>
    </div>
  );
}

export default Deteil;
