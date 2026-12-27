const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

async function request(path, options = {}) {
  const response = await fetch(API_BASE_URL + path, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || 'Request failed')
  }

  return data
}

export function registerUser(userData) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  })
}

export function loginUser(userData) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(userData),
  })
}

export function logoutUser() {
  return request('/auth/logout', {
    method: 'POST',
  })
}

export function getMe() {
  return request('/auth/me')
}

export function getWorkflows() {
  return request('/workflows')
}

export function createWorkflow(title) {
  return request('/workflows', {
    method: 'POST',
    body: JSON.stringify({ title }),
  })
}

export function deleteWorkflow(id) {
  return request('/workflows/' + id, {
    method: 'DELETE',
  })
}

export function getActions(workflowId) {
  return request('/workflows/' + workflowId + '/actions')
}

export function createAction(workflowId, title) {
  return request('/workflows/' + workflowId + '/actions', {
    method: 'POST',
    body: JSON.stringify({ title }),
  })
}

export function updateAction(workflowId, actionId, updates) {
  return request('/workflows/' + workflowId + '/actions/' + actionId, {
    method: 'PUT',
    body: JSON.stringify(updates),
  })
}

export function deleteAction(workflowId, actionId) {
  return request('/workflows/' + workflowId + '/actions/' + actionId, {
    method: 'DELETE',
  })
}