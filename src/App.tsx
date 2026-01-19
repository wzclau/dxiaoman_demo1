import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  Search, ChevronLeft, Filter, Star, Info, ChevronRight, CheckCircle2, 
  Wallet, TrendingUp, ShieldCheck, Zap, Globe, MapPin, Rocket, Gift, 
  Building2, Coins, Clock, AlertCircle, Quote, Activity, Target, 
  MessageSquare, Bot, ArrowRightLeft, Sparkles, Send, PieChart, 
  Briefcase, HeartPulse, Landmark, BarChart3, CreditCard, Banknote, Shield,
  X, Smartphone
} from 'lucide-react';

// --- 海量品牌数据配置 ---
const CATEGORIES = [
  {
    id: 'deposit',
    name: '存款产品',
    subCategories: [
      { name: '活期Plus', desc: '活期便利，收益领先', icon: <Zap className="w-6 h-6" />, color: 'from-blue-500 to-cyan-400' },
      { name: '定存宝', desc: '长期持有，锁定制胜', icon: <TrendingUp className="w-6 h-6" />, color: 'from-indigo-500 to-purple-400' },
      { name: '大额存单', desc: '银行直销，安全保障', icon: <ShieldCheck className="w-6 h-6" />, color: 'from-orange-500 to-amber-400' },
      { name: '结构性存款', desc: '保本浮动，进阶收益', icon: <Globe className="w-6 h-6" />, color: 'from-rose-500 to-pink-400' },
      { name: '养老专属', desc: '长期稳健，夕阳无忧', icon: <HeartPulse className="w-6 h-6" />, color: 'from-emerald-500 to-teal-400' }
    ]
  },
  {
    id: 'wealth',
    name: '存款精选',
    subCategories: [
      { name: '现金管理', desc: '日日计息，随买随卖', icon: <Wallet className="w-6 h-6" />, color: 'from-slate-600 to-slate-400' },
      { name: '稳健固收', desc: '低波动，追求正收益', icon: <ShieldCheck className="w-6 h-6" />, color: 'from-blue-600 to-blue-400' },
      { name: '固收+', desc: '少量权益，增厚收益', icon: <Rocket className="w-6 h-6" />, color: 'from-purple-600 to-indigo-400' }
    ]
  },
  {
    id: 'fund',
    name: '基金专区',
    subCategories: [
      { name: '指数增强', desc: '紧跟大盘，超额收益', icon: <BarChart3 className="w-6 h-6" />, color: 'from-orange-600 to-red-400' },
      { name: '科技龙头', desc: '捕捉趋势，赢在创新', icon: <Zap className="w-6 h-6" />, color: 'from-cyan-600 to-blue-400' },
      { name: 'QDII全球', desc: '全球配置，对冲风险', icon: <Globe className="w-6 h-6" />, color: 'from-emerald-600 to-green-400' }
    ]
  }
];

const ALL_PRODUCTS = [
  { 
    id: 1, company: '国泰银行', logo: 'GTB', apy: '2.85%', apyNum: 2.85, bonus: '¥0', riskLevel: 1, riskText: '低风险', 
    liquidityText: 'T+0', liquidityDesc: '实时到账', 
    stability: '国有大行 全国网点覆盖, 7×24小时服务',
    stabilityLevel: 1,
    quotaStatus: 1,
    flexibility: '支持提前支取,按活期计息',
    threshold: '1万元', thresholdDesc: '1万元起存',
    availability: 95, score: 4.8, tags: ['国有大行', '低门槛'],
    dimensions: { yield: 60, safety: 98, liquidity: 95, brand: 95, threshold: 90 },
    pros: '国有大行背景，存款安全性与国有大行齐平，全国网点覆盖。',
    cons: '收益率处于基准线，缺乏爆发力。',
    summary: '极度稳健，适合作为资产压舱石。'
  },
  { 
    id: 2, company: '招银银行', logo: 'ZYB', apy: '3.25%', apyNum: 3.25, bonus: '¥200', riskLevel: 2, riskText: '较低风险', 
    liquidityText: 'T+1', liquidityDesc: '次日到账', 
    stability: '股份制银行 优质客户服务, 专属存款经理',
    stabilityLevel: 2,
    quotaStatus: 3,
    flexibility: '支持部分提前支取,阶梯计息',
    threshold: '5万元', thresholdDesc: '5万元起存,新客专享',
    availability: 35, score: 4.7, tags: ['股份制银行', '新客专享'],
    dimensions: { yield: 70, safety: 90, liquidity: 80, brand: 88, threshold: 60 },
    pros: '股份制银行服务口碑极佳，新客奖励极具吸引力。',
    cons: '每日额度有限，通常在早晨 9:00 售罄。',
    summary: '适合追求极致性价比的白领阶层。'
  },
  { 
    id: 3, company: '建业银行', logo: 'JYB', apy: '3.05%', apyNum: 3.05, bonus: '¥0', riskLevel: 1, riskText: '低风险', 
    liquidityText: 'T+0', liquidityDesc: '实时到账', 
    stability: '国有大行 全国网点覆盖, 线上服务完善',
    stabilityLevel: 1,
    quotaStatus: 1,
    flexibility: '支持提前支取,按活期计息',
    threshold: '1万元', thresholdDesc: '1万元起存',
    availability: 88, score: 4.6, tags: ['国有大行', '低门槛'],
    dimensions: { yield: 65, safety: 95, liquidity: 95, brand: 92, threshold: 90 },
    pros: '国有大行背景，全国网点覆盖，线上服务完善。',
    cons: '收益率略低于市场平均水平。',
    summary: '稳健可靠，适合保守型存款客户。'
  },
  { 
    id: 4, company: '华润通银行', logo: 'HRT', apy: '3.90%', apyNum: 3.90, bonus: '¥200', riskLevel: 4, riskText: '较高风险', 
    liquidityText: 'T+3', liquidityDesc: '3个工作日到账', 
    stability: '地方银行 专属服务, 高净值客户',
    stabilityLevel: 3,
    quotaStatus: 3,
    flexibility: '锁定期内不支持提前支取',
    threshold: '100万元', thresholdDesc: '100万元起存,高净值专享',
    availability: 30, score: 4.6, tags: ['地方银行', '高门槛', '高收益'],
    dimensions: { yield: 85, safety: 75, liquidity: 50, brand: 70, threshold: 15 },
    pros: '地方银行专属服务，高收益存款产品，适合高净值客户。',
    cons: '流动性较差，不适合应急资金，门槛较高。',
    summary: '适合大额闲置资金的跨期存款配置。'
  },
  { 
    id: 5, company: '平安通银行', logo: 'PTB', apy: '3.55%', apyNum: 3.55, bonus: '¥150', riskLevel: 2, riskText: '较低风险', 
    liquidityText: 'T+1', liquidityDesc: '次日到账', 
    stability: '股份制银行 科技驱动, 线上服务体验佳',
    stabilityLevel: 2,
    quotaStatus: 2,
    flexibility: '支持部分提前支取,阶梯计息',
    threshold: '10万元', thresholdDesc: '10万元起存,中等门槛',
    availability: 45, score: 4.5, tags: ['股份制银行', '中等门槛'],
    dimensions: { yield: 75, safety: 85, liquidity: 80, brand: 82, threshold: 70 },
    pros: '股份制银行科技驱动，线上存款服务体验佳。',
    cons: '需要关注产品上线时间。',
    summary: '科技感强，适合年轻存款用户。'
  },
  { 
    id: 6, company: '兴业通银行', logo: 'XYT', apy: '3.65%', apyNum: 3.65, bonus: '¥120', riskLevel: 2, riskText: '较低风险', 
    liquidityText: 'T+1', liquidityDesc: '次日到账', 
    stability: '股份制银行 专属存款经理, VIP服务',
    stabilityLevel: 2,
    quotaStatus: 3,
    flexibility: '支持部分提前支取,阶梯计息',
    threshold: '50万元', thresholdDesc: '50万元起存,新客专享',
    availability: 40, score: 4.7, tags: ['股份制银行', '高门槛', '新客专享'],
    dimensions: { yield: 78, safety: 88, liquidity: 80, brand: 85, threshold: 50 },
    pros: '股份制银行专属存款经理，VIP服务体验好。',
    cons: '每日额度有限，门槛较高。',
    summary: '适合高净值客户的VIP存款服务体验。'
  },
  { 
    id: 7, company: '微众通银行', logo: 'WTB', apy: '4.20%', apyNum: 4.20, bonus: '¥50', riskLevel: 3, riskText: '中等风险', 
    liquidityText: 'T+1', liquidityDesc: '次日到账', 
    stability: '互联网银行 纯线上服务, 7×24小时',
    stabilityLevel: 3,
    quotaStatus: 1,
    flexibility: '支持提前支取,按活期计息',
    threshold: '1元', thresholdDesc: '1元起存,低门槛',
    availability: 70, score: 4.6, tags: ['互联网银行', '低门槛'],
    dimensions: { yield: 92, safety: 70, liquidity: 80, brand: 65, threshold: 98 },
    pros: '互联网银行纯线上运作，科技驱动，成本极低从而回馈更高存款收益。',
    cons: '品牌历史较短，需观察长期表现。',
    summary: '高收益存款，适合年轻用户博取更高收益。'
  },
  { 
    id: 8, company: '中信通银行', logo: 'ZXT', apy: '3.45%', apyNum: 3.45, bonus: '¥0', riskLevel: 2, riskText: '较低风险', 
    liquidityText: 'T+1', liquidityDesc: '次日到账', 
    stability: '股份制银行 稳健经营, 服务完善',
    stabilityLevel: 2,
    quotaStatus: 1,
    flexibility: '支持部分提前支取,阶梯计息',
    threshold: '5万元', thresholdDesc: '5万元起存',
    availability: 55, score: 4.5, tags: ['股份制银行'],
    dimensions: { yield: 72, safety: 88, liquidity: 80, brand: 80, threshold: 75 },
    pros: '股份制银行稳健经营，存款服务完善。',
    cons: '收益率处于中等水平，缺乏亮点。',
    summary: '中规中矩，适合稳健型存款客户。'
  },
  { 
    id: 9, company: '华夏银行', logo: 'HXB', apy: '2.95%', apyNum: 2.95, bonus: '¥0', riskLevel: 1, riskText: '低风险', 
    liquidityText: 'T+0', liquidityDesc: '实时到账', 
    stability: '国有大行 老牌银行, 信誉卓著',
    stabilityLevel: 1,
    quotaStatus: 1,
    flexibility: '支持提前支取,按活期计息',
    threshold: '5000元', thresholdDesc: '5000元起存',
    availability: 92, score: 4.7, tags: ['国有大行', '低门槛'],
    dimensions: { yield: 62, safety: 97, liquidity: 95, brand: 96, threshold: 92 },
    pros: '国有大行老牌银行，信誉卓著，安全性极高。',
    cons: '收益率相对保守，适合稳健型客户。',
    summary: '传统稳健，适合保守型存款客户。'
  },
  { 
    id: 10, company: '光大银行', logo: 'GDB', apy: '3.35%', apyNum: 3.35, bonus: '¥100', riskLevel: 2, riskText: '较低风险', 
    liquidityText: 'T+1', liquidityDesc: '次日到账', 
    stability: '股份制银行 创新服务, 客户体验好',
    stabilityLevel: 2,
    quotaStatus: 2,
    flexibility: '支持部分提前支取,阶梯计息',
    threshold: '3万元', thresholdDesc: '3万元起存',
    availability: 50, score: 4.6, tags: ['股份制银行', '低门槛'],
    dimensions: { yield: 73, safety: 87, liquidity: 80, brand: 83, threshold: 85 },
    pros: '股份制银行创新服务，客户体验好，新客有奖励。',
    cons: '额度需要关注，建议及时购买。',
    summary: '创新服务，适合追求体验的客户。'
  },
  { 
    id: 11, company: '浦发银行', logo: 'PFB', apy: '3.15%', apyNum: 3.15, bonus: '¥0', riskLevel: 1, riskText: '低风险', 
    liquidityText: 'T+0', liquidityDesc: '实时到账', 
    stability: '股份制银行 全国布局, 服务网络广',
    stabilityLevel: 2,
    quotaStatus: 1,
    flexibility: '支持提前支取,按活期计息',
    threshold: '2万元', thresholdDesc: '2万元起存',
    availability: 75, score: 4.5, tags: ['股份制银行', '低门槛'],
    dimensions: { yield: 68, safety: 92, liquidity: 95, brand: 85, threshold: 88 },
    pros: '股份制银行全国布局，服务网络广泛。',
    cons: '收益率处于中等水平。',
    summary: '服务网络广，适合需要便利性的客户。'
  },
  { 
    id: 12, company: '民生银行', logo: 'MSB', apy: '3.75%', apyNum: 3.75, bonus: '¥180', riskLevel: 3, riskText: '中等风险', 
    liquidityText: 'T+1', liquidityDesc: '次日到账', 
    stability: '股份制银行 特色产品, 收益较高',
    stabilityLevel: 2,
    quotaStatus: 2,
    flexibility: '支持部分提前支取,阶梯计息',
    threshold: '20万元', thresholdDesc: '20万元起存,新客专享',
    availability: 48, score: 4.6, tags: ['股份制银行', '中等门槛', '新客专享'],
    dimensions: { yield: 82, safety: 78, liquidity: 80, brand: 80, threshold: 65 },
    pros: '股份制银行特色产品，收益较高，新客奖励丰厚。',
    cons: '风险相对较高，需要关注产品条款。',
    summary: '收益较高，适合能接受中等风险的客户。'
  },
  { 
    id: 13, company: '广发银行', logo: 'GFB', apy: '3.50%', apyNum: 3.50, bonus: '¥80', riskLevel: 2, riskText: '较低风险', 
    liquidityText: 'T+1', liquidityDesc: '次日到账', 
    stability: '股份制银行 区域优势, 服务贴心',
    stabilityLevel: 2,
    quotaStatus: 1,
    flexibility: '支持部分提前支取,阶梯计息',
    threshold: '8万元', thresholdDesc: '8万元起存',
    availability: 65, score: 4.5, tags: ['股份制银行', '中等门槛'],
    dimensions: { yield: 76, safety: 86, liquidity: 80, brand: 81, threshold: 72 },
    pros: '股份制银行区域优势，服务贴心。',
    cons: '收益率处于中等偏上水平。',
    summary: '服务贴心，适合注重体验的客户。'
  },
  { 
    id: 14, company: '渤海银行', logo: 'BHB', apy: '4.05%', apyNum: 4.05, bonus: '¥150', riskLevel: 4, riskText: '较高风险', 
    liquidityText: 'T+2', liquidityDesc: '2个工作日到账', 
    stability: '地方银行 高收益产品, 适合进取型',
    stabilityLevel: 3,
    quotaStatus: 3,
    flexibility: '锁定期内不支持提前支取',
    threshold: '30万元', thresholdDesc: '30万元起存,高收益',
    availability: 28, score: 4.4, tags: ['地方银行', '高门槛', '高收益'],
    dimensions: { yield: 90, safety: 72, liquidity: 60, brand: 68, threshold: 55 },
    pros: '地方银行高收益产品，适合进取型客户。',
    cons: '风险较高，流动性较差，门槛较高。',
    summary: '高收益产品，适合能承受较高风险的客户。'
  },
  { 
    id: 15, company: '浙商银行', logo: 'ZSB', apy: '3.60%', apyNum: 3.60, bonus: '¥0', riskLevel: 2, riskText: '较低风险', 
    liquidityText: 'T+1', liquidityDesc: '次日到账', 
    stability: '地方银行 区域深耕, 本地服务好',
    stabilityLevel: 3,
    quotaStatus: 1,
    flexibility: '支持部分提前支取,阶梯计息',
    threshold: '15万元', thresholdDesc: '15万元起存',
    availability: 60, score: 4.4, tags: ['地方银行', '中等门槛'],
    dimensions: { yield: 77, safety: 82, liquidity: 80, brand: 75, threshold: 68 },
    pros: '地方银行区域深耕，本地服务好。',
    cons: '品牌知名度相对较低。',
    summary: '区域优势明显，适合本地客户。'
  },
  { 
    id: 16, company: '网商银行', logo: 'WSB', apy: '4.50%', apyNum: 4.50, bonus: '¥30', riskLevel: 5, riskText: '高风险', 
    liquidityText: 'T+1', liquidityDesc: '次日到账', 
    stability: '互联网银行 纯线上, 高收益高风险',
    stabilityLevel: 3,
    quotaStatus: 1,
    flexibility: '支持提前支取,按活期计息',
    threshold: '100元', thresholdDesc: '100元起存,低门槛',
    availability: 85, score: 4.2, tags: ['互联网银行', '低门槛', '高收益'],
    dimensions: { yield: 98, safety: 60, liquidity: 80, brand: 60, threshold: 95 },
    pros: '互联网银行纯线上，高收益，门槛极低。',
    cons: '风险最高，品牌历史短，需谨慎考虑。',
    summary: '高风险高收益，适合激进型投资者。'
  },
  { 
    id: 17, company: '新网银行', logo: 'XWB', apy: '4.35%', apyNum: 4.35, bonus: '¥40', riskLevel: 4, riskText: '较高风险', 
    liquidityText: 'T+1', liquidityDesc: '次日到账', 
    stability: '互联网银行 科技金融, 创新产品',
    stabilityLevel: 3,
    quotaStatus: 2,
    flexibility: '支持提前支取,按活期计息',
    threshold: '500元', thresholdDesc: '500元起存,低门槛',
    availability: 52, score: 4.3, tags: ['互联网银行', '低门槛', '高收益'],
    dimensions: { yield: 95, safety: 65, liquidity: 80, brand: 62, threshold: 92 },
    pros: '互联网银行科技金融，创新产品，收益较高。',
    cons: '风险较高，品牌知名度有限。',
    summary: '创新产品，适合追求高收益的年轻客户。'
  },
  { 
    id: 18, company: '江苏银行', logo: 'JSB', apy: '3.40%', apyNum: 3.40, bonus: '¥0', riskLevel: 2, riskText: '较低风险', 
    liquidityText: 'T+0', liquidityDesc: '实时到账', 
    stability: '地方银行 区域龙头, 服务完善',
    stabilityLevel: 3,
    quotaStatus: 1,
    flexibility: '支持提前支取,按活期计息',
    threshold: '1万元', thresholdDesc: '1万元起存',
    availability: 80, score: 4.5, tags: ['地方银行', '低门槛'],
    dimensions: { yield: 74, safety: 84, liquidity: 95, brand: 78, threshold: 90 },
    pros: '地方银行区域龙头，服务完善，实时到账。',
    cons: '品牌影响力相对有限。',
    summary: '区域龙头，适合本地客户选择。'
  },
  { 
    id: 19, company: '北京银行', logo: 'BJB', apy: '3.20%', apyNum: 3.20, bonus: '¥0', riskLevel: 1, riskText: '低风险', 
    liquidityText: 'T+0', liquidityDesc: '实时到账', 
    stability: '地方银行 首都银行, 信誉良好',
    stabilityLevel: 3,
    quotaStatus: 1,
    flexibility: '支持提前支取,按活期计息',
    threshold: '1万元', thresholdDesc: '1万元起存',
    availability: 78, score: 4.6, tags: ['地方银行', '低门槛'],
    dimensions: { yield: 69, safety: 91, liquidity: 95, brand: 82, threshold: 90 },
    pros: '地方银行首都银行，信誉良好，安全性高。',
    cons: '收益率相对保守。',
    summary: '信誉良好，适合稳健型客户。'
  },
  { 
    id: 20, company: '上海银行', logo: 'SHB', apy: '3.30%', apyNum: 3.30, bonus: '¥50', riskLevel: 1, riskText: '低风险', 
    liquidityText: 'T+0', liquidityDesc: '实时到账', 
    stability: '地方银行 国际化视野, 服务专业',
    stabilityLevel: 3,
    quotaStatus: 2,
    flexibility: '支持提前支取,按活期计息',
    threshold: '2万元', thresholdDesc: '2万元起存',
    availability: 58, score: 4.5, tags: ['地方银行', '低门槛'],
    dimensions: { yield: 71, safety: 90, liquidity: 95, brand: 80, threshold: 88 },
    pros: '地方银行国际化视野，服务专业，安全性高。',
    cons: '收益率处于中等水平。',
    summary: '服务专业，适合注重品质的客户。'
  }
];

