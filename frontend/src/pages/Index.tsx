import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FadeIn, Stagger } from '@/components/MotionPrimitives';
import {
  CalendarDays,
  BookOpen,
  GraduationCap,
  Briefcase,
  FileText,
  Zap,
  ArrowRight,
  CheckCircle2,
  Clock,
  Users,
  TrendingUp,
} from 'lucide-react';

const features = [
  {
    icon: CalendarDays,
    title: '活动统筹中心',
    desc: '活动日历管理、一键群发通知、报名签到自动汇总，告别手动统计',
    link: '/activities',
    color: 'text-theme-blue',
    bg: 'bg-theme-blue/10',
  },
  {
    icon: BookOpen,
    title: '学业材料助手',
    desc: '简历智能填充、奖学金材料一键整理、文献分类管理',
    link: '/academic',
    color: 'text-theme-green',
    bg: 'bg-theme-green/10',
  },
  {
    icon: GraduationCap,
    title: '备考规划引擎',
    desc: '学习计划自动拆解、每日打卡复盘、考试倒计时追踪',
    link: '/exam',
    color: 'theme-gold',
    bg: 'bg-theme-gold/10',
  },
  {
    icon: Briefcase,
    title: '实习就业追踪',
    desc: '投递记录管理、Offer 多维对比、入职材料清单自动生成',
    link: '/career',
    color: 'text-theme-red',
    bg: 'bg-theme-red/10',
  },
  {
    icon: FileText,
    title: '毕设节点管家',
    desc: '开题结构自动生成、关键节点提醒、答辩材料清单追踪',
    link: '/thesis',
    color: 'text-info',
    bg: 'bg-info/10',
  },
];

const stats = [
  { icon: Zap, value: '12+', label: '自动化流程' },
  { icon: Clock, value: '8.5h', label: '每周节省' },
  { icon: Users, value: '2000+', label: '在用同学' },
  { icon: TrendingUp, value: '92%', label: '流程完成率' },
];

const painPoints = [
  { icon: '📋', title: '活动通知靠口传', desc: '微信群一条条统计报名，签到靠手动点名' },
  { icon: '📝', title: '简历材料反复填', desc: '每次投递都从头写简历，奖学金材料到处找' },
  { icon: '📚', title: '备考计划难坚持', desc: '学习计划写完就忘，进度无法追踪' },
  { icon: '💼', title: '投递状态记不清', desc: '投了几家、到哪一步了全靠脑子记' },
];

