import { useState } from "react";
import API_BASE_URL from "./apiConfig";
import axios from "axios";

function ProductService() {
  const [isLoading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);

  const getAllCategories = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/category-service/category/get/all`);
      setCategories(response.data.response);
      setError(false);
    } catch (error) {
      setCategories([]);
      setError(true);
    }
    setLoading(false);
  };

  const getAllProducts = async () => {
    setLoading(true);
    setProducts([]);
    try {
      const response = await axios.get(`${API_BASE_URL}/product-service/product/get/all`);
      setProducts(response.data.response);
      setError(false);
    } catch (error) {
      setProducts([]);
      setError(true);
    }
    setLoading(false);
  };

  const getProductsByCategory = async (id) => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/product-service/product/get/byCategory`, {
        params: { id }
      });
      setProducts(response.data.response);
      setError(false);
    } catch (error) {
      setProducts([]);
      setError(true);
    }
    setLoading(false);
  };

  const searchProducts = async (key) => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/product-service/product/search`, {
        params: { searchKey: key }
      });
      setProducts(response.data.response);
      setError(false);
    } catch (error) {
      setProducts([]);
      setError(true);
    }
    setLoading(false);
  };

  return {
    getAllCategories,
    getAllProducts,
    getProductsByCategory,
    searchProducts,
    isLoading,
    categories,
    products,
    error
  };
}

export default ProductService;
