import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

export function CompanyInfo() {
  const [companyData, setCompanyData] = useState({
    name: '주식회사 ABC',
    businessNumber: '123-45-67890',
    representative: '홍길동',
    address: '서울특별시 강남구 테헤란로 123',
    phone: '02-1234-5678',
    email: 'info@abc.com',
    establishedDate: '2020-01-01',
    businessType: '소프트웨어 개발',
    description: '중소기업을 위한 소프트웨어 솔루션을 제공하는 회사입니다.',
  });

  const handleInputChange = (field: string, value: string) => {
    setCompanyData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // 실제 구현에서는 Supabase에 저장합니다
    toast.success('회사 정보가 저장되었습니다.');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>회사 기본 정보</CardTitle>
          <CardDescription>
            회사의 기본 정보를 관리합니다. 이 정보는 세무 신고 및 각종 문서에 사용됩니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company-name">회사명</Label>
              <Input
                id="company-name"
                value={companyData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="business-number">사업자등록번호</Label>
              <Input
                id="business-number"
                value={companyData.businessNumber}
                onChange={(e) => handleInputChange('businessNumber', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="representative">대표자명</Label>
              <Input
                id="representative"
                value={companyData.representative}
                onChange={(e) => handleInputChange('representative', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="business-type">업종</Label>
              <Input
                id="business-type"
                value={companyData.businessType}
                onChange={(e) => handleInputChange('businessType', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">전화번호</Label>
              <Input
                id="phone"
                value={companyData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                type="email"
                value={companyData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="established-date">설립일</Label>
              <Input
                id="established-date"
                type="date"
                value={companyData.establishedDate}
                onChange={(e) => handleInputChange('establishedDate', e.target.value)}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="address">주소</Label>
            <Input
              id="address"
              value={companyData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">사업 설명</Label>
            <Textarea
              id="description"
              value={companyData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={4}
            />
          </div>
          
          <div className="flex justify-end">
            <Button onClick={handleSave}>
              저장
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>세무 정보</CardTitle>
          <CardDescription>
            세무 신고와 관련된 추가 정보를 관리합니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>과세유형</Label>
              <select className="w-full p-2 border border-border rounded-md bg-background">
                <option value="general">일반과세자</option>
                <option value="simplified">간이과세자</option>
                <option value="exempt">면세사업자</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>회계기간</Label>
              <select className="w-full p-2 border border-border rounded-md bg-background">
                <option value="calendar">1월~12월 (달력년도)</option>
                <option value="fiscal">4월~3월 (사업년도)</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button onClick={handleSave}>
              저장
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}