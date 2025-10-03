import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Toaster, toast } from 'sonner';

interface ExpenseRecord {
  id: string;
  date: string;
  category: string;
  description: string;
  amount: number;
  vat: number;
  total: number;
}

const expenseCategories = [
  '인건비',
  '임차료',
  '재료비',
  '광고선전비',
  '접대비',
  '차량비',
  '통신비',
  '기타',
];

const mockExpenseData = [
  {
    id: '1',
    date: '2024-08-01',
    category: '인건비',
    description: '직원 급여',
    amount: 5000000,
    vat: 0,
    total: 5000000,
  },
  {
    id: '2',
    date: '2024-08-02',
    category: '임차료',
    description: '사무실 임대료',
    amount: 2000000,
    vat: 200000,
    total: 2200000,
  },
];

 const monthlyChartData = [
  { month: '1월', amount: 0 },
  { month: '2월', amount: 0 },
  { month: '3월', amount: 0 },
  { month: '4월', amount: 0 },
  { month: '5월', amount: 0 },
  { month: '6월', amount: 0 },
  { month: '7월', amount: 0 },
  { month: '8월', amount: 0 },
];

const categoryChartData = [
  { category: '인건비', amount: 0 },
  { category: '임차료', amount: 0 },
  { category: '재료비', amount: 0 },
  { category: '광고선전비', amount: 0 },
  { category: '접대비', amount: 0 },
  { category: '차량비', amount: 0 },
  { category: '통신비', amount: 0 },
  { category: '기타', amount: 0 },
];

export function ExpenseManagement() {
  const [expenseRecords, setExpenseRecords] = useState<ExpenseRecord[]>(mockExpenseData);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<ExpenseRecord | null>(null);
  const [formData, setFormData] = useState({
    date: '',
    category: '',
    description: '',
    amount: 0,
    hasVat: true,
  });

  const handleInputChange = (field: string, value: string | number | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateVAT = (amount: number, hasVat: boolean) => {
    return hasVat ? Math.round(amount * 0.1) : 0;
  };

  const handleSave = () => {
    const vat = calculateVAT(formData.amount, formData.hasVat);
    const total = formData.amount + vat;
    
    const newRecord: ExpenseRecord = {
      id: editingRecord?.id || Date.now().toString(),
      date: formData.date,
      category: formData.category,
      description: formData.description,
      amount: formData.amount,
      vat,
      total,
    };

    if (editingRecord) {
      setExpenseRecords(prev => prev.map(record => 
        record.id === editingRecord.id ? newRecord : record
      ));
      toast.success('지출 내역이 수정되었습니다.');
    } else {
      setExpenseRecords(prev => [...prev, newRecord]);
      toast.success('지출 내역이 추가되었습니다.');
    }

    setIsDialogOpen(false);
    setEditingRecord(null);
    setFormData({ date: '', category: '', description: '', amount: 0, hasVat: true });
  };

  const handleEdit = (record: ExpenseRecord) => {
    setEditingRecord(record);
    setFormData({
      date: record.date,
      category: record.category,
      description: record.description,
      amount: record.amount,
      hasVat: record.vat > 0,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setExpenseRecords(prev => prev.filter(record => record.id !== id));
    toast.success('지출 내역이 삭제되었습니다.');
  };

  const totalExpenses = expenseRecords.reduce((sum, record) => sum + record.total, 0);
  const totalVAT = expenseRecords.reduce((sum, record) => sum + record.vat, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3>지출 관리</h3>
          <p className="text-muted-foreground">지출 내역을 등록하고 관리합니다.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setEditingRecord(null);
              setFormData({ date: '', category: '', description: '', amount: 0, hasVat: true });
            }}>
              <Plus className="h-4 w-4 mr-2" />
              지출 등록
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingRecord ? '지출 수정' : '지출 등록'}
              </DialogTitle>
              <DialogDescription>
                지출 정보를 입력해주세요. 부가세 포함 여부를 선택할 수 있습니다.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="date">날짜</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">분류</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(value) => handleInputChange('category', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="지출 분류를 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    {expenseCategories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">설명</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="지출 내용을 입력하세요"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">금액 (부가세 제외)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount || ''}
                  onChange={(e) => handleInputChange('amount', parseInt(e.target.value) || 0)}
                  placeholder="0"
                />
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="hasVat"
                  checked={formData.hasVat}
                  onChange={(e) => handleInputChange('hasVat', e.target.checked)}
                />
                <Label htmlFor="hasVat">부가세 포함</Label>
              </div>
              {formData.amount > 0 && (
                <div className="text-sm text-muted-foreground">
                  부가세: {calculateVAT(formData.amount, formData.hasVat).toLocaleString()}원
                  <br />
                  총액: {(formData.amount + calculateVAT(formData.amount, formData.hasVat)).toLocaleString()}원
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                취소
              </Button>
              <Button onClick={handleSave}>
                {editingRecord ? '수정' : '등록'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">총 지출 (세후)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{totalExpenses.toLocaleString()}원</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">부가세 총액</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{totalVAT.toLocaleString()}원</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">지출 건수</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{expenseRecords.length}건</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>월별 지출 추이</CardTitle>
            <CardDescription>최근 8개월간 지출 현황</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `${Number(value).toLocaleString()}원`} />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#ff7300"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>카테고리별 지출</CardTitle>
            <CardDescription>이번 달 카테고리별 지출 현황</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip formatter={(value) => `${Number(value).toLocaleString()}원`} />
                <Bar dataKey="amount" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>지출 내역</CardTitle>
          <CardDescription>등록된 지출 내역을 확인하고 관리합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>날짜</TableHead>
                <TableHead>분류</TableHead>
                <TableHead>설명</TableHead>
                <TableHead className="text-right">금액</TableHead>
                <TableHead className="text-right">부가세</TableHead>
                <TableHead className="text-right">총액</TableHead>
                <TableHead className="text-center">작업</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenseRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>{record.date}</TableCell>
                  <TableCell>{record.category}</TableCell>
                  <TableCell>{record.description}</TableCell>
                  <TableCell className="text-right">{record.amount.toLocaleString()}원</TableCell>
                  <TableCell className="text-right">{record.vat.toLocaleString()}원</TableCell>
                  <TableCell className="text-right">{record.total.toLocaleString()}원</TableCell>
                  <TableCell className="text-center">
                    <div className="flex justify-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(record)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(record.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}