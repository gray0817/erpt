import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calculator, Download } from 'lucide-react';

export function VATCalculator() {
  const [saleAmount, setSaleAmount] = useState(0);
  const [purchaseAmount, setPurchaseAmount] = useState(0);
  const [selectedQuarter, setSelectedQuarter] = useState('2024-Q3');

  // 모의 데이터
  const quarterlyData = {
    sales: 0,
    salesVAT: 0,
    purchases: 0,
    purchasesVAT: 0,
  };

  const payableVAT = quarterlyData.salesVAT - quarterlyData.purchasesVAT;

  const calculateVAT = (amount: number) => {
    return Math.round(amount * 0.1);
  };

  const calculateNetAmount = (amount: number) => {
    return Math.round(amount / 1.1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Calculator className="h-6 w-6" />
        <div>
          <h3>부가세 계산</h3>
          <p className="text-muted-foreground">부가세 계산 및 신고 관리</p>
        </div>
      </div>

      <Tabs defaultValue="calculator" className="space-y-4">
        <TabsList>
          <TabsTrigger value="calculator">부가세 계산기</TabsTrigger>
          <TabsTrigger value="report">분기별 신고</TabsTrigger>
        </TabsList>

        <TabsContent value="calculator" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>매출 부가세 계산</CardTitle>
                <CardDescription>매출 금액을 입력하여 부가세를 계산합니다</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sale-amount">매출 금액 (세전)</Label>
                  <Input
                    id="sale-amount"
                    type="number"
                    value={saleAmount || ''}
                    onChange={(e) => setSaleAmount(parseInt(e.target.value) || 0)}
                    placeholder="0"
                  />
                </div>
                {saleAmount > 0 && (
                  <div className="space-y-2 p-4 bg-muted rounded-lg">
                    <div className="flex justify-between">
                      <span>공급가액:</span>
                      <span>{saleAmount.toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between">
                      <span>부가세 (10%):</span>
                      <span>{calculateVAT(saleAmount).toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span>총 금액:</span>
                      <span>{(saleAmount + calculateVAT(saleAmount)).toLocaleString()}원</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>매입 부가세 계산</CardTitle>
                <CardDescription>매입 금액을 입력하여 부가세를 계산합니다</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="purchase-amount">매입 금액 (세후)</Label>
                  <Input
                    id="purchase-amount"
                    type="number"
                    value={purchaseAmount || ''}
                    onChange={(e) => setPurchaseAmount(parseInt(e.target.value) || 0)}
                    placeholder="0"
                  />
                </div>
                {purchaseAmount > 0 && (
                  <div className="space-y-2 p-4 bg-muted rounded-lg">
                    <div className="flex justify-between">
                      <span>공급가액:</span>
                      <span>{calculateNetAmount(purchaseAmount).toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between">
                      <span>부가세 (10%):</span>
                      <span>{(purchaseAmount - calculateNetAmount(purchaseAmount)).toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span>총 금액:</span>
                      <span>{purchaseAmount.toLocaleString()}원</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>부가세 신고 시뮬레이션</CardTitle>
              <CardDescription>현재 데이터를 기반으로 한 부가세 신고 예상 금액</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-sm text-muted-foreground">매출 부가세</div>
                  <div className="text-2xl text-blue-600">0원</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-sm text-muted-foreground">매입 부가세</div>
                  <div className="text-2xl text-green-600">0원</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-sm text-muted-foreground">납부 예상액</div>
                  <div className="text-2xl text-orange-600">0원</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="report" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>분기별 부가세 신고</CardTitle>
              <CardDescription>분기별 부가세 신고 현황 및 관리</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Label htmlFor="quarter">신고 분기</Label>
                <select 
                  id="quarter"
                  value={selectedQuarter}
                  onChange={(e) => setSelectedQuarter(e.target.value)}
                  className="p-2 border border-border rounded-md bg-background"
                >
                  <option value="2024-Q1">2024년 1분기</option>
                  <option value="2024-Q2">2024년 2분기</option>
                  <option value="2024-Q3">2024년 3분기</option>
                  <option value="2024-Q4">2024년 4분기</option>
                </select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>구분</TableHead>
                    <TableHead className="text-right">공급가액</TableHead>
                    <TableHead className="text-right">부가세액</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>매출</TableCell>
                    <TableCell className="text-right">{quarterlyData.sales.toLocaleString()}원</TableCell>
                    <TableCell className="text-right">{quarterlyData.salesVAT.toLocaleString()}원</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>매입</TableCell>
                    <TableCell className="text-right">{quarterlyData.purchases.toLocaleString()}원</TableCell>
                    <TableCell className="text-right">{quarterlyData.purchasesVAT.toLocaleString()}원</TableCell>
                  </TableRow>
                  <TableRow className="border-t-2">
                    <TableCell>납부세액</TableCell>
                    <TableCell className="text-right">-</TableCell>
                    <TableCell className="text-right text-red-600">
                      {payableVAT.toLocaleString()}원
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>

              <div className="flex justify-between items-center pt-4">
                <div className="text-sm text-muted-foreground">
                  신고 기한: {new Date(2024, 9, 25).toLocaleDateString('ko-KR')}
                </div>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  신고서 다운로드
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>부가세 신고 일정</CardTitle>
              <CardDescription>연간 부가세 신고 일정 안내</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>신고분기</TableHead>
                    <TableHead>과세기간</TableHead>
                    <TableHead>신고기한</TableHead>
                    <TableHead>납부기한</TableHead>
                    <TableHead>상태</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>2024년 1분기</TableCell>
                    <TableCell>2024.01.01 ~ 2024.03.31</TableCell>
                    <TableCell>2024.04.25</TableCell>
                    <TableCell>2024.04.25</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">완료</span>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2024년 2분기</TableCell>
                    <TableCell>2024.04.01 ~ 2024.06.30</TableCell>
                    <TableCell>2024.07.25</TableCell>
                    <TableCell>2024.07.25</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">완료</span>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2024년 3분기</TableCell>
                    <TableCell>2024.07.01 ~ 2024.09.30</TableCell>
                    <TableCell>2024.10.25</TableCell>
                    <TableCell>2024.10.25</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">예정</span>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>2024년 4분기</TableCell>
                    <TableCell>2024.10.01 ~ 2024.12.31</TableCell>
                    <TableCell>2025.01.25</TableCell>
                    <TableCell>2025.01.25</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs">대기</span>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}