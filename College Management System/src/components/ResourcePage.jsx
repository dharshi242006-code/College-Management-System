import { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';

/**
 * Generic CRUD page.
 * config = { title, endpoint, fields:[{name,label,type,required,options,optionsEndpoint,optionLabel,optionValue}],
 *            columns:[{key,label,render}], listKey? }
 */
export default function ResourcePage({ config }) {
  const { title, endpoint, fields, columns } = config;

  const [items, setItems] = useState([]);
  const [lookups, setLookups] = useState({});
  const [form, setForm] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const emptyForm = useMemo(
    () => Object.fromEntries(fields.map((f) => [f.name, ''])),
    [fields]
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setItems(await api(endpoint));
      const lookupFields = fields.filter((f) => f.optionsEndpoint);
      const entries = await Promise.all(
        lookupFields.map(async (f) => [f.name, await api(f.optionsEndpoint)])
      );
      setLookups(Object.fromEntries(entries));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [endpoint, fields]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    setForm(emptyForm);
    setEditingId(null);
  }, [load, emptyForm]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const body = { ...form };
      fields.forEach((f) => {
        if (f.type === 'number' && body[f.name] !== '') body[f.name] = Number(body[f.name]);
      });
      if (editingId) {
        await api(`${endpoint}/${editingId}`, { method: 'PUT', body });
        setSuccess(`${config.singular} updated`);
      } else {
        await api(endpoint, { method: 'POST', body });
        setSuccess(`${config.singular} added`);
      }
      setForm(emptyForm);
      setEditingId(null);
      setItems(await api(endpoint));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (item) => {
    const next = {};
    fields.forEach((f) => {
      const v = item[f.name];
      next[f.name] = v && typeof v === 'object' ? v._id : (v ?? '');
    });
    setForm(next);
    setEditingId(item._id);
    setSuccess('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete this ${config.singular.toLowerCase()}?`)) return;
    setError('');
    setSuccess('');
    try {
      await api(`${endpoint}/${id}`, { method: 'DELETE' });
      setItems(items.filter((i) => i._id !== id));
      setSuccess(`${config.singular} deleted`);
    } catch (err) {
      setError(err.message);
    }
  };

  const filtered = items.filter((i) =>
    JSON.stringify(i).toLowerCase().includes(search.toLowerCase())
  );

  const renderInput = (f) => {
    if (f.type === 'select') {
      const opts = f.optionsEndpoint
        ? (lookups[f.name] || []).map((o) => ({ value: o[f.optionValue], label: o[f.optionLabel] }))
        : f.options.map((o) => ({ value: o, label: o }));
      return (
        <select name={f.name} value={form[f.name] ?? ''} onChange={handleChange} required={f.required}>
          <option value="">-- Select --</option>
          {opts.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      );
    }
    return (
      <input
        name={f.name}
        type={f.type || 'text'}
        value={form[f.name] ?? ''}
        onChange={handleChange}
        required={f.required}
        min={f.type === 'number' ? 0 : undefined}
      />
    );
  };

  return (
    <>
      <h1>{title}</h1>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-ok">{success}</div>}

      <form className="card form-grid" onSubmit={handleSubmit}>
        <h3 className="span-all">{editingId ? `Edit ${config.singular}` : `Add ${config.singular}`}</h3>
        {fields.map((f) => (
          <label key={f.name}>
            {f.label}
            {f.required && ' *'}
            {renderInput(f)}
          </label>
        ))}
        <div className="span-all actions">
          <button className="btn" type="submit">{editingId ? 'Update' : 'Add'}</button>
          {editingId && (
            <button
              type="button"
              className="btn btn-light"
              onClick={() => { setEditingId(null); setForm(emptyForm); }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="card">
        <div className="table-head">
          <h3>All {title} ({filtered.length})</h3>
          <input
            className="search"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {loading ? (
          <p>Loading...</p>
        ) : filtered.length === 0 ? (
          <p className="muted">No records found.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {columns.map((c) => <th key={c.key}>{c.label}</th>)}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item._id}>
                    {columns.map((c) => (
                      <td key={c.key}>{c.render ? c.render(item) : item[c.key]}</td>
                    ))}
                    <td className="actions">
                      <button className="btn btn-sm" onClick={() => handleEdit(item)}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
