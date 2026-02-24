import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"

function Cart() {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // Fetch the cart from backend
    const fetchCart = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await fetch("http://localhost:5000/api/cart");
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || errorData.error || `HTTP ${res.status}`);
            }
            const data = await res.json();
            console.log("Cart data:", data);
            setCartItems(data);
        } catch (err) {
            console.error("Error fetching cart: ", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fetchCart();
    }, []);

    const handleQuantityChange = async (id, quantity) => {
        if(quantity < 1) return;
        try{
            await fetch(`http://localhost:5000/api/cart/${id}`, {
                method: "PUT",
                headers: {"Content-Type":"application/json"},
                body: JSON.stringify({quantity})
            });
            fetchCart();
        }catch(err){
            console.error(err)
        }
    }
    const handleRemove = async (id) => {
        try{
            await fetch(`http://localhost:5000/api/cart/${id}`, {method:"DELETE"});
            alert(`Item deleted Seccessfully`)
            fetchCart();
        }catch(err){
            console.error(err)
        }
    }

    const totalPrice = cartItems.reduce(
        (sum,item)=> sum + (item.product.price * item.quantity),0
    )


    return (
        <div className="cart-container">
            <h2>Your Cart</h2>
            {loading ? (
                <p>Loading cart...</p>
            ) : error ? (
                <p style={{color: 'red'}}>Error: {error}</p>
            ) : cartItems.length === 0 ? (
                <p className="empty-cart">Your cart is empty</p>
            ) : (
                <>
                    <ul className="cart-list">
                        {cartItems.map((item) => (
                            <li key={item._id} className="cart-item">
                                <div className="item-info">
                                    <strong>{item.product.name}</strong>
                                    <p>Rs. {item.product.price}</p>
                                    <p>{item.product.description}</p>
                                    <p>{item.product.category}</p>
                                </div>
                                <div className="item-actions">
                                    <input type="number" value={item.quantity} 
                                    min="1"
                                    onChange={(e) => handleQuantityChange(item._id, 
                                    Number(e.target.value))} />

                                    <button onClick={() => handleRemove(item._id)}>Remove</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="cart-total">
                        <h3>Total: RS. {totalPrice}</h3>
                        <button className="btn-checkout" onClick={() => navigate("/checkout")} >Checkout</button>
                    </div>
                </>
            )}

        </div>
    )
}

export default Cart;