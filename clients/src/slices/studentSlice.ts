import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import type { Student } from '../features/students/types';

const API_URL = 'http://localhost:8080/students';

interface StudentState {
  students: Student[];
  loading: boolean;
  error?: string;
}

const initialState: StudentState = {
  students: [],
  loading: false,
  error: undefined,
};

export const fetchStudents = createAsyncThunk('students/fetch', async () => {
  const res = await axios.get<Student[]>(API_URL);
  return res.data;
});

export const addStudent = createAsyncThunk(
  'students/add',
  async (student: Omit<Student, 'id'>) => {
    const res = await axios.post<Student>(API_URL, student);
    return res.data;
  }
);

export const updateStudent = createAsyncThunk(
  'students/update',
  async (student: Student) => {
    const res = await axios.put<Student>(`${API_URL}/${student.id}`, student);
    return res.data;
  }
);

export const deleteStudent = createAsyncThunk('students/delete', async (id: number) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchStudents.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchStudents.fulfilled, (state, action: PayloadAction<Student[]>) => {
      state.students = action.payload;
      state.loading = false;
    });
    builder.addCase(fetchStudents.rejected, (state, action) => {
      state.error = action.error.message;
      state.loading = false;
    });

    // Add
    builder.addCase(addStudent.fulfilled, (state, action: PayloadAction<Student>) => {
      state.students.unshift(action.payload);
    });

    // Update
    builder.addCase(updateStudent.fulfilled, (state, action: PayloadAction<Student>) => {
      state.students = state.students.map((s) =>
        s.id === action.payload.id ? action.payload : s
      );
    });

    // Delete
    builder.addCase(deleteStudent.fulfilled, (state, action: PayloadAction<number>) => {
      state.students = state.students.filter((s) => s.id !== action.payload);
    });
  },
});

export default studentSlice.reducer;
