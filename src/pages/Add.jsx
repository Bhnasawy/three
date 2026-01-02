

import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const Add = () => {
  let [product, setProduct] = useState({
    id: new Date(),
    name: "",
    price: 0,
    body: "",
    image: "",
    category: ""
  });

  let [errors, setErrors] = useState({});
  let navigate = useNavigate();

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); 
  };

  const validateForm = () => {
    let newErrors = {};

    if (!product.name.trim()) {
      newErrors.name = "Product name is required";
    } else if (product.name.length < 3) {
      newErrors.name = "Product name must be at least 3 characters";
    }

    if (!product.body.trim()) {
      newErrors.body = "Product body is required";
    } else if (product.body.length < 10) {
      newErrors.body = "Product body must be at least 10 characters";
    }

    if (!product.image.trim()) {
      newErrors.image = "Product image is required";
    } else if (
      !(
        product.image.startsWith("http") ||
        /\.(jpg|jpeg|png|gif)$/i.test(product.image)
      )
    ) {
      newErrors.image = "Enter a valid image (URL or like image.png)";
    }

    if (!product.category.trim()) {
      newErrors.category = "Product category is required";
    }

    if (!product.price || isNaN(product.price) || Number(product.price) <= 0) {
      newErrors.price = "Price must be a positive number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    await axios.post("http://localhost:3000/products", {
      ...product,
      price: Number(product.price),
    });
    toast.success("product add successfully");
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
    <>
      <div className="container d-flex justify-content-center">
        <div className="col-md-6">
          <h1 className="my-4 text-center">Add product Form</h1>
          <form onSubmit={handleSubmit} noValidate>
          
            <div className="mb-3">
              <label className="form-label">Product name</label>
              <input
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                value={product.name}
                onChange={handleChange}
                name="name"
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

      
            <div className="mb-3">
              <label className="form-label">Product body</label>
              <input
                type="text"
                className={`form-control ${errors.body ? "is-invalid" : ""}`}
                value={product.body}
                onChange={handleChange}
                name="body"
              />
              {errors.body && <div className="invalid-feedback">{errors.body}</div>}
            </div>

          
            <div className="mb-3">
              <label className="form-label">Product image</label>
              <input
                type="text"
                className={`form-control ${errors.image ? "is-invalid" : ""}`}
                value={product.image}
                onChange={handleChange}
                name="image"
              />
              {errors.image && <div className="invalid-feedback">{errors.image}</div>}
            </div>

          
            <div className="mb-3">
              <label className="form-label">Product category</label>
              <input
                type="text"
                className={`form-control ${errors.category ? "is-invalid" : ""}`}
                value={product.category}
                onChange={handleChange}
                name="category"
              />
              {errors.category && (
                <div className="invalid-feedback">{errors.category}</div>
              )}
            </div>

      
            <div className="mb-3">
              <label className="form-label">Product price</label>
              <input
                type="number"
                className={`form-control ${errors.price ? "is-invalid" : ""}`}
                value={product.price}
                onChange={handleChange}
                name="price"
              />
              {errors.price && <div className="invalid-feedback">{errors.price}</div>}
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Submit
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Add;


