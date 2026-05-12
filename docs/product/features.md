# CampusFlow - 校园自动化平台

## 产品概述

CampusFlow 是一款面向大学生的全流程自动化工具平台，深度解决校园场景中的"重复劳动"与"信息散乱"痛点。覆盖活动统筹、学业材料、备考规划、实习就业、毕设管理五大核心场景，用自动化流程一次性替代手工操作，让校园生活更高效。

## 核心功能

### 1. 智能仪表盘 (Dashboard)
- 全局待办事项集中展示，按紧急程度自动排序
- 自动化流程运行状态实时监控
- 日历视图：活动/考试/截止日期一图尽览
- 智能提醒：关键节点自动推送通知

### 2. 活动统筹中心 (Activity Hub)
- 活动创建与日历管理
- 一键群发通知（支持多渠道）
- 报名表单自动生成
- 签到数据自动汇总与导出
- 活动进度可视化追踪

### 3. 学业材料助手 (Academic Assistant)
- 简历智能填充：多模板切换，一键填充经历
- 奖学金材料一键整理：自动归类、查缺补漏
- 文献分类管理：标签体系 + 智能分类

### 4. 备考规划引擎 (Exam Planner)
- 学习计划自动拆解：输入目标自动生成每日任务
- 每日打卡复盘：完成度追踪 + 数据可视化
- 考试倒计时：多考试并行管理
- 模拟考进度追踪

### 5. 实习就业追踪 (Career Tracker)
- 投递记录管理：状态追踪 + 时间线视图
- Offer 多维对比：薪资/城市/发展空间可视化
- 入职材料清单：自动生成 + 勾选确认

### 6. 毕设节点管家 (Thesis Manager)
- 开题结构生成器：输入方向自动生成大纲
- 节点提醒：开题/中期/答辩关键时间点自动提醒
- 答辩材料清单：自动生成 + 完成度追踪

## 用户故事

- 作为班委，我想一键群发活动通知并自动汇总报名结果，而不是在微信群一个个统计
- 作为备考党，我想输入考研目标后自动生成每日学习计划，而不是手动规划
- 作为求职者，我想统一管理所有投递记录并对比 Offer，而不是用散乱的 Excel
- 作为毕业生，我想自动生成开题大纲和答辩材料清单，而不是到处找模板
- 作为社团负责人，我想用签到系统自动汇总出勤，而不是手动点名统计

## 页面结构

```
/                    → Landing Page (产品介绍 + 核心场景展示)
/dashboard           → 仪表盘 (全局概览)
/activities          → 活动统筹中心
/activities/:id      → 活动详情
/academic            → 学业材料助手
/academic/resume     → 简历智能填充
/academic/scholarship → 奖学金材料整理
/exam                → 备考规划引擎
/exam/:id            → 备考计划详情
/career              → 实习就业追踪
/career/offers       → Offer 对比
/thesis              → 毕设节点管家
```

## 数据模型

### Activity (活动)
- id, title, description, date, location, status, organizer, participants[], notificationSent, checkInData

### ExamPlan (备考计划)
- id, name, examDate, subjects[], dailyTasks[], progress, countdown

### CareerRecord (投递记录)
- id, company, position, status, applyDate, interviewDates[], offerDetails

### Thesis (毕设项目)
- id, title, direction, milestones[], checklist[], currentStage

### Resume (简历)
- id, template, sections[], lastUpdated

## API 端点

- POST /api/activities - 创建活动
- GET /api/activities - 获取活动列表
- POST /api/exam-plans - 创建备考计划
- GET /api/exam-plans - 获取备考计划
- POST /api/career-records - 添加投递记录
- GET /api/career-records - 获取投递记录
- POST /api/thesis - 创建毕设项目
- GET /api/thesis - 获取毕设项目
