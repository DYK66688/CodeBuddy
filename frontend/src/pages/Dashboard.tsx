import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { FadeIn, Stagger } from '@/components/MotionPrimitives';
import { mockTodos, mockStats, mockExamPlans, mockCareerRecords, mockActivities } from '@/lib/mock-data';
import {
  Zap,
  Clock,
  TrendingUp,
  Activity,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  GraduationCap,
  Briefcase,
  FileText,
  BookOpen,
} from 'lucide-react';

const categoryIcons: Record<string, typeof CalendarDays> = {
  activity: CalendarDays,
  exam: GraduationCap,
  career: Briefcase,
  thesis: FileText,
  academic: BookOpen,
};

const categoryLabels: Record<string, string> = {
  activity: '活动',
  exam: '备考',
  career: '就业',
  thesis: '毕设',
  academic: '学业',
};

const priorityColors: Record<string, string> = {
  high: 'bg-destructive/10 text-destructive',
  medium: 'bg-warning/10 text-warning',
  low: 'bg-info/10 text-info',
};

const priorityLabels: Record<string, string> = {
  high: '紧急',
  medium: '一般',
  low: '低',
};

const statusColors: Record<string, string> = {
  applied: 'bg-info/10 text-info',
  interviewing: 'bg-warning/10 text-warning',
  offered: 'bg-success/10 text-success',
  rejected: 'bg-destructive/10 text-destructive',
  pending: 'bg-muted text-muted-foreground',
};

const statusLabels: Record<string, string> = {
  applied: '已投递',
  interviewing: '面试中',
  offered: '已Offer',
  rejected: '已拒绝',
  pending: '待处理',
};

export default function Dashboard() {
  const pendingTodos = mockTodos.filter((t) => !t.completed);
  const completedTodos = mockTodos.filter((t) => t.completed);

  return (
    <div style={{ padding: 'var(--spacing-xl)', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <FadeIn>
        <div className="mb-8">
          <h1 className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>智能仪表盘</h1>
          <p className="text-muted-foreground mt-1" style={{ fontSize: 'var(--font-size-body)' }}>
            一览所有自动化流程运行状态，待办事项集中管理
          </p>
        </div>
      </FadeIn>

      {/* Stats Cards */}
      <Stagger>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="border-border/50">
            <CardContent style={{ padding: 'var(--spacing-lg)' }}>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>自动化流程</p>
                  <p className="font-bold" style={{ fontSize: 'var(--font-size-title)' }}>{mockStats.activeWorkflows}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent style={{ padding: 'var(--spacing-lg)' }}>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-success/10">
                  <TrendingUp className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>流程完成率</p>
                  <p className="font-bold" style={{ fontSize: 'var(--font-size-title)' }}>{mockStats.completionRate}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent style={{ padding: 'var(--spacing-lg)' }}>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/10">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>本周节省</p>
                  <p className="font-bold" style={{ fontSize: 'var(--font-size-title)' }}>{mockStats.hoursSaved}h</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent style={{ padding: 'var(--spacing-lg)' }}>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-info/10">
                  <Activity className="w-5 h-5 text-info" />
                </div>
                <div>
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>累计运行</p>
                  <p className="font-bold" style={{ fontSize: 'var(--font-size-title)' }}>{mockStats.totalRuns}次</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Stagger>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Todo List */}
        <div className="lg:col-span-2">
          <FadeIn>
            <Card className="border-border/50">
              <CardHeader style={{ paddingBottom: 'var(--spacing-sm)' }}>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                    <AlertCircle className="w-5 h-5 text-accent" />
                    待办事项
                  </CardTitle>
                  <Badge variant="secondary">{pendingTodos.length} 项待办</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {pendingTodos.map((todo) => {
                    const Icon = categoryIcons[todo.category];
                    return (
                      <div
                        key={todo.id}
                        className="flex items-center gap-3 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors cursor-pointer"
                        style={{ padding: 'var(--spacing-sm) var(--spacing-md)' }}
                      >
                        <div className={`flex items-center justify-center w-8 h-8 rounded-lg bg-muted shrink-0`}>
                          <Icon className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate" style={{ fontSize: 'var(--font-size-label)' }}>{todo.title}</p>
                          <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>截止 {todo.dueDate}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Badge variant="outline" className={categoryLabels[todo.category] === '活动' ? 'text-theme-blue' : categoryLabels[todo.category] === '备考' ? 'text-theme-gold' : ''} style={{ fontSize: 'var(--font-size-small)' }}>
                            {categoryLabels[todo.category]}
                          </Badge>
                          <span className={`inline-flex items-center rounded-full px-2 py-0.5 font-medium ${priorityColors[todo.priority]}`} style={{ fontSize: 'var(--font-size-small)' }}>
                            {priorityLabels[todo.priority]}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  {completedTodos.map((todo) => (
                    <div
                      key={todo.id}
                      className="flex items-center gap-3 rounded-lg opacity-50"
                      style={{ padding: 'var(--spacing-sm) var(--spacing-md)' }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                      <p className="line-through" style={{ fontSize: 'var(--font-size-label)' }}>{todo.title}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Exam Countdown */}
          <FadeIn delay={0.1}>
            <Card className="border-border/50">
              <CardHeader style={{ paddingBottom: 'var(--spacing-sm)' }}>
                <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                  <GraduationCap className="w-5 h-5 text-theme-gold" />
                  考试倒计时
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockExamPlans.map((plan) => (
                    <div key={plan.id}>
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium truncate" style={{ fontSize: 'var(--font-size-label)' }}>{plan.name}</p>
                        <span className="text-accent font-bold shrink-0" style={{ fontSize: 'var(--font-size-label)' }}>{plan.countdown}天</span>
                      </div>
                      <Progress value={(plan.completedTasks / plan.totalTasks) * 100} className="h-1.5" />
                      <p className="text-muted-foreground mt-1" style={{ fontSize: 'var(--font-size-small)' }}>
                        {plan.completedTasks}/{plan.totalTasks} 任务完成
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Career Status */}
          <FadeIn delay={0.2}>
            <Card className="border-border/50">
              <CardHeader style={{ paddingBottom: 'var(--spacing-sm)' }}>
                <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                  <Briefcase className="w-5 h-5 text-theme-red" />
                  投递状态
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockCareerRecords.slice(0, 4).map((record) => (
                    <div key={record.id} className="flex items-center justify-between">
                      <div className="min-w-0">
                        <p className="font-medium truncate" style={{ fontSize: 'var(--font-size-label)' }}>{record.company}</p>
                        <p className="text-muted-foreground truncate" style={{ fontSize: 'var(--font-size-small)' }}>{record.position}</p>
                      </div>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 font-medium shrink-0 ${statusColors[record.status]}`} style={{ fontSize: 'var(--font-size-small)' }}>
                        {statusLabels[record.status]}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Recent Activities */}
          <FadeIn delay={0.3}>
            <Card className="border-border/50">
              <CardHeader style={{ paddingBottom: 'var(--spacing-sm)' }}>
                <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                  <CalendarDays className="w-5 h-5 text-theme-blue" />
                  近期活动
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${activity.status === 'ongoing' ? 'bg-success' : activity.status === 'upcoming' ? 'bg-info' : 'bg-muted-foreground'}`} />
                      <div className="min-w-0">
                        <p className="font-medium" style={{ fontSize: 'var(--font-size-label)' }}>{activity.title}</p>
                        <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>{activity.date} · {activity.location}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