export default function Index() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-hero text-hero-foreground">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-hero-foreground/20 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-hero-foreground/10 blur-3xl" />
        </div>
        <div className="container relative z-10" style={{ paddingTop: 'var(--spacing-3xl)', paddingBottom: 'var(--spacing-3xl)' }}>
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-hero-foreground/10 px-4 py-1.5 mb-6" style={{ fontSize: 'var(--font-size-label)' }}>
                <Zap className="w-4 h-4" />
                <span>校园自动化赛道作品</span>
              </div>
              <h1 className="font-bold tracking-tight" style={{ fontSize: 'var(--font-size-display)', lineHeight: 1.1 }}>
                让校园生活
                <span className="text-accent"> 自动运转</span>
              </h1>
              <p className="mt-6 text-hero-foreground/80 max-w-xl mx-auto" style={{ fontSize: 'var(--font-size-body)', lineHeight: 'var(--line-height)' }}>
                CampusFlow 用自动化流程替你干活——活动统筹、学业材料、备考规划、实习就业、毕设管理，一站式解决校园重复劳动
              </p>
              <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
                <Link to="/dashboard">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold cursor-pointer" style={{ paddingLeft: 'var(--spacing-xl)', paddingRight: 'var(--spacing-xl)' }}>
                    开始使用
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="border-hero-foreground/20 text-hero-foreground hover:bg-hero-foreground/10 cursor-pointer">
                  了解更多
                </Button>
              </div>
            </div>
          </FadeIn>

          {/* Stats */}
          <FadeIn delay={0.2}>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <stat.icon className="w-4 h-4 text-accent" />
                    <span className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>{stat.value}</span>
                  </div>
                  <span className="text-hero-foreground/60" style={{ fontSize: 'var(--font-size-small)' }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Pain Points */}
      <section style={{ paddingTop: 'var(--spacing-3xl)', paddingBottom: 'var(--spacing-3xl)' }}>
        <div className="container">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>
                这些场景，你是不是很熟悉？
              </h2>
              <p className="text-muted-foreground mt-2" style={{ fontSize: 'var(--font-size-body)' }}>
                校园里的重复劳动，该让自动化来解决了
              </p>
            </div>
          </FadeIn>
          <Stagger>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {painPoints.map((point) => (
                <Card key={point.title} className="border-border/50 hover:shadow-md transition-shadow">
                  <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                    <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-sm)' }}>{point.icon}</div>
                    <h3 className="font-semibold" style={{ fontSize: 'var(--font-size-body)' }}>{point.title}</h3>
                    <p className="text-muted-foreground mt-1" style={{ fontSize: 'var(--font-size-label)' }}>{point.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Stagger>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/50" style={{ paddingTop: 'var(--spacing-3xl)', paddingBottom: 'var(--spacing-3xl)' }}>
        <div className="container">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>
                五大自动化引擎，覆盖校园全场景
              </h2>
              <p className="text-muted-foreground mt-2" style={{ fontSize: 'var(--font-size-body)' }}>
                每个引擎都是完整的自动化闭环，不是一个简单的记事本
              </p>
            </div>
          </FadeIn>
          <Stagger>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {features.map((feature) => (
                <Link key={feature.title} to={feature.link}>
                  <Card className="h-full border-border/50 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group">
                    <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.bg} mb-4`}>
                        <feature.icon className={`w-6 h-6 ${feature.color}`} />
                      </div>
                      <h3 className="font-semibold" style={{ fontSize: 'var(--font-size-body)' }}>{feature.title}</h3>
                      <p className="text-muted-foreground mt-2" style={{ fontSize: 'var(--font-size-label)' }}>{feature.desc}</p>
                      <div className="mt-4 flex items-center text-primary font-medium group-hover:gap-2 transition-all" style={{ fontSize: 'var(--font-size-label)' }}>
                        进入使用 <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
              {/* Extra card for automation highlight */}
              <Card className="h-full border-primary/20 bg-primary/5">
                <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold" style={{ fontSize: 'var(--font-size-body)' }}>自动化流水线</h3>
                  <p className="text-muted-foreground mt-2" style={{ fontSize: 'var(--font-size-label)' }}>
                    跨场景联动：活动结束自动归档 → 材料自动整理 → 日历自动更新
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    <span className="text-success font-medium" style={{ fontSize: 'var(--font-size-label)' }}>流程闭环</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </Stagger>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ paddingTop: 'var(--spacing-3xl)', paddingBottom: 'var(--spacing-3xl)' }}>
        <div className="container">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>
                三步开启自动化
              </h2>
            </div>
          </FadeIn>
          <Stagger>
            <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {[
                { step: '01', title: '选择场景', desc: '从五大自动化引擎中选择你需要的场景' },
                { step: '02', title: '配置流程', desc: '填写基本信息，系统自动生成完整流程' },
                { step: '03', title: '自动运行', desc: '流程自动执行，你只看结果就好' },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary font-bold mb-4" style={{ fontSize: 'var(--font-size-headline)' }}>
                    {item.step}
                  </div>
                  <h3 className="font-semibold" style={{ fontSize: 'var(--font-size-body)' }}>{item.title}</h3>
                  <p className="text-muted-foreground mt-2" style={{ fontSize: 'var(--font-size-label)' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-hero text-hero-foreground" style={{ paddingTop: 'var(--spacing-3xl)', paddingBottom: 'var(--spacing-3xl)' }}>
        <div className="container text-center">
          <FadeIn>
            <h2 className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>
              准备好让校园生活自动运转了吗？
            </h2>
            <p className="text-hero-foreground/80 mt-3" style={{ fontSize: 'var(--font-size-body)' }}>
              不用再手动统计、反复填写、到处找材料
            </p>
            <div className="mt-8">
              <Link to="/dashboard">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold cursor-pointer" style={{ paddingLeft: 'var(--spacing-xl)', paddingRight: 'var(--spacing-xl)' }}>
                  立即开始
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border" style={{ paddingTop: 'var(--spacing-xl)', paddingBottom: 'var(--spacing-xl)' }}>
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-7 h-7 rounded-md bg-primary">
              <Zap className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-semibold" style={{ fontSize: 'var(--font-size-label)' }}>CampusFlow</span>
          </div>
          <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>
            校园自动化平台 - 让重复劳动成为历史
          </p>
        </div>
      </footer>
    </div>
  );
}
