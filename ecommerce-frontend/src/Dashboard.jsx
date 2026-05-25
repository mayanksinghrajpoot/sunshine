import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from './Layout';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, customers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };
      
      const [prodRes, orderRes, usersRes] = await Promise.all([
        axios.get('http://127.0.0.1:8000/products/?limit=1', { headers }),
        axios.get('http://127.0.0.1:8000/orders/?limit=1', { headers }),
        axios.get('http://127.0.0.1:8000/users/?limit=1', { headers })
      ]);
      
      setStats({
        products: prodRes.data.total,
        orders: orderRes.data.total,
        customers: usersRes.data.total
      });
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch dashboard stats', err);
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="p-margin-mobile md:p-margin-desktop max-w-[1600px] mx-auto">
        <div className="mb-lg">
          <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface mb-xs">Overview</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Welcome back to your Admin Dashboard.</p>
        </div>

        {loading ? (
          <div className="text-center py-10">Loading statistics...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {/* Products KPI */}
            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-[0px_1px_3px_rgba(0,0,0,0.05)] border border-outline-variant flex flex-col gap-sm">
              <div className="flex justify-between items-start">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Total Products</span>
                <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
                  <span className="material-symbols-outlined text-[18px]">inventory_2</span>
                </div>
              </div>
              <div className="font-headline-xl text-headline-xl text-on-surface">{stats.products}</div>
              <Link to="/products" className="text-primary hover:underline font-label-md mt-2 inline-block">Manage products →</Link>
            </div>

            {/* Orders KPI */}
            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-[0px_1px_3px_rgba(0,0,0,0.05)] border border-outline-variant flex flex-col gap-sm">
              <div className="flex justify-between items-start">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Total Orders</span>
                <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
                </div>
              </div>
              <div className="font-headline-xl text-headline-xl text-on-surface">{stats.orders}</div>
              <Link to="/orders" className="text-primary hover:underline font-label-md mt-2 inline-block">View orders →</Link>
            </div>

            {/* Customers KPI */}
            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-[0px_1px_3px_rgba(0,0,0,0.05)] border border-outline-variant flex flex-col gap-sm">
              <div className="flex justify-between items-start">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Total Customers</span>
                <div className="w-8 h-8 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container">
                  <span className="material-symbols-outlined text-[18px]">group</span>
                </div>
              </div>
              <div className="font-headline-xl text-headline-xl text-on-surface">{stats.customers}</div>
              <Link to="/customers" className="text-primary hover:underline font-label-md mt-2 inline-block">View customers →</Link>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
