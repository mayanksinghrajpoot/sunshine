import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Layout from './Layout';

export default function Settings() {
  const [profile, setProfile] = useState({ full_name: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://127.0.0.1:8000/users/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile({ full_name: res.data.full_name || '', email: res.data.email || '' });
      setLoading(false);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to fetch profile' });
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });
    
    try {
      const token = localStorage.getItem('token');
      await axios.put('http://127.0.0.1:8000/users/me', profile, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setSaving(false);
    } catch (err) {
      let errText = 'Failed to update profile';
      if (err.response?.data?.detail) {
        errText = typeof err.response.data.detail === 'string' 
          ? err.response.data.detail 
          : err.response.data.detail[0]?.msg;
      }
      setMessage({ type: 'error', text: errText });
      setSaving(false);
    }
  };

  return (
    <Layout>
      <div className="p-margin-mobile md:p-margin-desktop max-w-[800px] mx-auto">
        <div className="mb-lg">
          <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface mb-xs">Settings</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Update your personal account details.</p>
        </div>

        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 p-lg">
          {loading ? (
            <div className="text-center py-8 text-on-surface-variant">Loading profile...</div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-lg">
              {message.text && (
                <div className={`p-sm rounded-DEFAULT text-body-sm text-center ${message.type === 'error' ? 'bg-error-container text-on-error-container' : 'bg-green-100 text-green-800'}`}>
                  {message.text}
                </div>
              )}

              <div className="flex flex-col gap-xs">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="full_name">Full Name</label>
                <input 
                  className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" 
                  id="full_name" 
                  type="text"
                  value={profile.full_name}
                  onChange={(e) => setProfile({...profile, full_name: e.target.value})}
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label className="font-label-md text-label-md text-on-surface" htmlFor="email">Email Address</label>
                <input 
                  className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" 
                  id="email" 
                  type="email"
                  required
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                />
              </div>
              
              <div className="flex justify-end mt-md">
                <button 
                  disabled={saving}
                  className="bg-primary text-on-primary py-2 px-6 rounded-DEFAULT font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all disabled:opacity-50" 
                  type="submit"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
}
