import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface SalesRecord {
  id: string;
  date: string;
  customer: string;
  description: string;
  amount: number;
  vat: number;
  total: number;
}

const mockSalesData = [
  {
    id: '1',
    date: '2024-08-01',
    customer: '고객사 A',
    description: '웹사이트 개발',
    amount: 10000000,
    vat: 1000000,
    total: 11000000,
  },
  {
    id: '2',
    date: '2024-08-05',
    customer: '고객사 B',
    description: '모바일 앱 개발',
    amount: 15000000,
    vat: 1500000,
    total: 16500000,
  },
];

const monthlyChartData = [
  { month: '1월', amount: 12000000 },
  { month: '2월', amount: 15000000 },
  { month: '3월', amount: 18000000 },
  { month: '4월', amount: 16000000 },
  { month: '5월', amount: 22000000 },
  { month: '6월', amount: 25000000 },
  { month: '7월', amount: 28000000 },
  { month: '8월', amount: 25500000 },
];

export function SalesManagement() {
  const [salesRecords, setSalesRecords] = useState<SalesRecord[]>(mockSalesData);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<SalesRecord | null>(null);
  const [formData, setFormData] = useState({
    date: '',
    customer: '',
    description: '',
    amount: 0,
  });

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateVAT = (amount: number) => {
    return Math.round(amount * 0.1);
  };

  const handleSave = () => {
    const vat = calculateVAT(formData.amount);
    const total = formData.amount + vat;
    
    const newRecord: SalesRecord = {
      id: editingRecord?.id || Date.now().toString(),
      date: formData.date,
      customer: formData.customer,
      description: formData.description,
      amount: formData.amount,
      vat,
      total,
    };

    if (editingRecord) {
      setSalesRecords(prev => prev.map(record => 
        record.id === editingRecord.id ? newRecord : record
      ));
      toast.success('매출 내역이 수정되었습니다.');
    } else {
      setSalesRecords(prev => [...prev, newRecord]);
      toast.success('매출 내역이 추가되었습니다.');
    }

    setIsDialogOpen(false);
    setEditingRecord(null);
    setFormData({ date: '', customer: '', description: '', amount: 0 });
  };

  const handleEdit = (record: SalesRecord) => {
    setEditingRecord(record);
    setFormData({
      date: record.date,
      customer: record.customer,
      description: record.description,
      amount: record.amount,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setSalesRecords(prev => prev.filter(record => record.id !== id));
    toast.success('매출 내역이 삭제되었습니다.');
  };

  const totalSales = salesRecords.reduce((sum, record) => sum + record.total, 0);
  const totalVAT = salesRecords.reduce((sum, record) => sum + record.vat, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3>매출 관리</h3>
          <p className="text-muted-foreground">매출 내역을 등록하고 관리합니다.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setEditingRecord(null);
              setFormData({ date: '', customer: '', description: '', amount: 0 });
            }}>
              <Plus className="h-4 w-4 mr-2" />
              매출 등록
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingRecord ? '매출 수정' : '매출 등록'}
              </DialogTitle>
              <DialogDescription>
                매출 정보를 입력해주세요. 부가세는 자동으로 계산됩니다.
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
                <Label htmlFor="customer">고객사</Label>
                <Input
                  id="customer"
                  value={formData.customer}
                  onChange={(e) => handleInputChange('customer', e.target.value)}
                  placeholder="고객사명을 입력하세요"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">설명</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="거래 내용을 입력하세요"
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
              {formData.amount > 0 && (
                <div className="text-sm text-muted-foreground">
                  부가세: {calculateVAT(formData.amount).toLocaleString()}원
                  <br />
                  총액: {(formData.amount + calculateVAT(formData.amount)).toLocaleString()}원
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
            <CardTitle className="text-sm">총 매출 (세후)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{totalSales.toLocaleString()}원</div>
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
            <CardTitle className="text-sm">매출 건수</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{salesRecords.length}건</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>월별 매출 추이</CardTitle>
          <CardDescription>최근 8개월간 매출 현황</CardDescription>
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
                stroke="#8884d8" 
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>매출 내역</CardTitle>
          <CardDescription>등록된 매출 내역을 확인하고 관리합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>날짜</TableHead>
                <TableHead>고객사</TableHead>
                <TableHead>설명</TableHead>
                <TableHead className="text-right">금액</TableHead>
                <TableHead className="text-right">부가세</TableHead>
                <TableHead className="text-right">총액</TableHead>
                <TableHead className="text-center">작업</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {salesRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>{record.date}</TableCell>
                  <TableCell>{record.customer}</TableCell>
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