// --- 基金产品数据 ---
const ALL_FUNDS = [
  {
    id: 1,
    name: '南方红利低波50ETF联接A',
    company: '南方基金',
    riskLevel: 3,
    riskText: '中高风险',
    oneYearReturn: 4.97,
    continuousDividend: 21,
    cumulativeDividend: 3454,
    annualizedReturn: 12.5,
    profitProbability: 87,
    tags: ['金选', '指数基金'],
    isLargeFund: true,
    managerExperience: 8,
    realReturn: 4.2,
    score: 4.6,
    dimensions: { yield: 65, stability: 85, liquidity: 80, risk: 75, fee: 30 },
    ratings: {
      volatility: { score: 8, label: '波动小', isGood: true, desc: '该基金波动率较低，适合稳健投资者' },
      duration: { score: 9, label: '时间长', isGood: true, desc: '基金成立时间长，历史业绩稳定' },
      fee: { score: 3, label: '手续费低', isGood: false, desc: '管理费和申购费相对较高' }
    },
    chartData: [2.1, 3.5, 4.2, 3.8, 4.5, 4.97]
  },
  {
    id: 2,
    name: '富国恒生红利ETF联接C',
    company: '富国基金',
    riskLevel: 3,
    riskText: '中高风险',
    oneYearReturn: 25.12,
    continuousDividend: 10,
    cumulativeDividend: 523,
    annualizedReturn: 18.6,
    profitProbability: 82,
    tags: ['指数基金'],
    isLargeFund: true,
    managerExperience: 6,
    realReturn: 22.8,
    score: 4.5,
    dimensions: { yield: 88, stability: 75, liquidity: 85, risk: 70, fee: 40 },
    ratings: {
      volatility: { score: 6, label: '波动小', isGood: true, desc: '波动率中等，收益波动相对可控' },
      duration: { score: 7, label: '时间长', isGood: true, desc: '基金运作时间较长，经验丰富' },
      fee: { score: 4, label: '手续费低', isGood: false, desc: '申购和管理费用适中' }
    },
    chartData: [15.2, 18.5, 20.1, 22.3, 23.8, 25.12]
  },
  {
    id: 3,
    name: '中欧中证红利低波动100指数A',
    company: '中欧基金',
    riskLevel: 3,
    riskText: '中高风险',
    oneYearReturn: 5.24,
    continuousDividend: 16,
    cumulativeDividend: 1406,
    annualizedReturn: 11.2,
    profitProbability: 85,
    tags: ['金选', '指数基金'],
    isLargeFund: true,
    managerExperience: 10,
    realReturn: 4.8,
    score: 4.7,
    dimensions: { yield: 70, stability: 90, liquidity: 75, risk: 80, fee: 50 },
    ratings: {
      volatility: { score: 9, label: '波动小', isGood: true, desc: '波动率很低，风险控制优秀' },
      duration: { score: 8, label: '时间长', isGood: true, desc: '成立时间较长，业绩稳定' },
      fee: { score: 5, label: '手续费低', isGood: false, desc: '费用水平中等偏高' }
    },
    chartData: [2.8, 3.2, 4.1, 4.6, 4.9, 5.24]
  },
  {
    id: 4,
    name: '华泰柏瑞富利灵活配置混合A',
    company: '华泰柏瑞基金',
    riskLevel: 4,
    riskText: '中高风险',
    oneYearReturn: 36.28,
    continuousRise: 8,
    cumulativeRise: 290.03,
    annualizedReturn: 19.68,
    profitProbability: 87,
    tags: ['鑫选', '能涨抗跌1'],
    isLargeFund: true,
    managerExperience: 12,
    realReturn: 33.5,
    score: 4.8,
    dimensions: { yield: 92, stability: 80, liquidity: 75, risk: 65, fee: 40 },
    ratings: {
      volatility: { score: 5, label: '波动小', isGood: true, desc: '波动率中等，但收益表现优秀' },
      duration: { score: 9, label: '时间长', isGood: true, desc: '连续8年上涨，历史业绩优异' },
      fee: { score: 4, label: '手续费低', isGood: false, desc: '管理费用适中' }
    },
    chartData: [12.5, 18.2, 22.8, 28.5, 32.1, 36.28]
  },
  {
    id: 5,
    name: '天弘通利混合A',
    company: '天弘基金',
    riskLevel: 4,
    riskText: '中高风险',
    oneYearReturn: 25.74,
    continuousRise: 13,
    cumulativeRise: 182.55,
    annualizedReturn: 15.2,
    profitProbability: 90,
    tags: ['混合基金'],
    isLargeFund: true,
    managerExperience: 15,
    realReturn: 23.8,
    score: 4.9,
    dimensions: { yield: 85, stability: 95, liquidity: 80, risk: 70, fee: 60 },
    ratings: {
      volatility: { score: 7, label: '波动小', isGood: true, desc: '波动控制良好，风险收益比优秀' },
      duration: { score: 10, label: '时间长', isGood: true, desc: '连续13年上涨，长期表现卓越' },
      fee: { score: 6, label: '手续费低', isGood: false, desc: '费用水平相对较高' }
    },
    chartData: [8.5, 12.3, 16.8, 20.2, 23.1, 25.74]
  },
  {
    id: 6,
    name: '华泰柏瑞多策略灵活配置混合A',
    company: '华泰柏瑞基金',
    riskLevel: 4,
    riskText: '中高风险',
    oneYearReturn: 37.36,
    annualizedReturn: 19.68,
    profitProbability: 87,
    tags: ['混合基金'],
    isLargeFund: true,
    managerExperience: 9,
    realReturn: 34.2,
    score: 4.7,
    dimensions: { yield: 95, stability: 75, liquidity: 70, risk: 60, fee: 30 },
    ratings: {
      volatility: { score: 4, label: '波动小', isGood: true, desc: '波动率较高，但收益突出' },
      duration: { score: 7, label: '时间长', isGood: true, desc: '基金运作时间较长' },
      fee: { score: 3, label: '手续费低', isGood: false, desc: '费用水平偏高' }
    },
    chartData: [15.2, 22.5, 28.8, 32.1, 35.2, 37.36]
  },
  {
    id: 7,
    name: '前海开源多元策略灵活配置混合A',
    company: '前海开源基金',
    riskLevel: 4,
    riskText: '中高风险',
    oneYearReturn: 61.95,
    outperformance: 99.70,
    outperformanceYears: 7,
    tags: ['超额收益'],
    isLargeFund: false,
    managerExperience: 5,
    realReturn: 58.2,
    score: 4.5,
    dimensions: { yield: 98, stability: 60, liquidity: 75, risk: 50, fee: 20 },
    ratings: {
      volatility: { score: 3, label: '波动小', isGood: true, desc: '波动率较高，适合风险承受能力强的投资者' },
      duration: { score: 6, label: '时间长', isGood: true, desc: '成立时间相对较短' },
      fee: { score: 2, label: '手续费低', isGood: false, desc: '费用水平很高' }
    },
    chartData: [1.8, 34.8, 9.8, 11.7, 3.7, 35.3, 2.6]
  },
  {
    id: 8,
    name: '中信建投行业轮换混合A',
    company: '中信建投基金',
    riskLevel: 4,
    riskText: '中高风险',
    oneYearReturn: 34.71,
    outperformance: 99.30,
    outperformanceYears: 7,
    tags: ['超额收益'],
    isLargeFund: false,
    managerExperience: 7,
    realReturn: 31.5,
    score: 4.6,
    dimensions: { yield: 90, stability: 65, liquidity: 80, risk: 55, fee: 30 },
    ratings: {
      volatility: { score: 4, label: '波动小', isGood: true, desc: '波动率较高，超额收益明显' },
      duration: { score: 7, label: '时间长', isGood: true, desc: '基金运作时间较长' },
      fee: { score: 3, label: '手续费低', isGood: false, desc: '费用水平偏高' }
    },
    chartData: [30.3, 38.5, 10.1, 8.0, 0.5, 5.2, 6.7]
  },
  {
    id: 9,
    name: '易方达蓝筹精选混合',
    company: '易方达基金',
    riskLevel: 4,
    riskText: '中高风险',
    oneYearReturn: 28.45,
    continuousRise: 5,
    cumulativeRise: 145.32,
    annualizedReturn: 16.8,
    profitProbability: 88,
    tags: ['金选', '混合基金'],
    isLargeFund: true,
    managerExperience: 11,
    realReturn: 26.2,
    score: 4.8,
    dimensions: { yield: 88, stability: 82, liquidity: 75, risk: 68, fee: 45 },
    ratings: {
      volatility: { score: 6, label: '波动小', isGood: true, desc: '波动率中等，收益表现稳定' },
      duration: { score: 8, label: '时间长', isGood: true, desc: '连续5年上涨，长期业绩优秀' },
      fee: { score: 4, label: '手续费低', isGood: false, desc: '管理费用适中' }
    },
    chartData: [12.5, 18.3, 22.1, 25.8, 28.45]
  },
  {
    id: 10,
    name: '嘉实新兴产业股票',
    company: '嘉实基金',
    riskLevel: 5,
    riskText: '高风险',
    oneYearReturn: 42.18,
    outperformance: 85.60,
    outperformanceYears: 6,
    annualizedReturn: 22.5,
    profitProbability: 75,
    tags: ['超额收益', '股票型'],
    isLargeFund: true,
    managerExperience: 9,
    realReturn: 38.5,
    score: 4.4,
    dimensions: { yield: 95, stability: 60, liquidity: 70, risk: 45, fee: 35 },
    ratings: {
      volatility: { score: 3, label: '波动小', isGood: true, desc: '波动率较高，适合风险承受能力强的投资者' },
      duration: { score: 6, label: '时间长', isGood: true, desc: '基金运作时间较长' },
      fee: { score: 3, label: '手续费低', isGood: false, desc: '费用水平偏高' }
    },
    chartData: [18.2, 25.5, 15.8, 32.1, 28.9, 42.18]
  },
  {
    id: 11,
    name: '天弘余额宝货币',
    company: '天弘基金',
    riskLevel: 1,
    riskText: '低风险',
    oneYearReturn: 2.15,
    continuousDividend: 36,
    cumulativeDividend: 215,
    annualizedReturn: 2.1,
    profitProbability: 95,
    tags: ['货币基金', '金选'],
    isLargeFund: true,
    managerExperience: 10,
    realReturn: 2.1,
    score: 4.7,
    dimensions: { yield: 40, stability: 98, liquidity: 100, risk: 95, fee: 85 },
    ratings: {
      volatility: { score: 10, label: '波动小', isGood: true, desc: '波动率极低，几乎无波动，适合保守型投资者' },
      duration: { score: 10, label: '时间长', isGood: true, desc: '成立时间最长，历史业绩极其稳定' },
      fee: { score: 9, label: '手续费低', isGood: false, desc: '费用水平极低，几乎无申购赎回费用' }
    },
    chartData: [2.0, 2.1, 2.15, 2.12, 2.15, 2.15]
  },
  {
    id: 12,
    name: '易方达安心回报债券A',
    company: '易方达基金',
    riskLevel: 2,
    riskText: '中低风险',
    oneYearReturn: 3.85,
    continuousDividend: 24,
    cumulativeDividend: 924,
    annualizedReturn: 4.2,
    profitProbability: 92,
    tags: ['债券基金', '稳健'],
    isLargeFund: true,
    managerExperience: 12,
    realReturn: 3.6,
    score: 4.8,
    dimensions: { yield: 55, stability: 92, liquidity: 88, risk: 88, fee: 75 },
    ratings: {
      volatility: { score: 9, label: '波动小', isGood: true, desc: '波动率很低，风险控制优秀，适合稳健型投资者' },
      duration: { score: 9, label: '时间长', isGood: true, desc: '成立时间长，连续24个月分红，业绩稳定' },
      fee: { score: 7, label: '手续费低', isGood: false, desc: '费用水平较低，管理费适中' }
    },
    chartData: [3.2, 3.5, 3.7, 3.8, 3.85, 3.85]
  }
];

