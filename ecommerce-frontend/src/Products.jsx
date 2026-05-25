import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Layout from './Layout';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://127.0.0.1:8000/products/?limit=100', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(res.data.products);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch products');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://127.0.0.1:8000/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchProducts();
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  return (
    <Layout>
      <div className="p-margin-mobile md:p-margin-desktop max-w-[1600px] mx-auto">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-lg gap-md">
          <div>
            <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface mb-xs">Products</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Manage your inventory, pricing, and availability.</p>
          </div>
          <Link 
            to="/products/new"
            className="flex items-center gap-xs bg-primary-container text-on-primary hover:bg-primary transition-colors py-2 px-4 rounded-lg font-label-md text-label-md shadow-sm"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            Add product
          </Link>
        </div>

        {/* Controls Area */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_1px_3px_rgba(0,0,0,0.05)] border border-outline-variant p-md mb-lg flex flex-col md:flex-row gap-md justify-between items-center">
          <div className="flex flex-col sm:flex-row gap-md w-full md:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
              <input className="w-full pl-10 pr-3 py-2 bg-surface border border-outline-variant rounded-lg focus:border-primary focus:ring-1 focus:ring-primary font-body-sm text-body-sm text-on-surface transition-all" placeholder="Search products..." type="text"/>
            </div>
          </div>
          <div className="flex items-center gap-sm text-on-surface-variant font-body-sm text-body-sm self-start md:self-auto">
            <span>Showing {products.length} products</span>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_1px_3px_rgba(0,0,0,0.05)] border border-outline-variant overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th className="py-3 px-4 font-label-sm text-label-sm text-on-surface-variant font-semibold">ID</th>
                  <th className="py-3 px-4 font-label-sm text-label-sm text-on-surface-variant font-semibold">Name</th>
                  <th className="py-3 px-4 font-label-sm text-label-sm text-on-surface-variant font-semibold text-right">Price</th>
                  <th className="py-3 px-4 font-label-sm text-label-sm text-on-surface-variant font-semibold text-center">Stock</th>
                  <th className="py-3 px-4 font-label-sm text-label-sm text-on-surface-variant font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="font-body-sm text-body-sm text-on-surface divide-y divide-outline-variant">
                {loading && (
                  <tr><td colSpan="5" className="text-center py-8">Loading products...</td></tr>
                )}
                {error && (
                  <tr><td colSpan="5" className="text-center py-8 text-error">{error}</td></tr>
                )}
                {!loading && !error && products.length === 0 && (
                  <tr><td colSpan="5" className="text-center py-8">No products found.</td></tr>
                )}
                
                {products.map(product => (
                  <tr key={product.id} className="hover:bg-surface-container-lowest/50 transition-colors group">
                    <td className="py-3 px-4 text-on-surface-variant">#{product.id}</td>
                    <td className="py-3 px-4 font-medium">{product.name}</td>
                    <td className="py-3 px-4 text-right">${product.price.toFixed(2)}</td>
                    <td className="py-3 px-4 text-center">
                      {product.stock > 10 ? (
                        <span className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-green-100 text-green-800 font-label-sm text-[11px] font-bold">
                          In Stock ({product.stock})
                        </span>
                      ) : product.stock > 0 ? (
                        <span className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-yellow-100 text-yellow-800 font-label-sm text-[11px] font-bold">
                          Low Stock ({product.stock})
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-[11px] font-bold">
                          Out of Stock
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link to={`/products/${product.id}/edit`} className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-md transition-colors" title="Edit">
                          <span className="material-symbols-outlined text-[18px]">edit</span>
                        </Link>
                        <button onClick={() => handleDelete(product.id)} className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error-container rounded-md transition-colors" title="Delete">
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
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
