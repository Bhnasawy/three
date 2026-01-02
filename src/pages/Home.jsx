


import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from '../components/Card';
import { useNavigate } from "react-router";

import './Home.css';

const Home = () => {
   let [products, setProducts] = useState([]);
   let [search, setSearch] = useState("");
   let [category, setCategory] = useState("all");
   let navigate = useNavigate();

   useEffect(() => {
      async function getData() {
         let { data } = await axios.get("http://localhost:3000/products");
         setProducts(() => data);
      }
      getData();
   }, []);

   const handleChange = (e) => {
      setSearch(e.target.value);
   };

   const handleChange1 = (e) => {
      setCategory(e.target.value);
   };

   const filtered = products.filter((product) => {
      if (search === "") {
         return category === "all" ? true : product.category.includes(category);
      } else {
         return product.name.includes(search);
      }
   });

   return (
      <>
         <div className="container">
            <h1 className="text-center my-5" style={{ textDecoration: 'underline', textUnderlineOffset: '5px' }}>Products Page</h1>
            <div className="mb-3 d-flex flex-column align-items-stretch">
               <div className="d-flex align-items-center gap-2 mb-3">
                  <label htmlFor="searchInput" className="form-label mb-1 fw-bold" style={{ fontSize: '18px' }}> Search  </label>
                  <input type="text" value={search} onChange={handleChange}id="searchInput" placeholder="Search products..."  className="form-control"  style={{ maxWidth: '200px', width: '100%' }} />
               </div>
               <div className="w-100 mb-3 text-center">
                  <select name="category" id="category" value={category}onChange={handleChange1} className="form-select d-inline-block" style={{ fontSize: '1.2rem', maxWidth: '300px', margin: '0 auto' }}>
                     <option value="all">All </option>
                     <option value="Electronics">Electronics</option>
                     <option value="Sports">Sports</option>
                     <option value="Home Appliances">Home Appliances</option>
                     <option value="Accessories">Accessories</option>
                     <option value="Furniture">Furniture</option>
                     <option value="Fashion">Fashion</option>
                  </select>
               </div>
               <div className="d-flex justify-content-end w-100">
                <button onClick={() => navigate("/products/new")} className="btn btn-primary px-3">Add product </button>
               </div>
            </div>

            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 gap-4 justify-content-between">
               {filtered.map((p) => (
                  <Card key={p.id} product={p}>
                  <button onClick={() => navigate(`/products/${p.id}`)}className="btn btn-primary px-4 my-3 d-block mx-auto" > Show more </button>
                  </Card>
               ))}
            </div>
         </div>
      </>
   );
};

export default Home;