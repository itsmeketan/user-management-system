import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getUserById, updateUser } from '../api/userApi';

function EditUserPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: '',
    email: '',
    age: '',
  });

  useEffect(() => {
    getUserById(id).then((res) => {
      setUser(res.data);
    });
  }, [id]);

  const handleUpdate = async () => {
    await updateUser(id, user);
    navigate('/');
  };

  return (
    <>
      <div className="page-title">Edit User</div>

      <input
        placeholder="Name"
        value={user.name}
        onChange={(e) =>
          setUser({ ...user, name: e.target.value })
        }
      />

      <input
        placeholder="Email"
        value={user.email}
        onChange={(e) =>
          setUser({ ...user, email: e.target.value })
        }
      />

      <input
        placeholder="Age"
        value={user.age}
        onChange={(e) =>
          setUser({ ...user, age: e.target.value })
        }
      />

      <button onClick={handleUpdate}>
        Update User
      </button>
    </>
  );
}

export default EditUserPage;
