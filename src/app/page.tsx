'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, BarChart, Bar, LineChart, Line, Legend } from 'recharts';
import { TrendingUp, Building2, Briefcase, ArrowRight, Sparkles } from 'lucide-react';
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
  { rank: 6, name: '华为技术', revenue: 162, scale: '大型' },
  { rank: 7, name: '百度集团', revenue: 145, scale: '大型' },
  { rank: 8, name: '拼多多', revenue: 138, scale: '大型' },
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

// 麦肯锡风格配色
const colors = {
  star: '#1e3a5f',
  cashcow: '#2d5a27',
  problem: '#d97706',
  dog: '#6b7280',
};

export default function IndustryAnalysisPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 mb-1">行业收入分析</h1>
          <p className="text-slate-600 text-sm">数据驱动 · 洞察先行</p>
        </div>

        <Tabs defaultValue="revenue" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="revenue">
              <TrendingUp className="w-4 h-4 mr-2" />
              主要行业收入
            </TabsTrigger>
            <TabsTrigger value="dimension">
              <Building2 className="w-4 h-4 mr-2" />
              维度拆分
            </TabsTrigger>
            <TabsTrigger value="companies">
              <Briefcase className="w-4 h-4 mr-2" />
              头部公司
            </TabsTrigger>
            <TabsTrigger value="market">
              <Sparkles className="w-4 h-4 mr-2" />
              市场供需
            </TabsTrigger>
          </TabsList>

          {/* 主要行业收入 - BCG矩阵 */}
          <TabsContent value="revenue">
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900">行业增长矩阵（BCG）</CardTitle>
                <CardDescription className="text-xs text-slate-500">同比 vs 环比增长率分析</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 mb-4 text-xs">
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
          </TabsContent>

          {/* 维度拆分 */}
          <TabsContent value="dimension">
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900">行业列表</CardTitle>
                <CardDescription className="text-xs text-slate-500">点击行业名称查看详细维度拆分分析</CardDescription>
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
          </TabsContent>

          {/* 头部公司 */}
          <TabsContent value="companies">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 企业规模占比 */}
              <Card className="border-slate-200">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-slate-900">企业规模占比</CardTitle>
                  <CardDescription className="text-xs text-slate-500">企业数量与收入分布</CardDescription>
                </CardHeader>
                <CardContent>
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
                </CardContent>
              </Card>

              {/* 付费集中度 */}
              <Card className="border-slate-200">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-slate-900">付费集中度</CardTitle>
                  <CardDescription className="text-xs text-slate-500">长尾效应分析</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="text-xs text-blue-800 mb-2 font-medium">TOP 20 企业贡献</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-blue-900">85%</span>
                      <span className="text-sm text-blue-700">总收入占比</span>
                    </div>
                    <div className="text-xs text-blue-600 mt-2">存在显著长尾效应</div>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-lg border border-amber-100">
                    <div className="text-xs text-amber-800 mb-2 font-medium">TOP 100 企业贡献</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-amber-900">72%</span>
                      <span className="text-sm text-amber-700">总收入占比</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 头部企业排序 */}
              <Card className="border-slate-200 lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-slate-900">TOP 8 付费企业</CardTitle>
                  <CardDescription className="text-xs text-slate-500">按付费金额排序</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
                </CardContent>
              </Card>

              {/* AI总结 */}
              <Card className="border-slate-200 lg:col-span-2 bg-gradient-to-br from-slate-900 to-slate-800">
                <CardHeader>
                  <CardTitle className="text-base font-semibold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                    AI 洞察总结
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-slate-200 text-sm leading-relaxed space-y-3">
                    <p>
                      <strong className="text-white">趋势：</strong>头部企业集中度持续提升，大型企业贡献超70%收入，市场向头部集中的趋势明显。
                    </p>
                    <p>
                      <strong className="text-white">新闻：</strong>字节、腾讯、阿里加大AI领域投入，预计带动行业整体增长15%。新能源领域投资热度上升。
                    </p>
                    <p>
                      <strong className="text-white">渠道：</strong>线上付费占比达68%，中小企业更倾向于数字化采购。企业SaaS服务渗透率提升至35%。
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 市场供需 */}
          <TabsContent value="market">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 关键指标 */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="border-slate-200">
                  <CardContent className="p-6">
                    <div className="text-xs text-slate-600 mb-1">岗位发布数（需求）</div>
                    <div className="text-3xl font-bold text-slate-900 mb-2">24.8K</div>
                    <div className="flex items-center gap-1 text-xs text-green-600">
                      <TrendingUp className="w-3 h-3" />
                      <span>↑ 12.3% 环比</span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-slate-200">
                  <CardContent className="p-6">
                    <div className="text-xs text-slate-600 mb-1">Boss查看率（供给）</div>
                    <div className="text-3xl font-bold text-slate-900 mb-2">6.5</div>
                    <div className="text-xs text-slate-500">人均查看数</div>
                  </CardContent>
                </Card>
              </div>

              {/* 供需平衡 */}
              <Card className="border-slate-200">
                <CardHeader>
                  <CardTitle className="text-base font-semibold text-slate-900">供需平衡指数</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="text-2xl font-bold text-amber-900 mb-1">1.02</div>
                    <div className="text-xs text-amber-700">供需指数比</div>
                    <div className="text-xs text-amber-600 mt-2">市场处于紧平衡状态</div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">需求增长率</span>
                      <span className="text-slate-900 font-medium">12.3%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">供给增长率</span>
                      <span className="text-slate-900 font-medium">8.7%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 供需趋势 */}
              <Card className="border-slate-200 lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base font-semibold text-slate-900">供需趋势（近12月）</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={marketSupplyDemandData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                      <YAxis stroke="#64748b" fontSize={12} yAxisId="left" />
                      <YAxis stroke="#64748b" fontSize={12} yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Bar
                        dataKey="jobPosts"
                        name="岗位发布数"
                        fill="#3b82f6"
                        yAxisId="left"
                      />
                      <Line
                        type="monotone"
                        dataKey="bossViewRate"
                        name="Boss查看率"
                        stroke="#10b981"
                        strokeWidth={2}
                        yAxisId="right"
                        dot={{ fill: '#10b981' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
