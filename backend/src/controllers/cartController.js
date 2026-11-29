import { Cart } from '../models/Cart.js';

// Get current user's cart
export async function getCart(req, res) {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }
    res.json({ cart });
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve cart' });
  }
}

// Add item or increment quantity
export async function addToCart(req, res) {
  try {
    const { productId, variant, quantity = 1 } = req.body;
    if (!productId) {
      return res.status(400).json({ error: 'Product ID is required' });
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const existingIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId && (item.variant || '') === (variant || '')
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += Number(quantity);
    } else {
      cart.items.push({
        product: productId,
        variant: variant || '',
        quantity: Number(quantity)
      });
    }

    await cart.save();
    cart = await Cart.findById(cart._id).populate('items.product');
    res.json({ cart });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add item to cart: ' + error.message });
  }
}

// Update item quantity (or remove if quantity <= 0)
export async function updateCartItem(req, res) {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({ error: 'Item not in cart' });
    }

    if (Number(quantity) <= 0) {
      cart.items.pull(itemId);
    } else {
      item.quantity = Number(quantity);
    }

    await cart.save();
    const updated = await Cart.findById(cart._id).populate('items.product');
    res.json({ cart: updated });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update item' });
  }
}

// Remove item from cart
export async function removeFromCart(req, res) {
  try {
    const { itemId } = req.params;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    cart.items.pull(itemId);
    await cart.save();
    const updated = await Cart.findById(cart._id).populate('items.product');
    res.json({ cart: updated });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove item' });
  }
}

// Clear all items in cart
export async function clearCart(req, res) {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    res.json({ message: 'Cart cleared successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to clear cart' });
  }
}
