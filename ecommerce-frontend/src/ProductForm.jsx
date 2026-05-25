import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Layout from './Layout';

export default function ProductForm() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    stock: 0,
    category: '',
    image_url: ''
  });
  
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditing) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://127.0.0.1:8000/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Handle null values
      const p = res.data;
      setFormData({
        name: p.name || '',
        description: p.description || '',
        price: p.price || 0,
        stock: p.stock || 0,
        category: p.category || '',
        image_url: p.image_url || ''
      });
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch product details.');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let finalValue = value;
    if (type === 'number') {
      finalValue = value === '' ? 0 : Number(value);
    }
    setFormData(prev => ({ ...prev, [name]: finalValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };
      
      const payload = { ...formData };
      if (!payload.image_url) delete payload.image_url;
      if (!payload.description) delete payload.description;
      if (!payload.category) delete payload.category;

      if (isEditing) {
        await axios.put(`http://127.0.0.1:8000/products/${id}`, payload, { headers });
      } else {
        await axios.post('http://127.0.0.1:8000/products/', payload, { headers });
      }
      navigate('/products');
    } catch (err) {
      let errText = 'Failed to save product.';
      if (err.response?.data?.detail) {
        errText = typeof err.response.data.detail === 'string' 
          ? err.response.data.detail 
          : err.response.data.detail[0]?.msg || errText;
      }
      setError(errText);
      setSaving(false);
    }
  };

  return (
    <Layout>
      <div className="p-margin-mobile md:p-margin-desktop max-w-[800px] mx-auto">
        <div className="flex items-center gap-sm mb-lg">
          <Link to="/products" className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <div>
            <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface mb-xs">
              {isEditing ? 'Edit Product' : 'Add New Product'}
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {isEditing ? `Editing product #${id}` : 'Fill in the details to create a new product.'}
            </p>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 p-lg">
          {loading ? (
            <div className="text-center py-8 text-on-surface-variant">Loading product data...</div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-lg">
              {error && (
                <div className="p-sm rounded-DEFAULT bg-error-container text-on-error-container text-body-sm text-center">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="flex flex-col gap-xs md:col-span-2">
                  <label className="font-label-md text-label-md text-on-surface" htmlFor="name">Product Name *</label>
                  <input 
                    className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" 
                    id="name" name="name" type="text" required value={formData.name} onChange={handleChange}
                  />
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface" htmlFor="price">Price ($) *</label>
                  <input 
                    className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" 
                    id="price" name="price" type="number" step="0.01" min="0" required value={formData.price} onChange={handleChange}
                  />
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface" htmlFor="stock">Stock Quantity *</label>
                  <input 
                    className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" 
                    id="stock" name="stock" type="number" min="0" required value={formData.stock} onChange={handleChange}
                  />
                </div>

                <div className="flex flex-col gap-xs md:col-span-2">
                  <label className="font-label-md text-label-md text-on-surface" htmlFor="category">Category</label>
                  <input 
                    className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" 
                    id="category" name="category" type="text" value={formData.category} onChange={handleChange} placeholder="e.g. Electronics"
                  />
                </div>
                
                <div className="flex flex-col gap-xs md:col-span-2">
                  <label className="font-label-md text-label-md text-on-surface" htmlFor="image_url">Image URL</label>
                  <input 
                    className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" 
                    id="image_url" name="image_url" type="url" value={formData.image_url} onChange={handleChange} placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="flex flex-col gap-xs md:col-span-2">
                  <label className="font-label-md text-label-md text-on-surface" htmlFor="description">Description</label>
                  <textarea 
                    className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors min-h-[120px]" 
                    id="description" name="description" value={formData.description} onChange={handleChange}
                  />
                </div>
              </div>
              
              <div className="flex justify-end gap-sm mt-md pt-md border-t border-outline-variant/30">
                <Link to="/products" className="py-2 px-6 rounded-DEFAULT font-label-md text-label-md hover:bg-surface-container-high transition-colors text-on-surface">
                  Cancel
                </Link>
                <button 
                  disabled={saving}
                  className="bg-primary text-on-primary py-2 px-6 rounded-DEFAULT font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all disabled:opacity-50" 
                  type="submit"
                >
                  {saving ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
}
