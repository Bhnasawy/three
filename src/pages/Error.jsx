  
  import React from "react";

const Error = () => {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center vh-100 text-center"
      style={{ background: "linear-gradient(135deg, #7ad9de 0%, #abbd6a 100%)"}}>
      <h1 className="display-1 fw-bold text-danger">  Error !!</h1>
      <p className="fs-2 mb-3 text-dark fw-bold">Page Not Found</p>
      <a href="/" className="btn btn-primary btn-lg"> Back to Home </a>
    </div>
  );
};

export default Error;

