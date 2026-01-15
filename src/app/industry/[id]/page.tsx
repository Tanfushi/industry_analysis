'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, TrendingUp, DollarSign, Shield, Target, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// 行业基础数据
const industries: Record<string, any> = {
  '1': {
    id: 1,
    name: '互联网科技',
    revenue: 1250,
    yoy: 24.5,
    qoq: 8.2,
    category: 'star'
  },
  '2': {
    id: 2,
    name: '金融服务',
    revenue: 980,
    yoy: 12.3,
    qoq: 5.1,
    category: 'cashcow'
  },
  '3': {
    id: 3,
    name: '医疗健康',
    revenue: 850,
    yoy: 18.7,
    qoq: 6.8,
    category: 'star'
  },
  '4': {
    id: 4,
    name: '教育培训',
    revenue: 420,
    yoy: 5.2,
    qoq: -2.3,
    category: 'dog'
  },
  '5': {
    id: 5,
    name: '制造业',
    revenue: 680,
    yoy: 8.5,
    qoq: 3.1,
    category: 'cashcow'
  },
  '6': {
    id: 6,
    name: '新能源',
    revenue: 320,
    yoy: 35.2,
    qoq: 12.5,
    category: 'star'
  },
  '7': {
    id: 7,
    name: '零售消费',
    revenue: 550,
    yoy: 3.8,
    qoq: 1.2,
    category: 'dog'
  },
  '8': {
    id: 8,
    name: '房地产',
    revenue: 780,
    yoy: -5.3,
    qoq: -8.7,
    category: 'dog'
  },
  '9': {
    id: 9,
    name: '物流运输',
    revenue: 390,
    yoy: 14.6,
    qoq: 4.5,
    category: 'cashcow'
  },
  '10': {
    id: 10,
    name: '人工智能',
    revenue: 280,
    yoy: 45.8,
    qoq: 18.3,
    category: 'star'
  },
};

