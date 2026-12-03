/**
 * My Korea Life - 网站核心交互脚本
 * 功能模块：
 * 1. 中韩双语字典与整站内容切换（默认简体中文）
 * 2. 顶部导航滚动高亮与移动端菜单控制
 * 3. 学习计划（韩语 / 英语 / Python）增删改查与进度计算
 * 4. 使用 localStorage 持久化学习任务与语言设置
 * 5. 滚动入场动画与联系表单示例反馈
 */

(function () {
  "use strict";

  const TASKS_STORAGE_KEY = "myKoreaLife_studyTasks_v1";
  const LANG_STORAGE_KEY = "myKoreaLife_lang_v1";
  const CATEGORIES = ["korean", "english", "python"];

  // 默认示例学习任务（中韩双语）
  const DEFAULT_TASKS = [
    {
      id: "kr-1",
      category: "korean",
      completed: true,
      isCustom: false,
      text: {
        zh: "每天背诵 20 个 TOPIK 核心词汇",
        ko: "매일 TOPIK 핵심 어휘 20개 암기하기"
      }
    },
    {
      id: "kr-2",
      category: "korean",
      completed: false,
      isCustom: false,
      text: {
        zh: "整理 3 组常用韩语助词与敬语表达",
        ko: "자주 쓰는 한국어 조사와 높임 표현 3가지 정리하기"
      }
    },
    {
      id: "kr-3",
      category: "korean",
      completed: false,
      isCustom: false,
      text: {
        zh: "完成 15 分钟韩语听力跟读练习",
        ko: "15분 동안 한국어 듣기 및 따라 말하기 연습하기"
      }
    },
    {
      id: "en-1",
      category: "english",
      completed: true,
      isCustom: false,
      text: {
        zh: "精读 1 篇英文短文并记录核心句型",
        ko: "영어 짧은 글 1편 정독하고 핵심 문장 정리하기"
      }
    },
    {
      id: "en-2",
      category: "english",
      completed: false,
      isCustom: false,
      text: {
        zh: "复习 30 个学术与日常高频英语单词",
        ko: "학술 및 일상 빈출 영어 단어 30개 복습하기"
      }
    },
    {
      id: "en-3",
      category: "english",
      completed: false,
      isCustom: false,
      text: {
        zh: "练习用英语撰写 5 句每日学习总结",
        ko: "영어로 하루 학습 요약 5문장 작성해 보기"
      }
    },
    {
      id: "py-1",
      category: "python",
      completed: true,
      isCustom: false,
      text: {
        zh: "巩固 Python 列表、字典与条件循环语法",
        ko: "Python 리스트, 딕셔너리, 조건문·반복문 복습하기"
      }
    },
    {
      id: "py-2",
      category: "python",
      completed: false,
      isCustom: false,
      text: {
        zh: "编写一个处理学习清单的小型函数练习",
        ko: "학습 목록을 처리하는 간단한 함수 프로그램 작성하기"
      }
    },
    {
      id: "py-3",
      category: "python",
      completed: false,
      isCustom: false,
      text: {
        zh: "学习文件读写与基础异常处理逻辑",
        ko: "파일 입출력과 기본 예외 처리 문법 익히기"
      }
    }
  ];

  // 整站中韩双语文本词典
  const I18N = {
    zh: {
      pageTitle: "My Korea Life | 我的韩国留学生活",
      "brand.subtitle": "我的韩国留学生活",
      "nav.home": "首页",
      "nav.about": "关于我",
      "nav.studyAbroad": "留学生活",
      "nav.planner": "学习计划",
      "nav.travel": "韩国旅行",
      "nav.contact": "联系方式",
      "nav.mainAria": "主导航",
      "nav.langAria": "切换为韩语或中文",
      "nav.menuAria": "打开或关闭导航菜单",

      "home.badge": "Vibe Coding 课程个人作品集 · 韩国大邱",
      "home.titleLocal": "我的韩国留学生活",
      "home.welcome":
        "你好！欢迎来到我的韩国留学个人主页。我是一名来自中国的留学生，目前在韩国大邱大学学习。这里记录着我的校园日常、语言与编程学习计划，以及对韩国城市的探索指南。",
      "home.ctaPlanner": "查看学习计划",
      "home.ctaAbout": "了解更多关于我",
      "home.statLocationLabel": "当前城市",
      "home.statLocationValue": "韩国 · 大邱",
      "home.statSchoolLabel": "就读院校",
      "home.statSchoolValue": "大邱大学",
      "home.statFocusLabel": "核心主题",
      "home.statFocusValue": "留学 · 学习 · 旅行",
      "home.visualTag": "留学手记 · 2026",
      "home.campusSvgAria": "大邱大学校园矢量插画",
      "home.visualTitle": "大邱大学校园生活",
      "home.visualSub": "语言提升 · 技术探索 · 跨文化体验",
      "home.visualPill": "中 / 한 双语",
      "home.floatLangTitle": "双语切换",
      "home.floatLangSub": "简体中文 & 한국어",
      "home.floatPlanTitle": "学习进度追踪",
      "home.floatPlanSub": "本地自动保存",

      "about.eyebrow": "个人介绍",
      "about.title": "关于我",
      "about.subtitle": "从中国来到韩国大邱大学求学，在跨文化环境中不断学习与成长。",
      "about.profileName": "来自中国的在韩留学生",
      "about.profileMeta": "韩国 · 大邱大学在读（个人信息占位可替换）",
      "about.profileBio":
        "目前在韩国大邱大学学习，正在通过系统化的课程与日常实践，提升跨语言沟通能力与数字工具应用能力。这个网站作为大学 Vibe Coding 课程作业，用于集中展示我的留学生活、学习管理与城市探索记录。",
      "about.tag1": "中国留学生",
      "about.tag2": "大邱大学",
      "about.tag3": "Vibe Coding 学习者",
      "about.introTitle": "个人简介",
      "about.introText":
        "来自中国的大学生，性格踏实，喜欢用结构化的方式规划日常学习与生活。姓名、年级等具体个人资料暂以占位说明呈现，后续可根据展示需要补充。",
      "about.eduTitle": "教育背景",
      "about.eduText":
        "现就读于韩国大邱大学（Daegu University）。具体主修专业、入学年份与学业成绩暂未公开，此处保留为“专业方向与学期信息待补充”占位区域。",
      "about.interestTitle": "学习兴趣",
      "about.interestText":
        "热衷于韩语与英语的双语学习，同时积极练习 Python 编程与网页开发基础，探索如何借助 AI 与编程工具提升学习效率。",
      "about.goalTitle": "未来目标",
      "about.goalText":
        "希望顺利完成在韩学业，打好中韩英多语言沟通与编程实践基础，积累更多独立开发小项目的经验，并在未来拓展国际化的职业发展方向。",

      "study.eyebrow": "校园与生活",
      "study.title": "留学生活",
      "study.subtitle": "围绕校园环境、宿舍日常、课堂学习与生活点滴，记录在韩国大邱的留学片段。",
      "study.campusBadge": "校园风光",
      "study.campusTitle": "大邱大学校园",
      "study.campusText":
        "开阔的校园空间、绿树成荫的步行道与安静的图书馆，为日常上课和自习提供了舒适的学习环境。",
      "study.campusMeta": "图书馆 · 教学楼 · 校园步道",
      "study.dormBadge": "住宿日常",
      "study.dormTitle": "宿舍与独立生活",
      "study.dormText":
        "在宿舍生活中学着合理安排作息、整理房间与处理日常琐事，也逐渐适应了跨文化交流与独立生活节奏。",
      "study.dormMeta": "规律作息 · 独立管理 · 宿舍交流",
      "study.learningBadge": "课堂学习",
      "study.learningTitle": "日常学习与课堂",
      "study.learningText":
        "白天参与大学课程与小组讨论，课后在自习室整理笔记、练习韩语表达，并逐步完成编程与网页课程作业。",
      "study.learningMeta": "专业课程 · 笔记整理 · 编程练习",
      "study.lifeBadge": "生活体验",
      "study.lifeTitle": "校园饮食与生活",
      "study.lifeText":
        "从校内食堂到周边咖啡馆，在学习之余体验韩国本地饮食文化与便利店日常，让留学生活更加充实立体。",
      "study.lifeMeta": "校园食堂 · 咖啡自习 · 日常探索",

      "planner.eyebrow": "任务与进度",
      "planner.title": "学习计划",
      "planner.subtitle":
        "围绕韩语、英语和 Python 制定阶段性学习任务，支持新增、勾选完成与删除，数据自动保存于浏览器本地。",
      "planner.overallTitle": "整体学习进度",
      "planner.categoryLabel": "选择学习分类",
      "planner.catKorean": "韩语",
      "planner.catEnglish": "英语",
      "planner.catPython": "Python",
      "planner.inputLabel": "输入学习任务",
      "planner.inputPlaceholder": "输入新的学习任务，例如：背诵 20 个韩语词汇",
      "planner.addBtn": "添加任务",
      "planner.resetBtn": "恢复默认示例任务",
      "planner.emptyList": "当前分类暂无任务，请在上方添加。",
      "planner.msgEmpty": "请先输入学习任务内容。",
      "planner.msgAdded": "已添加新的学习任务并保存到本地。",
      "planner.msgDeleted": "已删除该学习任务。",
      "planner.msgReset": "已恢复默认示例学习任务。",
      "planner.deleteAria": "删除任务",

      "travel.eyebrow": "城市指南",
      "travel.title": "韩国旅行",
      "travel.subtitle":
        "整理了首尔、釜山与大邱三座代表性韩国城市的风貌简介与旅行特色，作为后续探索韩国的参考指南。",
      "travel.featureLabel": "旅行特色",
      "travel.seoulName": "首尔",
      "travel.seoulTag": "首都都市",
      "travel.seoulDesc":
        "韩国的首都与文化中心，传统宫殿建筑与现代摩天大楼、繁华商圈交相辉映，交通网络发达，适合深入感受韩国历史与都市活力。",
      "travel.seoulFeature": "景福宫与北村韩屋、汉江公园夜景、弘大与明洞文化街区。",
      "travel.busanName": "釜山",
      "travel.busanTag": "海滨港城",
      "travel.busanDesc":
        "韩国著名的沿海港口城市，拥有开阔的海滩、依山而建的彩色村落与海鲜市场，整体节奏比首都更加舒缓悠闲。",
      "travel.busanFeature": "海云台与广安里海岸线、甘川文化村阶梯建筑、海港海鲜美食。",
      "travel.daeguName": "大邱",
      "travel.daeguTag": "求学所在",
      "travel.daeguDesc":
        "位于韩国东南部庆尚道地区的盆地城市，兼具浓厚的学院氛围与近代胡同文化，也是我目前留学生活的所在城市。",
      "travel.daeguFeature": "八公山自然风光、近代文化胡同、东城路商圈与咖啡文化。",

      "contact.eyebrow": "交流与联系",
      "contact.title": "联系方式",
      "contact.subtitle":
        "感谢浏览我的韩国留学个人网站。以下联系信息均为课程作业占位示例，后续可按需替换为真实信息。",
      "contact.emailLabel": "电子邮箱（占位）",
      "contact.emailValue": "待补充：可填写个人或校园联系邮箱",
      "contact.locationLabel": "所在学校与城市",
      "contact.locationValue": "韩国大邱 · 大邱大学（Daegu University）",
      "contact.socialLabel": "社交与主页（占位）",
      "contact.socialValue": "待补充：可放置个人作品集、博客或代码仓库链接",
      "contact.formTitle": "发送留言（界面示例）",
      "contact.formNote":
        "提示：本站为纯前端静态网页，未连接后端服务器，点击发送仅在本地展示提示效果。",
      "contact.nameLabel": "你的称呼",
      "contact.namePlaceholder": "请输入称呼",
      "contact.msgLabel": "留言内容",
      "contact.msgPlaceholder": "欢迎留下对网站的建议或交流内容",
      "contact.sendBtn": "模拟发送留言",
      "contact.emptyError": "请填写你的称呼和留言内容。",
      "contact.sentSuccess": "谢谢你，{name}！当前为静态界面演示，留言未提交至后端服务器。",

      "footer.desc": "我的韩国留学生活（Vibe Coding 课程作业）",
      "footer.note": "使用 HTML5 · CSS3 · 原生 JavaScript 构建 · 支持简体中文与韩语切换"
    },

    ko: {
      pageTitle: "My Korea Life | 나의 한국 유학 생활",
      "brand.subtitle": "나의 한국 유학 생활",
      "nav.home": "홈",
      "nav.about": "나에 대해",
      "nav.studyAbroad": "유학 생활",
      "nav.planner": "학습 계획",
      "nav.travel": "한국 여행",
      "nav.contact": "연락처",
      "nav.mainAria": "주 메뉴",
      "nav.langAria": "중국어 또는 한국어로 언어 전환",
      "nav.menuAria": "내비게이션 메뉴 열기 또는 닫기",

      "home.badge": "Vibe Coding 수업 개인 포트폴리오 · 한국 대구",
      "home.titleLocal": "나의 한국 유학 생활",
      "home.welcome":
        "안녕하세요! 저의 한국 유학 개인 웹사이트에 오신 것을 환영합니다. 저는 중국에서 온 유학생으로, 현재 한국 대구대학교에서 공부하고 있습니다. 이곳에 저의 캠퍼스 일상과 언어·프로그래밍 학습 계획, 그리고 한국 도시 탐방 가이드를 정리했습니다.",
      "home.ctaPlanner": "학습 계획 보기",
      "home.ctaAbout": "자기소개 더 보기",
      "home.statLocationLabel": "거주 도시",
      "home.statLocationValue": "한국 · 대구",
      "home.statSchoolLabel": "재학 학교",
      "home.statSchoolValue": "대구대학교",
      "home.statFocusLabel": "주요 주제",
      "home.statFocusValue": "유학 · 학습 · 여행",
      "home.visualTag": "유학 노트 · 2026",
      "home.campusSvgAria": "대구대학교 캠퍼스 일러스트",
      "home.visualTitle": "대구대학교 캠퍼스 생활",
      "home.visualSub": "언어 향상 · 기술 탐구 · 문화 교류",
      "home.visualPill": "중 / 한 이중언어",
      "home.floatLangTitle": "언어 전환",
      "home.floatLangSub": "중국어 간체 & 한국어",
      "home.floatPlanTitle": "학습 진도 관리",
      "home.floatPlanSub": "브라우저 자동 저장",

      "about.eyebrow": "자기소개",
      "about.title": "나에 대해",
      "about.subtitle": "중국에서 한국 대구대학교로 유학을 와서 새로운 환경 속에서 배우고 성장하고 있습니다.",
      "about.profileName": "중국에서 온 한국 유학생",
      "about.profileMeta": "한국 · 대구대학교 재학 중 (개인 정보 입력 예정)",
      "about.profileBio":
        "현재 한국 대구대학교에서 유학 생활을 하며, 체계적인 수업과 일상 속 경험을 통해 다국어 소통 능력과 디지털 도구 활용 역량을 키우고 있습니다. 이 웹사이트는 대학 Vibe Coding 수업 과제로 제작한 개인 포트폴리오입니다.",
      "about.tag1": "중국인 유학생",
      "about.tag2": "대구대학교",
      "about.tag3": "Vibe Coding 학습자",
      "about.introTitle": "개인 소개",
      "about.introText":
        "중국에서 온 대학생으로, 계획적으로 일상과 공부를 정리하는 것을 좋아합니다. 이름과 학년 등 구체적인 개인 정보는 추후 필요에 따라 채울 수 있도록 안내 문구로 구성했습니다.",
      "about.eduTitle": "학력 배경",
      "about.eduText":
        "현재 한국 대구대학교(Daegu University)에서 공부하고 있습니다. 구체적인 전공명, 입학 연도 및 성적 정보는 제공되지 않아 '전공 및 학기 정보 입력 예정' 영역으로 남겨 두었습니다.",
      "about.interestTitle": "학습 관심사",
      "about.interestText":
        "한국어와 영어의 균형 있는 학습에 관심이 많으며, Python 프로그래밍과 웹 개발 기초를 익히며 AI 및 개발 도구로 학습 효율을 높이는 데 흥미를 가지고 있습니다.",
      "about.goalTitle": "향후 목표",
      "about.goalText":
        "한국에서의 학업을 성실히 마치고, 중국어·한국어·영어 소통 능력과 프로그래밍 실력을 함께 쌓아 앞으로 더 넓은 국제 무대에서 성장하는 것이 목표입니다.",

      "study.eyebrow": "유학과 일상",
      "study.title": "유학 생활",
      "study.subtitle": "캠퍼스 풍경, 기숙사 생활, 수업과 자기주도 학습, 그리고 한국에서의 소소한 일상을 담았습니다.",
      "study.campusBadge": "캠퍼스",
      "study.campusTitle": "대구대학교 캠퍼스",
      "study.campusText":
        "넓고 쾌적한 캠퍼스 공간과 푸른 산책로, 조용한 도서관 덕분에 매일 수업에 참여하고 자습하기 좋은 환경이 갖추어져 있습니다.",
      "study.campusMeta": "도서관 · 강의동 · 캠퍼스 산책로",
      "study.dormBadge": "기숙사",
      "study.dormTitle": "기숙사와 자립 생활",
      "study.dormText":
        "기숙사에서 생활하며 스스로 일과를 계획하고 방을 정리하는 법을 배우고 있으며, 다양한 친구들과의 교류에도 익숙해지고 있습니다.",
      "study.dormMeta": "규칙적인 생활 · 자기 관리 · 기숙사 교류",
      "study.learningBadge": "일상 학습",
      "study.learningTitle": "수업과 자기주도 학습",
      "study.learningText":
        "낮에는 대학 강의와 조별 활동에 참여하고, 방과 후에는 복습 노트를 정리하며 한국어 표현과 프로그래밍 과제를 꾸준히 연습합니다.",
      "study.learningMeta": "전공 수업 · 노트 정리 · 코딩 연습",
      "study.lifeBadge": "한국 일상",
      "study.lifeTitle": "캠퍼스 식사와 생활 문화",
      "study.lifeText":
        "학생식당의 식사부터 캠퍼스 주변 카페에서의 공부까지, 공부 틈틈이 한국의 일상 문화를 경험하며 알찬 유학 생활을 보내고 있습니다.",
      "study.lifeMeta": "학생식당 · 카페 공부 · 일상 탐방",

      "planner.eyebrow": "과제와 진도",
      "planner.title": "학습 계획",
      "planner.subtitle":
        "한국어, 영어, Python 세 가지 분야로 학습 과제를 관리해 보세요. 과제 추가, 완료 체크, 삭제 내역이 브라우저에 자동 저장됩니다.",
      "planner.overallTitle": "전체 학습 진도",
      "planner.categoryLabel": "학습 분류 선택",
      "planner.catKorean": "한국어",
      "planner.catEnglish": "영어",
      "planner.catPython": "Python",
      "planner.inputLabel": "학습 과제 입력",
      "planner.inputPlaceholder": "새 학습 과제를 입력하세요 (예: 한국어 단어 20개 암기)",
      "planner.addBtn": "과제 추가",
      "planner.resetBtn": "기본 예시 과제로 초기화",
      "planner.emptyList": "등록된 학습 과제가 없습니다. 위에서 새 과제를 추가해 보세요.",
      "planner.msgEmpty": "학습 과제 내용을 먼저 입력해 주세요.",
      "planner.msgAdded": "새 학습 과제가 추가되어 로컬에 저장되었습니다.",
      "planner.msgDeleted": "해당 학습 과제가 삭제되었습니다.",
      "planner.msgReset": "기본 예시 학습 과제로 초기화되었습니다.",
      "planner.deleteAria": "과제 삭제",

      "travel.eyebrow": "도시 가이드",
      "travel.title": "한국 여행",
      "travel.subtitle":
        "서울, 부산, 대구 세 대표 도시의 특징과 여행 포인트를 정리한 한국 도시 소개 가이드입니다.",
      "travel.featureLabel": "여행 포인트",
      "travel.seoulName": "서울",
      "travel.seoulTag": "수도 도시",
      "travel.seoulDesc":
        "한국의 수도이자 문화·교통의 중심지로, 고궁의 전통미와 현대적인 빌딩 숲, 활기찬 거리가 조화롭게 어우러져 한국의 역사와 도시 문화를 함께 느끼기 좋습니다.",
      "travel.seoulFeature": "경복궁과 북촌 한옥마을, 한강공원 야경, 홍대·명동 문화 거리.",
      "travel.busanName": "부산",
      "travel.busanTag": "해양 항구 도시",
      "travel.busanDesc":
        "탁 트인 바다와 산자락을 따라 이어진 마을, 활기찬 항구 시장이 매력적인 한국 대표 해변 도시로 수도보다 한결 여유로운 분위기를 느낄 수 있습니다.",
      "travel.busanFeature": "해운대와 광안리 해변, 감천문화마을 계단 풍경, 항구 해산물 먹거리.",
      "travel.daeguName": "대구",
      "travel.daeguTag": "유학 도시",
      "travel.daeguDesc":
        "경상권에 위치한 분지 도시로, 학구적인 대학가 분위기와 근대 문화 골목이 살아 있으며 현재 제가 유학 생활을 하고 있는 곳입니다.",
      "travel.daeguFeature": "팔공산 자연 경관, 근대문화골목, 동성로 거리와 카페 문화.",

      "contact.eyebrow": "소통하기",
      "contact.title": "연락처",
      "contact.subtitle":
        "저의 한국 유학 개인 웹사이트를 방문해 주셔서 감사합니다. 아래 연락처는 과제용 예시 문구이며, 필요에 따라 실제 정보로 교체할 수 있습니다.",
      "contact.emailLabel": "이메일 (예시 문구)",
      "contact.emailValue": "입력 예정: 개인 또는 학교 이메일 주소를 등록할 수 있습니다",
      "contact.locationLabel": "재학 학교 및 도시",
      "contact.locationValue": "한국 대구 · 대구대학교 (Daegu University)",
      "contact.socialLabel": "SNS 및 홈페이지 (예시 문구)",
      "contact.socialValue": "입력 예정: 개인 포트폴리오, 블로그 또는 코드 저장소 링크 자리",
      "contact.formTitle": "메시지 남기기 (화면 예시)",
      "contact.formNote":
        "안내: 이 사이트는 백엔드 서버가 없는 정적 웹페이지이므로, 전송 시 브라우저 내 안내 메시지만 표시됩니다.",
      "contact.nameLabel": "작성자 이름",
      "contact.namePlaceholder": "이름 또는 닉네임을 입력하세요",
      "contact.msgLabel": "메시지 내용",
      "contact.msgPlaceholder": "웹사이트에 대한 의견이나 응원 메시지를 남겨 보세요",
      "contact.sendBtn": "메시지 전송 예시",
      "contact.emptyError": "이름과 메시지 내용을 모두 입력해 주세요.",
      "contact.sentSuccess": "감사합니다, {name}님! 정적 페이지 예시이므로 메시지가 서버로 전송되지는 않았습니다.",

      "footer.desc": "나의 한국 유학 생활 (Vibe Coding 수업 과제)",
      "footer.note": "HTML5 · CSS3 · 바닐라 JavaScript 제작 · 중국어 간체 및 한국어 전환 지원"
    }
  };

  // DOM 元素引用
  const siteHeader = document.querySelector(".site-header");
  const langToggleBtn = document.getElementById("langToggle");
  const menuToggleBtn = document.getElementById("menuToggle");
  const navLinksContainer = document.getElementById("navLinks");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const taskForm = document.getElementById("taskForm");
  const taskCategorySelect = document.getElementById("taskCategory");
  const taskInput = document.getElementById("taskInput");
  const formFeedback = document.getElementById("formFeedback");
  const resetTasksBtn = document.getElementById("resetTasksBtn");

  const overallStatsText = document.getElementById("overallStatsText");
  const overallPercent = document.getElementById("overallPercent");
  const overallProgressBar = document.getElementById("overallProgressBar");
  const overallProgressBarWrap = document.getElementById("overallProgressBarWrap");

  const contactForm = document.getElementById("contactForm");
  const visitorNameInput = document.getElementById("visitorName");
  const visitorMsgInput = document.getElementById("visitorMsg");
  const contactFeedback = document.getElementById("contactFeedback");

  // 应用状态
  let currentLang = loadLanguage();
  let tasks = loadTasks();

  /**
   * 安全读取 localStorage 中的语言设置，默认返回简体中文 ("zh")
   */
  function loadLanguage() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === "ko" || saved === "zh" ? saved : "zh";
    } catch (error) {
      return "zh";
    }
  }

  /**
   * 保存语言设置到 localStorage
   */
  function saveLanguage(lang) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (error) {
      // 忽略存储受限环境下的异常
    }
  }

  /**
   * 深拷贝默认任务，避免直接修改常量
   */
  function cloneDefaultTasks() {
    return DEFAULT_TASKS.map((task) => ({
      id: task.id,
      category: task.category,
      completed: task.completed,
      isCustom: task.isCustom,
      text: { ...task.text }
    }));
  }

  /**
   * 从 localStorage 加载学习任务；若无数据或格式异常则初始化默认任务
   */
  function loadTasks() {
    try {
      const raw = localStorage.getItem(TASKS_STORAGE_KEY);
      if (!raw) {
        const defaults = cloneDefaultTasks();
        saveTasks(defaults);
        return defaults;
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return cloneDefaultTasks();
      }
      return parsed;
    } catch (error) {
      return cloneDefaultTasks();
    }
  }

  /**
   * 将当前任务列表保存到 localStorage
   */
  function saveTasks(taskList) {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(taskList));
    } catch (error) {
      // 忽略存储受限环境下的异常
    }
  }

  /**
   * 获取指定键的当前语言文案
   */
  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.zh[key] || "";
  }

  /**
   * 应用整站语言翻译（文本、占位符、无障碍标签、页面标题）
   */
  function applyLanguage() {
    document.documentElement.lang = currentLang === "ko" ? "ko" : "zh-CN";
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const translated = t(key);
      if (translated) {
        el.textContent = translated;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const translated = t(key);
      if (translated) {
        el.setAttribute("placeholder", translated);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const translated = t(key);
      if (translated) {
        el.setAttribute("aria-label", translated);
      }
    });

    // 更新语言切换按钮高亮状态
    document.querySelectorAll("[data-lang-badge]").forEach((badge) => {
      const badgeLang = badge.getAttribute("data-lang-badge");
      badge.classList.toggle("active", badgeLang === currentLang);
    });

    // 清空临时提示信息，避免跨语言残留
    setFormFeedback("", false);
    setContactFeedback("", false);

    // 重新渲染任务列表与进度统计
    renderTasks();
  }

  /**
   * 显示学习计划表单反馈信息
   */
  function setFormFeedback(message, isError) {
    formFeedback.textContent = message;
    formFeedback.classList.toggle("error", Boolean(isError));
  }

  /**
   * 显示联系表单反馈信息
   */
  function setContactFeedback(message, isError) {
    contactFeedback.textContent = message;
    contactFeedback.classList.toggle("error", Boolean(isError));
  }

  /**
   * 渲染三个分类的学习任务及整体/分类进度
   */
  function renderTasks() {
    let totalCount = tasks.length;
    let totalDone = 0;

    CATEGORIES.forEach((category) => {
      const listEl = document.getElementById(`list-${category}`);
      const statsEl = document.getElementById(`stats-${category}`);
      const barEl = document.getElementById(`bar-${category}`);

      const categoryTasks = tasks.filter((item) => item.category === category);
      const doneCount = categoryTasks.filter((item) => item.completed).length;
      const count = categoryTasks.length;
      const percent = count === 0 ? 0 : Math.round((doneCount / count) * 100);

      totalDone += doneCount;

      statsEl.textContent = `${doneCount} / ${count} · ${percent}%`;
      barEl.style.width = `${percent}%`;

      listEl.innerHTML = "";

      if (count === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "task-empty";
        emptyItem.textContent = t("planner.emptyList");
        listEl.appendChild(emptyItem);
        return;
      }

      categoryTasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = `task-item${task.completed ? " completed" : ""}`;

        const label = document.createElement("label");
        label.className = "task-label";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = Boolean(task.completed);
        checkbox.addEventListener("change", () => toggleTask(task.id));

        const textSpan = document.createElement("span");
        textSpan.className = "task-text";
        textSpan.textContent = task.isCustom
          ? task.customText
          : (task.text && task.text[currentLang]) || "";

        label.appendChild(checkbox);
        label.appendChild(textSpan);

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "task-delete-btn";
        deleteBtn.textContent = "×";
        deleteBtn.setAttribute("aria-label", t("planner.deleteAria"));
        deleteBtn.title = t("planner.deleteAria");
        deleteBtn.addEventListener("click", () => deleteTask(task.id));

        li.appendChild(label);
        li.appendChild(deleteBtn);
        listEl.appendChild(li);
      });
    });

    const overallPct = totalCount === 0 ? 0 : Math.round((totalDone / totalCount) * 100);
    overallPercent.textContent = `${overallPct}%`;
    overallProgressBar.style.width = `${overallPct}%`;
    overallProgressBarWrap.setAttribute("aria-valuenow", String(overallPct));

    if (currentLang === "ko") {
      overallStatsText.textContent = `전체 ${totalCount}개 중 ${totalDone}개 완료`;
    } else {
      overallStatsText.textContent = `已完成 ${totalDone} / ${totalCount} 项任务`;
    }
  }

  /**
   * 切换任务完成状态
   */
  function toggleTask(taskId) {
    tasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    saveTasks(tasks);
    renderTasks();
  }

  /**
   * 删除指定任务
   */
  function deleteTask(taskId) {
    tasks = tasks.filter((task) => task.id !== taskId);
    saveTasks(tasks);
    renderTasks();
    setFormFeedback(t("planner.msgDeleted"), false);
  }

  /**
   * 添加自定义学习任务
   */
  function handleAddTask(event) {
    event.preventDefault();
    const rawText = taskInput.value.trim();

    if (!rawText) {
      setFormFeedback(t("planner.msgEmpty"), true);
      taskInput.focus();
      return;
    }

    const newTask = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      category: taskCategorySelect.value,
      completed: false,
      isCustom: true,
      customText: rawText
    };

    tasks.push(newTask);
    saveTasks(tasks);
    taskInput.value = "";
    renderTasks();
    setFormFeedback(t("planner.msgAdded"), false);
  }

  /**
   * 恢复默认示例学习任务
   */
  function handleResetTasks() {
    tasks = cloneDefaultTasks();
    saveTasks(tasks);
    renderTasks();
    setFormFeedback(t("planner.msgReset"), false);
  }

  /**
   * 切换移动端导航抽屉状态
   */
  function toggleMobileMenu(forceClose) {
    const shouldOpen = forceClose === true ? false : !navLinksContainer.classList.contains("open");
    navLinksContainer.classList.toggle("open", shouldOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(shouldOpen));
  }

  /**
   * 根据当前滚动位置更新顶部样式和激活导航项
   */
  function handleScrollHighlight() {
    const scrollY = window.scrollY;
    siteHeader.classList.toggle("scrolled", scrollY > 12);

    let activeId = "home";
    const offset = 130;

    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        activeId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-section") === activeId);
    });
  }

  /**
   * 初始化滚动入场动画
   */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /**
   * 处理联系表单模拟提交
   */
  function handleContactSubmit(event) {
    event.preventDefault();
    const name = visitorNameInput.value.trim();
    const message = visitorMsgInput.value.trim();

    if (!name || !message) {
      setContactFeedback(t("contact.emptyError"), true);
      return;
    }

    const successText = t("contact.sentSuccess").replace("{name}", name);
    setContactFeedback(successText, false);
    contactForm.reset();
  }

  // 事件绑定
  langToggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "ko" : "zh";
    saveLanguage(currentLang);
    applyLanguage();
  });

  menuToggleBtn.addEventListener("click", () => toggleMobileMenu());

  navLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(true));
  });

  taskForm.addEventListener("submit", handleAddTask);
  resetTasksBtn.addEventListener("click", handleResetTasks);
  contactForm.addEventListener("submit", handleContactSubmit);

  window.addEventListener("scroll", handleScrollHighlight, { passive: true });

  // 初始化页面
  applyLanguage();
  handleScrollHighlight();
  initScrollReveal();
})();
