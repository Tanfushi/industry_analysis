// 行业数据配置文件

export const industryData = [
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

export const industriesDetail: Record<string, any> = {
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
    maxDimension: '业务构成',
    maxDimensionValue: '核心业务',
    costExplanation: '核心业务贡献52%收入，由于医疗业务专业性强，获客成本较高但转化率高。运营成本因合规要求上升，渠道成本因口碑传播下降。整体成本结构优化。'
  },
  // 更多行业...
};

export const getIndustryDimensionData = (industryId: string) => {
  // 维度拆分数据
  const userNewOldData = [
    { type: '新用户', value: 35, contribution: 28, isMax: false },
    { type: '老用户', value: 65, contribution: 72, isMax: true },
  ];

  const cityTierData = [
    { tier: '一线城市', value: 32, contribution: 45, isMax: true },
    { tier: '新一线城市', value: 28, contribution: 25, isMax: false },
    { tier: '二线城市', value: 22, contribution: 18, isMax: false },
    { tier: '三四线城市', value: 18, contribution: 12, isMax: false },
  ];

  const subIndustryData = [
    { name: '核心业务', value: 48, contribution: 52, isMax: true },
    { name: '衍生服务', value: 25, contribution: 23, isMax: false },
    { name: '技术支持', value: 15, contribution: 15, isMax: false },
    { name: '其他', value: 12, contribution: 10, isMax: false },
  ];

  const costData = [
    { item: '获客成本', value: 280, trend: -8.5, unit: '元/人' },
    { item: '转化成本', value: 420, trend: -12.3, unit: '元/单' },
    { item: '运营成本', value: 1850, trend: 5.2, unit: '万元/月' },
    { item: '渠道成本', value: 680, trend: -3.8, unit: '万元/月' },
  ];

  return { userNewOldData, cityTierData, subIndustryData, costData };
};

export const getIndustryCompanyData = (industryId: string) => {
  const topCompanies = [
    { rank: 1, name: '头部公司A', revenue: 328, scale: '大型', growth: 24.5 },
    { rank: 2, name: '头部公司B', revenue: 295, scale: '大型', growth: 18.2 },
    { rank: 3, name: '头部公司C', revenue: 267, scale: '大型', growth: 15.8 },
    { rank: 4, name: '头部公司D', revenue: 198, scale: '大型', growth: 12.3 },
    { rank: 5, name: '头部公司E', revenue: 175, scale: '大型', growth: 21.6 },
  ];

  const companyPieData = [
    { name: 'TOP 5', value: 35, color: '#0f172a' },
    { name: 'TOP 6-20', value: 43, color: '#1e40af' },
    { name: 'TOP 21-50', value: 15, color: '#3b82f6' },
    { name: '其他', value: 7, color: '#94a3b8' },
  ];

  const companyBarData = [
    { name: '公司A', revenue: 328 },
    { name: '公司B', revenue: 295 },
    { name: '公司C', revenue: 267 },
    { name: '公司D', revenue: 198 },
    { name: '公司E', revenue: 175 },
  ];

  return { topCompanies, companyPieData, companyBarData };
};

export const getIndustryMarketData = (industryId: string) => {
  return [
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
};
