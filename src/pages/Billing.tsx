import { useEffect, useState } from 'react';
import { Plus, Trash2, Search } from 'lucide-react';
import { mongoAPI } from '../lib/mongodb';
import { useAuth } from '../contexts/AuthContext';

interface Product {
  _id: string;
  name: string;
  brand: string;
  category: string;
  basePrice: number;
  image?: string;
  variants?: any[];
}

interface Customer {
  _id: string;
  name: string;
  phone: string;
  email: string;
}

interface CartItem {
  product: Product;
  quantity: number;
  price: number;
}

export function Billing() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [discount, setDiscount] = useState(0);
  const [searchPhone, setSearchPhone] = useState('');
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProducts();
    loadCustomers();
  }, []);

  const loadProducts = async () => {
    try {
      const { data } = await mongoAPI.products.list();
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const loadCustomers = async () => {
    try {
      const { data } = await mongoAPI.customers.list();
      setCustomers(data || []);
    } catch (error) {
      console.error('Error loading customers:', error);
    }
  };

  const searchCustomerByPhone = async () => {
    if (!searchPhone) return;

    const customer = customers.find((c) => c.phone === searchPhone);
    if (customer) {
      setSelectedCustomer(customer);
      setSearchPhone('');
    } else {
      alert('Customer not found. Please add a new customer.');
    }
  };

  const addToCart = (product: Product) => {
    const existing = cart.find((item) => item.product._id === product._id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item === existing ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          product,
          quantity: 1,
          price: product.basePrice,
        },
      ]);
    }
    setShowProductModal(false);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const updateQuantity = (index: number, delta: number) => {
    const newCart = [...cart];
    const item = newCart[index];
    const newQuantity = item.quantity + delta;

    if (newQuantity < 1) return;
    if (newQuantity > item.variant.stock) {
      alert('Insufficient stock');
      return;
    }

    newCart[index] = { ...item, quantity: newQuantity };
    setCart(newCart);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = (subtotal * discount) / 100;
  const afterDiscount = subtotal - discountAmount;
  const gst = afterDiscount * 0.18;
  const total = afterDiscount + gst;

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    setLoading(true);

    try {
      const saleItems = cart.map((item) => ({
        product_id: item.product.id,
        product_name: item.product.name,
        brand: item.product.brand,
        size: item.variant.size,
        color: item.variant.color,
        price: item.price,
        quantity: item.quantity,
      }));

      const { error: saleError } = await supabase.from('sales').insert({
        customer_id: selectedCustomer?.id || null,
        items: saleItems,
        subtotal,
        discount: discountAmount,
        gst,
        total,
        payment_method: 'cash',
        created_by: user?.id || null,
      });

      if (saleError) throw saleError;

      for (const item of cart) {
        const { data: productData } = await supabase
          .from('products')
          .select('variants')
          .eq('id', item.product.id)
          .single();

        if (productData) {
          const updatedVariants = productData.variants.map((v: ProductVariant) => {
            if (v.size === item.variant.size && v.color === item.variant.color) {
              return { ...v, stock: v.stock - item.quantity };
            }
            return v;
          });

          await supabase
            .from('products')
            .update({ variants: updatedVariants })
            .eq('id', item.product.id);
        }
      }

      alert('Sale completed successfully!');
      setCart([]);
      setSelectedCustomer(null);
      setDiscount(0);
      await loadProducts();
    } catch (error) {
      console.error('Error completing sale:', error);
      alert('Failed to complete sale');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Billing System</h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-4 mb-4">
              <input
                type="text"
                value={searchPhone}
                onChange={(e) => setSearchPhone(e.target.value)}
                placeholder="Search customer by phone"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
              />
              <button
                onClick={searchCustomerByPhone}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <Search size={20} />
                Search
              </button>
              <button
                onClick={() => setShowCustomerModal(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2"
              >
                <Plus size={20} />
                New
              </button>
            </div>

            {selectedCustomer && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="font-semibold text-gray-900">{selectedCustomer.name}</p>
                <p className="text-sm text-gray-600">{selectedCustomer.phone}</p>
                {selectedCustomer.email && (
                  <p className="text-sm text-gray-600">{selectedCustomer.email}</p>
                )}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Cart</h2>
              <button
                onClick={() => setShowProductModal(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <Plus size={20} />
                Add Item
              </button>
            </div>

            <div className="space-y-3">
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Cart is empty</p>
              ) : (
                cart.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex-1">
                      <p className="font-semibold">{item.product.name}</p>
                      <p className="text-sm text-gray-600">
                        {item.product.brand} | {item.variant.size} | {item.variant.color}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(index, -1)}
                          className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(index, 1)}
                          className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-semibold w-24 text-right">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-fit">
          <h2 className="text-xl font-bold mb-6">Bill Summary</h2>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Discount:</span>
                <span className="font-semibold">₹{discountAmount.toFixed(2)}</span>
              </div>
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                placeholder="Discount %"
                min="0"
                max="100"
              />
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">GST (18%):</span>
              <span className="font-semibold">₹{gst.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-xl font-bold pt-4 border-t border-gray-200">
              <span>Total:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            disabled={loading || cart.length === 0}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Complete Sale'}
          </button>
        </div>
      </div>

      {showProductModal && (
        <ProductSelectionModal
          products={products}
          onSelect={addToCart}
          onClose={() => setShowProductModal(false)}
        />
      )}

      {showCustomerModal && (
        <CustomerModal
          onSave={(customer) => {
            setSelectedCustomer(customer);
            setShowCustomerModal(false);
            loadCustomers();
          }}
          onClose={() => setShowCustomerModal(false)}
        />
      )}
    </div>
  );
}

function ProductSelectionModal({
  products,
  onSelect,
  onClose,
}: {
  products: Product[];
  onSelect: (product: Product, variant: ProductVariant) => void;
  onClose: () => void;
}) {
  const [search, setSearch] = useState('');

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold mb-4">Select Product</h2>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>

        <div className="p-6 space-y-4">
          {filtered.map((product) => (
            <div key={product.id} className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-lg">{product.name}</h3>
              <p className="text-gray-600">
                {product.brand} | ₹{product.base_price.toFixed(2)}
              </p>

              <div className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-2">
                {product.variants.map((variant, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSelect(product, variant)}
                    disabled={variant.stock < 1}
                    className={`px-3 py-2 rounded-lg border text-sm ${
                      variant.stock < 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'border-gray-300 hover:bg-blue-50 hover:border-blue-500'
                    }`}
                  >
                    {variant.size} | {variant.color}
                    <br />
                    <span className="text-xs">Stock: {variant.stock}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function CustomerModal({
  onSave,
  onClose,
}: {
  onSave: (customer: Customer) => void;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { data, error } = await supabase
        .from('customers')
        .insert(formData)
        .select()
        .single();

      if (error) throw error;
      if (data) onSave(data);
    } catch (error: any) {
      if (error.code === '23505') {
        alert('A customer with this phone number already exists');
      } else {
        console.error('Error saving customer:', error);
        alert('Failed to save customer');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold">Add New Customer</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email (optional)
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
            >
              Add Customer
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
