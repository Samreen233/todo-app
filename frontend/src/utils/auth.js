export const getToken = () => localStorage.getItem('token');
export const isAuthenticated = () => !!getToken();
export const removeToken = () => localStorage.removeItem('token');
