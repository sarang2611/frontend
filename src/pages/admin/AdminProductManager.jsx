import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../../api-service/apiConfig';
import './adminProd.css';

function AdminProductManager() {
    const user = JSON.parse(localStorage.getItem("user"));
    const [products, setProducts] = useState([]);
    const [productName, setProductName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [message, setMessage] = useState('');
    const [editingProductId, setEditingProductId] = useState(null);

   const fetchProducts = async () => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${user?.token}`
      }
    };
    const response = await axios.get(`${API_BASE_URL}/product-service/admin/product/all`, config);
    setProducts(response.data.response);
  } catch (err) {
    console.error("Error fetching products", err);
  }
};



    useEffect(() => {
        fetchProducts();
    }, []);

    const handleAddOrUpdateProduct = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: { Authorization: `Bearer ${user?.token}` }
            };

            const productData = { productName, description, price, imageUrl, categoryId };

            if (editingProductId) {
                await axios.put(`${API_BASE_URL}/product-service/admin/product/edit?productId=${editingProductId}`, productData, config);
                setMessage('Product updated successfully!');
            } else {
                await axios.post(`${API_BASE_URL}/product-service/admin/product/add`, productData, config);
                setMessage('Product added successfully!');
            }

            resetForm();
            fetchProducts();
        } catch (err) {
            console.error(err);
            setMessage('Error saving product.');
        }
    };

    const handleEdit = (product) => {
        setEditingProductId(product.id);
        setProductName(product.productName);
        setDescription(product.description);
        setPrice(product.price);
        setImageUrl(product.imageUrl);
        setCategoryId(product.categoryId);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API_BASE_URL}/product-service/admin/product/delete?productId=${id}`, {
                headers: { Authorization: `Bearer ${user?.token}` }
            });
            setMessage('Product deleted successfully!');
            fetchProducts();
        } catch (err) {
            console.error(err);
            setMessage('Error deleting product.');
        }
    };

    const resetForm = () => {
        setEditingProductId(null);
        setProductName('');
        setDescription('');
        setPrice('');
        setImageUrl('');
        setCategoryId('');
    };

    return (
        <div className="admin-container">
            <h2>Admin Product Management</h2>
            <form className="admin-form" onSubmit={handleAddOrUpdateProduct}>
                <input value={productName} onChange={e => setProductName(e.target.value)} placeholder="Product Name" required />
                <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" required />
                <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Price" required type="number" />
                <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="Image URL" required />
                <input value={categoryId} onChange={e => setCategoryId(e.target.value)} placeholder="Category ID" required />
                <button type="submit">{editingProductId ? 'Update Product' : 'Add Product'}</button>
                {editingProductId && (
                    <button type="button" className="cancel-btn" onClick={resetForm}>Cancel</button>
                )}
            </form>

            {message && <p className="admin-message">{message}</p>}

            <h3>Product List</h3>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Image</th>
                        <th>Category ID</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product.id}>
                            <td>{product.productName}</td>
                            <td>{product.description}</td>
                            <td>{product.price}</td>
                            <td><img src={product.imageUrl} alt={product.productName} width="50" /></td>
                            <td>{product.categoryId}</td>
                            <td>
                                <button className="edit-btn" onClick={() => handleEdit(product)}>Edit</button>
                                <button className="delete-btn" onClick={() => handleDelete(product.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminProductManager;
