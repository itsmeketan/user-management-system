import { useState } from 'react';
import { createUser } from '../api/userApi';
import { useNavigate } from 'react-router-dom';

function AddUser() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: '',
    email: '',
    age: ''
  });

  const submit = async () => {
    if (!user.name || !user.email) {
      alert('Name and Email are required');
      return;
    }

    try {
      await createUser(user);
      alert('User Created Successfully');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Error creating user');
    }
  };

  return (
    <>
      <h2>Add User</h2>

      <input
        placeholder="Name"
        value={user.name}
        onChange={e => setUser({ ...user, name: e.target.value })}
      />

      <br />

      <input
        placeholder="Email"
        value={user.email}
        onChange={e => setUser({ ...user, email: e.target.value })}
      />

      <br />

      <input
        placeholder="Age"
        value={user.age}
        onChange={e => setUser({ ...user, age: e.target.value })}
      />

      <br />

      <button onClick={submit}>Save</button>
      <button onClick={() => navigate('/')}>Cancel</button>
    </>
  );
}

export default AddUser;
