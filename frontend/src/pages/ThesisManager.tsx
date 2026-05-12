import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { FadeIn, Stagger } from '@/components/MotionPrimitives';
import { mockThesis } from '@/lib/mock-data';
import {
  FileText,
  CheckCircle2,
  Circle,
  Clock,
  AlertTriangle,
  Sparkles,
  Download,
  Plus,
  ChevronRight,
  Target,
  ListChecks,
} from 'lucide-react';

const stageLabels: Record<string, string> = {
  proposal: '开题阶段',
  midterm: '中期检查',
  writing: '论文撰写',
  defense: '答辩准备',
};

const stageColors: Record<string, string> = {
  proposal: 'bg-info/10 text-info',
  midterm: 'bg-warning/10 text-warning',
  writing: 'bg-primary/10 text-primary',
  defense: 'bg-accent/10 text-accent',
};

const proposalStructure = [
  { section: '研究背景与意义', items: ['国内外研究现状', '研究意义', '研究目标'] },
  { section: '研究内容', items: ['研究问题', '技术路线', '创新点'] },
  { section: '研究方案', items: ['方法论', '实验设计', '数据来源'] },
  { section: '进度安排', items: ['时间节点', '里程碑', '预期成果'] },
  { section: '参考文献', items: ['核心文献 10-15 篇', '格式规范'] },
];

