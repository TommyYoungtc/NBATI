# 🏀 HoopType 32 — NBA 球星人格测试

> 20 道题，看看你的球场人格最像哪位 NBA 球星。
>
> ⚠️ **仅供娱乐**，不代表真实心理测评，与 NBA™ 或球员本人无官方关联。

## 产品定位

HoopType 32 是一个趣味人格测试网站，风格类似 SBTI/MBTI，但主题是 NBA 球星人格映射。适合球迷自我探索和社交媒体分享。

## 技术栈

- **HTML5** — 单页应用结构
- **CSS3** — 移动优先、卡片式、渐变色设计
- **JavaScript (Vanilla)** — 全部交互逻辑，无外部依赖
- **无后端、无数据库、无登录、无外部 API**

## 文件结构

```
sbti_test_site/
├── index.html      # 主页（首页 + 测试 + 结果，SPA）
├── style.css       # 全部样式
├── script.js       # 题目数据、结果映射、渲染引擎
└── README.md       # 本文件
```

## 核心算法

### 五个二分维度

| 维度 | 方向一 | 方向二 |
|------|--------|--------|
| 进攻定位 | C = Core Creator（持球核心） | R = Role / Off-ball（体系武器） |
| 优先目标 | S = Scorer（得分优先） | P = Playmaker（组织优先） |
| 决策风格 | X = Experimental（创造/冒险） | E = Efficient（稳定/高效） |
| 节奏偏好 | T = Turbo（快节奏/爆发） | H = Half-court（半场/掌控） |
| 表达气质 | F = Fire（外显/压迫感） | I = Ice（冷静/内敛） |

- 用户回答 20 道题，每选择一题累加对应维度分数
- 最终每对维度比较分数，生成 5 位人格代码
- 共 2⁵ = 32 种结果，映射到 32 位 NBA 球星

### 结果字段

每位球星包含：name, code, title, tagline, traits, strengths, blindspots, workStyle, relationshipStyle, shareText, gradient, emoji

## 本地运行

不需要任何服务器环境，直接在浏览器打开即可：

```
# 方法一：直接双击
双击 index.html 在浏览器中打开

# 方法二：如果安装了 live-server（推荐）
npx live-server
```

然后访问 `http://localhost:8080` 即可。

## 免责声明

- 本测试**仅供娱乐**，不构成任何心理或职业测评
- 球星人格映射基于**大众印象和球风标签**，不代表球员真实人格
- 与 NBA™、各球队及球员本人**无任何官方关联**
- 未使用任何 NBA 官方 Logo、球队 Logo 或球员真实照片

## 许可

MIT — 随便用，随便改，随便分享。
