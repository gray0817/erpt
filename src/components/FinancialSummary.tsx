import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, TrendingDown, PieChart as PieChartIcon, BarChart3 } from 'lucide-react';

const monthlyProfitLoss = [
  { month: '1월', revenue: 12000000, expenses: 8000000, profit: 4000000 },
  { month: '2월', revenue: 15000000, expenses: 9000000, profit: 6000000 },
  { month: '3월', revenue: 18000000, expenses: 11000000, profit: 7000000 },
  { month: '4월', revenue: 16000000, expenses: 10000000, profit: 6000000 },
  { month: '5월', revenue: 22000000, expenses: 13000000, profit: 9000000 },
  { month: '6월', revenue: 25000000, expenses: 15000000, profit: 10000000 },
  { month: '7월', revenue: 28000000, expenses: 14000000, profit: 14000000 },
  { month: '8월', revenue: 25500000, expenses: 7200000, profit: 18300000 },
];

const expenseRatio = [
  { name: '인건비', value: 35, amount: 5000000, color: '#8884d8' },
  { name: '임차료', value: 20, amount: 2857143, color: '#82ca9d' },
  { name: '재료비', value: 15, amount: 2142857, color: '#ffc658' },
  { name: '광고선전비', value: 12, amount: 1714286, color: '#ff7300' },
  { name: '접대비', value: 8, amount: 1142857, color: '#00c49f' },
  { name: '기타', value: 10, amount: 1428571, color: '#0088fe' },
];

const customerSales = [
  { customer: '고객사 A', sales: 45000000, percentage: 30 },
  { customer: '고객사 B', sales: 37500000, percentage: 25 },
  { customer: '고객사 C', sales: 30000000, percentage: 20 },
  { customer: '고객사 D', sales: 22500000, percentage: 15 },
  { customer: '고객사 E', sales: 15000000, percentage: 10 },
];

const quarterlyComparison = [
  { quarter: '2023 Q4', revenue: 65000000, profit: 18000000 },
  { quarter: '2024 Q1', revenue: 45000000, profit: 17000000 },
  { quarter: '2024 Q2', revenue: 63000000, profit: 25000000 },
  { quarter: '2024 Q3', revenue: 78500000, profit: 32300000 },
];

export function FinancialSummary() {
  const [selectedPeriod, setSelectedPeriod] = useState('2024-08');
  
  const currentMonthData = monthlyProfitLoss.find(item => item.month === '8월') || monthlyProfitLoss[7];
  const profitMargin = ((currentMonthData.profit / currentMonthData.revenue) * 100).toFixed(1);
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3>재무 요약</h3>
          <p className="text-muted-foreground">월간 손익, 지출 비율, 거래처별 매출 분석</p>
        </div>
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2024-08">2024년 8월</SelectItem>
            <SelectItem value="2024-07">2024년 7월</SelectItem>
            <SelectItem value="2024-06">2024년 6월</SelectItem>
            <SelectItem value="2024-05">2024년 5월</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* 핵심 지표 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">매출액</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{currentMonthData.revenue.toLocaleString()}원</div>
            <p className="text-xs text-muted-foreground">
              전월 대비 -8.9%
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">순이익</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{currentMonthData.profit.toLocaleString()}원</div>
            <p className="text-xs text-muted-foreground">
              전월 대비 +30.7%
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">이익률</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{profitMargin}%</div>
            <p className="text-xs text-muted-foreground">
              전월 대비 +21.7%p
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">지출액</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{currentMonthData.expenses.toLocaleString()}원</div>
            <p className="text-xs text-muted-foreground">
              전월 대비 -48.6%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 월간 손익 추이 */}
      <Card>
        <CardHeader>
          <CardTitle>월간 손익 추이</CardTitle>
          <CardDescription>최근 8개월간 매출, 지출, 순이익 현황</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={monthlyProfitLoss}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `${Number(value).toLocaleString()}원`} />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#8884d8" 
                strokeWidth={2}
                name="매출"
              />
              <Line 
                type="monotone" 
                dataKey="expenses" 
                stroke="#ff7300" 
                strokeWidth={2}
                name="지출"
              />
              <Line 
                type="monotone" 
                dataKey="profit" 
                stroke="#00c49f" 
                strokeWidth={2}
                name="순이익"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 지출 비율 */}
        <Card>
          <CardHeader>
            <CardTitle>지출 카테고리별 비율</CardTitle>
            <CardDescription>이번 달 지출 구성 비율</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={expenseRatio}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {expenseRatio.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {expenseRatio.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.name}</span>
                    </div>
                    <div className="text-right">
                      <div>{item.value}%</div>
                      <div className="text-xs text-muted-foreground">
                        {item.amount.toLocaleString()}원
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 거래처별 매출 */}
        <Card>
          <CardHeader>
            <CardTitle>거래처별 매출</CardTitle>
            <CardDescription>주요 거래처별 매출 현황</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>거래처</TableHead>
                  <TableHead className="text-right">매출액</TableHead>
                  <TableHead className="text-right">비율</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customerSales.map((customer, index) => (
                  <TableRow key={index}>
                    <TableCell>{customer.customer}</TableCell>
                    <TableCell className="text-right">
                      {customer.sales.toLocaleString()}원
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${customer.percentage}%` }}
                          />
                        </div>
                        <span className="text-sm">{customer.percentage}%</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* 분기별 성과 비교 */}
      <Card>
        <CardHeader>
          <CardTitle>분기별 성과 비교</CardTitle>
          <CardDescription>최근 4분기 매출 및 순이익 비교</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={quarterlyComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip formatter={(value) => `${Number(value).toLocaleString()}원`} />
              <Bar dataKey="revenue" fill="#8884d8" name="매출" />
              <Bar dataKey="profit" fill="#82ca9d" name="순이익" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 재무 건전성 지표 */}
      <Card>
        <CardHeader>
          <CardTitle>재무 건전성 지표</CardTitle>
          <CardDescription>주요 재무 비율 및 지표</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-2">매출 성장률 (전년 동월 대비)</div>
              <div className="text-3xl text-green-600">+35.2%</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-2">비용 절감률 (전월 대비)</div>
              <div className="text-3xl text-blue-600">-48.6%</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-2">수익성 개선</div>
              <div className="text-3xl text-orange-600">+21.7%p</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}