export default function ThesisManager() {
  const [thesis] = useState(mockThesis);
  const [checklistChecked, setChecklistChecked] = useState<Set<string>>(
    new Set(thesis.checklistItems.filter((i) => i.completed).map((i) => i.name))
  );

  const toggleChecklist = (name: string) => {
    setChecklistChecked((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const completedMilestones = thesis.milestones.filter((m) => m.completed).length;
  const totalMilestones = thesis.milestones.length;
  const completedChecklist = checklistChecked.size;
  const totalChecklist = thesis.checklistItems.length;

  return (
    <div style={{ padding: 'var(--spacing-xl)', maxWidth: '1400px', margin: '0 auto' }}>
      <FadeIn>
        <div className="mb-8">
          <h1 className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>毕设节点管家</h1>
          <p className="text-muted-foreground mt-1" style={{ fontSize: 'var(--font-size-body)' }}>
            开题结构自动生成、关键节点提醒、答辩材料清单追踪
          </p>
        </div>
      </FadeIn>

      {/* Thesis Header */}
      <FadeIn>
        <Card className="border-border/50 mb-8">
          <CardContent style={{ padding: 'var(--spacing-lg)' }}>
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="font-bold" style={{ fontSize: 'var(--font-size-body)' }}>{thesis.title}</h2>
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium ${stageColors[thesis.currentStage]}`} style={{ fontSize: 'var(--font-size-small)' }}>
                    {stageLabels[thesis.currentStage]}
                  </span>
                </div>
                <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-label)' }}>研究方向: {thesis.direction}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="font-bold" style={{ fontSize: 'var(--font-size-title)' }}>{completedMilestones}/{totalMilestones}</p>
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>里程碑</p>
                </div>
                <div className="text-center">
                  <p className="font-bold" style={{ fontSize: 'var(--font-size-title)' }}>{completedChecklist}/{totalChecklist}</p>
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>材料</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </FadeIn>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Milestones Timeline */}
        <div className="lg:col-span-2">
          <FadeIn>
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                  <Target className="w-5 h-5 text-primary" /> 里程碑时间线
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-0">
                  {thesis.milestones.map((milestone, index) => (
                    <div key={milestone.name} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full shrink-0 ${milestone.completed ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground'}`}>
                          {milestone.completed ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <span className="font-medium" style={{ fontSize: 'var(--font-size-small)' }}>{index + 1}</span>
                          )}
                        </div>
                        {index < thesis.milestones.length - 1 && (
                          <div className={`w-0.5 h-12 ${milestone.completed ? 'bg-success' : 'bg-border'}`} />
                        )}
                      </div>
                      <div className="pb-6 flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className={`font-medium ${milestone.completed ? 'text-muted-foreground' : ''}`} style={{ fontSize: 'var(--font-size-label)' }}>
                            {milestone.name}
                          </h4>
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>{milestone.date}</span>
                            {!milestone.completed && (
                              <Badge variant="outline" className="text-xs">
                                <Clock className="w-3 h-3 mr-1" /> 待完成
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Proposal Structure Generator */}
          <FadeIn delay={0.1}>
            <Card className="mt-6 border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                  <Sparkles className="w-5 h-5 text-primary" /> 开题结构生成器
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4" style={{ fontSize: 'var(--font-size-label)' }}>
                  输入研究方向，自动生成开题报告结构大纲
                </p>
                <div className="space-y-4">
                  {proposalStructure.map((section) => (
                    <div key={section.section}>
                      <div className="flex items-center gap-2 mb-2">
                        <ChevronRight className="w-4 h-4 text-primary" />
                        <h4 className="font-medium" style={{ fontSize: 'var(--font-size-label)' }}>{section.section}</h4>
                      </div>
                      <div className="ml-6 space-y-1">
                        {section.items.map((item) => (
                          <p key={item} className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>
                            - {item}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-3">
                  <Button className="cursor-pointer">
                    <Sparkles className="w-4 h-4 mr-2" /> 重新生成
                  </Button>
                  <Button variant="outline" className="cursor-pointer">
                    <Download className="w-4 h-4 mr-2" /> 导出大纲
                  </Button>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Checklist */}
          <FadeIn delay={0.1}>
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                  <ListChecks className="w-5 h-5 text-success" /> 答辩材料清单
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1" style={{ fontSize: 'var(--font-size-label)' }}>
                    <span className="text-muted-foreground">完成进度</span>
                    <span className="font-medium">{Math.round((completedChecklist / totalChecklist) * 100)}%</span>
                  </div>
                  <Progress value={(completedChecklist / totalChecklist) * 100} className="h-2" />
                </div>
                <div className="space-y-2">
                  {thesis.checklistItems.map((item) => {
                    const checked = checklistChecked.has(item.name);
                    return (
                      <div
                        key={item.name}
                        className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 rounded px-2 py-1"
                        style={{ fontSize: 'var(--font-size-label)' }}
                        onClick={() => toggleChecklist(item.name)}
                      >
                        {checked ? (
                          <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-muted-foreground shrink-0" />
                        )}
                        <span className={checked ? 'line-through text-muted-foreground' : ''}>{item.name}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Alerts */}
          <FadeIn delay={0.2}>
            <Card className="border-accent/20 bg-accent/5">
              <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                <h3 className="font-semibold flex items-center gap-2 mb-3" style={{ fontSize: 'var(--font-size-body)' }}>
                  <AlertTriangle className="w-5 h-5 text-accent" /> 节点提醒
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2" style={{ fontSize: 'var(--font-size-label)' }}>
                    <Clock className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">系统开发截止</p>
                      <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>剩余 33 天</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2" style={{ fontSize: 'var(--font-size-label)' }}>
                    <Clock className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">论文初稿提交</p>
                      <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>剩余 111 天</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2" style={{ fontSize: 'var(--font-size-label)' }}>
                    <Clock className="w-4 h-4 text-info mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">答辩日期</p>
                      <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>剩余 155 天</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Quick Actions */}
          <FadeIn delay={0.3}>
            <Card className="border-border/50">
              <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                <h3 className="font-semibold mb-3" style={{ fontSize: 'var(--font-size-body)' }}>快捷操作</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start cursor-pointer" size="sm">
                    <Sparkles className="w-4 h-4 mr-2" /> 生成答辩 PPT 大纲
                  </Button>
                  <Button variant="outline" className="w-full justify-start cursor-pointer" size="sm">
                    <Download className="w-4 h-4 mr-2" /> 导出全部材料
                  </Button>
                  <Button variant="outline" className="w-full justify-start cursor-pointer" size="sm">
                    <Plus className="w-4 h-4 mr-2" /> 添加里程碑
                  </Button>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