// --- 生成平滑曲线路径的函数 ---
const generateSmoothPath = (data, width, height) => {
  if (data.length < 2) return '';
  
  const maxVal = Math.max(...data);
  const minVal = Math.min(...data);
  const range = maxVal - minVal || 1;
  
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((val - minVal) / range) * height * 0.8 - height * 0.1;
    return { x, y };
  });
  
  // 使用三次贝塞尔曲线创建平滑路径
  let path = `M ${points[0].x} ${points[0].y}`;
  
  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];
    
    // 计算控制点
    let cp1x, cp1y, cp2x, cp2y;
    
    if (i === 0) {
      // 第一个点：控制点1在当前点，控制点2在中间
      cp1x = current.x;
      cp1y = current.y;
      cp2x = current.x + (next.x - current.x) * 0.4;
      cp2y = current.y + (next.y - current.y) * 0.4;
    } else if (i === points.length - 2) {
      // 最后一个点：控制点1在中间，控制点2在下一个点
      const prev = points[i - 1];
      cp1x = current.x + (next.x - prev.x) * 0.2;
      cp1y = current.y + (next.y - prev.y) * 0.2;
      cp2x = next.x;
      cp2y = next.y;
    } else {
      // 中间点：使用前后点来计算平滑的控制点
      const prev = points[i - 1];
      const after = points[i + 1];
      const dx1 = current.x - prev.x;
      const dy1 = current.y - prev.y;
      const dx2 = after.x - current.x;
      const dy2 = after.y - current.y;
      
      cp1x = current.x + dx1 * 0.3;
      cp1y = current.y + dy1 * 0.3;
      cp2x = current.x + dx2 * 0.3;
      cp2y = current.y + dy2 * 0.3;
    }
    
    path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`;
  }
  
  return path;
};

// --- 雷达图组件 ---
const RadarChart = ({ data }) => {
  // 如果是基金数据（有stability字段），使用基金五维
  // 如果是存款产品数据（有safety字段），使用存款五维
  const isFundData = data.stability !== undefined;
  
  const points = isFundData ? [
    { label: '收益', val: data.yield, x: 150, y: 50 },
    { label: '稳定性', val: data.stability, x: 245, y: 115 },
    { label: '流动性', val: data.liquidity, x: 210, y: 220 },
    { label: '风险', val: data.risk, x: 90, y: 220 },
    { label: '费用', val: data.fee, x: 55, y: 115 },
  ] : [
    { label: '收益', val: data.yield, x: 150, y: 50 },
    { label: '安全', val: data.safety, x: 245, y: 115 },
    { label: '灵活', val: data.liquidity, x: 210, y: 220 },
    { label: '品牌', val: data.brand, x: 90, y: 220 },
    { label: '门槛', val: data.threshold, x: 55, y: 115 },
  ];
  
  const getPos = (p, scale = 1) => {
    const cx = 150, cy = 140;
    const factor = (p.val / 100) * scale;
    return `${cx + (p.x - cx) * factor},${cy + (p.y - cy) * factor}`;
  };
  return (
    <svg viewBox="0 0 300 280" className="w-full max-w-[200px] mx-auto opacity-90 drop-shadow-sm">
      <polygon points={points.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#cbd5e1" strokeWidth="1" />
      <polygon points={points.map(p => getPos(p)).join(' ')} fill="rgba(37, 99, 235, 0.25)" stroke="#2563eb" strokeWidth="2.5" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={getPos(p).split(',')[0]} cy={getPos(p).split(',')[1]} r="3" fill="#2563eb" />
          <text x={p.x} y={p.y + (p.y > 140 ? 15 : -10)} textAnchor="middle" className="text-[10px] font-bold fill-slate-500">{p.label}</text>
        </g>
      ))}
    </svg>
  );
};

// --- 基金五维雷达图组件 ---
const FundRadarChart = ({ data }) => {
  const points = [
    { label: '收益', val: data.yield, x: 150, y: 50 },
    { label: '稳定性', val: data.stability, x: 245, y: 115 },
    { label: '流动性', val: data.liquidity, x: 210, y: 220 },
    { label: '风险控制', val: data.risk, x: 90, y: 220 },
    { label: '费用', val: data.fee, x: 55, y: 115 },
  ];
  const getPos = (p, scale = 1) => {
    const cx = 150, cy = 140;
    const factor = (p.val / 100) * scale;
    return `${cx + (p.x - cx) * factor},${cy + (p.y - cy) * factor}`;
  };
  return (
    <svg viewBox="0 0 300 280" className="w-full max-w-[250px] mx-auto opacity-90 drop-shadow-sm">
      <polygon points={points.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#cbd5e1" strokeWidth="1" />
      <polygon points={points.map(p => getPos(p)).join(' ')} fill="rgba(37, 99, 235, 0.25)" stroke="#2563eb" strokeWidth="2.5" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={getPos(p).split(',')[0]} cy={getPos(p).split(',')[1]} r="3" fill="#2563eb" />
          <text x={p.x} y={p.y + (p.y > 140 ? 15 : -10)} textAnchor="middle" className="text-[10px] font-bold fill-slate-500">{p.label}</text>
          <text x={p.x} y={p.y + (p.y > 140 ? 28 : -22)} textAnchor="middle" className="text-[9px] font-bold fill-blue-600">{p.val}%</text>
        </g>
      ))}
    </svg>
  );
};

const App = () => {
  const [currentPage, setCurrentPage] = useState('mainHome');
  const [activeMainCat, setActiveMainCat] = useState('deposit');
  const [selectedSubCat, setSelectedSubCat] = useState('');
  const [surveyData, setSurveyData] = useState({ balance: '', expectedYield: '' });
  const [activeFilters, setActiveFilters] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [selectedProduct, setSelectedProduct] = useState(null);

  // AI 对比相关状态
  const [aiStep, setAiStep] = useState(0); 
  const [aiInputMoney, setAiInputMoney] = useState(null);
  const [aiCompareTarget, setAiCompareTarget] = useState(null);

  // 基金筛选相关状态
  const [fundFilters, setFundFilters] = useState([]);
  const [selectedFundForRadar, setSelectedFundForRadar] = useState(null);
  const [hoveredRating, setHoveredRating] = useState(null);
  const [ratingTooltipPos, setRatingTooltipPos] = useState({ top: 0, left: 0 });
  const [hoveredFundRating, setHoveredFundRating] = useState(null);
  const [selectedFundForChart, setSelectedFundForChart] = useState(null);

  // AI聊天框相关状态
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiChatMessages, setAiChatMessages] = useState([
    { role: 'bot', content: '您好！我是您的AI理财助手，有什么可以帮您的吗？' }
  ]);
  const chatMessagesEndRef = React.useRef(null);
  const chatContainerRef = React.useRef(null);

  // 存款界面浮框相关状态
  const [showGuessQuestions, setShowGuessQuestions] = useState(false);
  const [showHelpChoose, setShowHelpChoose] = useState(false);
  const [helpChooseStep, setHelpChooseStep] = useState(0);
  const [helpChooseData, setHelpChooseData] = useState({
    amount: '',
    duration: '',
    totalAssets: '',
    acceptSmallBank: ''
  });
  const [helpChooseResults, setHelpChooseResults] = useState(null);
  const [activeResultTab, setActiveResultTab] = useState('收益之选');

  // 科学选基相关状态
  const [showFundSelection, setShowFundSelection] = useState(false);
  const [fundSelectionStep, setFundSelectionStep] = useState(0);
  const [selectedFundCategory, setSelectedFundCategory] = useState('');
  const [selectedFundForAnalysis, setSelectedFundForAnalysis] = useState(null);

  const currentMainCatData = CATEGORIES.find(c => c.id === activeMainCat);

  const filteredProducts = useMemo(() => {
    let result = [...ALL_PRODUCTS];
    
    // 如果没有任何筛选条件，返回全部
    if (activeFilters.length === 0) {
      return result.sort((a, b) => b.score - a.score);
    }
    
    // 应用多个筛选条件（AND逻辑）
    activeFilters.forEach(filter => {
      if (filter === '只看大机构') {
        result = result.filter(p => p.tags.includes('国有大行') || p.tags.includes('股份制银行'));
      } else if (filter === '高收益产品') {
        result = result.filter(p => p.apyNum >= 3.5);
      } else if (filter === '低门槛') {
        result = result.filter(p => p.tags.includes('低门槛'));
      } else if (filter === '高门槛') {
        result = result.filter(p => p.tags.includes('高门槛'));
      } else if (filter === '活钱') {
        result = result.filter(p => p.liquidityDesc === '实时到账');
      } else if (filter === '开门红福利') {
        result = result.filter(p => p.tags.includes('新客专享'));
      }
    });
    
    return result.sort((a, b) => b.score - a.score);
  }, [activeFilters]);

  const startAICompare = (p) => {
    setSelectedProduct(p);
    setCurrentPage('aiCompare');
    setAiStep(1);
    setAiInputMoney(null);
    setAiCompareTarget(null);
  };

  useEffect(() => {
    if (aiStep === 3) {
      const timer = setTimeout(() => setAiStep(4), 2200);
      return () => clearTimeout(timer);
    }
  }, [aiStep]);

  // 监听页面变化，返回首页时重置AI聊天
  useEffect(() => {
    if (currentPage === 'mainHome') {
      setAiChatMessages([
        { role: 'bot', content: '您好！我是您的AI理财助手，有什么可以帮您的吗？' }
      ]);
      setShowGuessQuestions(false);
      setShowHelpChoose(false);
      setHelpChooseStep(0);
      setHelpChooseData({ amount: '', duration: '', totalAssets: '', acceptSmallBank: '' });
      setHelpChooseResults(null);
      setShowFundSelection(false);
      setFundSelectionStep(0);
      setSelectedFundCategory('');
      setSelectedFundForAnalysis(null);
    }
  }, [currentPage]);

  // 自动滚动到底部
  useEffect(() => {
    if (chatMessagesEndRef.current && chatContainerRef.current) {
      // 使用setTimeout确保DOM更新后再滚动
      setTimeout(() => {
        chatMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [aiChatMessages]);

  // --- 视图渲染 ---

  const renderMainHome = () => (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-slate-50">
      <div className="px-6 pt-16 pb-12">
        <h1 className="text-4xl font-black text-slate-900 mb-3 text-center">
          金融工具中心
        </h1>
        <p className="text-base text-slate-600 text-center font-medium">
          一站式金融产品对比与决策平台
        </p>
      </div>
      <div className="flex-1 overflow-auto px-6 pb-8">
        <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
          <button 
            onClick={() => { setSelectedSubCat('理财/存款'); setCurrentPage('detail'); }} 
            className="group bg-white rounded-3xl p-8 shadow-lg border-2 border-blue-100 cursor-pointer active:scale-[0.98] transition-all hover:shadow-xl hover:border-blue-300 hover:-translate-y-1 w-full max-w-[280px]"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-lg mb-5 mx-auto group-hover:scale-110 transition-transform">
              <Landmark className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-gray-800 text-center tracking-tight mb-2">理财/存款产品对比</h3>
            <p className="text-sm text-gray-600 mt-2 text-center font-medium leading-relaxed">多维度对比银行理财产品，AI智能推荐最优方案</p>
          </button>

          <button 
            onClick={() => setCurrentPage('fundList')} 
            className="group bg-white rounded-3xl p-8 shadow-lg border-2 border-purple-100 cursor-pointer active:scale-[0.98] transition-all hover:shadow-xl hover:border-purple-300 hover:-translate-y-1 w-full max-w-[280px]"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center text-white shadow-lg mb-5 mx-auto group-hover:scale-110 transition-transform">
              <BarChart3 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-gray-800 text-center tracking-tight mb-2">基金</h3>
            <p className="text-sm text-gray-600 mt-2 text-center font-medium leading-relaxed">专业投资，长期价值</p>
          </button>

          <button 
            onClick={() => {}} 
            className="group bg-white rounded-3xl p-8 shadow-lg border-2 border-red-100 cursor-pointer active:scale-[0.98] transition-all hover:shadow-xl hover:border-red-300 hover:-translate-y-1 w-full max-w-[280px]"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-500 to-rose-400 flex items-center justify-center text-white shadow-lg mb-5 mx-auto group-hover:scale-110 transition-transform">
              <CreditCard className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-gray-800 text-center tracking-tight mb-2">信用卡</h3>
            <p className="text-sm text-gray-600 mt-2 text-center font-medium leading-relaxed">便捷支付，优惠多多</p>
          </button>

          <button 
            onClick={() => {}} 
            className="group bg-white rounded-3xl p-8 shadow-lg border-2 border-green-100 cursor-pointer active:scale-[0.98] transition-all hover:shadow-xl hover:border-green-300 hover:-translate-y-1 w-full max-w-[280px]"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center text-white shadow-lg mb-5 mx-auto group-hover:scale-110 transition-transform">
              <Banknote className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-gray-800 text-center tracking-tight mb-2">贷款</h3>
            <p className="text-sm text-gray-600 mt-2 text-center font-medium leading-relaxed">快速审批，低息优惠</p>
          </button>

          <button 
            onClick={() => {}} 
            className="group bg-white rounded-3xl p-8 shadow-lg border-2 border-orange-100 cursor-pointer active:scale-[0.98] transition-all hover:shadow-xl hover:border-orange-300 hover:-translate-y-1 w-full max-w-[280px]"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center text-white shadow-lg mb-5 mx-auto group-hover:scale-110 transition-transform">
              <Shield className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-gray-800 text-center tracking-tight mb-2">保险</h3>
            <p className="text-sm text-gray-600 mt-2 text-center font-medium leading-relaxed">全面保障，安心生活</p>
          </button>
        </div>
      </div>
    </div>
  );

  const renderHome = () => (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="bg-white px-6 pt-10 pb-2 shadow-sm sticky top-0 z-20">
        <h1 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
          <Landmark className="text-blue-600" /> 产品对比 <span className="text-xs font-normal text-slate-400 border px-1 rounded">PRO</span>
        </h1>
        <div className="flex justify-between border-b overflow-x-auto no-scrollbar">
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => setActiveMainCat(cat.id)} className={`pb-3 px-4 text-sm font-bold relative transition-all whitespace-nowrap ${activeMainCat === cat.id ? 'text-blue-600' : 'text-gray-400'}`}>
              {cat.name}
              {activeMainCat === cat.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full" />}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-auto p-4 space-y-4">
        <div className="bg-blue-600 rounded-3xl p-6 text-white mb-2 relative overflow-hidden shadow-lg shadow-blue-200">
           <Sparkles className="absolute -top-2 -right-2 w-20 h-20 text-white/10 rotate-12" />
           <p className="text-[10px] font-black uppercase tracking-tighter opacity-80 mb-1">本周热门推荐</p>
           <h2 className="text-xl font-bold">磐石定存·开门红</h2>
           <p className="text-sm opacity-90 mt-1">限时 APY 3.85% | 限量 200 席</p>
        </div>
        {currentMainCatData.subCategories.map((sub) => (
          <div key={sub.name} onClick={() => { setSelectedSubCat(sub.name); setCurrentPage('survey'); }} className="group bg-white rounded-3xl p-5 shadow-sm border border-slate-100 cursor-pointer active:scale-[0.98] transition-all flex items-center gap-5 hover:shadow-md">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${sub.color} flex items-center justify-center text-white shadow-inner`}>{sub.icon}</div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800 tracking-tight">{sub.name}</h3>
              <p className="text-xs text-gray-500 mt-1 font-medium">{sub.desc}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSurvey = () => (
    <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
      <div className="p-4 border-b flex items-center gap-2">
        <button onClick={() => setCurrentPage('home')} className="p-1 hover:bg-gray-100 rounded-full"><ChevronLeft className="w-6 h-6" /></button>
        <span className="font-bold text-lg">投资偏好画像</span>
      </div>
      <div className="flex-1 p-8 space-y-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-blue-600"><Coins className="w-5 h-5" /><h3 className="text-base font-bold text-slate-900">拟投入的资金量</h3></div>
          <div className="grid grid-cols-2 gap-4">
            {['1万-10万', '10万-50万', '50万-200万', '200万+'].map(o => (
              <button key={o} onClick={() => setSurveyData(p => ({...p, balance: o}))} className={`py-5 rounded-2xl border-2 transition-all font-bold text-sm ${surveyData.balance === o ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-lg shadow-blue-50' : 'border-slate-50 bg-slate-50 text-slate-400'}`}>{o}</button>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-rose-600"><TrendingUp className="w-5 h-5" /><h3 className="text-base font-bold text-slate-900">期望收益 (APY)</h3></div>
          <div className="grid grid-cols-2 gap-4">
            {['2.5%-3.5%', '3.5%-4.5%', '4.5%-5.5%', '5.5%+'].map(o => (
              <button key={o} onClick={() => setSurveyData(p => ({...p, expectedYield: o}))} className={`py-5 rounded-2xl border-2 transition-all font-bold text-sm ${surveyData.expectedYield === o ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-lg shadow-blue-50' : 'border-slate-50 bg-slate-50 text-slate-400'}`}>{o}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="p-8">
        <button disabled={!surveyData.balance || !surveyData.expectedYield} onClick={() => setCurrentPage('detail')} className={`w-full py-5 rounded-2xl font-black text-lg transition-all ${surveyData.balance && surveyData.expectedYield ? 'bg-slate-900 text-white shadow-2xl' : 'bg-slate-100 text-slate-300'}`}>生成精准对比报告</button>
      </div>
    </div>
  );

  const renderDetail = () => (
    <div className="flex flex-col h-full bg-white overflow-hidden animate-in fade-in duration-300">
      <div className="px-6 py-4 border-b">
        <div className="flex items-center gap-2 mb-6">
          <button onClick={() => setCurrentPage('mainHome')} className="p-1 hover:bg-slate-100 rounded-full"><ChevronLeft className="w-6 h-6" /></button>
          <div>
            <h1 className="text-lg font-black text-slate-900 leading-tight">{selectedSubCat || '存款产品'} 对标列表</h1>
            <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest mt-0.5">Real-time Comparison Data</p>
          </div>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {['全部', '只看大机构', '高收益产品', '低门槛', '高门槛', '活钱', '开门红福利'].map(f => {
            // "全部"按钮：当activeFilters为空时显示为选中
            // 其他按钮：当在activeFilters中时显示为选中
            const isActive = f === '全部' ? activeFilters.length === 0 : activeFilters.includes(f);
            return (
              <button 
                key={f} 
                onClick={() => {
                  if (f === '全部') {
                    // 点击"全部"时，清空所有筛选
                    setActiveFilters([]);
                  } else {
                    if (isActive) {
                      // 如果已选中，则取消选中
                      setActiveFilters(prev => prev.filter(item => item !== f));
                    } else {
                      // 如果未选中，则添加
                      setActiveFilters(prev => [...prev, f]);
                    }
                  }
                }} 
                className={`px-5 py-2 rounded-full text-[11px] font-black border whitespace-nowrap transition-all ${
                  isActive 
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md' 
                    : 'bg-slate-50 text-slate-500 border-slate-100 hover:border-slate-300'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex-1 overflow-auto relative">
        {hoveredId && (
          <div 
            className="fixed w-72 bg-slate-900 text-white p-5 rounded-3xl shadow-2xl z-[99999] text-left animate-in fade-in zoom-in-95 duration-200 pointer-events-none"
            style={{ 
              top: `${tooltipPosition.top}px`,
              left: `${tooltipPosition.left}px`,
              transform: 'translate(-50%, calc(-100% - 12px))'
            }}
          >
            <div className="text-[10px] font-black text-blue-400 mb-2 border-b border-slate-700 pb-1 flex items-center gap-1 tracking-tighter"><Bot className="w-3 h-3" /> AI 诊断意见</div>
            <p className="text-[11px] text-slate-300 leading-relaxed mb-3 font-medium italic">"{filteredProducts.find(p => p.id === hoveredId)?.pros}"</p>
            <div className="bg-white/5 p-3 rounded-xl">
              <div className="text-[9px] font-black text-rose-400 mb-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> 潜在风险提示</div>
              <p className="text-[10px] text-slate-400 leading-snug">{filteredProducts.find(p => p.id === hoveredId)?.cons}</p>
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-[8px] border-transparent border-t-slate-900" />
          </div>
        )}
        <table className="w-full text-left border-collapse min-w-[1600px]">
          <thead className="bg-slate-50 sticky top-0 z-20">
            <tr className="border-b">
              <th className="p-5 text-[10px] font-black text-slate-400 uppercase">存款机构 / 品牌</th>
              <th className="p-5 text-[10px] font-black text-slate-400 uppercase">收益表现 (APY)</th>
              <th className="p-5 text-[10px] font-black text-slate-400 uppercase">机构稳定性</th>
              <th className="p-5 text-[10px] font-black text-slate-400 uppercase">额度情况</th>
              <th className="p-5 text-[10px] font-black text-slate-400 uppercase">变现能力</th>
              <th className="p-5 text-[10px] font-black text-slate-400 uppercase">灵活性</th>
              <th className="p-5 text-[10px] font-black text-slate-400 uppercase">门槛</th>
              <th className="p-5 text-[10px] font-black text-slate-400 uppercase">风险安全评级</th>
              <th className="p-5 text-[10px] font-black text-slate-400 uppercase text-center">综合评分</th>
              <th className="p-5 text-[10px] font-black text-slate-400 uppercase text-center">AI 对比实验室</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredProducts.map((p) => (
              <tr key={p.id} className="hover:bg-blue-50/30 transition-colors group">
                <td className="p-5">
                  <div className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white text-[11px] font-black shadow-lg ${
                      p.id === 1 ? 'bg-blue-600' : 
                      p.id === 2 ? 'bg-red-500' : 
                      p.id === 3 ? 'bg-blue-500' : 
                      p.id === 4 ? 'bg-green-600' : 
                      p.id === 5 ? 'bg-orange-500' : 
                      p.id === 6 ? 'bg-cyan-500' : 
                      p.id === 7 ? 'bg-green-500' : 
                      'bg-purple-500'
                    }`}>{p.logo}</div>
                    <div>
                      <span className="font-black text-base text-slate-800 block">{p.company}</span>
                      <div className="flex gap-1 mt-1">
                        {p.tags.map(t => <span key={t} className="text-[8px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded font-bold">{t}</span>)}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-5">
                  <div className="flex flex-col">
                    <span className="text-rose-600 font-black text-2xl italic tabular-nums leading-none">{p.apy}</span>
                    {p.bonus !== '¥0' && <span className="text-[10px] text-emerald-600 font-black mt-1 bg-emerald-50 px-1.5 py-0.5 rounded w-fit">新客奖励 {p.bonus}</span>}
                  </div>
                </td>
                <td className="p-5">
                  <div className={`text-xs font-black px-3 py-2 rounded-lg inline-block mb-1 ${
                    p.stabilityLevel === 1 ? 'bg-emerald-100 text-emerald-700' : 
                    p.stabilityLevel === 2 ? 'bg-blue-100 text-blue-700' : 
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {p.stabilityLevel === 1 ? '极高稳定性' : 
                     p.stabilityLevel === 2 ? '高稳定性' : 
                     '中等稳定性'}
                  </div>
                  <div className="text-[10px] text-slate-500 font-bold mt-1 max-w-[200px]">{p.stability}</div>
                </td>
                <td className="p-5">
                  <div className={`text-xs font-black px-3 py-2 rounded-lg inline-block ${
                    p.quotaStatus === 1 ? 'bg-emerald-100 text-emerald-700' : 
                    p.quotaStatus === 2 ? 'bg-amber-100 text-amber-700' : 
                    'bg-rose-100 text-rose-700'
                  }`}>
                    {p.quotaStatus === 1 ? '随时可以购买' : 
                     p.quotaStatus === 2 ? '建议尽快购买' : 
                     '建议立刻购买'}
                  </div>
                  <div className="text-[10px] text-slate-500 font-bold mt-1">可用度 {p.availability}%</div>
                </td>
                <td className="p-5">
                  <div className="flex items-center gap-1.5 text-blue-600 font-bold text-xs"><Clock className="w-3 h-3" />{p.liquidityDesc}</div>
                </td>
                <td className="p-5">
                  <div className="text-xs text-slate-700 leading-relaxed max-w-[180px]">{p.flexibility}</div>
                </td>
                <td className="p-5">
                  <div className="flex flex-col">
                    <span className="text-xs font-black text-slate-800">{p.threshold}</span>
                    <span className="text-[10px] text-slate-500 font-bold mt-1">{p.thresholdDesc}</span>
                  </div>
                </td>
                <td className="p-5">
                  <span className={`text-[11px] font-black ${
                    p.riskLevel === 1 ? 'text-emerald-700' : 
                    p.riskLevel === 2 ? 'text-emerald-500' : 
                    p.riskLevel === 3 ? 'text-amber-500' : 
                    p.riskLevel === 4 ? 'text-rose-400' : 
                    'text-red-600'
                  }`}>{p.riskText}</span>
                  <div className="flex gap-1 mt-2 w-28">
                    {[1,2,3,4,5].map(s => <div key={s} className={`h-1.5 flex-1 rounded-full ${
                      s <= p.riskLevel ? (
                        p.riskLevel === 1 ? 'bg-emerald-600' : 
                        p.riskLevel === 2 ? 'bg-emerald-400' : 
                        p.riskLevel === 3 ? 'bg-amber-400' : 
                        p.riskLevel === 4 ? 'bg-rose-400' : 
                        'bg-red-600'
                      ) : 'bg-slate-100'
                    }`} />)}
                  </div>
                </td>
                <td className="p-5 text-center relative">
                   <div 
                    onMouseEnter={(e) => {
                      setHoveredId(p.id);
                      const rect = e.currentTarget.getBoundingClientRect();
                      setTooltipPosition({ top: rect.top - 10, left: rect.left + rect.width / 2 });
                    }}
                    onMouseLeave={() => setHoveredId(null)} 
                    onClick={() => { setSelectedProduct(p); setCurrentPage('report'); }} 
                    className="inline-flex flex-col items-center p-3 rounded-2xl hover:bg-slate-100 cursor-pointer transition-all relative"
                  >
                    <div className="flex items-center gap-1 text-slate-900 font-black text-xl italic"><Star className="w-4 h-4 fill-amber-400 text-amber-400" />{p.score}</div>
                  </div>
                </td>
                <td className="p-5 text-center">
                  <button onClick={() => startAICompare(p)} className="px-6 py-3 bg-blue-600 text-white rounded-2xl text-xs font-black flex items-center gap-2 mx-auto hover:bg-blue-700 transition-all shadow-lg active:scale-95 group-hover:bg-blue-700">
                    <ArrowRightLeft className="w-3.5 h-3.5" />
                    开始对标
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderAICompare = () => {
    const ChatBubble = ({ role, children }) => (
      <div className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'} mb-6 animate-in slide-in-from-bottom-3 duration-500`}>
        <div className={`max-w-[90%] px-5 py-4 rounded-3xl text-sm font-bold leading-relaxed shadow-sm ${role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white border text-slate-800 rounded-tl-none'}`}>
          {children}
        </div>
      </div>
    );

    return (
      <div className="flex flex-col h-full bg-slate-50">
        <div className="p-6 bg-white border-b flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('detail')} className="p-1 hover:bg-slate-100 rounded-full transition-colors"><ChevronLeft className="w-7 h-7" /></button>
            <div>
               <span className="font-black text-xl text-slate-900 flex items-center gap-1.5 tracking-tight"><Sparkles className="w-5 h-5 text-blue-500 fill-blue-500" /> AI 对标助手 - {selectedProduct?.company}</span>
               <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Automated Asset Comparison</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6 space-y-2">
          <ChatBubble role="bot">
            您好！我是您的专属 AI 投资顾问。为了精准计算您在 <span className="text-blue-600 font-black">"{selectedProduct?.company}"</span> 存款产品与其他产品的收益落差，请告诉我想存入的金额：
          </ChatBubble>

          {aiStep >= 1 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {['10,000', '50,000', '100,000', '500,000'].map(m => (
                <button key={m} onClick={() => { setAiInputMoney(m); setAiStep(2); }} className={`px-6 py-3 rounded-2xl border-2 text-xs font-black transition-all ${aiInputMoney === m ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-400 border-slate-100 hover:border-blue-400'}`}>
                  ¥{m}
                </button>
              ))}
            </div>
          )}

          {aiInputMoney && <ChatBubble role="user">我打算存 ¥{aiInputMoney}</ChatBubble>}

          {aiStep >= 2 && (
            <ChatBubble role="bot">
              了解。那您目前是打算从哪一类产品中“搬家”过来？或者是您想对标哪一家银行？
            </ChatBubble>
          )}

          {aiStep === 2 && (
            <div className="grid grid-cols-2 gap-3 mb-8">
              {['国有大行定期 (2.1%)', '传统货币基金 (1.8%)', '地方银行活期 (0.5%)', '手头闲置资金 (0%)', '其他银行定期 (2.5%)', '互联网理财 (2.8%)', '银行大额存单 (2.3%)', '结构性存款 (2.6%)'].map(c => (
                <button key={c} onClick={() => { setAiCompareTarget(c); setAiStep(3); }} className={`p-5 rounded-3xl border-2 text-left transition-all bg-white hover:border-blue-500 group shadow-sm`}>
                  <div className="text-xs font-black text-slate-800 group-hover:text-blue-600 leading-tight">{c}</div>
                  <div className="text-[10px] text-slate-400 mt-2 italic font-bold">行业基准值数据</div>
                </button>
              ))}
            </div>
          )}

          {aiCompareTarget && <ChatBubble role="user">对比 {aiCompareTarget}</ChatBubble>}

          {aiStep === 3 && (
            <div className="flex flex-col items-center py-16 space-y-4">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-blue-50 border-t-blue-600 rounded-full animate-spin" />
                <Bot className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600 w-8 h-8" />
              </div>
              <p className="text-sm font-black text-slate-400 animate-pulse uppercase tracking-widest">Generating Comparative Report...</p>
            </div>
          )}

          {aiStep === 4 && (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-1000 pb-20">
              <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl" />
                <div className="flex items-center gap-4 mb-8">
                   <div className="p-3 bg-blue-500 rounded-2xl shadow-xl"><CheckCircle2 className="w-6 h-6 text-white" /></div>
                   <div>
                     <h3 className="text-xl font-black italic">AI 深度对比报告</h3>
                     <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">High Precision Data Audit</p>
                   </div>
                </div>

                <div className="bg-white/5 rounded-3xl border border-white/10 overflow-hidden mb-8">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-white/5 border-b border-white/5">
                        <th className="p-5 text-[10px] font-black text-slate-500 italic uppercase">对比因子</th>
                        <th className="p-5 text-[10px] font-black text-slate-400 uppercase">当前配置</th>
                        <th className="p-5 text-[10px] font-black text-blue-400 uppercase">{selectedProduct?.company}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-xs font-bold">
                      <tr>
                        <td className="p-5 text-slate-500">预期年化收益率</td>
                        <td className="p-5 text-slate-300">2.10% (Est.)</td>
                        <td className="p-5 text-emerald-400 text-lg italic">{selectedProduct?.apy}</td>
                      </tr>
                      <tr>
                        <td className="p-5 text-slate-500">年预计收益</td>
                        <td className="p-5 text-slate-300">¥{(parseInt(aiInputMoney.replace(/,/g,'')) * 0.021).toFixed(0)}</td>
                        <td className="p-5 text-emerald-400 text-lg italic">¥{(parseInt(aiInputMoney.replace(/,/g,'')) * selectedProduct?.apyNum / 100).toFixed(0)}</td>
                      </tr>
                      <tr>
                        <td className="p-5 text-slate-500">年收益差额</td>
                        <td className="p-5 text-slate-300">基准值</td>
                        <td className="p-5 text-emerald-400 text-lg italic">+¥{((parseInt(aiInputMoney.replace(/,/g,'')) * (selectedProduct?.apyNum / 100 - 0.021))).toFixed(0)}</td>
                      </tr>
                      <tr>
                        <td className="p-5 text-slate-500">灵活变现能力</td>
                        <td className="p-5 text-slate-300">中规中矩</td>
                        <td className="p-5 text-blue-400 italic">{selectedProduct?.liquidityDesc}</td>
                      </tr>
                      <tr>
                        <td className="p-5 text-slate-500">机构稳定性</td>
                        <td className="p-5 text-slate-300">中等</td>
                        <td className="p-5 text-blue-400 italic">{selectedProduct?.stabilityLevel === 1 ? '极高稳定性' : selectedProduct?.stabilityLevel === 2 ? '高稳定性' : '中等稳定性'}</td>
                      </tr>
                      <tr>
                        <td className="p-5 text-slate-500">风险安全评级</td>
                        <td className="p-5 text-slate-300">较低风险</td>
                        <td className="p-5 text-blue-400 italic">{selectedProduct?.riskText}</td>
                      </tr>
                      <tr>
                        <td className="p-5 text-slate-500">起存门槛</td>
                        <td className="p-5 text-slate-300">中等</td>
                        <td className="p-5 text-blue-400 italic">{selectedProduct?.threshold}</td>
                      </tr>
                      <tr>
                        <td className="p-5 text-slate-500">提前支取灵活性</td>
                        <td className="p-5 text-slate-300">一般</td>
                        <td className="p-5 text-blue-400 italic">{selectedProduct?.flexibility}</td>
                      </tr>
                      <tr>
                        <td className="p-5 text-slate-500">新客奖励</td>
                        <td className="p-5 text-slate-300">无</td>
                        <td className="p-5 text-emerald-400 italic">{selectedProduct?.bonus !== '¥0' ? selectedProduct?.bonus : '无'}</td>
                      </tr>
                      <tr>
                        <td className="p-5 text-slate-500">综合评分</td>
                        <td className="p-5 text-slate-300">4.2</td>
                        <td className="p-5 text-blue-400 text-lg italic">{selectedProduct?.score}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="space-y-5">
                  <div className="flex items-center gap-3 p-5 bg-blue-600/20 rounded-2xl border border-blue-500/20">
                    <TrendingUp className="w-6 h-6 text-blue-400" />
                    <div>
                      <p className="text-[10px] font-black text-blue-300 uppercase">结论建议</p>
                      <span className="text-sm font-black text-white">切换后每年预计增收 <span className="text-emerald-400 text-lg italic">¥{((parseInt(aiInputMoney.replace(/,/g,'')) * (selectedProduct?.apyNum / 100 - 0.021))).toFixed(0)}</span></span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                       <p className="text-[9px] text-slate-500 font-bold mb-1">风险系数</p>
                       <p className="text-xs font-black text-emerald-400">维持低波动</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                       <p className="text-[9px] text-slate-500 font-bold mb-1">配置建议</p>
                       <p className="text-xs font-black text-blue-400">强烈推荐迁移</p>
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black text-lg shadow-2xl shadow-blue-100 active:scale-[0.98] transition-all">
                立即预约额度
              </button>
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t flex items-center gap-3">
          <div className="flex-1 bg-slate-50 h-12 rounded-full border px-5 flex items-center text-slate-400 text-xs font-bold italic">
            请根据上方 AI 引导点击操作...
          </div>
          <button className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-white shadow-lg">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  };

  const renderReport = () => (
    <div className="flex flex-col h-full bg-slate-50 animate-in slide-in-from-bottom duration-500">
      <div className="p-6 bg-white border-b flex items-center gap-3 sticky top-0 z-10 shadow-sm">
        <button onClick={() => setCurrentPage('detail')} className="p-1 hover:bg-slate-100 rounded-full"><ChevronLeft className="w-7 h-7" /></button>
        <span className="font-black text-xl text-slate-900 tracking-tight">产品多维穿透报告</span>
      </div>
      <div className="flex-1 overflow-auto p-6 space-y-6 pb-12">
        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex items-center gap-8">
          <div className="w-24 h-24 rounded-3xl bg-slate-900 flex items-center justify-center text-white text-3xl font-black shadow-2xl">{selectedProduct.logo}</div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter leading-tight">{selectedProduct.company}</h2>
            <div className="flex items-center gap-2 mt-2 text-amber-500 font-black text-lg">
              <Star className="w-5 h-5 fill-current" />
              <span>{selectedProduct.score} 综合评级</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-slate-100 flex items-center justify-center">
            <RadarChart data={selectedProduct.dimensions} />
          </div>
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 space-y-6">
            <h3 className="font-black text-slate-900 flex items-center gap-2 mb-2 text-lg"><Activity className="w-6 h-6 text-blue-600" /> 核心量化指标</h3>
            {Object.entries({ yield: '收益潜力', safety: '安全防御', liquidity: '赎回效率', brand: '机构声望', threshold: '资金准入' }).map(([k, label]) => (
              <div key={k} className="space-y-2">
                <div className="flex justify-between text-[11px] font-black text-slate-500 uppercase tracking-wider">
                  <span>{label}</span>
                  <span className="text-slate-900 italic">{selectedProduct.dimensions[k]}%</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                  <div className="h-full bg-blue-600 rounded-full transition-all duration-1000 ease-out" style={{ width: `${selectedProduct.dimensions[k]}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative shadow-2xl overflow-hidden border border-white/5">
          <Quote className="absolute top-6 right-8 w-20 h-20 opacity-5" />
          <div className="flex items-center gap-2 mb-6">
            <div className="h-4 w-1 bg-blue-500 rounded-full" />
            <h3 className="text-xl font-black italic tracking-tight">AI 投研分析笔记</h3>
          </div>
          <p className="text-slate-300 leading-relaxed italic text-lg mb-8 font-medium">“{selectedProduct.summary}”</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
              <div className="text-emerald-400 font-black text-xs mb-3 flex items-center gap-2 uppercase tracking-widest"><CheckCircle2 className="w-5 h-5" /> Investment Pros</div>
              <p className="text-[12px] text-slate-400 leading-relaxed font-bold">{selectedProduct.pros}</p>
            </div>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
              <div className="text-rose-400 font-black text-xs mb-3 flex items-center gap-2 uppercase tracking-widest"><AlertCircle className="w-5 h-5" /> Risk Factors</div>
              <p className="text-[12px] text-slate-400 leading-relaxed font-bold">{selectedProduct.cons}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // 基金筛选逻辑
  const filteredFunds = useMemo(() => {
    let result = [...ALL_FUNDS];
    const hasRealReturnFilter = fundFilters.includes('看真正收益');
    
    // 先应用筛选条件
    fundFilters.forEach(filter => {
      if (filter === '只看大基金') {
        result = result.filter(f => f.isLargeFund);
      } else if (filter === '只看老基金经理') {
        result = result.filter(f => f.managerExperience >= 8);
      } else if (filter === '月月有分红') {
        result = result.filter(f => f.continuousDividend && f.continuousDividend >= 6);
      } else if (filter === '年年都上涨') {
        result = result.filter(f => f.continuousRise && f.continuousRise >= 5);
      } else if (filter === '盈利概率高') {
        result = result.filter(f => f.profitProbability && f.profitProbability >= 80);
      } else if (filter === '每年跑赢大盘') {
        result = result.filter(f => f.outperformance && f.outperformance > 0);
      }
    });
    
    // 如果选择了"看真正收益"，按真正收益排序（从高到低）
    if (hasRealReturnFilter) {
      result = result.sort((a, b) => (b.realReturn || 0) - (a.realReturn || 0));
    } else {
      // 默认按评分从高到低排序
      result = result.sort((a, b) => (b.score || 0) - (a.score || 0));
    }
    
    return result;
  }, [fundFilters]);

  const renderFundList = () => (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="px-6 py-4 border-b bg-white sticky top-0 z-20">
        <div className="flex items-center gap-2 mb-4">
          <button onClick={() => setCurrentPage('mainHome')} className="p-1 hover:bg-slate-100 rounded-full">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-black text-slate-900">基金产品</h1>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {['月月有分红', '年年都上涨', '盈利概率高', '每年跑赢大盘', '看真正收益', '只看大基金', '只看老基金经理'].map(f => {
            const isActive = fundFilters.includes(f);
            return (
              <button 
                key={f} 
                onClick={() => {
                  if (isActive) {
                    setFundFilters(prev => prev.filter(item => item !== f));
                  } else {
                    setFundFilters(prev => [...prev, f]);
                  }
                }} 
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {filteredFunds.map((fund) => (
          <div key={fund.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-black text-slate-900">{fund.name}</h3>
                  <button className="w-6 h-6 rounded-full border-2 border-slate-300 flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors">
                    <span className="text-xs">+</span>
                  </button>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {fund.tags.map(tag => (
                    <span key={tag} className={`px-2 py-1 rounded text-[10px] font-bold ${
                      tag.includes('金选') || tag.includes('鑫选') 
                        ? 'bg-amber-500 text-white' 
                        : tag.includes('底仓') 
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {tag}
                    </span>
                  ))}
                  <span className="px-2 py-1 rounded text-[10px] font-bold bg-orange-100 text-orange-600">
                    {fund.riskText}
                  </span>
                  <span className="text-xs text-slate-500">
                    近1年涨跌幅 <span className="text-red-600 font-bold">+{fund.oneYearReturn.toFixed(2)}%</span>
                  </span>
                </div>
              </div>
            </div>

            {/* 分红/上涨信息 */}
            {fund.continuousDividend && (
              <div className="mb-3">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-xs text-red-600 font-bold">连续分红</span>
                  <span className="text-2xl font-black text-red-600">{fund.continuousDividend}个月</span>
                </div>
                <div className="text-xs text-slate-600 mb-1">
                  历史每万元累计分红 <span className="text-red-600 font-bold">{fund.cumulativeDividend}元</span>
                </div>
                <div className="text-xs text-slate-500">
                  平均每月分红：<span className="text-red-600 font-bold">{(fund.cumulativeDividend / fund.continuousDividend).toFixed(2)}元/万元</span>
                </div>
              </div>
            )}

            {fund.continuousRise && (
              <div className="mb-3">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-xs text-red-600 font-bold">连续上涨</span>
                  <span className="text-2xl font-black text-red-600">{fund.continuousRise}年</span>
                </div>
                <div className="text-xs text-slate-600 mb-2">
                  {fund.continuousRise}年累计上涨 <span className="text-red-600 font-bold">+{fund.cumulativeRise.toFixed(2)}%</span>
                </div>
                <div className="h-16 relative">
                  <svg className="w-full h-full" viewBox="0 0 200 60" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id={`gradient-${fund.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>
                    <path
                      d={generateSmoothPath(fund.chartData, 200, 60)}
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d={`${generateSmoothPath(fund.chartData, 200, 60)} L 200 60 L 0 60 Z`}
                      fill={`url(#gradient-${fund.id})`}
                    />
                    {fund.chartData.map((val, i) => {
                      const maxVal = Math.max(...fund.chartData);
                      const minVal = Math.min(...fund.chartData);
                      const range = maxVal - minVal || 1;
                      const x = (i / (fund.chartData.length - 1)) * 200;
                      const y = 60 - ((val - minVal) / range) * 60 * 0.8 - 60 * 0.1;
                      return (
                        <circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="2.5"
                          fill="#ef4444"
                          stroke="white"
                          strokeWidth="1"
                        />
                      );
                    })}
                  </svg>
                </div>
              </div>
            )}

            {fund.outperformance && (
              <div className="mb-3">
                <div className="text-xs text-slate-600 mb-1">
                  <span className="text-2xl font-black text-red-600">+{fund.outperformance.toFixed(2)}%</span>
                  <span className="ml-2">{fund.outperformanceYears}年比大盘多赚</span>
                </div>
                <div className="h-16 relative bg-slate-50 rounded p-2">
                  <svg className="w-full h-full" viewBox="0 0 200 60" preserveAspectRatio="none">
                    <polyline
                      points={fund.chartData.map((val, i) => `${(i / (fund.chartData.length - 1)) * 200},${60 - (val / Math.max(...fund.chartData)) * 50}`).join(' ')}
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="2"
                    />
                    <polyline
                      points={fund.chartData.map((val, i) => `${(i / (fund.chartData.length - 1)) * 200},${60 - ((val - fund.outperformance / fund.outperformanceYears) / Math.max(...fund.chartData)) * 50}`).join(' ')}
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="1.5"
                      strokeDasharray="3,3"
                    />
                  </svg>
                </div>
              </div>
            )}

            {/* 年化收益和盈利概率 */}
            {fund.annualizedReturn && (
              <div className="mb-3">
                <div className="text-xs text-slate-600 mb-1">
                  近{fund.continuousRise || 5}年年化 <span className="text-2xl font-black text-red-600">+{fund.annualizedReturn.toFixed(2)}%</span>
                </div>
                {fund.profitProbability && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-600">持有1年盈利概率</span>
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: `${fund.profitProbability}%` }} />
                    </div>
                    <span className="text-xs font-bold text-red-600">{fund.profitProbability}%</span>
                  </div>
                )}
              </div>
            )}

            {/* 综合评分 */}
            <div className="mt-4 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-bold text-slate-500">综合评分</div>
                <div 
                  className="relative"
                  onMouseEnter={(e) => {
                    setHoveredRating(fund.id);
                    const rect = e.currentTarget.getBoundingClientRect();
                    setRatingTooltipPos({ top: rect.top - 10, left: rect.left + rect.width / 2 });
                  }}
                  onMouseLeave={() => setHoveredRating(null)}
                  onClick={() => setSelectedFundForRadar(fund.id === selectedFundForRadar ? null : fund.id)}
                >
                  <div className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity">
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                    <span className="text-xl font-black text-slate-900">{fund.score}</span>
                  </div>
                  {hoveredRating === fund.id && (
                    <div 
                      className="fixed w-64 bg-slate-900 text-white p-4 rounded-xl shadow-2xl z-[99999] text-left animate-in fade-in zoom-in-95 duration-200 pointer-events-none"
                      style={{ 
                        top: `${ratingTooltipPos.top}px`,
                        left: `${ratingTooltipPos.left}px`,
                        transform: 'translate(-50%, calc(-100% - 12px))'
                      }}
                    >
                      <div className="text-[10px] font-black text-blue-400 mb-2 border-b border-slate-700 pb-1">产品评分说明</div>
                      <p className="text-[11px] text-slate-300 leading-relaxed mb-2 font-medium">
                        综合评分 {fund.score} 分，基于收益、稳定性、流动性、风险控制和费用水平五个维度综合评估。
                      </p>
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-[8px] border-transparent border-t-slate-900" />
                    </div>
                  )}
                </div>
              </div>

              {/* 五维雷达图 */}
              {selectedFundForRadar === fund.id && fund.dimensions && (
                <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-xs font-bold text-slate-600 mb-3 text-center">五维评估</div>
                  <RadarChart data={fund.dimensions} />
                  <div className="mt-4 space-y-3">
                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-700">收益潜力</span>
                        <span className="text-xs font-black text-blue-600">{fund.dimensions.yield}%</span>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                        评估基金的历史收益表现和未来收益潜力。{fund.dimensions.yield >= 85 ? '该基金收益潜力优秀，历史业绩表现突出。' : fund.dimensions.yield >= 70 ? '该基金收益潜力良好，具备一定的增长空间。' : '该基金收益潜力一般，建议关注长期表现。'}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-700">稳定性</span>
                        <span className="text-xs font-black text-blue-600">{fund.dimensions.stability}%</span>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                        评估基金净值的波动程度和回撤控制能力。{fund.dimensions.stability >= 85 ? '该基金稳定性极佳，净值波动小，适合稳健型投资者。' : fund.dimensions.stability >= 70 ? '该基金稳定性良好，风险控制能力较强。' : '该基金波动较大，需要较强的风险承受能力。'}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-700">流动性</span>
                        <span className="text-xs font-black text-blue-600">{fund.dimensions.liquidity}%</span>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                        评估基金的申购赎回便利性和资金到账速度。{fund.dimensions.liquidity >= 85 ? '该基金流动性优秀，申购赎回便捷，资金到账快。' : fund.dimensions.liquidity >= 70 ? '该基金流动性良好，基本满足日常资金需求。' : '该基金可能存在一定的流动性限制，需注意赎回时间。'}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-700">风险控制</span>
                        <span className="text-xs font-black text-blue-600">{fund.dimensions.risk}%</span>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                        评估基金的风险管理能力和最大回撤控制水平。{fund.dimensions.risk >= 80 ? '该基金风险控制优秀，回撤控制能力强，适合保守型投资者。' : fund.dimensions.risk >= 60 ? '该基金风险控制良好，在追求收益的同时注重风险控制。' : '该基金风险控制一般，波动较大，适合风险承受能力较强的投资者。'}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-700">费用水平</span>
                        <span className="text-xs font-black text-blue-600">{fund.dimensions.fee}%</span>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                        评估基金的管理费、托管费和申购赎回费用等综合成本。{fund.dimensions.fee >= 70 ? '该基金费用水平较低，综合成本控制优秀，有助于提升实际收益。' : fund.dimensions.fee >= 50 ? '该基金费用水平适中，处于行业平均水平。' : '该基金费用水平较高，可能对长期收益产生一定影响，建议关注实际收益。'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 产品评分标签 */}
              <div className="text-xs font-bold text-slate-500 mb-2 mt-3">评价维度</div>
              <div className="flex flex-wrap gap-2">
                {Object.entries(fund.ratings).map(([key, rating]) => (
                  <div 
                    key={key} 
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                      rating.isGood 
                        ? 'bg-green-50 text-green-700 border border-green-200 hover:bg-green-100' 
                        : 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-100'
                    }`}
                    onMouseEnter={(e) => {
                      setHoveredRating(`${fund.id}-${key}`);
                      const rect = e.currentTarget.getBoundingClientRect();
                      setRatingTooltipPos({ top: rect.top - 10, left: rect.left + rect.width / 2 });
                    }}
                    onMouseLeave={() => setHoveredRating(null)}
                  >
                    {rating.label} {rating.score}/10
                    {hoveredRating === `${fund.id}-${key}` && rating.desc && (
                      <div 
                        className="fixed w-56 bg-slate-900 text-white p-3 rounded-xl shadow-2xl z-[99999] text-left animate-in fade-in zoom-in-95 duration-200 pointer-events-none"
                        style={{ 
                          top: `${ratingTooltipPos.top}px`,
                          left: `${ratingTooltipPos.left}px`,
                          transform: 'translate(-50%, calc(-100% - 12px))'
                        }}
                      >
                        <div className="text-[10px] font-black text-blue-400 mb-1">{rating.label}</div>
                        <p className="text-[11px] text-slate-300 leading-relaxed">{rating.desc}</p>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-[8px] border-transparent border-t-slate-900" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
        {filteredFunds.length > 0 && (
          <button className="w-full py-4 text-center text-slate-600 font-bold text-sm border-t border-slate-200">
            查看更多 <ChevronRight className="w-4 h-4 inline ml-1" />
          </button>
        )}
      </div>
    </div>
  );

  // AI聊天框组件
  const renderAIChatBox = () => {
    const chatButton = !aiChatOpen ? (
      <button
        onClick={() => setAiChatOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-all z-[9999]"
        style={{ position: 'fixed' }}
      >
        <MessageSquare className="w-8 h-8" />
      </button>
    ) : null;

    const chatWindow = aiChatOpen ? (
      <div className="fixed bottom-6 right-6 w-80 max-h-[calc(100vh-3rem)] bg-white rounded-3xl shadow-2xl border border-slate-200 z-[9999] flex flex-col overflow-hidden relative" style={{ position: 'fixed', height: '600px', maxHeight: 'calc(100vh - 3rem)' }}>
        {/* 猜你想问浮窗 */}
        {renderGuessQuestions()}
        
        {/* 帮我选择浮窗 */}
        {renderHelpChoose()}
        
        {/* 科学选基浮窗 */}
        {renderFundSelection()}
        
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <Bot className="w-5 h-5" />
            <span className="font-bold">AI理财助手</span>
          </div>
          <button
            onClick={() => {
              setAiChatOpen(false);
              setShowGuessQuestions(false);
              setShowHelpChoose(false);
              setShowFundSelection(false);
            }}
            className="text-white hover:bg-white/20 rounded-full p-1 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex flex-col flex-1 overflow-hidden bg-slate-50">
          {/* 固定在顶部的选项按钮 */}
          {currentPage === 'detail' && !showGuessQuestions && !showHelpChoose && (
            <div className="p-4 pb-2 border-b bg-white flex-shrink-0">
              <div className="space-y-2">
                <button
                  onClick={() => {
                    setShowGuessQuestions(true);
                    setShowHelpChoose(false);
                  }}
                  className="w-full px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl font-bold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  猜你想问
                </button>
                <button
                  onClick={() => {
                    setShowHelpChoose(true);
                    setShowGuessQuestions(false);
                    setHelpChooseStep(0);
                    setHelpChooseData({ amount: '', duration: '', totalAssets: '', acceptSmallBank: '' });
                    setHelpChooseResults(null);
                    setActiveResultTab('收益之选');
                  }}
                  className="w-full px-4 py-2.5 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-2xl font-bold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Target className="w-4 h-4" />
                  帮我选择
                </button>
              </div>
            </div>
          )}
          
          {/* 基金页面的科学选基按钮 */}
          {currentPage === 'fundList' && !showFundSelection && (
            <div className="p-4 pb-2 border-b bg-white flex-shrink-0">
              <button
                onClick={() => {
                  setShowFundSelection(true);
                  setFundSelectionStep(0);
                  setSelectedFundCategory('');
                }}
                className="w-full px-4 py-2.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl font-bold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <Activity className="w-4 h-4" />
                科学选基
              </button>
            </div>
          )}

          {/* 可滚动的对话内容区域 */}
          <div 
            ref={chatContainerRef}
            className="flex-1 overflow-auto p-4 space-y-4"
          >
            {/* 手机界面 - 只在没有消息时显示 */}
            {aiChatMessages.length === 1 && (
              <div className="bg-white rounded-2xl p-4 shadow-lg border border-slate-200 mb-4">
                <div className="flex items-center justify-center mb-3">
                  <Smartphone className="w-12 h-12 text-blue-600" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-600 mb-2">智能理财助手</p>
                  <p className="text-[10px] text-slate-400">随时为您提供专业建议</p>
                </div>
              </div>
            )}

            {/* 对话内容 */}
            {aiChatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-white text-slate-800 rounded-tl-none border border-slate-200'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {/* 滚动锚点 */}
            <div ref={chatMessagesEndRef} />
          </div>
        </div>

        {!showGuessQuestions && !showHelpChoose && (
          <div className="p-4 border-t bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="输入您的问题..."
                className="flex-1 px-4 py-2 rounded-full border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyPress={(e) => {
                  const target = e.target as HTMLInputElement;
                  if (e.key === 'Enter' && target.value.trim()) {
                    const userMessage = target.value.trim();
                    setAiChatMessages(prev => [
                      ...prev,
                      { role: 'user', content: userMessage },
                      { role: 'bot', content: '感谢您的提问，我会尽快为您解答。' }
                    ]);
                    target.value = '';
                  }
                }}
              />
              <button className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    ) : null;

    // 使用Portal渲染到body，避免被父容器影响
  return (
      <>
        {chatButton && createPortal(chatButton, document.body)}
        {chatWindow && createPortal(chatWindow, document.body)}
      </>
    );
  };

  // 生成有营养的回答内容
  const generateAnswer = (question) => {
    const answers = {
      '我现在的存款产品是什么水平？': `根据当前市场情况，我来为您分析一下：

📊 **市场定位分析**
目前主流银行定期存款年化收益率在2.1%-3.5%之间，国有大行相对保守（2.1%-2.8%），股份制银行和城商行略高（2.8%-3.5%）。

💡 **评估标准**
- **优秀水平**：年化收益≥3.5%，流动性好，安全性高
- **良好水平**：年化收益2.8%-3.5%，平衡收益与安全
- **一般水平**：年化收益2.1%-2.8%，偏保守

🎯 **建议**
如果您的产品收益率低于3.0%，建议关注市场上的高收益产品，特别是开门红期间（通常12月-次年2月）会有更好的产品推出。同时要注意存款保险覆盖（单家银行不超过50万）。

需要我帮您对比一下当前产品吗？`,
      '等一等有没有开门红产品？': `是的！开门红产品确实值得等待：

📅 **开门红时间窗口**
通常银行会在每年12月至次年2月推出"开门红"产品，这是银行冲业绩的关键时期，往往会推出：
- 收益率更高的存款产品
- 新客专享奖励（现金红包、积分等）
- 限时限量的高收益产品

💰 **预期收益提升**
开门红期间，同等期限的产品收益率通常会比平时高出0.2%-0.5%，部分银行的新客奖励可达200-500元。

⏰ **等待建议**
- 如果资金不急用，建议等待半个月到一个月
- 关注12月中旬到1月底的产品发布
- 提前准备好资金，开门红产品通常额度有限

⚠️ **注意事项**
虽然开门红产品收益更高，但也要注意：
1. 确保产品是存款类（受存款保险保护）
2. 关注起存门槛和期限要求
3. 小银行产品单家不超过50万

需要我帮您设置产品提醒吗？`,
      '现在适合存短期更合适？': `这取决于您的资金使用计划：

📈 **短期存款（1-6个月）优势**
- 灵活性高，资金周转快
- 适合不确定资金使用时间的场景
- 可以随时关注更好的产品机会

📊 **当前市场建议**
根据当前利率环境：
- **1-3个月**：收益率约2.5%-3.0%，适合应急资金
- **3-6个月**：收益率约2.8%-3.2%，平衡收益与灵活
- **6-12个月**：收益率约3.0%-3.5%，收益更优

💡 **决策建议**
1. **资金用途明确**：如果确定1年内不用，建议选择6-12个月产品
2. **资金用途不确定**：选择3-6个月，保持灵活性
3. **等待开门红**：如果资金不急用，可以等半个月，开门红期间短期产品收益也会提升

🎯 **优化策略**
可以考虑"阶梯式"配置：
- 30%资金存1-3个月（应急）
- 40%资金存3-6个月（平衡）
- 30%资金存6-12个月（收益）

需要我根据您的具体情况推荐产品吗？`
    };
    return answers[question] || '这是一个很好的问题，让我为您详细分析一下...';
  };

  // 猜你想问浮框（在AI聊天框中显示）
  const renderGuessQuestions = () => {
    if (!showGuessQuestions || !aiChatOpen) return null;

    const questions = [
      '我现在的存款产品是什么水平？',
      '等一等有没有开门红产品？',
      '现在适合存短期更合适？'
    ];

    return (
      <div className="absolute inset-0 bg-white rounded-3xl z-50 flex flex-col">
        <div className="p-4 border-b flex items-center gap-3">
          <button
            onClick={() => setShowGuessQuestions(false)}
            className="p-1 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 flex-1">
            <Sparkles className="w-5 h-5 text-blue-600" />
            猜你想问
          </h3>
          <button
            onClick={() => setShowGuessQuestions(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-4 space-y-3">
          {questions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => {
                setAiChatMessages(prev => [
                  ...prev,
                  { role: 'user', content: q },
                  { role: 'bot', content: generateAnswer(q) }
                ]);
                setShowGuessQuestions(false);
              }}
              className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-blue-50 rounded-2xl text-sm font-bold text-slate-700 transition-colors border border-slate-100 hover:border-blue-200"
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    );
  };

  // 帮我选择浮框（在AI聊天框中显示）
  const renderHelpChoose = () => {
    if (!showHelpChoose || !aiChatOpen) return null;

    // 步骤1: 问资金规模
    if (helpChooseStep === 0) {
      return (
        <div className="absolute inset-0 bg-white rounded-3xl z-50 flex flex-col">
          <div className="p-4 border-b flex items-center gap-3">
            <button
              onClick={() => {
                setShowHelpChoose(false);
                setHelpChooseStep(0);
                setHelpChooseData({ amount: '', duration: '', totalAssets: '', acceptSmallBank: '' });
              }}
              className="p-1 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 flex-1">
              <Target className="w-5 h-5 text-blue-600" />
              帮我选择
            </h3>
            <button
              onClick={() => {
                setShowHelpChoose(false);
                setHelpChooseStep(0);
                setHelpChooseData({ amount: '', duration: '', totalAssets: '', acceptSmallBank: '' });
              }}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div className="mb-4">
              <p className="text-base font-bold text-slate-900 mb-2">这笔钱的规模是？</p>
              <p className="text-xs text-slate-500">了解资金规模有助于为您推荐最合适的产品</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['1-10万', '10-50万', '50-100万', '100万+'].map(opt => (
                <button
                  key={opt}
                  onClick={() => {
                    setHelpChooseData({ ...helpChooseData, amount: opt });
                    setHelpChooseStep(1);
                  }}
                  className="px-4 py-3 bg-slate-50 hover:bg-blue-50 rounded-2xl text-sm font-bold text-slate-700 transition-colors border border-slate-100 hover:border-blue-200"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 步骤2: 问期限
    if (helpChooseStep === 1) {
      return (
        <div className="absolute inset-0 bg-white rounded-3xl z-50 flex flex-col">
          <div className="p-4 border-b flex items-center gap-3">
            <button
              onClick={() => setHelpChooseStep(0)}
              className="p-1 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 flex-1">
              <Target className="w-5 h-5 text-blue-600" />
              帮我选择
            </h3>
            <button
              onClick={() => {
                setShowHelpChoose(false);
                setHelpChooseStep(0);
                setHelpChooseData({ amount: '', duration: '', totalAssets: '', acceptSmallBank: '' });
              }}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div className="mb-4">
              <p className="text-base font-bold text-slate-900 mb-2">期望的期限是？</p>
              <p className="text-xs text-slate-500">期限越长，通常收益率越高，但灵活性会降低</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['1-3个月', '3-6个月', '6-12个月', '1年以上'].map(opt => (
                <button
                  key={opt}
                  onClick={() => {
                    setHelpChooseData({ ...helpChooseData, duration: opt });
                    setHelpChooseStep(2);
                  }}
                  className="px-4 py-3 bg-slate-50 hover:bg-blue-50 rounded-2xl text-sm font-bold text-slate-700 transition-colors border border-slate-100 hover:border-blue-200"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 步骤3: 问家庭总资产规模
    if (helpChooseStep === 2) {
      return (
        <div className="absolute inset-0 bg-white rounded-3xl z-50 flex flex-col">
          <div className="p-4 border-b flex items-center gap-3">
            <button
              onClick={() => setHelpChooseStep(1)}
              className="p-1 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 flex-1">
              <Target className="w-5 h-5 text-blue-600" />
              帮我选择
            </h3>
            <button
              onClick={() => {
                setShowHelpChoose(false);
                setHelpChooseStep(0);
                setHelpChooseData({ amount: '', duration: '', totalAssets: '', acceptSmallBank: '' });
              }}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div className="mb-4">
              <p className="text-base font-bold text-slate-900 mb-2">家庭总资产规模是？</p>
              <p className="text-xs text-slate-500">了解资产规模有助于评估风险承受能力和配置建议</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['50万以下', '50-200万', '200-500万', '500万+'].map(opt => (
                <button
                  key={opt}
                  onClick={() => {
                    setHelpChooseData({ ...helpChooseData, totalAssets: opt });
                    setHelpChooseStep(3);
                  }}
                  className="px-4 py-3 bg-slate-50 hover:bg-blue-50 rounded-2xl text-sm font-bold text-slate-700 transition-colors border border-slate-100 hover:border-blue-200"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 步骤4: 问是否在意小银行
    if (helpChooseStep === 3) {
      return (
        <div className="absolute inset-0 bg-white rounded-3xl z-50 flex flex-col">
          <div className="p-4 border-b flex items-center gap-3">
            <button
              onClick={() => setHelpChooseStep(2)}
              className="p-1 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 flex-1">
              <Target className="w-5 h-5 text-blue-600" />
              帮我选择
            </h3>
            <button
              onClick={() => {
                setShowHelpChoose(false);
                setHelpChooseStep(0);
                setHelpChooseData({ amount: '', duration: '', totalAssets: '', acceptSmallBank: '' });
              }}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div className="mb-4">
              <p className="text-base font-bold text-slate-900 mb-2">在不在意小银行的产品？</p>
              <p className="text-xs text-slate-500 mb-3">小银行产品通常收益更高，但需注意存款保险覆盖（单家银行不超过50万）</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['不在意', '在意'].map(opt => (
                <button
                  key={opt}
                  onClick={() => {
                    const finalData = { ...helpChooseData, acceptSmallBank: opt };
                    setHelpChooseData(finalData);
                    
                    // 生成推荐结果
                    const results = generateRecommendations(finalData);
                    setHelpChooseResults(results);
                    setHelpChooseStep(4);
                  }}
                  className="px-4 py-3 bg-slate-50 hover:bg-blue-50 rounded-2xl text-sm font-bold text-slate-700 transition-colors border border-slate-100 hover:border-blue-200"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 步骤5: 显示推荐结果
    if (helpChooseStep === 4 && helpChooseResults) {
      const tabs = ['收益之选', '灵活之选'];
      const currentProducts = helpChooseResults[activeResultTab] || [];

      return (
        <div className="absolute inset-0 bg-white rounded-3xl z-50 flex flex-col">
          <div className="p-4 border-b flex items-center gap-3">
            <button
              onClick={() => {
                setShowHelpChoose(false);
                setHelpChooseStep(0);
                setHelpChooseData({ amount: '', duration: '', totalAssets: '', acceptSmallBank: '' });
                setHelpChooseResults(null);
              }}
              className="p-1 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 flex-1">
              <Target className="w-5 h-5 text-blue-600" />
              推荐结果
            </h3>
            <button
              onClick={() => {
                setShowHelpChoose(false);
                setHelpChooseStep(0);
                setHelpChooseData({ amount: '', duration: '', totalAssets: '', acceptSmallBank: '' });
                setHelpChooseResults(null);
              }}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b px-4">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveResultTab(tab)}
                className={`px-4 py-3 font-bold text-sm relative ${
                  activeResultTab === tab
                    ? 'text-blue-600'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab}
                {activeResultTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* 产品列表 */}
          <div className="flex-1 overflow-auto p-4">
            {currentProducts.length > 0 ? (
              <div className="space-y-4">
                {currentProducts.map((product, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-base font-black text-slate-900">{product.company}</h4>
                          {product.tags && product.tags.includes('新客专享') && (
                            <span className="px-2 py-0.5 bg-rose-100 text-rose-600 rounded text-[10px] font-bold">新客专享</span>
                          )}
                        </div>
                        <div className="flex items-baseline gap-2">
                          <p className="text-2xl font-black text-rose-600">{product.apy}</p>
                          <span className="text-xs text-slate-500">年化收益率</span>
                        </div>
                        {product.bonus !== '¥0' && (
                          <p className="text-xs text-emerald-600 font-bold mt-1">新客奖励 {product.bonus}</p>
                        )}
                      </div>
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-xs font-black shadow-lg ${
                        product.id === 1 ? 'bg-blue-600' : 
                        product.id === 2 ? 'bg-red-500' : 
                        'bg-purple-500'
                      }`}>
                        {product.logo}
                      </div>
                    </div>
                    <div className="space-y-2 mt-3 pt-3 border-t border-slate-200">
                      <p className="text-xs font-bold text-slate-600 mb-2">核心优势：</p>
                      <div className="flex flex-wrap gap-2">
                        {product.pros.map((pro, pIdx) => (
                          <span
                            key={pIdx}
                            className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold"
                          >
                            {pro}
                          </span>
                        ))}
                      </div>
                      <div className="mt-2 text-xs text-slate-500">
                        <p>• {product.liquidityDesc}</p>
                        <p>• 起存门槛：{product.threshold}</p>
                        {product.riskText && <p>• 风险等级：{product.riskText}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400">
                <p className="text-sm font-bold mb-2">暂无推荐产品</p>
                <p className="text-xs">请尝试调整筛选条件</p>
              </div>
            )}
          </div>

          {/* TIPS */}
          <div className="p-4 bg-amber-50 border-t border-amber-200">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-amber-800">
                <p className="font-black mb-1">温馨提示：</p>
                <p className="leading-relaxed">
                  最好在小银行的不要超过50万，确保存款保险可覆盖；等待半个月，如果不着急，可以等半个月后，预计开门红期间收益更好。
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  // 科学选基浮窗（在AI聊天框中显示）
  const renderFundSelection = () => {
    if (!showFundSelection || !aiChatOpen) return null;

    // 步骤1: 选择策略
    if (fundSelectionStep === 0) {
      return (
        <div className="absolute inset-0 bg-white rounded-3xl z-50 flex flex-col">
          <div className="p-4 border-b flex items-center gap-3">
            <button
              onClick={() => {
                setShowFundSelection(false);
                setFundSelectionStep(0);
                setSelectedFundCategory('');
                setSelectedFundForAnalysis(null);
              }}
              className="p-1 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 flex-1">
              <Activity className="w-5 h-5 text-green-600" />
              科学选基
            </h3>
            <button
              onClick={() => {
                setShowFundSelection(false);
                setFundSelectionStep(0);
                setSelectedFundCategory('');
                setSelectedFundForAnalysis(null);
              }}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div className="mb-4">
              <p className="text-base font-bold text-slate-900 mb-2">选择您的选基策略</p>
              <p className="text-xs text-slate-500">根据之前的浏览和问题，感觉你是个新手，推荐以下策略</p>
            </div>
            <div className="space-y-3">
              {['跟着FOF走', '稳健盈利', '购买热点'].map(opt => (
                <button
                  key={opt}
                  onClick={() => {
                    setSelectedFundCategory(opt);
                    setFundSelectionStep(1);
                  }}
                  className="w-full px-4 py-4 bg-gradient-to-r from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 rounded-2xl text-sm font-bold text-slate-700 transition-all border-2 border-green-200 hover:border-green-400 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center text-white">
                      {opt === '跟着FOF走' && <TrendingUp className="w-5 h-5" />}
                      {opt === '稳健盈利' && <ShieldCheck className="w-5 h-5" />}
                      {opt === '购买热点' && <Rocket className="w-5 h-5" />}
                    </div>
                    <span>{opt}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 步骤2: 显示基金排名
    if (fundSelectionStep === 1) {
      let fundsList = [];
      let title = '';
      let description = '';
      let buttonText = '';

      if (selectedFundCategory === '跟着FOF走') {
        // 模拟机构资金流入数据，按机构资金流入量排序
        fundsList = ALL_FUNDS.map(fund => ({
          ...fund,
          institutionInflow: Math.floor(Math.random() * 5000) + 1000,
          underlyingAssets: ['机器人板块', '人工智能', '新能源', '半导体', '医药生物'][Math.floor(Math.random() * 5)],
          drawdown: (Math.random() * 15 + 5).toFixed(1),
          priceLevel: ['低位', '中位', '高位'][Math.floor(Math.random() * 3)]
        })).sort((a, b) => b.institutionInflow - a.institutionInflow).slice(0, 5);
        title = '机构资金流入排名';
        description = '机构资金大量流入的基金，通常代表专业机构看好';
        buttonText = '解读为什么机构看好它';
      } else if (selectedFundCategory === '稳健盈利') {
        // 稳健盈利：按连续盈利年数、盈利概率、稳定性排序
        fundsList = ALL_FUNDS.map(fund => ({
          ...fund,
          stabilityScore: (fund.continuousRise || 0) * 10 + (fund.profitProbability || 0) + (fund.dimensions?.stability || 0),
          underlyingAssets: ['消费板块', '金融板块', '医药板块', '公用事业', '债券'][Math.floor(Math.random() * 5)],
          drawdown: (Math.random() * 10 + 3).toFixed(1),
          priceLevel: ['低位', '中位'][Math.floor(Math.random() * 2)]
        })).sort((a, b) => b.stabilityScore - a.stabilityScore).slice(0, 5);
        title = '稳健盈利基金推荐';
        description = '连续盈利、盈利概率高、波动小的稳健型基金';
        buttonText = '解读为什么适合稳健投资';
      } else if (selectedFundCategory === '购买热点') {
        // 购买热点：按近期涨幅、关注度排序
        fundsList = ALL_FUNDS.map(fund => ({
          ...fund,
          hotScore: fund.oneYearReturn + Math.random() * 10,
          underlyingAssets: ['人工智能', '新能源', '半导体', '医药创新', '消费升级'][Math.floor(Math.random() * 5)],
          drawdown: (Math.random() * 20 + 8).toFixed(1),
          priceLevel: ['中位', '高位'][Math.floor(Math.random() * 2)],
          hotReason: ['政策利好', '行业爆发', '业绩超预期', '资金追捧'][Math.floor(Math.random() * 4)]
        })).sort((a, b) => b.hotScore - a.hotScore).slice(0, 5);
        title = '当前热点基金';
        description = '近期涨幅大、关注度高、资金追捧的热门基金';
        buttonText = '解读为什么成为热点';
      }

      if (fundsList.length === 0) return null;

      return (
        <div className="absolute inset-0 bg-white rounded-3xl z-50 flex flex-col">
          <div className="p-4 border-b flex items-center gap-3">
            <button
              onClick={() => setFundSelectionStep(0)}
              className="p-1 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 flex-1">
              {selectedFundCategory === '跟着FOF走' && <TrendingUp className="w-5 h-5 text-green-600" />}
              {selectedFundCategory === '稳健盈利' && <ShieldCheck className="w-5 h-5 text-blue-600" />}
              {selectedFundCategory === '购买热点' && <Rocket className="w-5 h-5 text-orange-600" />}
              {title}
            </h3>
            <button
              onClick={() => {
                setShowFundSelection(false);
                setFundSelectionStep(0);
                setSelectedFundCategory('');
                setSelectedFundForAnalysis(null);
              }}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div className="mb-4">
              <p className="text-sm text-slate-600 mb-2">{description}</p>
            </div>
            <div className="space-y-3">
              {fundsList.map((fund, idx) => (
                <div
                  key={fund.id}
                  className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-4 border border-slate-200 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`w-6 h-6 rounded-full text-white text-xs font-black flex items-center justify-center ${
                          selectedFundCategory === '跟着FOF走' ? 'bg-green-600' :
                          selectedFundCategory === '稳健盈利' ? 'bg-blue-600' :
                          'bg-orange-600'
                        }`}>
                          {idx + 1}
                        </span>
                        <h4 className="text-sm font-black text-slate-900">{fund.name}</h4>
                      </div>
                      <p className="text-xs text-slate-500 mb-2">{fund.company}</p>
                      <div className="flex items-center gap-4 text-xs flex-wrap">
                        <span className="text-rose-600 font-bold">近1年 +{fund.oneYearReturn.toFixed(2)}%</span>
                        {selectedFundCategory === '跟着FOF走' && (
                          <span className="text-green-600 font-bold">机构流入 {fund.institutionInflow}万元</span>
                        )}
                        {selectedFundCategory === '稳健盈利' && (
                          <>
                            {fund.continuousRise && (
                              <span className="text-blue-600 font-bold">连续{fund.continuousRise}年上涨</span>
                            )}
                            {fund.profitProbability && (
                              <span className="text-blue-600 font-bold">盈利概率{fund.profitProbability}%</span>
                            )}
                          </>
                        )}
                        {selectedFundCategory === '购买热点' && (
                          <span className="text-orange-600 font-bold">{fund.hotReason}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedFundForAnalysis(fund);
                      setFundSelectionStep(2);
                    }}
                    className={`w-full px-4 py-2 text-white rounded-xl text-xs font-bold transition-colors ${
                      selectedFundCategory === '跟着FOF走' ? 'bg-green-600 hover:bg-green-700' :
                      selectedFundCategory === '稳健盈利' ? 'bg-blue-600 hover:bg-blue-700' :
                      'bg-orange-600 hover:bg-orange-700'
                    }`}
                  >
                    {buttonText}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 步骤3: 解读和购买TIPS
    if (fundSelectionStep === 2 && selectedFundForAnalysis) {
      const fund = selectedFundForAnalysis;
      const avoidFunds = ALL_FUNDS.filter(f => 
        f.id !== fund.id && 
        (f.name.includes('机器人') || f.name.includes('人工智能') || f.name.includes('新能源') || 
         f.name.includes(fund.underlyingAssets?.replace('板块', '') || ''))
      ).slice(0, 2).map(f => f.name);

      // 根据不同的选基策略生成不同的解读标题和内容
      let analysisTitle = '';
      let analysisReasons = [];
      let tipsColor = 'green';

      if (selectedFundCategory === '跟着FOF走') {
        analysisTitle = '为什么机构看好它？';
        analysisReasons = [
          { label: '底层资产', value: `${fund.underlyingAssets || '机器人板块'}，符合未来发展趋势` },
          { label: '回撤率低', value: `最大回撤仅${fund.drawdown || '8.5'}%，风险控制优秀` },
          { label: '价格位置', value: `当前价格处于${fund.priceLevel || '低位'}，具备上涨空间` },
          { label: '机构认可', value: `机构资金流入${fund.institutionInflow || 0}万元，显示专业机构看好` }
        ];
        tipsColor = 'green';
      } else if (selectedFundCategory === '稳健盈利') {
        analysisTitle = '为什么适合稳健投资？';
        analysisReasons = [
          { label: '底层资产', value: `${fund.underlyingAssets || '消费板块'}，行业稳定，抗风险能力强` },
          { label: '回撤率低', value: `最大回撤仅${fund.drawdown || '6.2'}%，波动控制优秀` },
          { label: '盈利稳定', value: `${fund.continuousRise ? `连续${fund.continuousRise}年上涨，` : ''}盈利概率${fund.profitProbability || 90}%，历史表现稳定` },
          { label: '价格位置', value: `当前价格处于${fund.priceLevel || '低位'}，安全边际较高` }
        ];
        tipsColor = 'blue';
      } else if (selectedFundCategory === '购买热点') {
        analysisTitle = '为什么成为热点？';
        analysisReasons = [
          { label: '底层资产', value: `${fund.underlyingAssets || '人工智能'}，处于行业风口` },
          { label: '热点原因', value: `${fund.hotReason || '政策利好'}，市场关注度高` },
          { label: '业绩表现', value: `近1年涨幅${fund.oneYearReturn.toFixed(2)}%，业绩超预期` },
          { label: '资金追捧', value: `资金大量流入，市场情绪高涨` }
        ];
        tipsColor = 'orange';
      }

      return (
        <div className="absolute inset-0 bg-white rounded-3xl z-50 flex flex-col">
          <div className="p-4 border-b flex items-center gap-3">
            <button
              onClick={() => setFundSelectionStep(1)}
              className="p-1 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2 flex-1">
              {selectedFundCategory === '跟着FOF走' && <Info className="w-5 h-5 text-green-600" />}
              {selectedFundCategory === '稳健盈利' && <Info className="w-5 h-5 text-blue-600" />}
              {selectedFundCategory === '购买热点' && <Info className="w-5 h-5 text-orange-600" />}
              {selectedFundCategory === '跟着FOF走' ? '机构看好解读' :
               selectedFundCategory === '稳健盈利' ? '稳健投资解读' :
               '热点基金解读'}
            </h3>
            <button
              onClick={() => {
                setShowFundSelection(false);
                setFundSelectionStep(0);
                setSelectedFundCategory('');
                setSelectedFundForAnalysis(null);
              }}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div className="mb-4">
              <h4 className="text-base font-black text-slate-900 mb-2">{fund.name}</h4>
              <p className="text-xs text-slate-500">{fund.company}</p>
            </div>

            {/* 解读内容 */}
            <div className={`bg-gradient-to-br rounded-2xl p-4 mb-4 border ${
              selectedFundCategory === '跟着FOF走' ? 'from-green-50 to-emerald-50 border-green-200' :
              selectedFundCategory === '稳健盈利' ? 'from-blue-50 to-cyan-50 border-blue-200' :
              'from-orange-50 to-amber-50 border-orange-200'
            }`}>
              <h5 className="text-sm font-black text-slate-900 mb-3 flex items-center gap-2">
                {selectedFundCategory === '跟着FOF走' && <Sparkles className="w-4 h-4 text-green-600" />}
                {selectedFundCategory === '稳健盈利' && <Sparkles className="w-4 h-4 text-blue-600" />}
                {selectedFundCategory === '购买热点' && <Sparkles className="w-4 h-4 text-orange-600" />}
                {analysisTitle}
              </h5>
              <div className="space-y-2 text-xs text-slate-700">
                {analysisReasons.map((reason, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <span className={`font-bold ${
                      selectedFundCategory === '跟着FOF走' ? 'text-green-600' :
                      selectedFundCategory === '稳健盈利' ? 'text-blue-600' :
                      'text-orange-600'
                    }`}>•</span>
                    <span><strong>{reason.label}：</strong>{reason.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 购买TIPS */}
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
              <h5 className="text-sm font-black text-amber-900 mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                购买TIPS
              </h5>
              <div className="space-y-2 text-xs text-amber-800">
                <div className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>渠道选择：</strong>在支付宝、天天基金等第三方平台购买最便宜，通常申购费率0.1%-0.15%，比银行渠道便宜50%以上</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>份额选择：</strong>建议购买C类份额，持有7天以上免赎回费，更适合短期持有和灵活调整</span>
                </div>
                {avoidFunds.length > 0 && (
                  <div className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold">•</span>
                    <span><strong>避免集中：</strong>买了这个就不要买{avoidFunds.join('、')}，避免过于集中在同一板块，分散风险</span>
                  </div>
                )}
                <div className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>分批买入：</strong>建议分2-3次买入，降低择时风险，每次间隔1-2周</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  // 生成推荐结果的函数
  const generateRecommendations = (data) => {
    let filtered = [...ALL_PRODUCTS];
    
    // 根据是否在意小银行进行筛选
    if (data.acceptSmallBank === '在意') {
      filtered = filtered.filter(p => 
        p.tags.includes('国有大行') || p.tags.includes('股份制银行')
      );
    } else {
      // 不在意小银行，但要确保不超过50万
      filtered = filtered.filter(p => {
        const thresholdStr = p.threshold;
        let thresholdNum = parseFloat(thresholdStr.replace(/[^0-9.]/g, ''));
        // 如果包含"万元"，需要乘以10000；如果包含"元"但不包含"万"，保持原值
        if (thresholdStr.includes('万元')) {
          thresholdNum = thresholdNum * 10000;
        }
        // 转换为万元单位进行比较
        const thresholdInWan = thresholdNum / 10000;
        return thresholdInWan <= 50 || p.tags.includes('国有大行') || p.tags.includes('股份制银行');
      });
    }

    // 收益之选：按收益率排序
    const yieldProducts = [...filtered]
      .sort((a, b) => b.apyNum - a.apyNum)
      .slice(0, 3)
      .map(p => ({
        ...p,
        pros: ['真实利率高', '通知阶梯计息', '可流转']
      }));

    // 灵活之选：按流动性排序
    const flexibleProducts = [...filtered]
      .filter(p => p.liquidityDesc === '实时到账' || p.liquidityDesc === '次日到账')
      .sort((a, b) => {
        const liquidityScore = (p) => p.liquidityDesc === '实时到账' ? 100 : 80;
        return liquidityScore(b) - liquidityScore(a);
      })
      .slice(0, 3)
      .map(p => ({
        ...p,
        pros: ['真实利率高', '通知阶梯计息', '可流转']
      }));

    return {
      '收益之选': yieldProducts,
      '灵活之选': flexibleProducts
    };
  };

  return (
    <div className="max-w-4xl mx-auto h-screen shadow-2xl overflow-hidden border-x border-slate-100 bg-white font-sans antialiased text-slate-900 relative">
      {currentPage === 'mainHome' && renderMainHome()}
      {currentPage === 'home' && renderHome()}
      {currentPage === 'survey' && renderSurvey()}
      {currentPage === 'detail' && renderDetail()}
      {currentPage === 'report' && renderReport()}
      {currentPage === 'aiCompare' && renderAICompare()}
      {currentPage === 'fundList' && renderFundList()}
      
      {/* AI聊天框 */}
      {renderAIChatBox()}
    </div>
  );
};

export default App;