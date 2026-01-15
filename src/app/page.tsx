'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';

// 行业数据
const industryData = [
  { id: 1, name: '互联网科技', yoy: 24.5, qoq: 8.2, revenue: 1250, category: 'star' },
  { id: 2, name: '金融服务', yoy: 12.3, qoq: 5.1, revenue: 980, category: 'cashcow' },
  { id: 3, name: '医疗健康', yoy: 18.7, qoq: 6.8, revenue: 850, category: 'star' },
  { id: 4, name: '教育培训', yoy: 5.2, qoq: -2.3, revenue: 420, category: 'dog' },
  { id: 5, name: '制造业', yoy: 8.5, qoq: 3.1, revenue: 680, category: 'cashcow' },
  { id: 6, name: '新能源', yoy: 35.2, qoq: 12.5, revenue: 320, category: 'star' },
  { id: 7, name: '零售消费', yoy: 3.8, qoq: 1.2, revenue: 550, category: 'dog' },
  { id: 8, name: '房地产', yoy: -5.3, qoq: -8.7, revenue: 780, category: 'dog' },
  { id: 9, name: '物流运输', yoy: 14.6, qoq: 4.5, revenue: 390, category: 'cashcow' },
  { id: 10, name: '人工智能', yoy: 45.8, qoq: 18.3, revenue: 280, category: 'star' },
];

// 麦肯锡风格配色
const colors = {
  star: '#1e3a5f',
  cashcow: '#2d5a27',
  problem: '#d97706',
  dog: '#6b7280',
};

const categoryNames = {
  star: '明星',
  cashcow: '现金牛',
  problem: '问题',
  dog: '瘦狗',
};

export default function IndustryAnalysisPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 mb-1">行业收入分析</h1>
          <p className="text-slate-600 text-sm">点击行业名称查看详细分析</p>
        </div>

        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">主要行业列表</CardTitle>
            <CardDescription className="text-xs text-slate-500">包含10个主要行业，点击查看详细分析</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {industryData.map((item) => (
                <Link
                  key={item.id}
                  href={`/industry/${item.id}`}
                  className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-2 h-10 rounded"
                      style={{ backgroundColor: colors[item.category as keyof typeof colors] }}
                    ></div>
                    <div>
                      <div className="font-semibold text-slate-900">{item.name}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-500">¥{item.revenue}亿</span>
                        <Badge
                          variant="outline"
                          className="text-xs"
                          style={{
                            borderColor: colors[item.category as keyof typeof colors],
                            color: colors[item.category as keyof typeof colors],
                          }}
                        >
                          {categoryNames[item.category as keyof typeof categoryNames]}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-sm font-medium text-slate-900">同比</div>
                      <div className={`text-xs font-semibold ${item.yoy > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {item.yoy > 0 ? '+' : ''}{item.yoy}%
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-slate-900">环比</div>
                      <div className={`text-xs font-semibold ${item.qoq > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {item.qoq > 0 ? '+' : ''}{item.qoq}%
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-400" />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
