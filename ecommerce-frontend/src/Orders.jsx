import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from './Layout';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [filter, setFilter] = useState('all');

  // Hardcoded KPIs for the design matching
  const kpis = {
    total: 1248,
    revenue: "$4,520",
    pending: 42,
    shipped: 156
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://127.0.0.1:8000/orders/?limit=100', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data.orders);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch orders');
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.patch(`http://127.0.0.1:8000/orders/${id}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchOrders();
    } catch (err) {
      alert('Failed to update order status');
    }
  };

  const filteredOrders = orders.filter(order => filter === 'all' || order.status === filter);

  return (
    <Layout>
      <div className="p-margin-mobile md:p-margin-desktop max-w-[1600px] mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-lg gap-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg md:font-headline-xl md:text-headline-xl text-on-surface mb-xs">Orders</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Manage and track your customer orders.</p>
          </div>
          <div className="flex gap-sm w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-outline">search</span>
              <input className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-sm text-body-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="Search orders..." type="text"/>
            </div>
            <button className="bg-primary-container text-on-primary px-4 py-2 rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity flex items-center gap-sm whitespace-nowrap">
              <span className="material-symbols-outlined text-[18px]">download</span>
              Export
            </button>
          </div>
        </div>
        
        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md mb-xl">
          {/* Total Orders */}
          <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30 flex flex-col gap-sm">
            <div className="flex justify-between items-start">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Total Orders</span>
              <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
              </div>
            </div>
            <div className="font-headline-xl text-headline-xl text-on-surface">{kpis.total}</div>
            <div className="flex items-center gap-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px] text-green-600">trending_up</span>
              <span className="font-body-sm text-body-sm"><span className="text-green-600 font-medium">+12%</span> from last week</span>
            </div>
          </div>
          
          {/* Revenue Today */}
          <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30 flex flex-col gap-sm">
            <div className="flex justify-between items-start">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Revenue Today</span>
              <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined text-[18px]">payments</span>
              </div>
            </div>
            <div className="font-headline-xl text-headline-xl text-on-surface">{kpis.revenue}</div>
            <div className="flex items-center gap-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px] text-green-600">trending_up</span>
              <span className="font-body-sm text-body-sm"><span className="text-green-600 font-medium">+8%</span> from yesterday</span>
            </div>
          </div>
          
          {/* Pending */}
          <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30 flex flex-col gap-sm">
            <div className="flex justify-between items-start">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Pending Orders</span>
              <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px]">pending_actions</span>
              </div>
            </div>
            <div className="font-headline-xl text-headline-xl text-on-surface">{kpis.pending}</div>
            <div className="flex items-center gap-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px]">info</span>
              <span className="font-body-sm text-body-sm">Requires attention</span>
            </div>
          </div>
          
          {/* Shipped */}
          <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30 flex flex-col gap-sm">
            <div className="flex justify-between items-start">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Shipped Today</span>
              <div className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined text-[18px]">local_shipping</span>
              </div>
            </div>
            <div className="font-headline-xl text-headline-xl text-on-surface">{kpis.shipped}</div>
            <div className="flex items-center gap-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px] text-green-600">check_circle</span>
              <span className="font-body-sm text-body-sm">On schedule</span>
            </div>
          </div>
        </div>
        
        {/* Order Table Section */}
        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden">
          {/* Status Filter Tabs */}
          <div className="flex border-b border-outline-variant/50 overflow-x-auto no-scrollbar">
            {['all', 'pending', 'shipped', 'delivered', 'cancelled'].map(status => (
              <button 
                key={status}
                onClick={() => setFilter(status)}
                className={`px-md py-sm font-label-md text-label-md capitalize whitespace-nowrap transition-colors ${
                  filter === status 
                    ? 'text-primary border-b-2 border-primary' 
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {status === 'all' ? 'All Orders' : status}
              </button>
            ))}
          </div>
          
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-lowest border-b border-outline-variant/50">
                  <th className="py-sm px-md font-label-sm text-label-sm text-on-surface-variant">Order ID</th>
                  <th className="py-sm px-md font-label-sm text-label-sm text-on-surface-variant">Customer ID</th>
                  <th className="py-sm px-md font-label-sm text-label-sm text-on-surface-variant">Amount</th>
                  <th className="py-sm px-md font-label-sm text-label-sm text-on-surface-variant">Status</th>
                  <th className="py-sm px-md font-label-sm text-label-sm text-on-surface-variant text-right">Action</th>
                </tr>
              </thead>
              <tbody className="font-body-sm text-body-sm divide-y divide-outline-variant/30">
                {loading && (
                  <tr><td colSpan="5" className="text-center py-8">Loading orders...</td></tr>
                )}
                {error && (
                  <tr><td colSpan="5" className="text-center py-8 text-error">{error}</td></tr>
                )}
                {!loading && !error && filteredOrders.length === 0 && (
                  <tr><td colSpan="5" className="text-center py-8">No orders found.</td></tr>
                )}
                
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="py-md px-md font-medium text-on-surface">#ORD-{order.id}</td>
                    <td className="py-md px-md text-on-surface">User {order.user_id}</td>
                    <td className="py-md px-md text-on-surface font-medium">${order.total_price.toFixed(2)}</td>
                    <td className="py-md px-md">
                      {order.status === 'pending' && <span className="inline-flex items-center px-2 py-1 rounded-full text-[12px] font-medium bg-gray-100 text-gray-800 border border-gray-200">Pending</span>}
                      {order.status === 'processing' && <span className="inline-flex items-center px-2 py-1 rounded-full text-[12px] font-medium bg-blue-50 text-blue-700 border border-blue-200">Processing</span>}
                      {order.status === 'shipped' && <span className="inline-flex items-center px-2 py-1 rounded-full text-[12px] font-medium bg-amber-50 text-amber-700 border border-amber-200">Shipped</span>}
                      {order.status === 'delivered' && <span className="inline-flex items-center px-2 py-1 rounded-full text-[12px] font-medium bg-green-50 text-green-700 border border-green-200">Delivered</span>}
                      {order.status === 'cancelled' && <span className="inline-flex items-center px-2 py-1 rounded-full text-[12px] font-medium bg-red-50 text-red-700 border border-red-200">Cancelled</span>}
                    </td>
                    <td className="py-md px-md text-right">
                      {order.status === 'pending' && (
                         <button onClick={() => updateStatus(order.id, 'processing')} className="text-primary hover:text-primary-container font-label-md text-label-md transition-colors mr-2">Process</button>
                      )}
                      <button className="text-primary hover:text-primary-container font-label-md text-label-md transition-colors">View</button>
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
