import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { createStudent, updateStudent, getAllStudents } from '../../store/slices/studentSlice';

const StudentForm = ({ student, onClose }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    roll_no: '',
    firstname: '',
    middlename: '',
    lastname: '',
    age: '',
    email: '',
    mobileno: '',
    course: '',
    year: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (student) {
      setFormData({
        roll_no: student.roll_no || '',
        firstname: student.firstname || '',
        middlename: student.middlename || '',
        lastname: student.lastname || '',
        age: student.age || '',
        email: student.email || '',
        mobileno: student.mobileno || '',
        course: student.course || '',
        year: student.year || '',
      });
    }
  }, [student]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (student) {
        await dispatch(updateStudent({ id: student.id, data: formData })).unwrap();
      } else {
        await dispatch(createStudent(formData)).unwrap();
      }
      await dispatch(getAllStudents());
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Roll Number *
          </label>
          <input
            type="text"
            name="roll_no"
            required
            value={formData.roll_no}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g., 2024001"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Age *
          </label>
          <input
            type="number"
            name="age"
            required
            value={formData.age}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g., 20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First Name *
          </label>
          <input
            type="text"
            name="firstname"
            required
            value={formData.firstname}
            onChange={handleChange}
            className="input-field"
            placeholder="John"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Middle Name *
          </label>
          <input
            type="text"
            name="middlename"
            required
            value={formData.middlename}
            onChange={handleChange}
            className="input-field"
            placeholder="Michael"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Name *
          </label>
          <input
            type="text"
            name="lastname"
            required
            value={formData.lastname}
            onChange={handleChange}
            className="input-field"
            placeholder="Doe"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email *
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
          Mobile Number *
        </label>
        <input
          type="tel"
          name="mobileno"
          required
          value={formData.mobileno}
          onChange={handleChange}
          className="input-field"
          placeholder="1234567890"
          maxLength="11"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Course *
          </label>
          <input
            type="text"
            name="course"
            required
            value={formData.course}
            onChange={handleChange}
            className="input-field"
            placeholder="Computer Science"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Year *
          </label>
          <select
            name="year"
            required
            value={formData.year}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Select Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>
        </div>
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 btn-primary"
        >
          {loading ? 'Saving...' : student ? 'Update Student' : 'Add Student'}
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

export default StudentForm;