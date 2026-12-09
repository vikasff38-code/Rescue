import axios from 'axios';

const studentClient = axios.create({
  baseURL: '/api/students',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

function normalizeError(error) {
  const responseData = error?.response?.data;
  const fieldErrors = responseData?.errors && typeof responseData.errors === 'object'
    ? responseData.errors
    : {};

  let message = responseData?.message;
  if (!message && error?.code === 'ECONNABORTED') {
    message = 'The request timed out. Please try again.';
  }
  if (!message && !error?.response) {
    message = 'Could not connect to the server. Check that the backend is running and try again.';
  }
  if (!message) {
    message = error?.message || 'Something went wrong. Please try again.';
  }

  return { message, fieldErrors };
}

async function requestData(request) {
  try {
    const response = await request();
    return response.data;
  } catch (error) {
    throw normalizeError(error);
  }
}

export function createStudent(data) {
  return requestData(() => studentClient.post('', data));
}

export function getAllStudents(page, size, sortBy, sortDir) {
  return requestData(() => studentClient.get('', {
    params: { page, size, sortBy, sortDir },
  }));
}

export function getStudentById(id) {
  return requestData(() => studentClient.get(`/${id}`));
}

export function updateStudent(id, data) {
  return requestData(() => studentClient.put(`/${id}`, data));
}

export function deleteStudent(id) {
  return requestData(() => studentClient.delete(`/${id}`));
}

export function searchStudents(name, page, size) {
  return requestData(() => studentClient.get('/search', {
    params: { name, page, size },
  }));
}
