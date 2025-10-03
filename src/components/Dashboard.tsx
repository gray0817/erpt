import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Calculator } from 'lucide-react';

const monthlyData = [
  { month: '1월', sales: 12000000, expenses: 8000000 },
  { month: '2월', sales: 15000000, expenses: 9000000 },
  { month: '3월', sales: 18000000, expenses: 11000000 },
  { month: '4월', sales: 16000000, expenses: 10000000 },
  { month: '5월', sales: 22000000, expenses: 13000000 },
  { month: '6월', sales: 25000000, expenses: 15000000 },
];

const expenseCategories = [
  { name: '인건비', value: 40, color: '#3b82f6' },
  { name: '임차료', value: 25, color: '#10b981' },
  { name: '재료비', value: 20, color: '#f59e0b' },
  { name: '기타', value: 15, color: '#ef4444' },
];

export function Dashboard() {
  const totalSales = monthlyData.reduce((sum, item) => sum + item.sales, 0);
  const totalExpenses = monthlyData.reduce((sum, item) => sum + item.expenses, 0);
  const netIncome = totalSales - totalExpenses;
  const vatAmount = Math.round(netIncome * 0.1);

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">대시보드</h1>
        <p className="text-gray-600">회사의 주요 재무 지표를 한눈에 확인하세요.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white shadow-sm border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">총 매출</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{totalSales.toLocaleString()}원</div>
            <p className="text-xs text-green-600 mt-1">
              전월 대비 +20.1%
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-white shadow-sm border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">총 지출</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{totalExpenses.toLocaleString()}원</div>
            <p className="text-xs text-orange-600 mt-1">
              전월 대비 +10.5%
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-white shadow-sm border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">순이익</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{netIncome.toLocaleString()}원</div>
            <p className="text-xs text-green-600 mt-1">
              전월 대비 +35.2%
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-white shadow-sm border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">부가세</CardTitle>
            <Calculator className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{vatAmount.toLocaleString()}원</div>
            <p className="text-xs text-gray-500 mt-1">
              이번 달 예상 부가세
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white shadow-sm border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">월별 매출/지출 현황</CardTitle>
            <CardDescription className="text-gray-600">최근 6개월 매출과 지출 추이</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  formatter={(value) => `${Number(value).toLocaleString()}원`}
                  contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  name="매출"
                />
                <Line 
                  type="monotone" 
                  dataKey="expenses" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  name="지출"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">지출 카테고리별 비율</CardTitle>
            <CardDescription className="text-gray-600">이번 달 지출 분석</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseCategories}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white shadow-sm border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">월별 순이익</CardTitle>
          <CardDescription className="text-gray-600">매출에서 지출을 뺀 순이익 현황</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                formatter={(value) => `${Number(value).toLocaleString()}원`}
                contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
              />
              <Bar 
                dataKey="sales" 
                fill="#3b82f6" 
                name="매출"
              />
              <Bar 
                dataKey="expenses" 
                fill="#ef4444" 
                name="지출"
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}