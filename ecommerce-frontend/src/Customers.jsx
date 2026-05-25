import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from './Layout';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://127.0.0.1:8000/users/?limit=100', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCustomers(res.data.users);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch customers');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://127.0.0.1:8000/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchCustomers();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to delete user');
    }
  };

  return (
    <Layout>
      <div className="p-margin-mobile md:p-margin-desktop max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-lg gap-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg md:font-headline-xl md:text-headline-xl text-on-surface mb-xs">Customers</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">View and manage your platform users.</p>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th className="py-3 px-4 font-label-sm text-label-sm text-on-surface-variant font-semibold">ID</th>
                  <th className="py-3 px-4 font-label-sm text-label-sm text-on-surface-variant font-semibold">Name</th>
                  <th className="py-3 px-4 font-label-sm text-label-sm text-on-surface-variant font-semibold">Email</th>
                  <th className="py-3 px-4 font-label-sm text-label-sm text-on-surface-variant font-semibold text-center">Role</th>
                  <th className="py-3 px-4 font-label-sm text-label-sm text-on-surface-variant font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="font-body-sm text-body-sm text-on-surface divide-y divide-outline-variant">
                {loading && <tr><td colSpan="5" className="text-center py-8">Loading customers...</td></tr>}
                {error && <tr><td colSpan="5" className="text-center py-8 text-error">{error}</td></tr>}
                {!loading && !error && customers.length === 0 && (
                  <tr><td colSpan="5" className="text-center py-8">No customers found.</td></tr>
                )}
                
                {customers.map(user => (
                  <tr key={user.id} className="hover:bg-surface-container-lowest/50 transition-colors group">
                    <td className="py-3 px-4 text-on-surface-variant">#{user.id}</td>
                    <td className="py-3 px-4 font-medium">{user.full_name || 'N/A'}</td>
                    <td className="py-3 px-4 text-on-surface-variant">{user.email}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-[11px] font-bold uppercase">
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button onClick={() => handleDelete(user.id)} className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error-container rounded-md transition-colors opacity-0 group-hover:opacity-100" title="Delete">
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}
