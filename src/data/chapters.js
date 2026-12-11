export const chapters = [
  {
    id: 1,
    title: '米老师的新学期',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '2023 年 2 月 — 3 月',
    theme: '认识新老师，回到小一班',
    intro:
      '春节过完了，我回到幼儿园。林老师调走了，教室里站着一位扎马尾辫的新老师。她叫米老师。她的马尾辫好像会跳舞，她还记住了我的名字。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '早春的教室里，米老师扎着高高的马尾辫，蹲下来和佳宜、李文允打招呼',
    color: '#5B84A8',
    soft: '#E8F1F8'
  },
  {
    id: 2,
    title: '我们班的好朋友',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '2023 年 3 月 — 4 月',
    theme: '一天一天，朋友越来越多',
    intro:
      '李文允有一个好消息，魏佳悦有一个春天计划，方嘉桐的爸爸会造汽车，杨依鹿穿着公主裙来了，张申浦又想当英雄。小一班的一天，怎么这么热闹。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '春天的小一班手工桌旁，四个小朋友一起做纸花，桌上摆着剪刀、彩纸和一个纸盒',
    color: '#C77B8B',
    soft: '#FBE9EC'
  },
  {
    id: 3,
    title: '幼儿园里的小发现',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '2023 年 4 月 — 6 月',
    theme: '春天、种子、雨和会转的轮子',
    intro:
      '春天跑进了幼儿园。小草从砖缝里钻出来，种子在湿棉花里悄悄长大，雨天的教室也有新玩法。我画了一张画，画里有五个朋友。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '春天的幼儿园窗台上，一排透明小杯里泡着正在发芽的黄豆，窗外开着白色小花',
    color: '#6F8A63',
    soft: '#EDF2E8'
  },
  {
    id: 4,
    title: '帐篷里的周末',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '2023 年 6 月',
    theme: '露营、钓鱼、烤红薯和暖暖的篝火',
    intro:
      '爸爸说，这个周末去郊外露营。我们自己收拾小背包，和朋友们一起搭帐篷。李文允爸爸钓了鱼，我们烤了红薯。方嘉桐看着篝火，忽然紧张起来。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '傍晚的草地上搭起两顶帐篷，大人在远处的篝火旁忙碌，四个小朋友坐在野餐垫上',
    color: '#C4703E',
    soft: '#F9ECDF'
  },
  {
    id: 5,
    title: '我们长大了一点点',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '2023 年 6 月 — 7 月',
    theme: '把小班下学期装进小口袋',
    intro:
      '露营回来以后，大家记住的事情都不一样。米老师也会有小烦恼，李文允教我听音乐。学期快结束了，我们想给米老师一个惊喜，也想对她说：明年见。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '初夏的幼儿园院子里，四个小朋友围着米老师，米老师的马尾辫被风吹起来，大家都笑着',
    color: '#8B74A8',
    soft: '#F1EAF7'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
