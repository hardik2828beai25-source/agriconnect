import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useListings } from '../context/ListingsContext';

const CATEGORIES = ['Grains', 'Cash Crops', 'Oilseeds', 'Pulses', 'Vegetables', 'Fruits', 'Spices', 'Other'];

const EMPTY_FORM = {
  name: '',
  category: '',
  quantity: '',
  price: '',
  location: '',
  description: '',
};

// Money formatting, e.g. 125000 -> "1,25,000"
const formatMoney = (value) =>
  value.toLocaleString('en-IN', { maximumFractionDigits: 2 });

function SellCrop() {
  const { profile } = useAuth();
  const { addListing } = useListings();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [savedListing, setSavedListing] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Only logged-in users can sell.
  if (!profile) {
    return (
      <div className="section">
        <div className="container sell-container">
          <div className="card sell-card sell-login-required">
            <h2 className="auth-title">Please login to sell your crop</h2>
            <p className="section-sub">You need an AgriConnect account to list a crop.</p>
            <Link to="/login" className="btn btn-primary">Login / Register</Link>
          </div>
        </div>
      </div>
    );
  }

  const quantity = parseFloat(form.quantity);
  const price = parseFloat(form.price);
  // Total amount = quantity (kg) x price per kg, rounded to 2 decimals.
  const total = quantity > 0 && price > 0 ? Math.round(quantity * price * 100) / 100 : 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Enter the crop name';
    if (!form.category) e.category = 'Choose a category';
    if (!(quantity > 0)) e.quantity = 'Enter a quantity greater than 0';
    if (!(price > 0)) e.price = 'Enter a price greater than 0';
    if (!form.location.trim()) e.location = 'Enter the location';
    if (form.description.trim().length < 10) e.description = 'Add a short description (at least 10 characters)';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      document.getElementById(`sell-${firstInvalid}`)?.focus();
      return;
    }
    const listing = addListing({
      crop: form.name.trim(),
      category: form.category,
      quantityKg: quantity,
      pricePerKg: price,
      location: form.location.trim(),
      description: form.description.trim(),
      total,
    });
    setSavedListing(listing);
  };

  // "Delete Your Crop": after the user confirms in the popup, clear the whole form.
  const confirmDelete = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setShowDeleteConfirm(false);
  };

  const sellAnother = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setSavedListing(null);
  };

  if (savedListing) {
    return (
      <div className="section">
        <div className="container sell-container">
          <div className="card sell-card sell-success">
            <h2 className="auth-title">✅ Your crop is listed!</h2>
            <p className="section-sub">
              {savedListing.crop} — {formatMoney(savedListing.quantityKg)} kg at ₹
              {formatMoney(savedListing.pricePerKg)}/kg
            </p>
            <p className="sell-total-amount">Total: ₹{formatMoney(savedListing.total)}</p>
            <div className="sell-actions">
              <Link to="/marketplace" className="btn btn-primary">View in Marketplace</Link>
              <Link to="/dashboard" className="btn btn-secondary">My Listings</Link>
              <button type="button" className="btn btn-secondary" onClick={sellAnother}>
                Sell Another Crop
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const field = (id) => ({
    id: `sell-${id}`,
    name: id,
    value: form[id],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[id]),
  });

  return (
    <div className="section">
      <div className="container sell-container">
        <div className="section-header">
          <span className="eyebrow">Sell Your Crop</span>
          <h2 className="section-title">List your crop for buyers</h2>
          <p className="section-sub">Fill in the details — we calculate the total amount for you.</p>
        </div>

        <div className="card sell-card">
          <form onSubmit={handleSubmit} noValidate aria-label="Sell your crop">
            <div className="form-group">
              <label htmlFor="sell-name">Crop Name</label>
              <input {...field('name')} type="text" placeholder="e.g. Wheat" />
              {errors.name && <span className="form-error" role="alert">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="sell-category">Crop Category</label>
              <select {...field('category')}>
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.category && <span className="form-error" role="alert">{errors.category}</span>}
            </div>

            <div className="sell-row">
              <div className="form-group">
                <label htmlFor="sell-quantity">Quantity (kg)</label>
                <input {...field('quantity')} type="number" min="0" step="any" placeholder="e.g. 500" />
                {errors.quantity && <span className="form-error" role="alert">{errors.quantity}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="sell-price">Price per kg (₹)</label>
                <input {...field('price')} type="number" min="0" step="any" placeholder="e.g. 24.5" />
                {errors.price && <span className="form-error" role="alert">{errors.price}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="sell-location">Location</label>
              <input {...field('location')} type="text" placeholder="Village / city, state" />
              {errors.location && <span className="form-error" role="alert">{errors.location}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="sell-description">Description</label>
              <textarea
                {...field('description')}
                rows="4"
                placeholder="Quality, variety, harvest date, anything buyers should know..."
              />
              {errors.description && <span className="form-error" role="alert">{errors.description}</span>}
            </div>

            <div className="sell-total" aria-live="polite">
              <div>
                <p className="sell-total-label">Total amount</p>
                <p className="sell-total-formula">
                  {quantity > 0 && price > 0
                    ? `${formatMoney(quantity)} kg × ₹${formatMoney(price)}/kg`
                    : 'Quantity × Price per kg'}
                </p>
              </div>
              <p className="sell-total-amount">₹{formatMoney(total)}</p>
            </div>

            <div className="sell-buttons">
              <button type="submit" className="btn btn-primary">
                🌾 List Your Crop
              </button>
              <button
                type="button"
                className="btn btn-secondary sell-delete-btn"
                onClick={() => setShowDeleteConfirm(true)}
              >
                🗑 Delete Your Crop
              </button>
            </div>
          </form>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="sell-popup-overlay" onClick={() => setShowDeleteConfirm(false)}>
          <div
            className="sell-popup"
            role="alertdialog"
            aria-labelledby="sell-delete-title"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="sell-popup-icon">🗑</p>
            <h3 id="sell-delete-title">Are you sure you want to delete your crop?</h3>
            <p>All the details you entered will be cleared. This cannot be undone.</p>
            <div className="sell-popup-actions">
              <button type="button" className="btn btn-danger sell-confirm-delete" onClick={confirmDelete}>
                Yes, Delete
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowDeleteConfirm(false)}>
                No, Keep It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SellCrop;
