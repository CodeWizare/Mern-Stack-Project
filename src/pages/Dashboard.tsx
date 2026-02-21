import { useEffect, useState } from 'react';
import { TrendingUp, Package, IndianRupee, ShoppingBag } from 'lucide-react';
import { mongoAPI } from '../lib/mongodb';

interface DashboardStats {
  todaySales: number;
  monthlySales: number;
  totalProducts: number;
  topProducts: Array<{
    name: string;
    brand: string;
    totalSold: number;
  }>;
}

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    todaySales: 0,
    monthlySales: 0,
    totalProducts: 0,
    topProducts: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);

      const [salesRes, productsRes] = await Promise.all([
        mongoAPI.sales.list(),
        mongoAPI.products.list(),
      ]);

      const salesData = salesRes.data || [];
      const productsData = productsRes.data || [];

      const todaySales = salesData
        .filter((sale: any) => new Date(sale.createdAt) >= today)
        .reduce((sum: number, sale: any) => sum + (sale.total || 0), 0);

      const monthlySales = salesData
        .filter((sale: any) => new Date(sale.createdAt) >= monthStart)
        .reduce((sum: number, sale: any) => sum + (sale.total || 0), 0);

      const productSales: Record<string, { name: string; brand: string; count: number }> = {};

      salesData.forEach((sale: any) => {
        if (sale.items && Array.isArray(sale.items)) {
          sale.items.forEach((item: any) => {
            const productId = item._id || item.productId || item.id;
            if (!productSales[productId]) {
              productSales[productId] = {
                name: item.name || 'Unknown',
                brand: item.brand || 'N/A',
                count: 0,
              };
            }
            productSales[productId].count += item.quantity || 1;
          });
        }
      });

      const topProducts = Object.values(productSales)
        .sort((a, b) => b.count - a.count)
        .slice(0, 5)
        .map((p) => ({ name: p.name, brand: p.brand, totalSold: p.count }));

      setStats({
        todaySales,
        monthlySales,
        totalProducts: productsData.length || 0,
        topProducts,
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Today's Sales</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                ₹{stats.todaySales.toFixed(2)}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <IndianRupee className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Sales</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                ₹{stats.monthlySales.toFixed(2)}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {stats.totalProducts}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Top Products</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {stats.topProducts.length}
              </p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Top Selling Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Brand</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Units Sold</th>
              </tr>
            </thead>
            <tbody>
              {stats.topProducts.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center py-8 text-gray-500">
                    No sales data available
                  </td>
                </tr>
              ) : (
                stats.topProducts.map((product, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">{product.name}</td>
                    <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                    <td className="py-3 px-4 text-right font-semibold">
                      {product.totalSold}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
