import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FadeIn, Stagger } from '@/components/MotionPrimitives';
import {
  BookOpen,
  FileText,
  Award,
  Search,
  Plus,
  Download,
  CheckCircle2,
  Circle,
  Sparkles,
  Tag,
  LayoutTemplate,
} from 'lucide-react';

const resumeTemplates = [
  { id: '1', name: '互联网技术岗', icon: '💻', sections: ['个人信息', '教育背景', '项目经历', '技术栈', '实习经历'] },
  { id: '2', name: '金融/咨询', icon: '📊', sections: ['个人信息', '教育背景', '实习经历', '竞赛获奖', '技能证书'] },
  { id: '3', name: '学术研究', icon: '🔬', sections: ['个人信息', '教育背景', '研究方向', '论文发表', '项目经历'] },
];

const scholarshipItems = [
  { id: '1', name: '国家奖学金申请表', completed: true, category: '表格' },
  { id: '2', name: '成绩单（加盖公章）', completed: true, category: '证明' },
  { id: '3', name: '获奖证书复印件', completed: true, category: '证明' },
  { id: '4', name: '个人事迹材料（1500字）', completed: false, category: '材料' },
  { id: '5', name: '综合素质测评表', completed: false, category: '表格' },
  { id: '6', name: '社会实践证明', completed: false, category: '证明' },
  { id: '7', name: '导师推荐信', completed: false, category: '材料' },
];

const literatureItems = [
  { id: '1', title: 'Attention Is All You Need', tags: ['深度学习', 'Transformer', 'NLP'], year: 2017 },
  { id: '2', title: 'BERT: Pre-training of Deep Bidirectional Transformers', tags: ['NLP', '预训练', 'BERT'], year: 2019 },
  { id: '3', title: 'Deep Residual Learning for Image Recognition', tags: ['计算机视觉', 'ResNet', '残差学习'], year: 2016 },
  { id: '4', title: 'A Survey on Deep Learning for Named Entity Recognition', tags: ['NER', '综述', '深度学习'], year: 2022 },
];

