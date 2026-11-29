import { Order } from '../models/Order.js';
import { Cart } from '../models/Cart.js';

// Create a new order
export async function createOrder(req, res) {
  try {
    const { items, totalAmount, shippingAddress, paymentMethod = 'COD' } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.phone || !shippingAddress.addressLine1) {
      return res.status(400).json({ error: 'Complete shipping address is required' });
    }

    const order = new Order({
      user: req.user._id,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod,
      status: 'Confirmed'
    });

    await order.save();

    // Clear the user's cart upon successful order creation
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

    res.status(201).json({ order });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order: ' + error.message });
  }
}

// Get user orders list
export async function getUserOrders(req, res) {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve orders' });
  }
}

// Get single order details
export async function getOrderById(req, res) {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ order });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order details' });
  }
}
