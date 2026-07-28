import React, { useState, useEffect, useCallback } from 'react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { Search, Filter, Shield, User, Trash2 } from 'lucide-react';

const ManageUsers = () => {
  const { addToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (roleFilter !== 'All') params.role = roleFilter;
      if (search) params.search = search;
      
      const res = await api.get('/users', { params });
      setUsers(res.data.data);
    } catch (error) {
      addToast('Failed to load users', 'error');
    } finally {
      setLoading(false);
    }
  }, [roleFilter, search, addToast]);

  useEffect(() => {
    const delayFn = setTimeout(() => fetchUsers(), 400);
    return () => clearTimeout(delayFn);
  }, [fetchUsers]);

  const handleDelete = (user) => {
    setUserToDelete(user);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/users/${userToDelete._id}`);
      addToast('User deleted successfully', 'success');
      setDeleteModalOpen(false);
      fetchUsers();
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to delete user', 'error');
    } finally {
      setDeleting(false);
      setUserToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-bold text-slate-100">User Management</h2>
        <p className="text-sm text-slate-400 mt-1">View and manage citizen and administrator accounts.</p>
      </div>

      <div className="glass-panel p-4 rounded-xl flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>
        <div className="relative w-full sm:w-48">
          <Filter className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="input-field pl-9">
            <option value="All">All Roles</option>
            <option value="citizen">Citizens</option>
            <option value="admin">Administrators</option>
          </select>
        </div>
      </div>

      {loading ? (
        <Spinner text="Loading users..." />
      ) : users.length === 0 ? (
        <EmptyState title="No users found" description="No accounts match your criteria." />
      ) : (
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full custom-table">
              <thead>
                <tr>
                  <th>User Details</th>
                  <th>Contact Info</th>
                  <th>Role</th>
                  <th>Joined Date</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td>
                      <div className="font-semibold text-slate-200 mb-0.5">{u.name}</div>
                      <div className="text-xs text-slate-500">{u.address || 'No address provided'}</div>
                    </td>
                    <td>
                      <div className="text-sm text-slate-300">{u.email}</div>
                      <div className="text-xs text-slate-500">{u.phone || 'No phone'}</div>
                    </td>
                    <td>
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        u.role === 'admin' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {u.role === 'admin' ? <Shield className="w-3 h-3" /> : <User className="w-3 h-3" />}
                        {u.role}
                      </div>
                    </td>
                    <td className="text-xs text-slate-400">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="text-right">
                      <button
                        onClick={() => handleDelete(u)}
                        className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        loading={deleting}
        title="Delete User Account"
        message={`Are you sure you want to delete ${userToDelete?.name}? This will also permanently erase all complaints submitted by this user.`}
        confirmText="Erase User"
        type="danger"
      />
    </div>
  );
};

export default ManageUsers;
