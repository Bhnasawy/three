

import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

const Model = () => {
  let [product, setProduct] = useState({ id: new Date(), name: "",price: 0, body: "",image: "", category: ""});

  let navigate = useNavigate();
  let { id } = useParams();

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    async function getData() {
      let { data } = await axios.get("http://localhost:3000/products/" + id);
      setProduct(() => data);
    }
    getData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put("http://localhost:3000/products/" + id, product);

    toast.success("Product edited successfully");
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
    <div
      className="min-vh-50 d-flex justify-content-center align-items-center">
      

    
      <div className="modal fade"id="exampleModal"tabIndex="-1"aria-labelledby="exampleModalLabel"aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content rounded-3 shadow-lg border-0" style={{ background: "linear-gradient(135deg, #7ad9de 0%, #abbd6a 100%)", color: "#fff" }} >
           <div className="modal-header bg-primary text-white rounded-top-1   ">
              <h1 className="modal-title fs-5 fw-bold " id="exampleModalLabel " > Edit Product</h1>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close" ></button>
            </div>

            <div className="modal-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold" style={{ color: 'black' }}> Product name</label>
                  <input type="text" className="form-control rounded-3" value={product.name}onChange={handleChange} name="name" />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold"style={{ color: 'black' }}>Product body</label>
                  <input type="text" className="form-control rounded-3" value={product.body} onChange={handleChange}  name="body" />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold"style={{ color: 'black' }}>Product image</label>
                  <input type="text" className="form-control rounded-3" value={product.image} onChange={handleChange}  name="image"/>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold"style={{ color: 'black' }}>  Product category </label>
                  <input type="text" className="form-control rounded-3" value={product.category} onChange={handleChange} name="category" />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold"style={{ color: 'black' }}>Product price</label>
                <input type="text"  className="form-control rounded-3"  value={product.price}  onChange={handleChange} name="price" /></div>

                <div className="modal-footer border-0">
     <button type="button"className="btn btn-secondary rounded-3 px-4" data-bs-dismiss="modal" > Close </button>
      <button  type="submit" className="btn btn-danger rounded-3 px-4"  data-bs-dismiss="modal" >   Edit   </button>

          
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Model;

