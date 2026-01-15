'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, DollarSign, Sparkles, Briefcase, Building2 } from 'lucide-react';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

// 行业基础数据
const industries: Record<string, any> = {
  '1': {
    id: 1,
    name: '互联网科技',
    revenue: 1250,
    yoy: 24.5,
    qoq: 8.2,
    category: 'star',
    maxDimension: '用户构成',
    maxDimensionValue: '老用户',
    costExplanation: '老用户贡献72%收入，由于用户粘性强、复购率高，获客成本下降8.5%，转化成本下降12.3%。但为维持老用户活跃度，运营成本上升5.2%。渠道成本因精准投放策略优化下降3.8%。'
  },
  '2': {
    id: 2,
    name: '金融服务',
    revenue: 980,
    yoy: 12.3,
    qoq: 5.1,
    category: 'cashcow',
    maxDimension: '城市分布',
    maxDimensionValue: '一线城市',
    costExplanation: '一线城市贡献45%收入，由于一线城市人力成本高、监管要求严，获客成本和运营成本相对较高。但一线城市客单价高，整体转化成本下降。渠道成本因数字化渗透率提升而降低。'
  },
  '3': {
    id: 3,
    name: '医疗健康',
    revenue: 850,
    yoy: 18.7,
    qoq: 6.8,
    category: 'star',
    maxDimension: '子行业',
    maxDimensionValue: '核心业务',
    costExplanation: '核心业务贡献52%收入，由于医疗业务专业性强，获客成本较高但转化率高。运营成本因合规要求上升，渠道成本因口碑传播下降。整体成本结构优化。'
  },
  '4': {
    id: 4,
    name: '教育培训',
    revenue: 420,
    yoy: 5.2,
    qoq: -2.3,
    category: 'dog',
    maxDimension: '用户构成',
    maxDimensionValue: '老用户',
    costExplanation: '老用户贡献较高，但由于行业政策调整，获客成本上升。为维持老用户留存，运营成本增加。渠道成本因政策限制下降。整体成本压力较大。'
  },
  '5': {
    id: 5,
    name: '制造业',
    revenue: 680,
    yoy: 8.5,
    qoq: 3.1,
    category: 'cashcow',
    maxDimension: '城市分布',
    maxDimensionValue: '一线城市',
    costExplanation: '一线城市贡献45%，但制造业向三四线城市转移，一线城市获客成本下降。运营成本因自动化提升下降，渠道成本稳定。'
  },
  '6': {
    id: 6,
    name: '新能源',
    revenue: 320,
    yoy: 35.2,
    qoq: 12.5,
    category: 'star',
    maxDimension: '子行业',
    maxDimensionValue: '核心业务',
    costExplanation: '核心业务贡献52%，由于新能源行业处于高速发展期，获客成本下降。运营成本因规模效应下降，渠道成本因政策支持下降。整体成本结构优化。'
  },
  '7': {
    id: 7,
    name: '零售消费',
    revenue: 550,
    yoy: 3.8,
    qoq: 1.2,
    category: 'dog',
    maxDimension: '城市分布',
    maxDimensionValue: '一线城市',
    costExplanation: '一线城市贡献45%，但由于消费降级，获客成本上升。运营成本因人工成本上升，渠道成本因竞争加剧上升。整体成本压力较大。'
  },
  '8': {
    id: 8,
    name: '房地产',
    revenue: 780,
    yoy: -5.3,
    qoq: -8.7,
    category: 'dog',
    maxDimension: '子行业',
    maxDimensionValue: '核心业务',
    costExplanation: '核心业务贡献52%，但由于行业下行，获客成本大幅上升。运营成本因项目减少下降，渠道成本因需求萎缩下降。'
  },
  '9': {
    id: 9,
    name: '物流运输',
    revenue: 390,
    yoy: 14.6,
    qoq: 4.5,
    category: 'cashcow',
    maxDimension: '城市分布',
    maxDimensionValue: '一线城市',
    costExplanation: '一线城市贡献45%，由于物流网络成熟，获客成本下降。运营成本因油价波动上升，渠道成本因数字化下降。'
  },
  '10': {
    id: 10,
    name: '人工智能',
    revenue: 280,
    yoy: 45.8,
    qoq: 18.3,
    category: 'star',
    maxDimension: '用户构成',
    maxDimensionValue: '老用户',
    costExplanation: '老用户贡献72%，由于AI技术专业性强，客户粘性高，获客成本下降。运营成本因技术研发投入上升，渠道成本因行业热度下降。'
  },
};

