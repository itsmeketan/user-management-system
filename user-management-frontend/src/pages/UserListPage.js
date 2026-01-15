import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserList from '../components/UserList';
import { getUsers, deleteUser } from '../api/userApi';

function UserListPage() {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();
  const LIMIT = 5;

  // 🔹 FETCH USERS BASED ON PAGE
  const fetchUsers = async (page) => {
    const res = await getUsers(page, LIMIT);

    setUsers(Array.isArray(res.data.data) ? res.data.data : []);
    setCurrentPage(res.data.currentPage);
    setTotalPages(res.data.totalPages);
  };

  // 🔹 LOAD INITIAL PAGE
  useEffect(() => {
    fetchUsers(1);
  }, []);

  // 🔹 DELETE USER
  const handleDelete = async (id) => {
    await deleteUser(id);
    fetchUsers(currentPage);
  };

  // 🔹 NEXT PAGE (THIS WAS THE BUG)
  const nextPage = () => {
    if (currentPage < totalPages) {
      const next = currentPage + 1;
      fetchUsers(next);
    }
  };

  // 🔹 PREVIOUS PAGE
  const prevPage = () => {
    if (currentPage > 1) {
      const prev = currentPage - 1;
      fetchUsers(prev);
    }
  };

  return (
    <>
      <div className="page-title">User List</div>

      <button
        className="btn btn-primary"
        onClick={() => navigate('/add')}
        style={{ marginBottom: '15px' }}
      >
        Add User
      </button>

      <UserList
        users={users}
        onDelete={handleDelete}
        onEdit={(id) => navigate(`/edit/${id}`)}
      />

      {/* 🔹 PAGINATION CONTROLS */}
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          style={{ marginRight: '10px' }}
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          style={{ marginLeft: '10px' }}
        >
          Next
        </button>
      </div>
    </>
  );
}

export default UserListPage;
