import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, OrderStatus } from '../types';

interface OrderContextType {
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'orderStatus'>) => string;
  updateOrderStatus: (orderId: string, status: OrderStatus, trackingNumber?: string, courierName?: string) => void;
  getOrderById: (orderId: string) => Order | undefined;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('grp_orders');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Filter out any cached demo orders
        return parsed.filter((o: Order) => o.id !== 'GRP-ORD-98401' && o.email !== 'buyer@ludhianaauto.com');
      } catch (e) {
        console.error(e);
      }
    }
    return []; // Clean empty orders array
  });

  useEffect(() => {
    localStorage.setItem('grp_orders', JSON.stringify(orders));
  }, [orders]);

  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'orderStatus'>): string => {
    const id = `GRP-ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: Order = {
      ...orderData,
      id,
      createdAt: new Date().toISOString().split('T')[0],
      orderStatus: 'Order Received',
    };
    setOrders((prev) => [newOrder, ...prev]);
    return id;
  };

  const updateOrderStatus = (
    orderId: string,
    status: OrderStatus,
    trackingNumber?: string,
    courierName?: string
  ) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return {
            ...o,
            orderStatus: status,
            ...(trackingNumber ? { trackingNumber } : {}),
            ...(courierName ? { courierName } : {}),
          };
        }
        return o;
      })
    );
  };

  const getOrderById = (orderId: string) => orders.find((o) => o.id === orderId);

  return (
    <OrderContext.Provider
      value={{
        orders,
        createOrder,
        updateOrderStatus,
        getOrderById,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrder must be used within OrderProvider');
  return context;
};