interface IndustryDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function IndustryDetailPage({ params }: IndustryDetailPageProps) {
  const { id } = await params;
  const industry = industries[id];

  if (!industry) {
    return <div>行业不存在</div>;
  }

  // 维度拆分数据
  const userNewOldData = [
    { type: '新用户', growth: 32.5, revenue: 350, isMax: industry.maxDimension === '用户构成' && industry.maxDimensionValue === '新用户' },
    { type: '老用户', growth: 18.7, revenue: 900, isMax: industry.maxDimension === '用户构成' && industry.maxDimensionValue === '老用户' },
  ];

  const cityTierData = [
    { tier: '一线城市', value: 32, contribution: 45, isMax: industry.maxDimension === '城市分布' && industry.maxDimensionValue === '一线城市' },
    { tier: '新一线城市', value: 28, contribution: 25, isMax: industry.maxDimension === '城市分布' && industry.maxDimensionValue === '新一线城市' },
    { tier: '二线城市', value: 22, contribution: 18, isMax: industry.maxDimension === '城市分布' && industry.maxDimensionValue === '二线城市' },
    { tier: '三四线城市', value: 18, contribution: 12, isMax: industry.maxDimension === '城市分布' && industry.maxDimensionValue === '三四线城市' },
  ];

  const subIndustryData = [
    { name: '核心业务', value: 48, contribution: 52, isMax: industry.maxDimension === '子行业' && industry.maxDimensionValue === '核心业务' },
    { name: '衍生服务', value: 25, contribution: 23, isMax: industry.maxDimension === '子行业' && industry.maxDimensionValue === '衍生服务' },
    { name: '技术支持', value: 15, contribution: 15, isMax: industry.maxDimension === '子行业' && industry.maxDimensionValue === '技术支持' },
    { name: '其他', value: 12, contribution: 10, isMax: industry.maxDimension === '子行业' && industry.maxDimensionValue === '其他' },
  ];

  const costData = [
    { item: '获客成本', value: 280, trend: -8.5, unit: '元/人' },
    { item: '转化成本', value: 420, trend: -12.3, unit: '元/单' },
    { item: '运营成本', value: 1850, trend: 5.2, unit: '万元/月' },
    { item: '渠道成本', value: 680, trend: -3.8, unit: '万元/月' },
  ];

  // 头部公司数据
  const topCompanies = [
    { rank: 1, name: '头部公司A', revenue: 328, scale: '大型', growth: 24.5 },
    { rank: 2, name: '头部公司B', revenue: 295, scale: '大型', growth: 18.2 },
    { rank: 3, name: '头部公司C', revenue: 267, scale: '大型', growth: 15.8 },
    { rank: 4, name: '头部公司D', revenue: 198, scale: '大型', growth: 12.3 },
    { rank: 5, name: '头部公司E', revenue: 175, scale: '大型', growth: 21.6 },
    { rank: 6, name: '头部公司F', revenue: 162, scale: '大型', growth: 19.8 },
    { rank: 7, name: '头部公司G', revenue: 145, scale: '大型', growth: 14.5 },
    { rank: 8, name: '头部公司H', revenue: 138, scale: '中型', growth: 13.2 },
    { rank: 9, name: '头部公司I', revenue: 125, scale: '中型', growth: 16.8 },
    { rank: 10, name: '头部公司J', revenue: 118, scale: '中型', growth: 11.5 },
    { rank: 11, name: '头部公司K', revenue: 112, scale: '中型', growth: 18.9 },
    { rank: 12, name: '头部公司L', revenue: 105, scale: '中型', growth: 15.2 },
    { rank: 13, name: '头部公司M', revenue: 98, scale: '中型', growth: 12.7 },
    { rank: 14, name: '头部公司N', revenue: 92, scale: '中型', growth: 14.1 },
    { rank: 15, name: '头部公司O', revenue: 85, scale: '中型', growth: 17.6 },
    { rank: 16, name: '头部公司P', revenue: 78, scale: '中型', growth: 13.4 },
    { rank: 17, name: '头部公司Q', revenue: 72, scale: '中型', growth: 16.2 },
    { rank: 18, name: '头部公司R', revenue: 65, scale: '中型', growth: 15.8 },
    { rank: 19, name: '头部公司S', revenue: 58, scale: '小型', growth: 19.3 },
    { rank: 20, name: '头部公司T', revenue: 52, scale: '小型', growth: 14.9 },
  ];

