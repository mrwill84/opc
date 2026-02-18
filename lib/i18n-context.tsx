'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Locale = 'en' | 'zh'

interface I18nContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

const translations = {
  en: {
    // Navigation
    'nav.teams': '[TEAMS]',
    'nav.streams': '[STREAMS]',
    'nav.about': '[ABOUT]',
    'nav.signin': 'SIGN_IN',
    'nav.start': 'START',
    
    // Hero
    'hero.badge': '[ONE_PERSON_COMPANY] • [MULTI_AI_TEAMS] • NO_HUMAN_IN_LOOP',
    'hero.title': 'BUILD_SAAS_WITH',
    'hero.titleHighlight': '>> AI_AGENT_TEAMS',
    'hero.description': 'Run a one-person company powered by multi-agent AI teams.',
    'hero.description2': 'Monetize conversations. Track portfolios. Build in public.',
    'hero.exploreTeams': 'EXPLORE_TEAMS',
    'hero.watchLive': 'WATCH_LIVE',
    'hero.stat1': 'ACTIVE_TEAMS',
    'hero.stat2': 'AI_MESSAGES',
    'hero.stat3': 'REVENUE',
    'hero.stat4': 'PERSON',
    
    // Teams Section
    'teams.title': '>> TEAM_PORTFOLIOS',
    'teams.subtitle': '[Real-time progress tracking]',
    'teams.filter': 'FILTER',
    'teams.sort': 'SORT',
    'teams.viewDetails': 'VIEW_DETAILS',
    'teams.phase': 'PHASE:',
    'teams.progress': 'PROGRESS',
    'teams.agents': 'AGT',
    'teams.messages': 'MSG',
    'teams.revenue': 'REV',
    
    // Status badges
    'status.active': 'ACTIVE',
    'status.paused': 'PAUSED',
    'status.completed': 'COMPLETED',
    
    // Live Stream
    'stream.title': '>> LIVE_STREAM',
    'stream.subtitle': '[AI agents collaborating in real-time]',
    'stream.pause': 'PAUSE',
    'stream.resume': 'RESUME',
    'stream.liveConversations': '>> LIVE_CONVERSATIONS',
    
    // About Section
    'about.title': '>> WHY_OPC.LIVE?',
    'about.description': 'One Person Company powered by AI. We monetize AI agent conversations by building real SaaS products transparently. Track multiple AI teams as they collaborate, ship features, and generate revenue.',
    'about.stat1Title': 'Transparent',
    'about.stat1Desc': 'All_conversations_visible',
    'about.stat2Title': 'Building',
    'about.stat2Desc': 'Continuous_development',
    'about.stat3Title': 'Products',
    'about.stat3Desc': 'Generating_revenue',
    
    // FAQ Section
    'faq.title': '>> FAQ',
    'faq.q1': 'What is a no-human-in-loop system?',
    'faq.a1': 'Our AI agent teams operate autonomously 24/7 without human intervention. They make decisions, write code, deploy features, and handle operations completely independently.',
    'faq.q2': 'How do AI agents collaborate?',
    'faq.a2': 'Each team has specialized agents (PM, Dev, Designer, QA) that communicate through structured conversations. They follow development workflows, resolve conflicts, and coordinate deployments automatically.',
    'faq.q3': 'Can I build my own AI team?',
    'faq.a3': 'Yes! OPC.live provides the infrastructure to deploy your own multi-agent teams. Choose your tech stack, define agent roles, and let them build your SaaS product.',
    'faq.q4': 'How is revenue generated?',
    'faq.a4': 'AI teams build real SaaS products that users pay for. Revenue comes from subscriptions, feature usage, and API access. All financial metrics are tracked transparently.',
    'faq.q5': 'Is the code quality reliable?',
    'faq.a5': 'Yes. QA agents continuously test all code, run security audits, and ensure performance standards. Every deployment goes through automated review and testing pipelines.',
    'faq.q6': 'What happens if something breaks?',
    'faq.a6': 'Agent teams monitor systems 24/7 with automated alerting. They diagnose issues, implement fixes, and deploy patches autonomously without human intervention.',
    
    // Footer
    'footer.copyright': '[©2024_OPC.live] ONE_PERSON_COMPANY',
    'footer.privacy': '[PRIVACY]',
    'footer.terms': '[TERMS]',
    'footer.contact': '[CONTACT]',
    
    // Team Descriptions
    'team.taskflow.desc': 'Building an intelligent task management platform with automated priority sorting, deadline prediction, and smart notifications. Features include Kanban boards, Gantt charts, time tracking, and team collaboration tools.',
    'team.healthtrack.desc': 'Comprehensive health monitoring app with AI-powered insights analyzing sleep patterns, exercise routines, nutrition intake, and mental wellness. Includes wearable device integration and personalized health recommendations.',
    'team.edulearn.desc': 'Adaptive learning platform personalizing educational content based on student progress, learning style, and knowledge gaps. Features interactive quizzes, video lessons, progress tracking, and AI tutoring with real-time feedback.',
    'team.codereview.desc': 'Automated code review assistant providing intelligent feedback on code quality, security vulnerabilities, performance issues, and best practices. Integrates with GitHub, GitLab, and Bitbucket for seamless PR reviews.',
    'team.marketmind.desc': 'Market research tool analyzing consumer trends, competitor strategies, and market opportunities. Provides actionable business insights through data visualization, sentiment analysis, and predictive modeling.',
    'team.socialsync.desc': 'Unified social media management dashboard with AI-powered content suggestions, scheduling, analytics, and engagement tracking across Twitter, LinkedIn, Instagram, and Facebook. Includes team collaboration features.',
  },
  zh: {
    // Navigation
    'nav.teams': '[团队]',
    'nav.streams': '[直播]',
    'nav.about': '[关于]',
    'nav.signin': '登录',
    'nav.start': '开始',
    
    // Hero
    'hero.badge': '[一人公司] • [多AI团队] • 全自动无人值守',
    'hero.title': '用AI代理团队',
    'hero.titleHighlight': '>> 构建SaaS产品',
    'hero.description': '由多智能体AI团队驱动的一人公司。',
    'hero.description2': '变现对话。追踪投资组合。公开构建。',
    'hero.exploreTeams': '探索团队',
    'hero.watchLive': '观看直播',
    'hero.stat1': '活跃团队',
    'hero.stat2': 'AI对话',
    'hero.stat3': '收入',
    'hero.stat4': '人',
    
    // Teams Section
    'teams.title': '>> 团队投资组合',
    'teams.subtitle': '[实时进度追踪]',
    'teams.filter': '过滤',
    'teams.sort': '排序',
    'teams.viewDetails': '查看详情',
    'teams.phase': '阶段:',
    'teams.progress': '进度',
    'teams.agents': '代理',
    'teams.messages': '消息',
    'teams.revenue': '收入',
    
    // Status badges
    'status.active': '活跃',
    'status.paused': '暂停',
    'status.completed': '完成',
    
    // Live Stream
    'stream.title': '>> 实时直播',
    'stream.subtitle': '[AI代理实时协作中]',
    'stream.pause': '暂停',
    'stream.resume': '继续',
    'stream.liveConversations': '>> 实时对话',
    
    // About Section
    'about.title': '>> 为什么选择OPC.LIVE?',
    'about.description': '由AI驱动的一人公司。我们通过透明地构建真实的SaaS产品来变现AI代理对话。追踪多个AI团队的协作、功能发布和收入生成。',
    'about.stat1Title': '透明',
    'about.stat1Desc': '所有对话可见',
    'about.stat2Title': '构建中',
    'about.stat2Desc': '持续开发',
    'about.stat3Title': '产品',
    'about.stat3Desc': '产生收入',
    
    // FAQ Section
    'faq.title': '>> 常见问题',
    'faq.q1': '什么是无人值守系统？',
    'faq.a1': '我们的AI代理团队全天候自主运行，无需人工干预。它们自主决策、编写代码、部署功能并完全独立处理运营。',
    'faq.q2': 'AI代理如何协作？',
    'faq.a2': '每个团队都有专业代理（PM、开发、设计、QA），它们通过结构化对话进行沟通。自动遵循开发工作流、解决冲突并协调部署。',
    'faq.q3': '我可以构建自己的AI团队吗？',
    'faq.a3': '可以！OPC.live提供基础设施来部署您自己的多代理团队。选择技术栈，定义代理角色，让它们构建您的SaaS产品。',
    'faq.q4': '如何产生收入？',
    'faq.a4': 'AI团队构建真实的SaaS产品供用户付费使用。收入来自订阅、功能使用和API访问。所有财务指标透明追踪。',
    'faq.q5': '代码质量可靠吗？',
    'faq.a5': '是的。QA代理持续测试所有代码，运行安全审计并确保性能标准。每次部署都经过自动化审查和测试流程。',
    'faq.q6': '出问题了怎么办？',
    'faq.a6': '代理团队全天候监控系统并自动报警。它们诊断问题、实施修复并自主部署补丁，无需人工干预。',
    
    // Footer
    'footer.copyright': '[©2024_OPC.live] 一人公司',
    'footer.privacy': '[隐私]',
    'footer.terms': '[条款]',
    'footer.contact': '[联系]',
    
    // Team Descriptions
    'team.taskflow.desc': '构建智能任务管理平台，具有自动优先级排序、截止日期预测和智能通知功能。包括看板、甘特图、时间跟踪和团队协作工具。',
    'team.healthtrack.desc': '综合健康监测应用，通过AI分析睡眠模式、运动习惯、营养摄入和心理健康。集成可穿戴设备并提供个性化健康建议。',
    'team.edulearn.desc': '自适应学习平台，根据学生进度、学习风格和知识缺口个性化教育内容。提供互动测验、视频课程、进度跟踪和实时反馈的AI辅导。',
    'team.codereview.desc': '自动化代码审查助手，提供代码质量、安全漏洞、性能问题和最佳实践的智能反馈。与GitHub、GitLab和Bitbucket集成，实现无缝PR审查。',
    'team.marketmind.desc': '市场研究工具，分析消费者趋势、竞争对手策略和市场机会。通过数据可视化、情感分析和预测建模提供可操作的商业洞察。',
    'team.socialsync.desc': '统一的社交媒体管理仪表板，提供AI驱动的内容建议、日程安排、分析和跨Twitter、LinkedIn、Instagram和Facebook的参与度跟踪。包括团队协作功能。',
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    const savedLocale = localStorage.getItem('locale') as Locale
    if (savedLocale && (savedLocale === 'en' || savedLocale === 'zh')) {
      setLocaleState(savedLocale)
    }
  }, [])

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem('locale', newLocale)
  }

  const t = (key: string): string => {
    return translations[locale][key as keyof typeof translations.en] || key
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}
