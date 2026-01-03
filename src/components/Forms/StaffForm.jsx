import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { createStaff, updateStaff, getAllStaff } from '../../store/slices/staffSlice';

const StaffForm = ({ staff, onClose }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    isAdmin: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (staff) {
      setFormData({
        name: staff.name || '',
        email: staff.email || '',
        password: '',
        isAdmin: staff.isAdmin || false,
      });
    }
  }, [staff]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Don't send password if it's empty during update
      const dataToSend = { ...formData };
      if (staff && !dataToSend.password) {
        delete dataToSend.password;
      }

      if (staff) {
        await dispatch(updateStaff({ id: staff.id, data: dataToSend })).unwrap();
      } else {
        await dispatch(createStaff(dataToSend)).unwrap();
      }
      await dispatch(getAllStaff());
      onClose();
    } catch (err) {
      setError(err || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name *
        </label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="input-field"
          placeholder="John Doe"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Address *
        </label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="input-field"
          placeholder="john.doe@example.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password {staff ? '(leave empty to keep current)' : '*'}
        </label>
        <input
          type="password"
          name="password"
          required={!staff}
          value={formData.password}
          onChange={handleChange}
          className="input-field"
          placeholder={staff ? 'Enter new password' : 'Enter password'}
        />
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          name="isAdmin"
          id="isAdmin"
          checked={formData.isAdmin}
          onChange={handleChange}
          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
        />
        <label htmlFor="isAdmin" className="ml-2 block text-sm text-gray-700">
          Grant admin privileges
        </label>
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 btn-primary"
        >
          {loading ? 'Saving...' : staff ? 'Update Staff' : 'Add Staff'}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 btn-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default StaffForm;