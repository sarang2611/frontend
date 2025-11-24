import { useEffect, useState } from "react";
import API_BASE_URL from "./apiConfig";
import axios from "axios";

function CartService() {
    const [cart, setCart] = useState({});
    const [cartError, setError] = useState(false);
    const [isProcessingCart, setProcessing] = useState(false);

    // Read user from localStorage safely
    const user = JSON.parse(localStorage.getItem("user")) || {};

    // Extract token safely from user object
    const token =
        user?.token ||        // if backend stores token as "token"
        user?.jwt ||          // if backend stores token as "jwt"
        user?.accessToken ||  // if backend stores token as "accessToken"
        null;

    // Build Authorization header safely
    const authHeader = () => {
        return token
            ? { Authorization: `Bearer ${token}` }
            : {}; // return empty header if no token
    };

    // --------------------- API METHODS ------------------------

    const addItemToCart = async (productId, quantity) => {
        setProcessing(true);
        await axios
            .post(
                `${API_BASE_URL}/cart-service/cart/add`,
                { productId, quantity },
                { headers: authHeader() }
            )
            .then(() => setError(false))
            .catch(() => setError(true));
        
        setProcessing(false);
        getCartInformation();
    };

    const updateItemQuantity = async (productId, quantity) => {
        setProcessing(true);
        await axios
            .post(
                `${API_BASE_URL}/cart-service/cart/add`,
                { productId, quantity },
                { headers: authHeader() }
            )
            .then(() => setError(false))
            .catch(() => setError(true));

        setProcessing(false);
        getCartInformation();
    };

    const removeItemFromCart = async (productId) => {
        setProcessing(true);
        await axios
            .delete(`${API_BASE_URL}/cart-service/cart/remove`, {
                headers: authHeader(),
                params: { productId: productId },
            })
            .then(() => setError(false))
            .catch(() => setError(true));

        getCartInformation();
    };

    const getCartInformation = async () => {
        if (!token) {
            // no token → no cart
            setCart({});
            setError(false);
            return;
        }

        setProcessing(true);

        await axios
            .get(`${API_BASE_URL}/cart-service/cart/get/byUser`, {
                headers: authHeader(),
            })
            .then((response) => {
                setError(false);
                setCart(response.data.response);

                console.log("Updated cart:", response.data.response);
            })
            .catch(() => {
                setCart({ cartItems: [] });
                setError(true);
            });

        setProcessing(false);
    };

    // Load cart automatically on page load
    useEffect(() => {
        getCartInformation();
    }, []);

    return {
        cart,
        cartError,
        isProcessingCart,
        addItemToCart,
        updateItemQuantity,
        removeItemFromCart,
        getCartInformation,
    };
}

export default CartService;
