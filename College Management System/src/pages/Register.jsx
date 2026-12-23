import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [profileImage, setProfileImage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please choose a JPG, PNG or WEBP image');
      e.target.value = '';
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setError('Image must be smaller than 3 MB');
      e.target.value = '';
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => setProfileImage(reader.result);
    reader.onerror = () => setError('Could not read this image. Please try another.');
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    setBusy(true);
    try {
      await register(form.name, form.email, form.password, profileImage);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card register-card" onSubmit={handleSubmit}>
        <h1>Create account</h1>
        <p className="muted">Join the College CMS</p>
        {error && <div className="alert alert-error">{error}</div>}

        <div className="profile-upload">
          <div className="profile-preview">
            {profileImage
              ? <img src={profileImage} alt="Profile preview" />
              : <span aria-hidden="true">👤</span>}
          </div>
          <label className="upload-label">
            Profile photo <span className="muted">(optional)</span>
            <input
              className="profile-file-input"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageChange}
            />
          </label>
          <small className="muted">JPG, PNG or WEBP · Max 3 MB</small>
          {profileImage && (
            <button type="button" className="btn btn-light btn-sm" onClick={() => setProfileImage('')}>
              Remove photo
            </button>
          )}
        </div>

        <label>Name<input value={form.name} onChange={set('name')} required autoFocus /></label>
        <label>Email<input type="email" value={form.email} onChange={set('email')} required /></label>
        <label>Password<input type="password" minLength={6} value={form.password} onChange={set('password')} required /></label>
        <label>Confirm password<input type="password" value={form.confirm} onChange={set('confirm')} required /></label>
        <button className="btn btn-block" disabled={busy}>
          {busy ? 'Creating...' : 'Register'}
        </button>
        <p className="muted">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
