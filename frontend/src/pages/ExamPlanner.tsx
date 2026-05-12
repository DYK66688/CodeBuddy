import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { FadeIn, Stagger } from '@/components/MotionPrimitives';
import { mockExamPlans } from '@/lib/mock-data';
import {
  GraduationCap,
  Clock,
  CheckCircle2,
  Circle,
  Plus,
  Target,
  Calendar,
  BarChart3,
  Zap,
  BookOpen,
} from 'lucide-react';

const dailyTasks = [
  { id: '1', subject: '数据结构', task: '完成红黑树章节习题', completed: true, hours: 2 },
  { id: '2', subject: '英语一', task: '阅读理解专项训练 3 篇', completed: true, hours: 1.5 },
  { id: '3', subject: '数学一', task: '线性代数矩阵运算', completed: false, hours: 2 },
  { id: '4', subject: '政治', task: '马原第3章选择题', completed: false, hours: 1 },
  { id: '5', subject: '计算机网络', task: 'TCP协议重点笔记', completed: false, hours: 1.5 },
];

const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const weekData = [6, 7.5, 8, 5, 8.5, 7, 3];

export default function ExamPlanner() {
  const [plans] = useState(mockExamPlans);
  const [tasksChecked, setTasksChecked] = useState<Set<string>>(new Set(['1', '2']));
  const [selectedPlan, setSelectedPlan] = useState(plans[0]);

  const toggleTask = (id: string) => {
    setTasksChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const completedToday = dailyTasks.filter((t) => tasksChecked.has(t.id)).length;
  const totalToday = dailyTasks.length;

  return (
    <div style={{ padding: 'var(--spacing-xl)', maxWidth: '1400px', margin: '0 auto' }}>
      <FadeIn>
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>备考规划引擎</h1>
            <p className="text-muted-foreground mt-1" style={{ fontSize: 'var(--font-size-body)' }}>
              学习计划自动拆解、每日打卡复盘、考试倒计时追踪
            </p>
          </div>
          <Button className="cursor-pointer">
            <Plus className="w-4 h-4 mr-2" /> 新建计划
          </Button>
        </div>
      </FadeIn>

      {/* Exam Plans Overview */}
      <Stagger>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`border-border/50 cursor-pointer transition-all hover:shadow-md ${selectedPlan.id === plan.id ? 'border-primary ring-1 ring-primary/20' : ''}`}
              onClick={() => setSelectedPlan(plan)}
            >
              <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold" style={{ fontSize: 'var(--font-size-body)' }}>{plan.name}</h3>
                  <Badge variant="secondary">{plan.countdown}天</Badge>
                </div>
                <div className="flex items-center gap-2 mb-2" style={{ fontSize: 'var(--font-size-small)' }}>
                  <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-muted-foreground">考试日期: {plan.examDate}</span>
                </div>
                <Progress value={(plan.completedTasks / plan.totalTasks) * 100} className="h-2 mb-2" />
                <div className="flex items-center justify-between" style={{ fontSize: 'var(--font-size-small)' }}>
                  <span className="text-muted-foreground">{plan.completedTasks}/{plan.totalTasks} 任务</span>
                  <span className="text-primary font-medium">{Math.round((plan.completedTasks / plan.totalTasks) * 100)}%</span>
                </div>
                <div className="flex gap-1 mt-3 flex-wrap">
                  {plan.subjects.slice(0, 4).map((s) => (
                    <Badge key={s} variant="outline" className="text-xs">{s}</Badge>
                  ))}
                  {plan.subjects.length > 4 && (
                    <Badge variant="outline" className="text-xs">+{plan.subjects.length - 4}</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Stagger>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's Tasks */}
        <div className="lg:col-span-2">
          <FadeIn>
            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                    <Target className="w-5 h-5 text-theme-gold" /> 今日任务
                  </CardTitle>
                  <Badge>{completedToday}/{totalToday} 完成</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {dailyTasks.map((task) => {
                    const checked = tasksChecked.has(task.id);
                    return (
                      <div
                        key={task.id}
                        className="flex items-center gap-3 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors cursor-pointer"
                        style={{ padding: 'var(--spacing-sm) var(--spacing-md)' }}
                        onClick={() => toggleTask(task.id)}
                      >
                        {checked ? (
                          <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className={`font-medium ${checked ? 'line-through text-muted-foreground' : ''}`} style={{ fontSize: 'var(--font-size-label)' }}>
                            {task.task}
                          </p>
                          <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>{task.subject}</p>
                        </div>
                        <span className="text-muted-foreground shrink-0" style={{ fontSize: 'var(--font-size-small)' }}>{task.hours}h</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Weekly Study Hours */}
          <FadeIn delay={0.1}>
            <Card className="mt-6 border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                  <BarChart3 className="w-5 h-5 text-primary" /> 本周学习时长
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-3" style={{ height: '160px' }}>
                  {weekDays.map((day, i) => (
                    <div key={day} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-muted-foreground font-medium" style={{ fontSize: 'var(--font-size-small)' }}>{weekData[i]}h</span>
                      <div
                        className="w-full rounded-t-md bg-primary/20 relative"
                        style={{ height: `${(weekData[i] / 10) * 100}%` }}
                      >
                        <div
                          className="absolute bottom-0 left-0 right-0 rounded-t-md bg-primary"
                          style={{ height: i < 2 ? '100%' : `${60 + Math.random() * 40}%` }}
                        />
                      </div>
                      <span className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>{day}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between" style={{ fontSize: 'var(--font-size-label)' }}>
                  <span className="text-muted-foreground">本周累计: <span className="text-foreground font-medium">45h</span></span>
                  <span className="text-muted-foreground">日均: <span className="text-foreground font-medium">6.4h</span></span>
                  <span className="text-success font-medium">达成目标</span>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Countdown Card */}
          <FadeIn delay={0.1}>
            <Card className="border-accent/20 bg-accent/5">
              <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                <div className="text-center">
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-label)' }}>距离考研还有</p>
                  <p className="font-bold text-accent" style={{ fontSize: 'var(--font-size-display)', lineHeight: 1.2 }}>
                    {selectedPlan.countdown}
                  </p>
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-label)' }}>天</p>
                </div>
                <div className="mt-4 flex items-center justify-center gap-4" style={{ fontSize: 'var(--font-size-label)' }}>
                  <div className="text-center">
                    <p className="font-bold text-foreground">{selectedPlan.dailyStudyHours}</p>
                    <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>日均/h</p>
                  </div>
                  <div className="w-px h-8 bg-border" />
                  <div className="text-center">
                    <p className="font-bold text-foreground">{selectedPlan.subjects.length}</p>
                    <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>科目</p>
                  </div>
                  <div className="w-px h-8 bg-border" />
                  <div className="text-center">
                    <p className="font-bold text-foreground">{selectedPlan.totalTasks - selectedPlan.completedTasks}</p>
                    <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>剩余任务</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Auto Plan Generation */}
          <FadeIn delay={0.2}>
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                  <Zap className="w-5 h-5 text-primary" /> 自动规划
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4" style={{ fontSize: 'var(--font-size-label)' }}>
                  输入目标考试和剩余天数，系统自动拆解为每日学习计划
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-label)' }}>
                    <BookOpen className="w-4 h-4 text-primary" />
                    <span>考研计算机 + 225天</span>
                  </div>
                  <div className="flex items-center gap-1 flex-wrap" style={{ fontSize: 'var(--font-size-small)' }}>
                    <span className="bg-primary/10 text-primary rounded px-2 py-0.5">分析目标</span>
                    <span className="text-muted-foreground">→</span>
                    <span className="bg-primary/10 text-primary rounded px-2 py-0.5">拆分科目</span>
                    <span className="text-muted-foreground">→</span>
                    <span className="bg-primary/10 text-primary rounded px-2 py-0.5">分配时间</span>
                    <span className="text-muted-foreground">→</span>
                    <span className="bg-success/10 text-success rounded px-2 py-0.5">生成计划</span>
                  </div>
                </div>
                <Button className="w-full mt-4 cursor-pointer">
                  <Zap className="w-4 h-4 mr-2" /> 智能生成计划
                </Button>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Check-in Streak */}
          <FadeIn delay={0.3}>
            <Card className="border-border/50">
              <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold" style={{ fontSize: 'var(--font-size-body)' }}>打卡记录</h3>
                  <Badge variant="secondary">连续 23 天</Badge>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 28 }, (_, i) => (
                    <div
                      key={i}
                      className={`w-full aspect-square rounded-sm ${i < 23 ? 'bg-success/30' : i === 23 ? 'bg-success' : 'bg-muted'}`}
                    />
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
