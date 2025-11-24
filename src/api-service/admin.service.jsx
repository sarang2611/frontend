import axios from 'axios';
import API_BASE_URL from './apiConfig';

const getAuthHeaders = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  console.log(user)
  return { Authorization: `Bearer ${user?.token}` };
};

const AdminService = {
  // Category APIs
  createCategory: (data) =>
    axios.post(`${API_BASE_URL}/admin/category/create`, data, {
      headers: getAuthHeaders()
    }),

  editCategory: (categoryId, data) =>
    axios.put(`${API_BASE_URL}/admin/category/edit`, data, {
      headers: getAuthHeaders(),
      params: { categoryId }
    }),

  deleteCategory: (categoryId) =>
    axios.delete(`${API_BASE_URL}/admin/category/delete`, {
      headers: getAuthHeaders(),
      params: { categoryId }
    }),

  // Product APIs
  addProduct: (data) =>
    axios.post(`${API_BASE_URL}/admin/product/add`, data, {
      headers: getAuthHeaders()
    }),

  editProduct: (productId, data) =>
    axios.put(`${API_BASE_URL}/admin/product/edit`, data, {
      headers: getAuthHeaders(),
      params: { productId }
    }),
    
deleteProduct: (productId) =>
    axios.delete(`${API_BASE_URL}/admin/product/delete`, {
      headers: getAuthHeaders(),
      params: { productId }
    })
};

export default AdminService;
