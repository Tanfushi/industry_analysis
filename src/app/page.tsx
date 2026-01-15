'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, DollarSign, Building2, Activity } from 'lucide-react';

// 主要行业收入数据
const industryData = [
  { name: '互联网科技', revenue: 1250, growth: 18.5, marketShare: 32 },
  { name: '金融服务', revenue: 980, growth: 12.3, marketShare: 25 },
  { name: '医疗健康', revenue: 850, growth: 15.8, marketShare: 22 },
  { name: '教育培训', revenue: 420, growth: 8.5, marketShare: 11 },
  { name: '其他行业', revenue: 380, growth: 6.2, marketShare: 10 },
];

// 维度拆分数据
const dimensionData = [
  { dimension: '一线城市', value: 45, color: '#3b82f6' },
  { dimension: '二线城市', value: 30, color: '#10b981' },
  { dimension: '三线城市', value: 15, color: '#f59e0b' },
  { dimension: '其他地区', value: 10, color: '#6b7280' },
];

const channelData = [
  { name: '线上渠道', value: 65, color: '#8b5cf6' },
  { name: '线下渠道', value: 35, color: '#06b6d4' },
];

const customerTypeData = [
  { name: '企业客户', value: 55, color: '#ec4899' },
  { name: '个人客户', value: 45, color: '#f97316' },
];

// 头部公司付费情况
const topCompanies = [
  { rank: 1, name: '字节跳动', payment: 328, growth: 24.5, logo: '🏢' },
  { rank: 2, name: '阿里巴巴', payment: 295, growth: 18.2, logo: '🏛️' },
  { rank: 3, name: '腾讯控股', payment: 267, growth: 15.8, logo: '🌐' },
  { rank: 4, name: '京东集团', payment: 198, growth: 12.3, logo: '📦' },
  { rank: 5, name: '美团点评', payment: 175, growth: 21.6, logo: '🛒' },
  { rank: 6, name: '华为技术', payment: 162, growth: 19.8, logo: '📱' },
  { rank: 7, name: '百度集团', payment: 145, growth: 10.5, logo: '🔍' },
  { rank: 8, name: '拼多多', payment: 138, growth: 32.4, logo: '🛍️' },
];

// 市场供需趋势数据
const supplyDemandData = [
  { month: '1月', supply: 85, demand: 90 },
  { month: '2月', supply: 88, demand: 92 },
  { month: '3月', supply: 82, demand: 95 },
  { month: '4月', supply: 90, demand: 88 },
  { month: '5月', supply: 92, demand: 86 },
  { month: '6月', supply: 95, demand: 85 },
  { month: '7月', supply: 93, demand: 89 },
  { month: '8月', supply: 96, demand: 91 },
  { month: '9月', supply: 98, demand: 94 },
  { month: '10月', supply: 102, demand: 98 },
  { month: '11月', supply: 108, demand: 105 },
  { month: '12月', supply: 115, demand: 112 },
];

const marketTrendData = [
  { name: '市场规模', '2022': 3200, '2023': 3880, '2024': 4880 },
];

export default function IndustryAnalysisPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
      {/* 头部 */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              行业收入分析平台
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              全方位洞察行业动态，数据驱动决策
            </p>
          </div>
          <Badge variant="outline" className="text-sm">
            <Activity className="w-4 h-4 mr-1" />
            实时数据
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="revenue" className="max-w-7xl mx-auto">
        <TabsList className="grid w-full grid-cols-4 mb-6">
          <TabsTrigger value="revenue">
            <DollarSign className="w-4 h-4 mr-2" />
            主要行业收入
          </TabsTrigger>
          <TabsTrigger value="dimension">
            <Activity className="w-4 h-4 mr-2" />
            维度拆分
          </TabsTrigger>
          <TabsTrigger value="companies">
            <Building2 className="w-4 h-4 mr-2" />
            头部公司
          </TabsTrigger>
          <TabsTrigger value="market">
            <TrendingUp className="w-4 h-4 mr-2" />
            市场供需
          </TabsTrigger>
        </TabsList>

        {/* 主要行业收入 */}
        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {industryData.slice(0, 4).map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{item.name}</CardTitle>
                  <CardDescription>市场份额: {item.marketShare}%</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    ¥{item.revenue}亿
                  </div>
                  <div className="flex items-center text-sm">
                    <TrendingUp className="w-4 h-4 mr-1 text-green-500" />
                    <span className="text-green-500">+{item.growth}%</span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">同比增长</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>行业收入趋势对比</CardTitle>
              <CardDescription>各行业收入规模及增长率对比</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={industryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="revenue" name="收入（亿）" fill="#3b82f6" />
                  <Bar dataKey="growth" name="增长率（%）" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 维度拆分 */}
        <TabsContent value="dimension" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>地域分布</CardTitle>
                <CardDescription>不同城市级别收入占比</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={dimensionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {dimensionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>渠道分布</CardTitle>
                <CardDescription>线上线下收入占比</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={channelData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {channelData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>客户类型</CardTitle>
                <CardDescription>企业与个人客户占比</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={customerTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {customerTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>维度对比分析</CardTitle>
              <CardDescription>多维度数据横向对比</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {dimensionData.map((item) => (
                  <div key={item.dimension} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{item.dimension}</span>
                      <span className="text-gray-600 dark:text-gray-400">{item.value}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${item.value}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 头部公司 */}
        <TabsContent value="companies" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>头部公司付费排行榜</CardTitle>
              <CardDescription>TOP 8 企业付费金额及增长率</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topCompanies.map((company) => (
                  <div
                    key={company.rank}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                          company.rank <= 3 ? 'bg-gradient-to-br from-yellow-400 to-orange-500' : 'bg-gray-500'
                        }`}
                      >
                        {company.rank}
                      </div>
                      <div className="text-2xl">{company.logo}</div>
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {company.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          付费金额: ¥{company.payment}亿
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        +{company.growth}%
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>头部公司付费趋势</CardTitle>
              <CardDescription>各公司付费金额对比</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={topCompanies} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={100} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="payment" name="付费金额（亿）" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 市场供需 */}
        <TabsContent value="market" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>供需趋势分析</CardTitle>
              <CardDescription>月度市场供需对比（指数）</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={supplyDemandData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="supply"
                    name="供给指数"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="demand"
                    name="需求指数"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ fill: '#10b981' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>市场规模增长</CardTitle>
                <CardDescription>近三年市场规模变化趋势</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={marketTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="2022" name="2022年" fill="#94a3b8" />
                    <Bar dataKey="2023" name="2023年" fill="#64748b" />
                    <Bar dataKey="2024" name="2024年" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>市场指标概览</CardTitle>
                <CardDescription>关键市场数据指标</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <span className="text-sm text-gray-600 dark:text-gray-400">市场规模</span>
                  <span className="text-2xl font-bold text-blue-600">¥4880亿</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <span className="text-sm text-gray-600 dark:text-gray-400">年增长率</span>
                  <span className="text-2xl font-bold text-green-600">+25.8%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <span className="text-sm text-gray-600 dark:text-gray-400">市场活跃度</span>
                  <span className="text-2xl font-bold text-purple-600">92.5</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <span className="text-sm text-gray-600 dark:text-gray-400">供需平衡度</span>
                  <span className="text-2xl font-bold text-orange-600">98.3%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
