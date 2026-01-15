import { useEffect, useState } from 'react';
import { getUsers, updateUser } from '../api/userApi';
import { useParams, useNavigate } from 'react-router-dom';

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: '',
    email: '',
    age: ''
  });

  useEffect(() => {
    getUsers().then(res => {
      const foundUser = res.data.find(u => u._id === id);
      if (foundUser) {
        setUser(foundUser);
      }
    });
  }, [id]);

  const submit = async () => {
    try {
      await updateUser(id, user);
      alert('User Updated Successfully');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Error updating user');
    }
  };

return (
  <div className="container">
    <h2>Edit User</h2>

    <input
      value={user.name}
      onChange={e => setUser({ ...user, name: e.target.value })}
    />

    <input
      value={user.email}
      onChange={e => setUser({ ...user, email: e.target.value })}
    />

    <input
      value={user.age}
      onChange={e => setUser({ ...user, age: e.target.value })}
    />

    <button className="primary" onClick={submit}>
      Update
    </button>

    <button className="secondary" onClick={() => navigate('/')}>
      Cancel
    </button>
  </div>
);

}

export default EditUser;