export default function Academic() {
  const [scholarshipChecked, setScholarshipChecked] = useState<Set<string>>(new Set(['1', '2', '3']));
  const [activeTab, setActiveTab] = useState('resume');

  const completedCount = scholarshipItems.filter((i) => scholarshipChecked.has(i.id)).length;
  const totalCount = scholarshipItems.length;

  const toggleScholarshipItem = (id: string) => {
    setScholarshipChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div style={{ padding: 'var(--spacing-xl)', maxWidth: '1400px', margin: '0 auto' }}>
      <FadeIn>
        <div className="mb-8">
          <h1 className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>学业材料助手</h1>
          <p className="text-muted-foreground mt-1" style={{ fontSize: 'var(--font-size-body)' }}>
            简历智能填充、奖学金材料一键整理、文献分类管理
          </p>
        </div>
      </FadeIn>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="resume" className="cursor-pointer">
            <LayoutTemplate className="w-4 h-4 mr-2" /> 简历智能填充
          </TabsTrigger>
          <TabsTrigger value="scholarship" className="cursor-pointer">
            <Award className="w-4 h-4 mr-2" /> 奖学金整理
          </TabsTrigger>
          <TabsTrigger value="literature" className="cursor-pointer">
            <Search className="w-4 h-4 mr-2" /> 文献管理
          </TabsTrigger>
        </TabsList>

        {/* Resume Tab */}
        <TabsContent value="resume">
          <Stagger>
            <div className="grid md:grid-cols-3 gap-6">
              {resumeTemplates.map((template) => (
                <Card key={template.id} className="border-border/50 hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                    <div className="text-center mb-4">
                      <div className="text-4xl mb-3">{template.icon}</div>
                      <h3 className="font-semibold" style={{ fontSize: 'var(--font-size-body)' }}>{template.name}</h3>
                    </div>
                    <div className="space-y-2 mb-4">
                      {template.sections.map((section) => (
                        <div key={section} className="flex items-center gap-2 text-muted-foreground" style={{ fontSize: 'var(--font-size-label)' }}>
                          <FileText className="w-3.5 h-3.5" />
                          <span>{section}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full cursor-pointer" variant="outline">
                      <Sparkles className="w-4 h-4 mr-2" /> 智能填充
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Stagger>

          <FadeIn delay={0.2}>
            <Card className="mt-6 border-primary/20 bg-primary/5">
              <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold" style={{ fontSize: 'var(--font-size-body)' }}>智能填充工作流</h3>
                </div>
                <div className="flex items-center gap-4 flex-wrap" style={{ fontSize: 'var(--font-size-label)' }}>
                  <span className="flex items-center gap-1"><span className="font-medium text-primary">1.</span> 选择模板</span>
                  <span className="text-muted-foreground">→</span>
                  <span className="flex items-center gap-1"><span className="font-medium text-primary">2.</span> 导入已有经历数据</span>
                  <span className="text-muted-foreground">→</span>
                  <span className="flex items-center gap-1"><span className="font-medium text-primary">3.</span> 自动匹配填充各模块</span>
                  <span className="text-muted-foreground">→</span>
                  <span className="flex items-center gap-1"><span className="font-medium text-primary">4.</span> 一键导出 PDF</span>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </TabsContent>

        {/* Scholarship Tab */}
        <TabsContent value="scholarship">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <FadeIn>
                <Card className="border-border/50">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                        <Award className="w-5 h-5 text-theme-gold" /> 奖学金材料清单
                      </CardTitle>
                      <Button variant="outline" size="sm" className="cursor-pointer">
                        <Plus className="w-4 h-4 mr-1" /> 添加材料
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {scholarshipItems.map((item) => {
                        const checked = scholarshipChecked.has(item.id);
                        return (
                          <div
                            key={item.id}
                            className="flex items-center gap-3 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors cursor-pointer"
                            style={{ padding: 'var(--spacing-sm) var(--spacing-md)' }}
                            onClick={() => toggleScholarshipItem(item.id)}
                          >
                            {checked ? (
                              <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                            ) : (
                              <Circle className="w-5 h-5 text-muted-foreground shrink-0" />
                            )}
                            <span className={`flex-1 ${checked ? 'line-through text-muted-foreground' : ''}`} style={{ fontSize: 'var(--font-size-label)' }}>
                              {item.name}
                            </span>
                            <Badge variant="outline" style={{ fontSize: 'var(--font-size-small)' }}>{item.category}</Badge>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            </div>

            <div>
              <FadeIn delay={0.1}>
                <Card className="border-border/50">
                  <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                    <h3 className="font-semibold mb-4" style={{ fontSize: 'var(--font-size-body)' }}>准备进度</h3>
                    <div className="text-center mb-4">
                      <p className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>
                        {completedCount}<span className="text-muted-foreground font-normal" style={{ fontSize: 'var(--font-size-body)' }}>/{totalCount}</span>
                      </p>
                      <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-label)' }}>材料已准备</p>
                    </div>
                    <Progress value={(completedCount / totalCount) * 100} className="h-2 mb-4" />
                    <div className="space-y-2" style={{ fontSize: 'var(--font-size-label)' }}>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">表格类</span>
                        <span className="font-medium">1/2</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">证明类</span>
                        <span className="font-medium">2/3</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">材料类</span>
                        <span className="font-medium">0/2</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4 cursor-pointer" variant="outline">
                      <Download className="w-4 h-4 mr-2" /> 导出材料清单
                    </Button>
                  </CardContent>
                </Card>
              </FadeIn>
            </div>
          </div>
        </TabsContent>

        {/* Literature Tab */}
        <TabsContent value="literature">
          <Stagger>
            <div className="space-y-3">
              {literatureItems.map((item) => (
                <Card key={item.id} className="border-border/50 hover:shadow-sm transition-shadow">
                  <CardContent style={{ padding: 'var(--spacing-md)' }}>
                    <div className="flex items-start gap-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-info/10 shrink-0">
                        <BookOpen className="w-5 h-5 text-info" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium" style={{ fontSize: 'var(--font-size-label)' }}>{item.title}</h3>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          {item.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              <Tag className="w-3 h-3 mr-1" />{tag}
                            </Badge>
                          ))}
                          <span className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>{item.year}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Stagger>
        </TabsContent>
      </Tabs>
    </div>
  );
}
