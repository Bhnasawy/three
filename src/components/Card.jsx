
import { useNavigate } from "react-router";

const Card = ({ product, children }) => {
    let navigate = useNavigate();
    
    return (
        <div className="col p-0" style={{ width: "23rem" }}>    
            <div className="card">
                <img 
                    src={product.image} 
                    className="card-img-top object-fit-cover" 
                    alt="..." 
                    style={{ height: "200px" }}
                />
                <div className="card-body">
                    <div className='d-flex justify-content-between align-items-center'>
                        <h5 className="card-title text-truncate"> 
                            {product.name}
                        </h5>
                        <h6 className="card-text price-circle bg-info text-dark rounded-circle p-2"> 
                            {product.price} $
                        </h6>
                    </div>
                    <p className="card-text text-truncate">
                        {product.body}
                    </p>
                    {children}          
                </div>
            </div>
        </div>
    );
}

export default Card;
