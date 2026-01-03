// import { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { getAllStaff, deleteStaff } from '../store/slices/staffSlice';
// import { Plus, Edit, Trash2, Search, Mail, Shield } from 'lucide-react';
// import Navbar from '../components/Layout/Navbar';
// import LoadingSpinner from '../components/UI/LoadingSpinner';
// import Modal from '../components/UI/Modal';
// import StaffForm from '../components/Forms/StaffForm';

// const Staff = () => {
//   const dispatch = useDispatch();
//   const { staffList, loading } = useSelector((state) => state.staff);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedStaff, setSelectedStaff] = useState(null);
//   const [deleteConfirm, setDeleteConfirm] = useState(null);

//   useEffect(() => {
//     dispatch(getAllStaff());
//   }, [dispatch]);

//   const filteredStaff = staffList.filter(
//     (staff) =>
//       staff.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       staff.email?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleEdit = (staff) => {
//     setSelectedStaff(staff);
//     setIsModalOpen(true);
//   };

//   const handleAdd = () => {
//     setSelectedStaff(null);
//     setIsModalOpen(true);
//   };

//   const handleDelete = async (id) => {
//     await dispatch(deleteStaff(id));
//     setDeleteConfirm(null);
//   };

//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//     setSelectedStaff(null);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">Staff Management</h1>
//             <p className="mt-1 text-sm text-gray-600">
//               Manage staff members and their permissions
//             </p>
//           </div>
//           <button onClick={handleAdd} className="btn-primary flex items-center space-x-2">
//             <Plus className="h-5 w-5" />
//             <span>Add Staff Member</span>
//           </button>
//         </div>

//         {/* Search Bar */}
//         <div className="mb-6">
//           <div className="relative">
//             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//               <Search className="h-5 w-5 text-gray-400" />
//             </div>
//             <input
//               type="text"
//               placeholder="Search by name or email..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="input-field pl-10"
//             />
//           </div>
//         </div>

//         {loading ? (
//           <LoadingSpinner />
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredStaff.length === 0 ? (
//               <div className="col-span-full text-center py-12">
//                 <p className="text-gray-500">No staff members found</p>
//               </div>
//             ) : (
//               filteredStaff.map((staff, index) => (
//                 <div
//                   key={staff.id}
//                   className="card group hover:shadow-lg animate-slide-up"
//                   style={{ animationDelay: `${index * 50}ms` }}
//                 >
//                   <div className="flex justify-between items-start mb-4">
//                     <div className="flex-1">
//                       <div className="flex items-center space-x-2 mb-2">
//                         {staff.isAdmin && (
//                           <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full flex items-center space-x-1">
//                             <Shield className="h-3 w-3" />
//                             <span>Admin</span>
//                           </span>
//                         )}
//                         <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
//                           Active
//                         </span>
//                       </div>
//                       <h3 className="text-lg font-bold text-gray-900">{staff.name}</h3>
//                       <p className="text-sm text-gray-600 mt-1">Staff Member</p>
//                     </div>
//                   </div>

//                   <div className="space-y-2 mb-4">
//                     <div className="flex items-center text-sm text-gray-600">
//                       <Mail className="h-4 w-4 mr-2 text-gray-400" />
//                       <span className="truncate">{staff.email}</span>
//                     </div>
//                     <div className="text-sm text-gray-600">
//                       <span className="font-medium">Joined:</span>{' '}
//                       {new Date(staff.createdAt).toLocaleDateString()}
//                     </div>
//                   </div>

//                   <div className="flex space-x-2 pt-4 border-t border-gray-200">
//                     <button
//                       onClick={() => handleEdit(staff)}
//                       className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors"
//                     >
//                       <Edit className="h-4 w-4" />
//                       <span className="text-sm font-medium">Edit</span>
//                     </button>
//                     <button
//                       onClick={() => setDeleteConfirm(staff.id)}
//                       className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
//                     >
//                       <Trash2 className="h-4 w-4" />
//                       <span className="text-sm font-medium">Delete</span>
//                     </button>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         )}
//       </div>

//       {/* Staff Form Modal */}
//       <Modal
//         isOpen={isModalOpen}
//         onClose={handleCloseModal}
//         title={selectedStaff ? 'Edit Staff Member' : 'Add New Staff Member'}
//       >
//         <StaffForm staff={selectedStaff} onClose={handleCloseModal} />
//       </Modal>

//       {/* Delete Confirmation Modal */}
//       <Modal
//         isOpen={deleteConfirm !== null}
//         onClose={() => setDeleteConfirm(null)}
//         title="Confirm Delete"
//       >
//         <div className="space-y-4">
//           <p className="text-gray-600">
//             Are you sure you want to delete this staff member? This action cannot be undone.
//           </p>
//           <div className="flex space-x-3">
//             <button
//               onClick={() => handleDelete(deleteConfirm)}
//               className="flex-1 btn-danger"
//             >
//               Delete
//             </button>
//             <button
//               onClick={() => setDeleteConfirm(null)}
//               className="flex-1 btn-secondary"
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       </Modal>
//     </div>
//   );
// };

// export default Staff;

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllStaff, deleteStaff } from '../store/slices/staffSlice';
import { Plus, Edit, Trash2, Search, Mail, Shield } from 'lucide-react';
import Navbar from '../components/Layout/Navbar';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import Modal from '../components/UI/Modal';
import StaffForm from '../components/Forms/StaffForm';

