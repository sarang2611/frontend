import { useContext, useState } from "react";
import Footer from "../../components/footer/footer";
import Header from "../../components/header/header";
import { AuthContext } from "../../contexts/auth.context";
import './my.css'
import OrderService from "../../api-service/order.service";
import Loading from "../../components/loading/loading";
import Info from "../../components/info/info";
import axios from 'axios';
import API_BASE_URL from "../../api-service/apiConfig";

function MyAccount() {
    const { user } = useContext(AuthContext)
    const { isLoading, userOrders, getOrdersByUser } = OrderService()

    return (
        <>
            <Header />
            <ProfileCard user={user} />
            {isLoading && <Loading />}
            {!isLoading && <OrderList orders={userOrders} user={user} refreshOrders={getOrdersByUser} />}
            <Footer />
        </>
    )
}

export default MyAccount;

function ProfileCard({ user }) {
    return (
        <section className="profile-card">
            <h3>Welcome back {user?.username}! <span>({user?.email})</span></h3>
        </section>
    )
}

function OrderList({ orders, user, refreshOrders }) {
    const [cancellingId, setCancellingId] = useState(null);

    const handleCancelOrder = async (orderId) => {
        setCancellingId(orderId);
        try {
            await axios.patch(`${API_BASE_URL}/order-service/order/cancel`, null, {
                params: { orderId },
                headers: { Authorization: `Bearer ${user?.token}` }
            });
            alert('Order cancelled!');
            await refreshOrders(); // Ensure latest orders are fetched
        } catch (err) {
            alert('Failed to cancel order.');
        }
        setCancellingId(null);
    };

    return (
        <>
            {orders.length === 0 && <Info message="You have no orders placed yet!" />}

            {orders.length !== 0 && (
                <div className='orders'>
                    <h2>My orders</h2>
                    {orders.map((order) => {
                        console.log("Order status after refresh:", order.orderStatus); // Debug
                        return (
                            <div className='order' key={order.id}>
                                <div>
                                    <div>Order #{order.id}</div>
                                    <div>Placed on {order.placedOn.split("T")[0]} {order.placedOn.split("T")[1]}</div>
                                </div>
                                <div className='items'>
                                    {order.orderItems.map((item) => (
                                        <div key={item.productId}>
                                            <img src={`${item.imageUrl}`} alt={item.productName} />
                                            <div>
                                                <div>{item.productName}</div>
                                                <div>Rs. {item.price} x {item.quantity}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <div>Total: Rs. {order.orderAmt}</div>
                                    <div>Order Status: {order.orderStatus}</div>
                                    <div>Paid Status: {order.paymentStatus}</div>
                                    <div>Shipped address: {order.addressLine1} {order.addressLine2}</div>
                                    {/* Button only if not cancelled or shipped */}
                                    {order.orderStatus !== 'Cancelled' && order.orderStatus !== 'Shipped' && (
                                        <button
                                            onClick={() => handleCancelOrder(order.id)}
                                            disabled={cancellingId === order.id}
                                        >
                                            {cancellingId === order.id ? "Cancelling..." : "Cancel Order"}
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </>
    );
}