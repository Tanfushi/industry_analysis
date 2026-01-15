'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { ArrowRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';

// 行业数据（BCG矩阵）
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

// 麦肯锡风格配色（蓝白黑）
const colors = {
  star: '#0f172a',      // 深蓝 - 明星
  cashcow: '#1e40af',   // 蓝色 - 现金牛
  problem: '#3b82f6',   // 亮蓝 - 问题
  dog: '#94a3b8',       // 蓝灰 - 瘦狗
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
          <p className="text-slate-600 text-sm">BCG矩阵分析 · 点击行业查看详情</p>
        </div>

        {/* 使用说明 */}
        <Card className="border-slate-200 mb-6 bg-blue-50/30">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-900">使用说明</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 rounded-full bg-blue-900 text-white flex items-center justify-center flex-shrink-0 text-xs font-medium">1</div>
                <div>
                  <div className="font-medium text-slate-900">查看BCG矩阵</div>
                  <div className="text-slate-600 text-xs mt-1">通过二维矩阵图了解各行业的同比和环比增长情况</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 rounded-full bg-blue-900 text-white flex items-center justify-center flex-shrink-0 text-xs font-medium">2</div>
                <div>
                  <div className="font-medium text-slate-900">选择行业</div>
                  <div className="text-slate-600 text-xs mt-1">在下方列表中点击任意行业，查看详细分析数据</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 rounded-full bg-blue-900 text-white flex items-center justify-center flex-shrink-0 text-xs font-medium">3</div>
                <div>
                  <div className="font-medium text-slate-900">深入分析</div>
                  <div className="text-slate-600 text-xs mt-1">查看维度拆分、头部公司、市场供需及AI解读</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* BCG矩阵图 */}
        <Card className="border-slate-200 mb-6">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">行业增长矩阵（BCG）</CardTitle>
            <CardDescription className="text-xs text-slate-500">同比 vs 环比增长率二维分析</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 mb-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: colors.star }}></div>
                <span className="text-slate-600">明星（高同比/高环比）</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: colors.cashcow }}></div>
                <span className="text-slate-600">现金牛（低同比/高环比）</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: colors.problem }}></div>
                <span className="text-slate-600">问题（高同比/低环比）</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: colors.dog }}></div>
                <span className="text-slate-600">瘦狗（低同比/低环比）</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={500}>
              <ScatterChart margin={{ left: 60, right: 20, top: 20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  type="number"
                  dataKey="yoy"
                  name="同比"
                  unit="%"
                  domain={[-10, 50]}
                  stroke="#64748b"
                  fontSize={12}
                >
                  <ReferenceLine x={15} stroke="#94a3b8" strokeDasharray="4 4" />
                </XAxis>
                <YAxis
                  type="number"
                  dataKey="qoq"
                  name="环比"
                  unit="%"
                  domain={[-15, 25]}
                  stroke="#64748b"
                  fontSize={12}
                >
                  <ReferenceLine y={5} stroke="#94a3b8" strokeDasharray="4 4" />
                </YAxis>
                <Tooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white p-3 rounded-lg shadow-lg border border-slate-200">
                          <p className="font-semibold text-slate-900 mb-2">{data.name}</p>
                          <p className="text-sm text-slate-600">同比: {data.yoy}%</p>
                          <p className="text-sm text-slate-600">环比: {data.qoq}%</p>
                          <p className="text-sm text-slate-600">收入: ¥{data.revenue}亿</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Scatter name="明星" data={industryData.filter(d => d.category === 'star')} fill={colors.star} shape="circle" />
                <Scatter name="现金牛" data={industryData.filter(d => d.category === 'cashcow')} fill={colors.cashcow} shape="circle" />
                <Scatter name="问题" data={industryData.filter(d => d.category === 'problem')} fill={colors.problem} shape="circle" />
                <Scatter name="瘦狗" data={industryData.filter(d => d.category === 'dog')} fill={colors.dog} shape="circle" />
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 行业列表 */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">主要行业列表</CardTitle>
            <CardDescription className="text-xs text-slate-500">精选3个重点行业，点击查看详细分析</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {industryData.slice(0, 3).map((item) => (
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