// 麦肯锡风格配色
const colors = {
  primary: '#1e3a5f',
  secondary: '#2d5a27',
  accent: '#d97706',
  bg: '#f8fafc',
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
    notFound();
  }

  // 用户新老数据
  const userNewOldData = [
    { type: '新用户', value: 35, contribution: 28, isMax: false },
    { type: '老用户', value: 65, contribution: 72, isMax: true },
  ];

  // 城市线级数据
  const cityTierData = [
    { tier: '一线城市', value: 32, contribution: 45, isMax: true },
    { tier: '新一线城市', value: 28, contribution: 25, isMax: false },
    { tier: '二线城市', value: 22, contribution: 18, isMax: false },
    { tier: '三四线城市', value: 18, contribution: 12, isMax: false },
  ];

  // 子行业数据
  const subIndustryData = [
    { name: '核心业务', value: 48, contribution: 52, isMax: true },
    { name: '衍生服务', value: 25, contribution: 23, isMax: false },
    { name: '技术支持', value: 15, contribution: 15, isMax: false },
    { name: '其他', value: 12, contribution: 10, isMax: false },
  ];

  // 达成成本数据
  const costData = [
    { item: '获客成本', value: 280, trend: -8.5, unit: '元/人' },
    { item: '转化成本', value: 420, trend: -12.3, unit: '元/单' },
    { item: '运营成本', value: 1850, trend: 5.2, unit: '万元/月' },
    { item: '渠道成本', value: 680, trend: -3.8, unit: '万元/月' },
  ];

  // 阻断/道具分析
  const barrierData = [
    {
      name: '技术门槛',
      level: '高',
      description: '行业核心技术壁垒显著，新进入者需要3-5年技术积累',
      impact: '市场份额集中度提升至75%'
    },
    {
      name: '资金门槛',
      level: '中',
      description: '初始投资需求较大，中小型企业面临资金压力',
      impact: '行业淘汰率达23%'
    },
    {
      name: '渠道门槛',
      level: '低',
      description: '线上渠道逐步普及，新兴渠道竞争激烈',
      impact: '渠道成本下降8.5%'
    },
    {
      name: '政策门槛',
      level: '中',
      description: '监管政策日趋严格，合规成本上升',
      impact: '行业增速放缓至12%'
    },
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
          返回行业概览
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

        {/* 维度拆分分析 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 用户新老 */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-slate-900">用户构成</CardTitle>
              <CardDescription className="text-xs">新老用户分布</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {userNewOldData.map((item) => (
                <div key={item.type} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">{item.type}</span>
                    <div className="flex items-center gap-2">
                      {item.isMax && (
                        <Badge className="bg-amber-100 text-amber-800 border-amber-300 text-xs">
                          贡献最大
                        </Badge>
                      )}
                      <span className="text-sm font-semibold text-slate-900">{item.value}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${item.isMax ? 'bg-slate-800' : 'bg-slate-500'}`}
                      style={{ width: `${item.value}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>收入贡献</span>
                    <span className="font-medium text-slate-700">{item.contribution}%</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* 城市线级 */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-slate-900">地域分布</CardTitle>
              <CardDescription className="text-xs">城市级别分布</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {cityTierData.map((item) => (
                <div key={item.tier} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">{item.tier}</span>
                    <div className="flex items-center gap-2">
                      {item.isMax && (
                        <Badge className="bg-amber-100 text-amber-800 border-amber-300 text-xs">
                          贡献最大
                        </Badge>
                      )}
                      <span className="text-sm font-semibold text-slate-900">{item.value}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${item.isMax ? 'bg-slate-800' : 'bg-slate-500'}`}
                      style={{ width: `${item.value}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>收入贡献</span>
                    <span className="font-medium text-slate-700">{item.contribution}%</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* 子行业 */}
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-slate-900">业务构成</CardTitle>
              <CardDescription className="text-xs">子行业分布</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {subIndustryData.map((item) => (
                <div key={item.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">{item.name}</span>
                    <div className="flex items-center gap-2">
                      {item.isMax && (
                        <Badge className="bg-amber-100 text-amber-800 border-amber-300 text-xs">
                          贡献最大
                        </Badge>
                      )}
                      <span className="text-sm font-semibold text-slate-900">{item.value}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${item.isMax ? 'bg-slate-800' : 'bg-slate-500'}`}
                      style={{ width: `${item.value}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>收入贡献</span>
                    <span className="font-medium text-slate-700">{item.contribution}%</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* 达成成本分析 */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              达成成本分析
            </CardTitle>
            <CardDescription className="text-xs">关键成本指标及趋势</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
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
          </CardContent>
        </Card>

        {/* 阻断/道具分析 */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              行业壁垒分析
            </CardTitle>
            <CardDescription className="text-xs">行业进入门槛及影响评估</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {barrierData.map((item) => (
                <div key={item.name} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold text-slate-900">{item.name}</div>
                    <Badge
                      variant="outline"
                      className={
                        item.level === '高'
                          ? 'bg-red-50 text-red-800 border-red-300'
                          : item.level === '中'
                          ? 'bg-amber-50 text-amber-800 border-amber-300'
                          : 'bg-green-50 text-green-800 border-green-300'
                      }
                    >
                      {item.level}门槛
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{item.description}</p>
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-slate-500" />
                    <span className="text-xs text-slate-500">影响: </span>
                    <span className="text-xs font-medium text-slate-700">{item.impact}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI洞察 */}
        <Card className="border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400" />
              AI 洞察总结
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-slate-200 text-sm leading-relaxed space-y-3">
              <p>
                <strong className="text-white">用户结构：</strong>老用户贡献72%收入，客户粘性较强，建议加大新用户获取力度以降低获客成本。
              </p>
              <p>
                <strong className="text-white">地域分布：</strong>一线城市贡献45%收入，但新一线城市增速达28%，可作为重点拓展区域。
              </p>
              <p>
                <strong className="text-white">成本优化：</strong>获客成本同比下降8.5%，建议持续优化渠道投放策略，关注转化成本控制。
              </p>
              <p>
                <strong className="text-white">行业壁垒：</strong>技术门槛较高，建议加大研发投入，保持技术领先优势。
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
