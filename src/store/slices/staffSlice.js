import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../config/api';

// Get all staff
export const getAllStaff = createAsyncThunk(
  'staff/getAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/staff/getall');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch staff');
    }
  }
);

// Get one staff
export const getOneStaff = createAsyncThunk(
  'staff/getOne',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/staff/getone/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch staff');
    }
  }
);

// Create staff
export const createStaff = createAsyncThunk(
  'staff/create',
  async (staffData, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/createnew', staffData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to create staff');
    }
  }
);

// Update staff
export const updateStaff = createAsyncThunk(
  'staff/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/staff/update/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to update staff');
    }
  }
);

// Delete staff
export const deleteStaff = createAsyncThunk(
  'staff/delete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/staff/delete/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || 'Failed to delete staff');
    }
  }
);

const staffSlice = createSlice({
  name: 'staff',
  initialState: {
    staffList: [],
    selectedStaff: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedStaff: (state) => {
      state.selectedStaff = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get all staff
      .addCase(getAllStaff.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllStaff.fulfilled, (state, action) => {
        state.loading = false;
        state.staffList = action.payload;
      })
      .addCase(getAllStaff.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get one staff
      .addCase(getOneStaff.fulfilled, (state, action) => {
        state.selectedStaff = action.payload;
      })
      // Create staff
      .addCase(createStaff.fulfilled, (state, action) => {
        state.staffList.push(action.payload.user);
      })
      // Update staff
      .addCase(updateStaff.fulfilled, (state, action) => {
        const index = state.staffList.findIndex(s => s.id === action.payload.user.id);
        if (index !== -1) {
          state.staffList[index] = action.payload.user;
        }
      })
      // Delete staff
      .addCase(deleteStaff.fulfilled, (state, action) => {
        state.staffList = state.staffList.filter(s => s.id !== action.payload);
      });
  },
});

export const { clearError, clearSelectedStaff } = staffSlice.actions;
export default staffSlice.reducer;