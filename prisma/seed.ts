import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.source.deleteMany();
  await prisma.paperSource.deleteMany();
  await prisma.check.deleteMany();
  await prisma.paper.deleteMany();

  const checks = [
    {
      title: '网传"某品牌饮料含有害物质"系谣言', slug: 'beverage-harmful-substance-rumor',
      claim: '某品牌饮料含有害物质，长期饮用会导致健康问题', verdict: 'FALSE', category: '食品安全',
      summary: '经核查，该说法缺乏科学依据。相关检测报告显示产品符合国家安全标准。',
      background: '近期，社交媒体上流传一则消息称某品牌饮料含有害物质，长期饮用会导致健康问题。', process: '我们的核查团队对此进行了全面调查：\n\n1. 查阅了官方检测报告\n2. 咨询了食品安全专家\n3. 核实了相关法规标准', conclusion: '经核查，该说法缺乏科学依据。产品符合国家食品安全标准。', expertOpinion: '食品添加剂在规定范围内使用是安全的。', expertTitle: '张教授，食品安全专家', author: '李明', reviewer: '王华', status: 'PUBLISHED', publishedAt: new Date('2026-06-08'),
      sources: [{ title: '国家食品安全风险评估中心检测报告', url: 'https://www.cfsa.gov.cn' }, { title: 'GB 2760-2014 食品安全国家标准', url: 'https://www.nhc.gov.cn' }],
    },
    {
      title: '"5G基站传播病毒"的说法存在误导', slug: '5g-base-station-virus-misleading',
      claim: '5G基站会传播病毒，导致周围居民感染', verdict: 'MISLEADING', category: '科技',
      summary: '5G技术本身不会传播病毒。该说法将无线电波与生物病毒混为一谈。',
      background: '随着5G网络的推广，部分社交媒体上出现了"5G基站会传播病毒"的说法。', process: '我们对此进行了科学分析：\n\n1. 查阅了WHO官方说明\n2. 咨询了通信工程专家', conclusion: '5G技术本身不会传播病毒。5G信号属于无线电波，与生物病毒完全不同。', expertOpinion: '无线电波与生物病毒是完全不同的概念。', expertTitle: '刘教授，通信工程专家', author: '陈思', reviewer: '赵明', status: 'PUBLISHED', publishedAt: new Date('2026-06-07'),
      sources: [{ title: '世界卫生组织5G技术说明', url: 'https://www.who.int' }],
    },
    {
      title: '某学术论文数据不当处理问题核查', slug: 'academic-data-misconduct-investigation',
      claim: '某知名学者论文中存在数据篡改行为', verdict: 'TRUE', category: '学术',
      summary: '经调查委员会核实，该论文确实存在数据不当处理行为。',
      background: '有读者指出某知名学者发表的论文中存在数据篡改嫌疑。', process: '我们进行了独立调查：\n\n1. 获取了原始数据\n2. 使用分析工具验证', conclusion: '经核实，该论文确实存在数据不当处理行为。期刊已撤稿。', expertOpinion: '学术诚信是科学研究的基础。', expertTitle: '孙教授，统计学专家', author: '赵明', reviewer: '孙华', status: 'PUBLISHED', publishedAt: new Date('2026-06-06'),
      sources: [{ title: '期刊撤稿声明', url: '#' }],
    },
    {
      title: '关于"某地即将地震"的网络信息', slug: 'earthquake-rumor-unverified',
      claim: '某地将发生强烈地震，请居民做好准备', verdict: 'UNVERIFIED', category: '灾害',
      summary: '地震预测目前尚无可靠方法，请以官方地震部门发布的信息为准。',
      background: '近日，网络上流传某地将发生强烈地震的消息。', process: '我们查阅了中国地震台网的官方数据，咨询了地震专家。', conclusion: '目前地震预测尚无可靠方法，请以官方信息为准。', expertOpinion: '地震预测是一个世界性科学难题。', expertTitle: '王研究员，地震学专家', author: '周明', reviewer: '李华', status: 'PUBLISHED', publishedAt: new Date('2026-06-05'),
      sources: [{ title: '中国地震台网', url: 'https://www.ceic.ac.cn' }],
    },
    {
      title: '"空腹食用水果有害健康"说法核查', slug: 'empty-stomach-fruit-health-check',
      claim: '空腹吃水果会产生有害物质，影响健康', verdict: 'FALSE', category: '医疗健康',
      summary: '水果中的果酸不会在胃中产生有害物质，空腹食用水果是安全的。',
      background: '网络上流传一种说法，称空腹吃水果会产生有害物质。', process: '我们咨询了营养学专家，查阅了相关医学文献。', conclusion: '空腹食用水果是安全的。水果中的果酸不会在胃中产生有害物质。', expertOpinion: '空腹吃水果是一种健康的饮食习惯。', expertTitle: '李教授，营养学专家', author: '王芳', reviewer: '张明', status: 'PUBLISHED', publishedAt: new Date('2026-06-04'),
      sources: [{ title: '中国营养学会膳食指南', url: 'https://www.cnsoc.org' }],
    },
    {
      title: '某网络平台传播不实投资信息', slug: 'investment-misinformation-check',
      claim: '某平台承诺保本高收益，吸引投资者参与', verdict: 'MISLEADING', category: '社会',
      summary: '该平台确实存在夸大收益承诺的行为，但尚未确认是否存在欺诈。',
      background: '有投资者反映，某网络平台以"保本高收益"为噱头吸引投资者。', process: '我们查阅了平台公开信息，咨询了金融监管专家。', conclusion: '该平台确实存在夸大收益承诺的行为，建议投资者谨慎对待。', expertOpinion: '任何承诺"保本高收益"的投资都存在风险。', expertTitle: '陈教授，金融学专家', author: '刘强', reviewer: '王明', status: 'PUBLISHED', publishedAt: new Date('2026-06-03'),
      sources: [{ title: '中国证监会投资者保护局', url: 'http://www.csrc.gov.cn' }],
    },
  ];

  for (const check of checks) {
    const { sources, ...data } = check;
    await prisma.check.create({ data: { ...data, sources: { create: sources } } });
  }

  const papers = [
    {
      title: '某高校学术论文图像重复使用问题调查', slug: 'paper-image-duplicate-investigation',
      authors: '张三, 李四, 王五', journal: '《Cell》子刊', year: '2025', verdict: 'TRUE',
      summary: '经调查，该论文确实存在图像不当使用行为，已被期刊撤稿。',
      content: '<h2>事件背景</h2><p>有读者指出某论文中的图像存在重复使用问题。</p><h2>调查发现</h2><p>经核实，该论文中确实存在图像重复使用问题。</p><h2>处理结果</h2><p>期刊编辑部已对该论文进行了撤稿处理。</p>',
      author: '赵明', reviewer: '孙华', status: 'PUBLISHED', publishedAt: new Date('2026-06-05'),
      sources: [{ title: 'PubPeer 讨论页面', url: 'https://pubpeer.com' }],
    },
    {
      title: '某团队综述论文引用操纵核查', slug: 'citation-manipulation-review',
      authors: '赵六, 钱七', journal: '《Nature Reviews》', year: '2024', verdict: 'MISLEADING',
      summary: '该论文存在部分引用不当行为，但核心结论未受影响。',
      content: '<h2>事件背景</h2><p>有学者指出某综述论文存在引用操纵嫌疑。</p><h2>调查发现</h2><p>经核查，该论文确实存在部分引用不当行为。</p>',
      author: '孙明', reviewer: '李华', status: 'PUBLISHED', publishedAt: new Date('2026-05-28'),
      sources: [{ title: '期刊编辑部声明', url: '#' }],
    },
    {
      title: '关于某学位论文抄袭指控的调查', slug: 'plagiarism-accusation-investigation',
      authors: '孙八, 周九', journal: '博士学位论文', year: '2025', verdict: 'FALSE',
      summary: '经比对，两篇论文的研究方法和结论存在本质差异，抄袭指控不成立。',
      content: '<h2>事件背景</h2><p>有举报称某学位论文存在抄袭行为。</p><h2>结论</h2><p>抄袭指控不成立。</p>',
      author: '周明', reviewer: '吴华', status: 'PUBLISHED', publishedAt: new Date('2026-05-20'),
      sources: [{ title: '学位论文查重报告', url: '#' }],
    },
  ];

  for (const paper of papers) {
    const { sources, ...data } = paper;
    await prisma.paper.create({ data: { ...data, sources: { create: sources } } });
  }

  console.log('✅ 种子数据已创建');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());