import getToken from './getToken';

const DEFAULT_API_BASE_URL = 'http://localhost:5001/api'

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/$/, '')

export async function apiRequest(
  path,
  { method = 'GET', body, token, headers = {} } = {}
) {
  const requestHeaders = new Headers(headers)

  if (body !== undefined && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json')
  }

  if (token) {
    requestHeaders.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: requestHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const payload = await response.json().catch(() => null)

  if (!response.ok || !payload?.success) {
    throw new ApiError(payload?.error || 'Request failed', response.status)
  }

  return payload.data
}


// ================= ======================// 

export async function getDashboardInfo() {
  const token = getToken();

  try {
    return await apiRequest('/dashboard-info', {
      method: 'GET',
      token,
    });

  } catch (error) {
    console.warn('API call failed, using fallback function:', error.message);

    return [
      { label: "TOTAL QUESTIONS", value: 100, unit: "" },
      { label: "ACTIVE USERS", value: 50, unit: "" },
      { label: "AVG SCORE", value: 10, unit: "%" },
      { label: "CATEGORIES", value: 16, unit: "" }
    ];
  }
}

export function getAdminQuestions() {

  const token = getToken();

  return apiRequest('/questions', {
    method: 'GET',
    token,
  });
}

export function getAllCategories() {

  const token = getToken();

  return apiRequest('/categories', {
    method: 'GET',
    token,
  });

}

export function getAllUsers() {
  const token = getToken();

  return apiRequest('/users', {
    method: 'GET',
    token,
  });
}

export function getQuizQuestions(categoryId) {
  const token = getToken();

  return apiRequest(`/quiz/category/${categoryId}`, {
    method: 'GET',
    token,
  });
}

export function submitQuizAttempt({ categoryId, answers }) {
  const token = getToken();

  return apiRequest('/quiz/submit', {
    method: 'POST',
    token,
    body: { categoryId, answers },
  });
}

export function createCategory(data) {
  const token = getToken();

  return apiRequest('/categories', {
    method: 'POST',
    token,
    body: data,
  });
}

export function updateCategory(id, data) {
  const token = getToken();

  return apiRequest(`/categories/${id}`, {
    method: 'PUT',
    token,
    body: data,
  });
}

export function deleteCategory(id) {
  const token = getToken();

  return apiRequest(`/categories/${id}`, {
    method: 'DELETE',
    token,
  });
}

export function createQuestion(data) {
  const token = getToken();

  return apiRequest(`/questions/`, {
    method: 'POST',
    token,
    body: data,
  });
}

export function updateQuestion(id, data) {
  const token = getToken();

  return apiRequest(`/questions/${id}`, {
    method: 'PUT',
    token,
    body: data,
  });
}

export function deleteQuestion(id) {
  const token = getToken();

  return apiRequest(`/questions/${id}`, {
    method: 'DELETE',
    token,
  });
}

// ==================== ATTEMPTS APIs ====================

export function getUserAttempts() {
  const token = getToken();
  
  return apiRequest('/attempts/all', {
    method: 'GET',
    token,
  });
}

export function getAttemptsByCategory(categoryId) {
  const token = getToken();

  return apiRequest(`/attempts/category/${categoryId}`, {
    method: 'GET',
    token,
  });
}

export function getAttemptDetail(attemptId) {
  const token = getToken();

  return apiRequest(`/attempts/${attemptId}`, {
    method: 'GET',
    token,
  });
}

export function getAttemptStats(categoryId = null) {
  const token = getToken();
  const query = categoryId ? `?categoryId=${categoryId}` : '';

  return apiRequest(`/attempts/stats${query}`, {
    method: 'GET',
    token,
  });
}

export function createBulkQuestions(data) {
  const token = getToken();

  return apiRequest(`/questions/bulk-import`, {
    method: 'POST',
    token,
    body: data,
  });
}
