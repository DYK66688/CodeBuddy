import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { FadeIn, Stagger } from '@/components/MotionPrimitives';
import { mockActivities } from '@/lib/mock-data';
import {
  CalendarDays,
  Bell,
  Users,
  MapPin,
  Download,
  Send,
  Plus,
  CheckCircle2,
  Clock,
  QrCode,
} from 'lucide-react';

const statusLabels: Record<string, string> = {
  upcoming: '即将开始',
  ongoing: '进行中',
  completed: '已结束',
};

const statusColors: Record<string, string> = {
  upcoming: 'bg-info/10 text-info',
  ongoing: 'bg-success/10 text-success',
  completed: 'bg-muted text-muted-foreground',
};

export default function Activities() {
  const [activities] = useState(mockActivities);
  const [notifiedIds, setNotifiedIds] = useState<Set<string>>(new Set(['1', '2', '3']));

  const handleNotify = (id: string) => {
    setNotifiedIds((prev) => new Set(prev).add(id));
  };

  return (
    <div style={{ padding: 'var(--spacing-xl)', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <FadeIn>
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="font-bold" style={{ fontSize: 'var(--font-size-headline)' }}>活动统筹中心</h1>
            <p className="text-muted-foreground mt-1" style={{ fontSize: 'var(--font-size-body)' }}>
              活动日历管理、一键群发通知、报名签到自动汇总
            </p>
          </div>
          <Button className="cursor-pointer">
            <Plus className="w-4 h-4 mr-2" />
            创建活动
          </Button>
        </div>
      </FadeIn>

      {/* Automation Workflow Banner */}
      <FadeIn>
        <Card className="border-primary/20 bg-primary/5 mb-8">
          <CardContent style={{ padding: 'var(--spacing-lg)' }}>
            <div className="flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10">
                  <CalendarDays className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold" style={{ fontSize: 'var(--font-size-label)' }}>创建活动</p>
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>填写基本信息</p>
                </div>
              </div>
              <div className="text-muted-foreground">→</div>
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/10">
                  <Bell className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold" style={{ fontSize: 'var(--font-size-label)' }}>自动通知</p>
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>一键群发报名通知</p>
                </div>
              </div>
              <div className="text-muted-foreground">→</div>
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-success/10">
                  <QrCode className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="font-semibold" style={{ fontSize: 'var(--font-size-label)' }}>签到汇总</p>
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>扫码签到自动统计</p>
                </div>
              </div>
              <div className="text-muted-foreground">→</div>
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-info/10">
                  <Download className="w-5 h-5 text-info" />
                </div>
                <div>
                  <p className="font-semibold" style={{ fontSize: 'var(--font-size-label)' }}>导出报告</p>
                  <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-small)' }}>报名出勤一键导出</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </FadeIn>

      {/* Activity Cards */}
      <Stagger>
        <div className="space-y-4">
          {activities.map((activity) => (
            <Card key={activity.id} className="border-border/50 hover:shadow-md transition-shadow">
              <CardContent style={{ padding: 'var(--spacing-lg)' }}>
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Left: Activity Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold" style={{ fontSize: 'var(--font-size-body)' }}>{activity.title}</h3>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium ${statusColors[activity.status]}`} style={{ fontSize: 'var(--font-size-small)' }}>
                        {statusLabels[activity.status]}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-3" style={{ fontSize: 'var(--font-size-label)' }}>{activity.description}</p>
                    <div className="flex items-center gap-4 flex-wrap" style={{ fontSize: 'var(--font-size-small)' }}>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" /> {activity.date}
                      </span>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="w-3.5 h-3.5" /> {activity.location}
                      </span>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Users className="w-3.5 h-3.5" /> {activity.organizer}
                      </span>
                    </div>
                  </div>

                  {/* Right: Stats + Actions */}
                  <div className="flex items-center gap-6">
                    {/* Registration Progress */}
                    <div className="text-center min-w-[100px]">
                      <p className="text-muted-foreground mb-1" style={{ fontSize: 'var(--font-size-small)' }}>报名进度</p>
                      <p className="font-bold" style={{ fontSize: 'var(--font-size-title)' }}>
                        {activity.participants}<span className="text-muted-foreground font-normal" style={{ fontSize: 'var(--font-size-label)' }}>/{activity.maxParticipants}</span>
                      </p>
                      <Progress value={(activity.participants / activity.maxParticipants) * 100} className="h-1.5 mt-1" />
                    </div>

                    {/* Check-in */}
                    {activity.status !== 'upcoming' && (
                      <div className="text-center min-w-[80px]">
                        <p className="text-muted-foreground mb-1" style={{ fontSize: 'var(--font-size-small)' }}>签到率</p>
                        <p className="font-bold text-success" style={{ fontSize: 'var(--font-size-title)' }}>
                          {activity.checkInCount > 0 ? Math.round((activity.checkInCount / activity.participants) * 100) : 0}%
                        </p>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant={notifiedIds.has(activity.id) ? 'secondary' : 'default'}
                        size="sm"
                        className="cursor-pointer"
                        onClick={() => handleNotify(activity.id)}
                        disabled={notifiedIds.has(activity.id)}
                      >
                        {notifiedIds.has(activity.id) ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 mr-1" /> 已通知
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-1" /> 群发通知
                          </>
                        )}
                      </Button>
                      <Button variant="outline" size="sm" className="cursor-pointer">
                        <Download className="w-4 h-4 mr-1" /> 导出
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Stagger>

      {/* Summary */}
      <FadeIn delay={0.2}>
        <div className="mt-8 grid grid-cols-3 gap-4">
          <Card className="border-border/50">
            <CardContent style={{ padding: 'var(--spacing-lg)' }} className="text-center">
              <p className="font-bold text-theme-blue" style={{ fontSize: 'var(--font-size-headline)' }}>3</p>
              <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-label)' }}>活跃活动</p>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent style={{ padding: 'var(--spacing-lg)' }} className="text-center">
              <p className="font-bold text-success" style={{ fontSize: 'var(--font-size-headline)' }}>348</p>
              <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-label)' }}>总报名人次</p>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent style={{ padding: 'var(--spacing-lg)' }} className="text-center">
              <p className="font-bold text-accent" style={{ fontSize: 'var(--font-size-headline)' }}>91%</p>
              <p className="text-muted-foreground" style={{ fontSize: 'var(--font-size-label)' }}>平均签到率</p>
            </CardContent>
          </Card>
        </div>
      </FadeIn>
    </div>
  );
}
