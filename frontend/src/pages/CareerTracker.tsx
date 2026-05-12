import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FadeIn, Stagger } from '@/components/MotionPrimitives';
import { mockCareerRecords } from '@/lib/mock-data';
import {
  Briefcase,
  MapPin,
  Clock,
  Plus,
  ArrowRight,
  TrendingUp,
  Building2,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  Circle,
  FileText,
  BarChart3,
} from 'lucide-react';

const statusLabels: Record<string, string> = {
  applied: '已投递',
  interviewing: '面试中',
  offered: '已Offer',
  rejected: '已拒绝',
  pending: '待筛选',
};

const statusColors: Record<string, string> = {
  applied: 'bg-info/10 text-info',
  interviewing: 'bg-warning/10 text-warning',
  offered: 'bg-success/10 text-success',
  rejected: 'bg-destructive/10 text-destructive',
  pending: 'bg-muted text-muted-foreground',
};

const offerCompare = [
  { company: '阿里巴巴', salary: '350/天+房补', location: '杭州', growth: '高', balance: '中', tech: '高' },
  { company: '字节跳动', salary: '400/天', location: '北京', growth: '高', balance: '低', tech: '高' },
];

const onboardingChecklist = [
  { id: '1', name: '身份证复印件', completed: true },
  { id: '2', name: '学生证复印件', completed: true },
  { id: '3', name: '银行卡信息', completed: false },
  { id: '4', name: '体检报告', completed: false },
  { id: '5', name: '实习协议', completed: false },
  { id: '6', name: '保密协议', completed: false },
];

export default function CareerTracker() {
  const [records] = useState(mockCareerRecords);
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set(['1', '2']));
  const [showOfferCompare, setShowOfferCompare] = useState(false);

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const statusCounts = {
    applied: records.filter((r) => r.status === 'applied').length,
    interviewing: records.filter((r) => r.status === 'interviewing').length,
    offered: records.filter((r) => r.status === 'offered').length,
    rejected: records.filter((r) => r.status === 'rejected').length,
    pending: records.filter((r) => r.status === 'pending').length,
  };

  return (
    <div style={{ padding: 'var(--spacing-xl)', maxWidth: '1400px', margin: '0 auto' }}>
      <FadeIn>
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>实习就业追踪</h1>
            <p className="text-muted-foreground mt-1" style={{ fontSize: 'var(--font-size-body)' }}>
              投递记录管理、Offer 多维对比、入职材料清单自动生成
            </p>
          </div>
          <Button className="cursor-pointer">
            <Plus className="w-4 h-4 mr-2" /> 添加投递
          </Button>
        </div>
      </FadeIn>

      {/* Status Summary */}
      <Stagger>
        <div className="grid grid-cols-5 gap-3 mb-8">
          {Object.entries(statusCounts).map(([status, count]) => (
            <Card key={status} className="border-border/50">
              <CardContent style={{ padding: 'var(--spacing-md)' }} className="text-center">
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium mb-1 ${statusColors[status]}`} style={{ fontSize: 'var(--font-size-small)' }}>
                  {statusLabels[status]}
                </span>
                <p className="font-bold" style={{ fontSize: 'var(--font-size-title)' }}>{count}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Stagger>

      {/* Pipeline Timeline */}
      <FadeIn>
        <Card className="border-primary/20 bg-primary/5 mb-8">
          <CardContent style={{ padding: 'var(--spacing-lg)' }}>
            <h3 className="font-semibold mb-4" style={{ fontSize: 'var(--font-size-body)' }}>投递流程自动化</h3>
            <div className="flex items-center gap-3 flex-wrap">
              {['投递简历', '笔试', '一面', '二面', 'HR面', 'Offer'].map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full ${i < 2 ? 'bg-success text-success-foreground' : i === 2 ? 'bg-warning text-warning-foreground' : 'bg-muted text-muted-foreground'}`} style={{ fontSize: 'var(--font-size-small)', fontWeight: 600 }}>
                    {i + 1}
                  </div>
                  <span style={{ fontSize: 'var(--font-size-label)' }}>{step}</span>
                  {i < 5 && <ArrowRight className="w-4 h-4 text-muted-foreground" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </FadeIn>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Application Records */}
        <div className="lg:col-span-2">
          <FadeIn>
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                  <Briefcase className="w-5 h-5 text-theme-red" /> 投递记录
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {records.map((record) => (
                    <div
                      key={record.id}
                      className="flex items-center gap-4 rounded-lg border border-border/50 hover:shadow-sm transition-shadow cursor-pointer"
                      style={{ padding: 'var(--spacing-md)' }}
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-muted shrink-0">
                        <Building2 className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold" style={{ fontSize: 'var(--font-size-label)' }}>{record.company}</h4>
                          <span className={`inline-flex items-center rounded-full px-2 py-0.5 font-medium ${statusColors[record.status]}`} style={{ fontSize: 'var(--font-size-small)' }}>
                            {statusLabels[record.status]}
                          </span>
                        </div>
                        <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>{record.position}</p>
                      </div>
                      <div className="hidden md:flex items-center gap-4 shrink-0" style={{ fontSize: 'var(--font-size-small)' }}>
                        {record.salary && (
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <DollarSign className="w-3.5 h-3.5" /> {record.salary}
                          </span>
                        )}
                        {record.location && (
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <MapPin className="w-3.5 h-3.5" /> {record.location}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="w-3.5 h-3.5" /> {record.applyDate}
                        </span>
                      </div>
                      {record.nextStep && (
                        <div className="hidden lg:block shrink-0">
                          <Badge variant="outline" className="text-xs">
                            <AlertCircle className="w-3 h-3 mr-1" /> {record.nextStep}
                          </Badge>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Offer Compare */}
          <FadeIn delay={0.1}>
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                  <BarChart3 className="w-5 h-5 text-theme-gold" /> Offer 对比
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {offerCompare.map((offer) => (
                    <div key={offer.company} className="rounded-lg border border-border/50" style={{ padding: 'var(--spacing-md)' }}>
                      <h4 className="font-semibold mb-2" style={{ fontSize: 'var(--font-size-label)' }}>{offer.company}</h4>
                      <div className="space-y-1.5" style={{ fontSize: 'var(--font-size-small)' }}>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">薪资</span>
                          <span className="font-medium">{offer.salary}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">城市</span>
                          <span className="font-medium">{offer.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">成长空间</span>
                          <span className="font-medium text-success">{offer.growth}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">工作生活平衡</span>
                          <span className={`font-medium ${offer.balance === '中' ? 'text-warning' : 'text-destructive'}`}>{offer.balance}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">技术氛围</span>
                          <span className="font-medium text-success">{offer.tech}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Onboarding Checklist */}
          <FadeIn delay={0.2}>
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ fontSize: 'var(--font-size-body)' }}>
                  <FileText className="w-5 h-5 text-info" /> 入职材料清单
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {onboardingChecklist.map((item) => {
                    const checked = checkedItems.has(item.id);
                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 rounded px-2 py-1"
                        style={{ fontSize: 'var(--font-size-label)' }}
                        onClick={() => toggleItem(item.id)}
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
                <p className="text-muted-foreground mt-3" style={{ fontSize: 'var(--font-size-small)' }}>
                  已准备 {checkedItems.size}/{onboardingChecklist.length} 项
                </p>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