const Staff = () => {
  const dispatch = useDispatch();
  const { staffList, loading } = useSelector((state) => state.staff);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    dispatch(getAllStaff());
  }, [dispatch]);

  const filteredStaff = staffList.filter(
    (staff) =>
      staff.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (e, staff) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedStaff(staff);
    setIsModalOpen(true);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedStaff(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDeleting(true);
    try {
      await dispatch(deleteStaff(deleteConfirm)).unwrap();
      setDeleteConfirm(null);
    } catch (error) {
      console.error('Failed to delete staff:', error);
      alert('Failed to delete staff member. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStaff(null);
  };

  const handleCloseDeleteModal = () => {
    if (!isDeleting) {
      setDeleteConfirm(null);
    }
  };

  const openDeleteConfirm = (e, staffId) => {
    e.preventDefault();
    e.stopPropagation();
    setDeleteConfirm(staffId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Staff Management</h1>
            <p className="mt-1 text-sm text-gray-600">
              Manage staff members and their permissions
            </p>
          </div>
          <button 
            type="button"
            onClick={handleAdd} 
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Add Staff Member</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStaff.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500">No staff members found</p>
              </div>
            ) : (
              filteredStaff.map((staff, index) => (
                <div
                  key={staff.id}
                  className="card group hover:shadow-lg animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {staff.isAdmin && (
                          <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full flex items-center space-x-1">
                            <Shield className="h-3 w-3" />
                            <span>Admin</span>
                          </span>
                        )}
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                          Active
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">{staff.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">Staff Member</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="h-4 w-4 mr-2 text-gray-400" />
                      <span className="truncate">{staff.email}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">Joined:</span>{' '}
                      {new Date(staff.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-4 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={(e) => handleEdit(e, staff)}
                      className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors"
                    >
                      <Edit className="h-4 w-4" />
                      <span className="text-sm font-medium">Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => openDeleteConfirm(e, staff.id)}
                      className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="text-sm font-medium">Delete</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Staff Form Modal */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={selectedStaff ? 'Edit Staff Member' : 'Add New Staff Member'}
        >
          <StaffForm staff={selectedStaff} onClose={handleCloseModal} />
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm !== null && (
        <Modal
          isOpen={deleteConfirm !== null}
          onClose={handleCloseDeleteModal}
          title="Confirm Delete"
        >
          <div className="space-y-4">
            <p className="text-gray-600">
              Are you sure you want to delete this staff member? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 btn-danger"
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
              <button
                type="button"
                onClick={handleCloseDeleteModal}
                disabled={isDeleting}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Staff;