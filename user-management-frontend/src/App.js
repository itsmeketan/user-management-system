import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import UserListPage from './pages/UserListPage';
import AddUserPage from './pages/AddUserPage';
import EditUserPage from './pages/EditUserPage';

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        {/* Header */}
        <div className="header">
          <div className="header-title">User Management System</div>
          <div className="nav">
            <Link to="/">User List</Link>
            <Link to="/add">Add User</Link>
          </div>
        </div>

        {/* Page Content */}
        <div className="page-container">
          <Routes>
            <Route path="/" element={<UserListPage />} />
            <Route path="/add" element={<AddUserPage />} />
            <Route path="/edit/:id" element={<EditUserPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
