import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../config/api';

// Get all students
export const getAllStudents = createAsyncThunk(
  'student/getAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/student/getall');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch students');
    }
  }
);

// Get one student
export const getOneStudent = createAsyncThunk(
  'student/getOne',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/student/getone/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch student');
    }
  }
);

// Create student
export const createStudent = createAsyncThunk(
  'student/create',
  async (studentData, { rejectWithValue }) => {
    try {
      const response = await api.post('/student/createnew', studentData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to create student');
    }
  }
);

// Update student
export const updateStudent = createAsyncThunk(
  'student/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/student/update/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to update student');
    }
  }
);

// Delete student
export const deleteStudent = createAsyncThunk(
  'student/delete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/student/delete/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to delete student');
    }
  }
);

const studentSlice = createSlice({
  name: 'student',
  initialState: {
    studentList: [],
    selectedStudent: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedStudent: (state) => {
      state.selectedStudent = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get all students
      .addCase(getAllStudents.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.studentList = action.payload;
      })
      .addCase(getAllStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get one student
      .addCase(getOneStudent.fulfilled, (state, action) => {
        state.selectedStudent = action.payload;
      })
      // Create student
      .addCase(createStudent.fulfilled, (state, action) => {
        state.studentList.push(action.payload.user);
      })
      // Update student
      .addCase(updateStudent.fulfilled, (state, action) => {
        const index = state.studentList.findIndex(s => s.id === action.payload.id);
        if (index !== -1) {
          state.studentList[index] = action.payload;
        }
      })
      // Delete student
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.studentList = state.studentList.filter(s => s.id !== action.payload);
      });
  },
});

export const { clearError, clearSelectedStudent } = studentSlice.actions;
export default studentSlice.reducer;