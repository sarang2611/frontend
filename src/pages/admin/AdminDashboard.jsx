import React, { useEffect, useState } from 'react';
import AdminService from '../../api-service/admin.service';
import ProductService from '../../api-service/product.service';
import './admin.css';
// import 'bootstrap/dist/css/bootstrap.min.css';

function AdminDashboard() {
  const [categoryName, setCategoryName] = useState('');
  const [editCategoryId, setEditCategoryId] = useState(null);
  const [productForm, setProductForm] = useState({
    productName: '',
    description: '',
    price: '',
    imageUrl: '',
    categoryId: ''
  });
  const [editProductId, setEditProductId] = useState(null);

  const {
    getAllCategories,
    getAllProducts,
    categories,
    products
  } = ProductService();

  useEffect(() => {
    getAllCategories();
    getAllProducts();
  }, []);

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    if (editCategoryId) {
      await AdminService.editCategory(editCategoryId, { name: categoryName });
    } else {
      await AdminService.createCategory({ name: categoryName });
    }
    setCategoryName('');
    setEditCategoryId(null);
    getAllCategories();
  };

  const handleDeleteCategory = async (id) => {
    await AdminService.deleteCategory(id);
    getAllCategories();
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    if (editProductId) {
      await AdminService.editProduct(editProductId, productForm);
    } else {
      await AdminService.addProduct(productForm);
    }
    setProductForm({ productName: '', description: '', price: '', imageUrl: '', categoryId: '' });
    setEditProductId(null);
    getAllProducts();
  };

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      {/* Category Section */}
      <section className="form-section">
        <h3>{editCategoryId ? 'Edit Category' : 'Create Category'}</h3>
        <form onSubmit={handleCategorySubmit} className="form-inline">
          <input
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            placeholder="Category Name"
            required
          />
          <button type="submit">
            {editCategoryId ? 'Update' : 'Create'}
          </button>
        </form>

        <ul className="list">
          {categories.map((cat) => (
            <li key={cat.id}>
              {cat.name}
              <div className="action-buttons">
                <button onClick={() => {
                  setCategoryName(cat.name);
                  setEditCategoryId(cat.id);
                }}>Edit</button>
                <button onClick={() => handleDeleteCategory(cat.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Product Section */}
      <section className="form-section">
        <h3>{editProductId ? 'Edit Product' : 'Add Product'}</h3>
        <form onSubmit={handleProductSubmit} className="form-grid">
          <input
            value={productForm.productName}
            onChange={(e) => setProductForm({ ...productForm, productName: e.target.value })}
            placeholder="Product Name"
            required
          />
          <input
            value={productForm.description}
            onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
            placeholder="Description"
            required
          />
          <input
            type="number"
            value={productForm.price}
            onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
            placeholder="Price"
            required
          />
          <input
            value={productForm.imageUrl}
            onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
            placeholder="Image URL"
            required
          />
          <select
            value={productForm.categoryId}
            onChange={(e) => setProductForm({ ...productForm, categoryId: e.target.value })}
            required
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option style={{ color: 'black' }} key={cat.id} value={cat.id}>
                {cat.name}
              </option>

            ))}
          </select>
          <button type="submit" className="submit-btn">
            {editProductId ? 'Update' : 'Add'}
          </button>
        </form>

        <ul className="list">
          {products.map((prod) => (
            <li key={prod.id}>
              {prod.productName} - ₹{prod.price}
              <button onClick={() => {
                setProductForm({
                  productName: prod.productName,
                  description: prod.description,
                  price: prod.price,
                  imageUrl: prod.imageUrl,
                  categoryId: prod.categoryId
                });
                setEditProductId(prod.id);
              }}>
                Edit
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default AdminDashboard;
