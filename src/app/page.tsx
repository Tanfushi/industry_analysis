'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from 'recharts';
import { TrendingUp, TrendingDown, ArrowRight, Building2, Users, Briefcase, Sparkles } from 'lucide-react';

// 行业数据（BCG矩阵数据）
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

// 头部公司数据
const companyScaleData = [
  { type: '大型企业', count: 45, revenue: 2850 },
  { type: '中型企业', count: 320, revenue: 1850 },
  { type: '小型企业', count: 1250, revenue: 980 },
  { type: '个体户', count: 3890, revenue: 420 },
];

const topCompanies = [
  { rank: 1, name: '字节跳动', revenue: 328, scale: '大型' },
  { rank: 2, name: '阿里巴巴', revenue: 295, scale: '大型' },
  { rank: 3, name: '腾讯控股', revenue: 267, scale: '大型' },
  { rank: 4, name: '京东集团', revenue: 198, scale: '大型' },
  { rank: 5, name: '美团点评', revenue: 175, scale: '大型' },
];

// 市场供需数据
const marketSupplyDemandData = [
  { month: '1月', jobPosts: 12500, bossViewRate: 4.2 },
  { month: '2月', jobPosts: 13200, bossViewRate: 4.5 },
  { month: '3月', jobPosts: 15800, bossViewRate: 5.1 },
  { month: '4月', jobPosts: 14200, bossViewRate: 4.8 },
  { month: '5月', jobPosts: 16800, bossViewRate: 5.3 },
  { month: '6月', jobPosts: 18500, bossViewRate: 5.6 },
  { month: '7月', jobPosts: 17200, bossViewRate: 5.2 },
  { month: '8月', jobPosts: 19100, bossViewRate: 5.4 },
  { month: '9月', jobPosts: 20300, bossViewRate: 5.8 },
  { month: '10月', jobPosts: 22100, bossViewRate: 6.1 },
  { month: '11月', jobPosts: 23500, bossViewRate: 6.3 },
  { month: '12月', jobPosts: 24800, bossViewRate: 6.5 },
];

// 自定义颜色（麦肯锡风格）
const colors = {
  star: '#1e3a5f',      // 深蓝 - 明星
  cashcow: '#2d5a27',   // 深绿 - 现金牛
  problem: '#d97706',   // 橙色 - 问题
  dog: '#6b7280',       // 灰色 - 瘦狗
  bg: '#f8fafc',        // 浅灰背景
  card: '#ffffff',      // 卡片白
  text: '#1e293b',      // 深灰文本
};

export default function IndustryAnalysisPage() {
  const [selectedIndustry, setSelectedIndustry] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* 顶部导航 */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">行业收入分析</h1>
            <p className="text-slate-600 text-sm">数据驱动 · 洞察先行</p>
          </div>
          <Badge variant="outline" className="border-slate-300 text-slate-600">
            2024年度报告
          </Badge>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6">
        {/* 左侧：BCG矩阵 + 行业列表 */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* BCG矩阵 */}
          <Card className="border-slate-200">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-slate-900">行业增长矩阵</CardTitle>
                  <CardDescription className="text-xs text-slate-500 mt-1">同比 vs 环比增长率分析</CardDescription>
                </div>
                <div className="flex gap-4 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: colors.star }}></div>
                    <span className="text-slate-600">明星</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: colors.cashcow }}></div>
                    <span className="text-slate-600">现金牛</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: colors.problem }}></div>
                    <span className="text-slate-600">问题</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: colors.dog }}></div>
                    <span className="text-slate-600">瘦狗</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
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
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold text-slate-900">行业概览</CardTitle>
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
                        <div className="text-xs text-slate-500 mt-1">¥{item.revenue}亿</div>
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

        {/* 右侧：头部公司 + 市场供需 */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* 头部公司 */}
          <Card className="border-slate-200">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                头部企业
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="text-xs text-slate-600 mb-2">企业规模占比</div>
                <div className="space-y-3">
                  {companyScaleData.map((item) => (
                    <div key={item.type}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-700">{item.type}</span>
                        <span className="text-slate-900 font-medium">{item.count}家</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full bg-slate-700"
                          style={{ width: `${(item.count / 3890) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                <div className="text-xs text-blue-800 mb-2 font-medium">付费集中度</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-blue-900">85%</span>
                  <span className="text-sm text-blue-700">TOP 20企业贡献</span>
                </div>
                <div className="text-xs text-blue-600 mt-2">存在显著长尾效应</div>
              </div>

              <div>
                <div className="text-xs text-slate-600 mb-3">TOP 5 付费企业</div>
                <div className="space-y-2">
                  {topCompanies.map((item) => (
                    <div key={item.rank} className="flex items-center justify-between p-3 bg-slate-50 rounded">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold text-white ${
                            item.rank <= 3 ? 'bg-slate-800' : 'bg-slate-500'
                          }`}
                        >
                          {item.rank}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-900">{item.name}</div>
                          <div className="text-xs text-slate-500">{item.scale}</div>
                        </div>
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        ¥{item.revenue}亿
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI总结 */}
              <div className="p-4 bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg text-white">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <div className="text-xs font-medium text-slate-300">AI洞察</div>
                </div>
                <div className="text-xs text-slate-200 leading-relaxed space-y-2">
                  <p><strong>趋势：</strong>头部企业集中度持续提升，大型企业贡献超70%收入。</p>
                  <p><strong>新闻：</strong>字节、腾讯、阿里加大AI领域投入，预计带动行业增长15%。</p>
                  <p><strong>渠道：</strong>线上付费占比达68%，中小企业更倾向于数字化采购。</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 市场供需 */}
          <Card className="border-slate-200">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                市场供需
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="text-xs text-slate-600 mb-1">岗位发布数</div>
                  <div className="text-2xl font-bold text-slate-900">24.8K</div>
                  <div className="text-xs text-green-600 mt-1">↑ 12.3% 环比</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="text-xs text-slate-600 mb-1">Boss查看率</div>
                  <div className="text-2xl font-bold text-slate-900">6.5</div>
                  <div className="text-xs text-slate-500 mt-1">人均查看数</div>
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-600 mb-2">供需趋势（近12月）</div>
                <div className="space-y-1">
                  {marketSupplyDemandData.slice(-6).map((item) => (
                    <div key={item.month} className="flex items-center gap-2 text-xs">
                      <span className="w-8 text-slate-600">{item.month}</span>
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-slate-600">岗位</span>
                          <span className="text-slate-900 font-medium">{(item.jobPosts / 1000).toFixed(1)}K</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-1.5">
                          <div
                            className="h-1.5 rounded-full bg-blue-600"
                            style={{ width: `${(item.jobPosts / 25000) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <span className="w-8 text-slate-600">{item.bossViewRate}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="text-xs text-amber-800 font-medium mb-1">供需平衡</div>
                <div className="text-xs text-amber-700">供需指数比 1.02，市场处于紧平衡状态</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
