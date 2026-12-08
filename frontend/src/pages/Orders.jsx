import { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";

const requestUserOrders = (backendUrl, token, orderId) =>
    axios.post(
        backendUrl + "/api/order/userorders",
        orderId ? { orderId } : {},
        { headers: { token } },
    );

const mapOrdersToItems = (orders) =>
    orders.flatMap((order) =>
        order.items.map((item) => ({
            ...item,
            status: order.status,
            payment: order.payment,
            paymentMethod: order.paymentMethod,
            date: order.date,
            orderId: order._id,
        })),
    );

const Order = () => {
    const { backendUrl, token, currency } = useContext(ShopContext);

    const [orderData, setOrderData] = useState([]);

    const loadOrderData = async (orderId) => {
        try {
            if (!token) {
                return null;
            }

            const response = await requestUserOrders(backendUrl, token, orderId);

            if (response.data.success) {
                if (orderId) {
                    const updatedOrder = response.data.orders.find(
                        (order) => order._id === orderId,
                    );
                    if (!updatedOrder) {
                        return;
                    }

                    setOrderData((currentOrders) =>
                        currentOrders.map((item) =>
                            item.orderId === orderId
                                ? {
                                        ...item,
                                        status: updatedOrder.status,
                                        payment: updatedOrder.payment,
                                        paymentMethod: updatedOrder.paymentMethod,
                                        date: updatedOrder.date,
                                    }
                                : item,
                        ),
                    );
                } else {
                    setOrderData(mapOrdersToItems(response.data.orders).reverse());
                }
            }
        } catch (error) {
            console.log(error.message);
        }
    };

    useEffect(() => {
        if (!token) {
            return;
        }

        let active = true;
        requestUserOrders(backendUrl, token)
            .then((response) => {
                if (active && response.data.success) {
                    setOrderData(mapOrdersToItems(response.data.orders).reverse());
                }
            })
            .catch((error) => {
                if (active) {
                    console.log(error.message);
                }
            });

        return () => {
            active = false;
        };
    }, [backendUrl, token]);

    return (
        <div className="border-t pt-16">
            <div className="text-2xl">
                <Title text1={"MY"} text2={"ORDERS"} />
            </div>

            <div>
                {orderData.map((item, index) => (
                    <div
                        key={index}
                        className="py-4 border-t border-b border-gray-300 text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                    >
                        <div className="flex items-start gap-6 text-sm">
                            <img className="w-16 sm:w-20" src={item.image[0]} alt="" />
                            <div>
                                <p className="sm:text-base font-medium">{item.name}</p>
                                <div className="flex items-center gap-3 mt-1 text-base text-gray-700">
                                    <p className="text-lg">
                                        {currency}
                                        {item.price}
                                    </p>
                                    <p>Quantity: {item.quantity}</p>
                                    <p>Size: {item.size}</p>
                                </div>
                                <p className="mt-1">
                                    Date:
                                    <span className="text-gray-400">
                                        {new Date(item.date).toDateString()}
                                    </span>
                                </p>
                                <p className="mt-1">
                                    Payment:
                                    <span className="text-gray-400"> {item.paymentMethod}</span>
                                </p>
                            </div>
                        </div>
                        <div className="md:w-1/2 flex justify-between">
                            <div className="flex items-center gap-2">
                                <p className="min-w-2 h-2 rounded-full bg-green-500"></p>
                                <p className="text-sm md:text-base">{item.status}</p>
                            </div>
                            <button
                                onClick={() => loadOrderData(item.orderId)}
                                className="border px-4 py-2 text-sm font-medium rounded-sm"
                            >
                                Track Order
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default Order;