  const companyPieData = [
    { name: 'TOP 5', value: 35, color: '#0f172a' },
    { name: 'TOP 6-10', value: 20, color: '#1e40af' },
    { name: 'TOP 11-20', value: 25, color: '#3b82f6' },
    { name: '其他', value: 20, color: '#94a3b8' },
  ];

  // 市场供需数据
  const marketData = [
    { month: '1月', demand: 12500, supply: 11800 },
    { month: '2月', demand: 13200, supply: 12800 },
    { month: '3月', demand: 15800, supply: 15200 },
    { month: '4月', demand: 14200, supply: 15800 },
    { month: '5月', demand: 16800, supply: 17500 },
    { month: '6月', demand: 18500, supply: 19200 },
    { month: '7月', demand: 17200, supply: 16500 },
    { month: '8月', demand: 19100, supply: 18200 },
    { month: '9月', demand: 20300, supply: 19500 },
    { month: '10月', demand: 22100, supply: 23500 },
    { month: '11月', demand: 23500, supply: 24800 },
    { month: '12月', demand: 24800, supply: 26200 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* 返回导航 */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回行业列表
        </Link>

        {/* 行业头部信息 */}
        <Card className="border-slate-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-bold text-slate-900">{industry.name}</CardTitle>
                <CardDescription className="text-sm text-slate-500 mt-1">行业深度分析报告</CardDescription>
              </div>
              <div className="flex gap-3">
                <div className="text-right">
                  <div className="text-xs text-slate-600">收入规模</div>
                  <div className="text-xl font-bold text-slate-900">¥{industry.revenue}亿</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-600">同比</div>
                  <div className={`text-xl font-bold ${industry.yoy > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {industry.yoy > 0 ? '+' : ''}{industry.yoy}%
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-600">环比</div>
                  <div className={`text-xl font-bold ${industry.qoq > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {industry.qoq > 0 ? '+' : ''}{industry.qoq}%
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* 三个Tab切换 */}
        <Tabs defaultValue="dimension" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dimension">
              <Building2 className="w-4 h-4 mr-2" />
              维度拆分
            </TabsTrigger>
            <TabsTrigger value="companies">
              <Briefcase className="w-4 h-4 mr-2" />
              头部公司
            </TabsTrigger>
            <TabsTrigger value="market">
              <DollarSign className="w-4 h-4 mr-2" />
              市场供需
            </TabsTrigger>
          </TabsList>

          {/* 维度拆分 */}
          <TabsContent value="dimension" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 左侧：维度分析 */}
              <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* 用户新老 */}
                  <Card className="border-slate-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-semibold text-slate-900">用户构成</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {userNewOldData.map((item) => (
                        <div key={item.type} className="p-3 bg-slate-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-slate-700">{item.type}</span>
                            {item.isMax && (
                              <Badge className="bg-amber-100 text-amber-800 border-amber-300 text-xs">
                                贡献最大
                              </Badge>
                            )}
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex justify-between">
                              <span className="text-slate-500">增长率</span>
                              <span className={`font-semibold ${item.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {item.growth > 0 ? '+' : ''}{item.growth}%
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">收入</span>
                              <span className="font-semibold text-slate-700">¥{item.revenue}亿</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* 城市线级 */}
                  <Card className="border-slate-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-semibold text-slate-900">城市分布</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {cityTierData.map((item) => (
                        <div key={item.tier} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-slate-700">{item.tier}</span>
                            {item.isMax && (
                              <Badge className="bg-amber-100 text-amber-800 border-amber-300 text-xs">
                                贡献最大
                              </Badge>
                            )}
                          </div>
                          <div className="w-full bg-slate-200 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full ${item.isMax ? 'bg-slate-800' : 'bg-slate-500'}`}
                              style={{ width: `${item.value}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between text-xs text-slate-500">
                            <span>贡献</span>
                            <span className="font-medium text-slate-700">{item.contribution}%</span>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* 子行业 */}
                  <Card className="border-slate-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-semibold text-slate-900">子行业</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {subIndustryData.map((item) => (
                        <div key={item.name} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-slate-700">{item.name}</span>
                            {item.isMax && (
                              <Badge className="bg-amber-100 text-amber-800 border-amber-300 text-xs">
                                贡献最大
                              </Badge>
                            )}
                          </div>
                          <div className="w-full bg-slate-200 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full ${item.isMax ? 'bg-slate-800' : 'bg-slate-500'}`}
                              style={{ width: `${item.value}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between text-xs text-slate-500">
                            <span>贡献</span>
                            <span className="font-medium text-slate-700">{item.contribution}%</span>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* 达成成本 */}
                <Card className="border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold text-slate-900 flex items-center gap-2">
                      <DollarSign className="w-5 h-5" />
                      达成成本分析
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      {costData.map((item) => (
                        <div key={item.item} className="p-4 bg-slate-50 rounded-lg">
                          <div className="text-xs text-slate-600 mb-1">{item.item}</div>
                          <div className="flex items-baseline gap-2 mb-2">
                            <span className="text-2xl font-bold text-slate-900">{item.value}</span>
                            <span className="text-xs text-slate-500">{item.unit}</span>
                          </div>
                          <div className={`text-xs font-semibold ${item.trend < 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {item.trend > 0 ? '+' : ''}{item.trend}% 同比
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* 成本变化解释 */}
                    <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
                      <div className="flex items-start gap-2 mb-2">
                        <Badge className="bg-blue-100 text-blue-800 border-blue-300 text-xs">
                          基于贡献最大维度：{industry.maxDimension} - {industry.maxDimensionValue}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {industry.costExplanation}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* 右侧：AI解读 */}
              <Card className="border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800">
                <CardHeader>
                  <CardTitle className="text-base font-semibold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                    AI 解读
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-slate-200 text-sm leading-relaxed space-y-3">
                    <p>
                      <strong className="text-white">用户结构：</strong>老用户贡献72%收入，客户粘性较强，建议加大新用户获取力度。
                    </p>
                    <p>
                      <strong className="text-white">地域分布：</strong>一线城市贡献45%收入，新一线城市增速达28%，可重点拓展。
                    </p>
                    <p>
                      <strong className="text-white">子行业：</strong>核心业务贡献52%，应保持核心优势，同时发展衍生服务。
                    </p>
                    <p>
                      <strong className="text-white">成本优化：</strong>获客成本同比下降8.5%，建议持续优化渠道投放策略。
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 头部公司 */}
          <TabsContent value="companies" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 左侧：图表+列表 */}
              <div className="lg:col-span-2 space-y-6">
                {/* 头部公司分布饼图 */}
                <Card className="border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold text-slate-900">头部公司付费分布</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={companyPieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}%`}
                        >
                          {companyPieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* TOP企业列表 */}
                <Card className="border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold text-slate-900">TOP 20 付费企业详情</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {topCompanies.map((item) => (
                        <div key={item.rank} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-7 h-7 rounded flex items-center justify-center text-xs font-bold text-white ${
                                item.rank <= 3 ? 'bg-slate-800' : item.rank <= 10 ? 'bg-blue-600' : 'bg-slate-500'
                              }`}
                            >
                              {item.rank}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-slate-900">{item.name}</div>
                              <div className="text-xs text-slate-500">{item.scale}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <div className="text-xs text-slate-600">收入</div>
                              <div className="text-sm font-semibold text-slate-900">¥{item.revenue}亿</div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-slate-600">增长</div>
                              <div className={`text-xs font-semibold ${item.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {item.growth > 0 ? '+' : ''}{item.growth}%
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* 右侧：AI解读 */}
              <Card className="border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800">
                <CardHeader>
                  <CardTitle className="text-base font-semibold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                    AI 解读
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-slate-200 text-sm leading-relaxed space-y-3">
                    <p>
                      <strong className="text-white">市场集中度：</strong>TOP 20企业贡献78%收入，头部效应显著，市场向头部集中的趋势明显。
                    </p>
                    <p>
                      <strong className="text-white">竞争格局：</strong>头部企业优势稳固，新进入者面临较大挑战，需差异化竞争。
                    </p>
                    <p>
                      <strong className="text-white">增长动力：</strong>头部企业增速保持在15%以上，是行业增长的主要驱动力。
                    </p>
                    <p>
                      <strong className="text-white">机会点：</strong>中型企业仍有发展空间，可关注垂直细分领域机会。
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 市场供需 */}
          <TabsContent value="market" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 左侧：市场供需数据 */}
              <div className="lg:col-span-2 space-y-6">
                {/* 关键指标 */}
                <div className="grid grid-cols-2 gap-4">
                  <Card className="border-slate-200">
                    <CardContent className="p-6">
                      <div className="text-xs text-slate-600 mb-1">需求（岗位发布数）</div>
                      <div className="text-3xl font-bold text-slate-900 mb-2">24.8K</div>
                      <div className="text-xs text-green-600">↑ 5.5% 环比</div>
                    </CardContent>
                  </Card>
                  <Card className="border-slate-200">
                    <CardContent className="p-6">
                      <div className="text-xs text-slate-600 mb-1">供给（活跃企业数）</div>
                      <div className="text-3xl font-bold text-slate-900 mb-2">26.2K</div>
                      <div className="text-xs text-green-600">↑ 5.7% 环比</div>
                    </CardContent>
                  </Card>
                </div>

                {/* 供需趋势 */}
                <Card className="border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold text-slate-900">供需趋势（近12月）</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={marketData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                        <YAxis stroke="#64748b" fontSize={12} yAxisId="left" />
                        <YAxis stroke="#64748b" fontSize={12} yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="demand"
                          name="需求"
                          stroke="#0f172a"
                          strokeWidth={2}
                          yAxisId="left"
                          dot={{ fill: '#0f172a' }}
                        />
                        <Line
                          type="monotone"
                          dataKey="supply"
                          name="供给"
                          stroke="#1e40af"
                          strokeWidth={2}
                          yAxisId="right"
                          dot={{ fill: '#1e40af' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* 供需平衡 */}
                <Card className="border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold text-slate-900">供需平衡分析</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-600 mb-1">供需指数比</div>
                        <div className="text-2xl font-bold text-slate-900 mb-1">0.95</div>
                        <div className="text-xs text-orange-600">供过于求</div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-600 mb-1">需求增长率</div>
                        <div className="text-2xl font-bold text-slate-900 mb-1">5.5%</div>
                        <div className="text-xs text-slate-500">环比</div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-600 mb-1">供给增长率</div>
                        <div className="text-2xl font-bold text-slate-900 mb-1">5.7%</div>
                        <div className="text-xs text-slate-500">环比</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* 右侧：AI解读 */}
              <Card className="border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800">
                <CardHeader>
                  <CardTitle className="text-base font-semibold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                    AI 解读
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-slate-200 text-sm leading-relaxed space-y-3">
                    <p>
                      <strong className="text-white">供需关系：</strong>供需指数比0.95，近期供过于求，市场存在供需不匹配现象。
                    </p>
                    <p>
                      <strong className="text-white">供需波动：</strong>全年供需关系呈现波动特征，经历3次转换，Q2和Q4供给超过需求，Q1和Q3需求领先。
                    </p>
                    <p>
                      <strong className="text-white">供需缺口：</strong>当前供需缺口达1400，供给增速略高于需求，竞争加剧趋势明显。
                    </p>
                    <p>
                      <strong className="text-white">预期：</strong>预计Q1可能重回需求主导，需密切关注供需平衡变化。
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
