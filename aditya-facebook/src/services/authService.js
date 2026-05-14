import api from './api';

const parseJwt = (token) => {
  if (!token) return null;
  try {
    const payload = token.split('.')[1];
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decoded);
  } catch {
    return null;
  }
};

const normalizeUserData = (data) => {
  if (!data) return null;
  const payload = parseJwt(data.token);
  return {
    ...data,
    name: data.name || data.username || payload?.name || payload?.username || payload?.email || payload?.sub || null,
    username: data.username || payload?.username || payload?.name || payload?.sub || null,
    email: data.email || payload?.email || null,
    token: data.token || payload?.token || null,
  };
};

const extractUserData = (response) => {
  if (!response?.data) return null;

  let data = response.data;

  if (data.data && typeof data.data === 'object') {
    if (data.data.user && typeof data.data.user === 'object') {
      data = {
        ...data.data.user,
        token: data.data.token || data.token || data.data.user.token,
      };
    } else {
      data = {
        ...data.data,
        token: data.data.token || data.token,
      };
    }
  } else if (data.user && typeof data.user === 'object') {
    data = {
      ...data.user,
      token: data.token || data.user.token,
    };
  }

  return data;
};

const login = async (email, password) => {
  try {
    const response = await api.post('/login', { email, password });
    console.log('LOGIN RESPONSE:', response.data);
    const userData = extractUserData(response) || response.data;
    const normalizedUser = normalizeUserData(userData);

    if (normalizedUser) {
      localStorage.setItem('user', JSON.stringify(normalizedUser));
      if (normalizedUser.token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${normalizedUser.token}`;
      }
    }

    return normalizedUser;
  } catch (error) {
    throw error.response?.data || error.message || 'Login failed';
  }
};

const register = async (userData) => {
  try {
    const response = await api.post('/register', {
      name: userData.name,
      email: userData.email,
      password: userData.password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message || 'Registration failed';
  }
};

const logout = () => {
  localStorage.removeItem('user');
};

const getCurrentUser = () => {
  const stored = localStorage.getItem('user');
  if (!stored) return null;
  try {
    return normalizeUserData(JSON.parse(stored));
  } catch {
    return null;
  }
};

const authService = {
  login,
  register,
  logout,
  getCurrentUser,
};

export default authService;
