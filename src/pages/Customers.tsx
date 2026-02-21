import { useEffect, useState } from 'react';
import { Search, User, Mail, Phone, ShoppingBag, Plus, Trash2 } from 'lucide-react';
import { mongoAPI } from '../lib/mongodb';

interface Customer {
  _id: string;
  name: string;
  phone: string;
  email: string;
  createdAt?: string;
}

interface Sale {
  _id: string;
  customerId: string;
  items: any[];
  total: number;
  createdAt: string;
}

export function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSales, setCustomerSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, []);

  useEffect(() => {
    if (selectedCustomer) {
      loadCustomerPurchases(selectedCustomer._id);
    }
  }, [selectedCustomer]);

  const loadCustomers = async () => {
    try {
      const { data } = await mongoAPI.customers.list();
      setCustomers(data || []);
    } catch (error) {
      console.error('Error loading customers:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCustomerPurchases = async (customerId: string) => {
    try {
      const { data } = await mongoAPI.sales.list();
      const filtered = (data || []).filter((sale: any) => sale.customerId === customerId);
      setCustomerSales(filtered);
    } catch (error) {
      console.error('Error loading purchases:', error);
    }
  };

  const handleDeleteCustomer = async (customerId: string) => {
    if (!confirm('Are you sure you want to delete this customer?')) return;
    try {
      await mongoAPI.customers.delete(customerId);
      setSelectedCustomer(null);
      await loadCustomers();
    } catch (error) {
      console.error('Error deleting customer:', error);
      alert('Failed to delete customer');
    }
  };

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.phone.includes(search) ||
      customer.email.toLowerCase().includes(search.toLowerCase())
  );

  const getTotalSpent = () => {
    return customerSales.reduce((sum, sale) => sum + sale.total, 0);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading customers...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Customer CRM</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus size={20} />
          Add Customer
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-1 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customers..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="space-y-2 max-h-[calc(100vh-250px)] overflow-y-auto">
            {filteredCustomers.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No customers found</p>
            ) : (
              filteredCustomers.map((customer) => (
                <button
                  key={customer._id}
                  onClick={() => setSelectedCustomer(customer)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors ${
                    selectedCustomer?._id === customer._id
                      ? 'bg-blue-50 border-blue-500'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <p className="font-semibold text-gray-900">{customer.name}</p>
                  <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                    <Phone size={14} />
                    {customer.phone}
                  </p>
                  {customer.email && (
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <Mail size={14} />
                      {customer.email}
                    </p>
                  )}
                </button>
              ))
            )}
          </div>
        </div>

        <div className="col-span-2">
          {selectedCustomer ? (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-4 rounded-full">
                    <User className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedCustomer.name}
                    </h2>
                    <div className="mt-3 space-y-2">
                      <p className="text-gray-600 flex items-center gap-2">
                        <Phone size={18} />
                        {selectedCustomer.phone}
                      </p>
                      {selectedCustomer.email && (
                        <p className="text-gray-600 flex items-center gap-2">
                          <Mail size={18} />
                          {selectedCustomer.email}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Total Spent</p>
                    <p className="text-2xl font-bold text-green-600">
                      ₹{getTotalSpent().toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {customerSales.length} purchases
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteCustomer(selectedCustomer._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete customer"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <ShoppingBag size={24} />
                  Purchase History
                </h3>

                <div className="space-y-4">
                  {customerSales.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">
                      No purchase history available
                    </p>
                  ) : (
                    customerSales.map((sale) => (
                      <div
                        key={sale._id}
                        className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <p className="text-sm text-gray-600">
                              {new Date(sale.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              Payment: {sale.paymentMethod}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-gray-900">
                              ₹{sale.total.toFixed(2)}
                            </p>
                            {sale.discount > 0 && (
                              <p className="text-xs text-green-600">
                                Saved ₹{sale.discount.toFixed(2)}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          {sale.items.map((item: any, idx: number) => (
                            <div
                              key={idx}
                              className="flex justify-between text-sm bg-gray-50 p-2 rounded"
                            >
                              <div>
                                <p className="font-medium">{item.product_name}</p>
                                <p className="text-gray-600 text-xs">
                                  {item.brand} | {item.size} | {item.color} | Qty:{' '}
                                  {item.quantity}
                                </p>
                              </div>
                              <p className="font-semibold">
                                ₹{(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-200 space-y-1 text-sm">
                          <div className="flex justify-between text-gray-600">
                            <span>Subtotal:</span>
                            <span>₹{sale.subtotal.toFixed(2)}</span>
                          </div>
                          {sale.discount > 0 && (
                            <div className="flex justify-between text-green-600">
                              <span>Discount:</span>
                              <span>-₹{sale.discount.toFixed(2)}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-gray-600">
                            <span>GST (18%):</span>
                            <span>₹{sale.gst.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
              <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">
                Select a customer to view their details and purchase history
              </p>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <AddCustomerModal
          onClose={() => setShowModal(false)}
          onSave={() => {
            loadCustomers();
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
}

interface AddCustomerModalProps {
  onClose: () => void;
  onSave: () => void;
}

function AddCustomerModal({ onClose, onSave }: AddCustomerModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      alert('Name and phone are required');
      return;
    }

    try {
      await mongoAPI.customers.create(formData);
      onSave();
    } catch (error: any) {
      console.error('Error adding customer:', error);
      alert(error.response?.data?.error || 'Failed to add customer');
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
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Customer Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="9876543210"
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
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="john@example.com"
            />
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Add Customer
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
