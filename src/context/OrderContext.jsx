import { createContext, useContext, useState, useCallback } from 'react';

const OrderContext = createContext(null);

/**
 * OrderProvider manages placed orders.
 */
export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);

  const placeOrder = useCallback((orderData) => {
    const order = {
      id: 'SHP' + Date.now().toString().slice(-8),
      ...orderData,
      date: new Date().toISOString(),
      status: 'Confirmed',
      statusHistory: [
        { status: 'Confirmed', date: new Date().toISOString() },
      ],
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  }, []);

  const getOrderById = useCallback(
    (orderId) => orders.find((o) => o.id === orderId),
    [orders]
  );

  return (
    <OrderContext.Provider value={{ orders, placeOrder, getOrderById }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrders = () => {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders must be used within OrderProvider');
  return ctx;
};
