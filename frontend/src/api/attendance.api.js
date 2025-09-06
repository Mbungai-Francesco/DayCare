import axios from 'axios';

const API_BASE_URL = 'http://localhost:3337/api/attendance';

// Create a new attendance record
export const createAttendance = async (attendanceData) => {
  try {
    const response = await axios.post(API_BASE_URL, attendanceData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get all attendance records
export const getAllAttendance = async () => {
  try {
    const response = await axios.get(API_BASE_URL);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get attendance by baby ID
export const getAttendanceByBabyId = async (babyId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/baby_id/${babyId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get attendance by date
export const getAttendanceByDate = async (date) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/date/${date}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Update attendance record
export const updateAttendance = async (attendanceId, updateData) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/${attendanceId}`, updateData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Delete attendance record
export const deleteAttendance = async (attendanceId) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/${attendanceId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};