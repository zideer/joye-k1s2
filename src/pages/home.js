import { chapters } from '../data/chapters.js';
import { friends } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryById, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const coreIds = ['liwenyun', 'weijiayue', 'fangjiatong'];
const otherIds = ['yangyilu', 'zhangshenpu'];
const friendById = (id) => friends.find((friend) => friend.id === id);

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 小一班 · 2022—2023 学年下学期</p>
      <h1 class="hero__title">你好，米老师！<br /><span class="hero__name">我是于佳宜。</span></h1>
      <p class="hero__subtitle">新学期来了，新老师来了，我和好朋友们也有了好多新故事。这个春天，我们还要一起去搭帐篷、看小鱼、烤红薯！</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 开始读我的故事</a>
        <a class="button button--ghost" href="#/characters">${icon('user')} 认识我的朋友们</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>35</strong><span>篇成长日记</span></div>
        <div><strong>5</strong><span>个故事章节</span></div>
        <div><strong>6</strong><span>位小一班朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="早春的幼儿园门口，米老师扎着高高的马尾辫蹲下来和佳宜打招呼，李文允、魏佳悦、方嘉桐背着书包在旁边笑着看她" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 米老师来啦</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('clover')} 小一班</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“她的马尾辫会甩。”</p>
        <span>—— 于佳宜，3 岁 9 个月</span>
      </div>
    </div>
  </section>
`;

const semesterIntro = () => `
  <section class="section semester-intro" id="semester">
    <p class="eyebrow"><span class="eyebrow__line"></span>这个学期</p>
    <h2>从一声“早上好”，到一句“明年见”</h2>
    <p class="semester-intro__lead">2023 年 2 月到 7 月。开学时，教室里站着一位新老师；放假前，我们已经会一起搭帐篷、烤红薯、看星星。中间隔着的，是 35 个普通又不太普通的日子。</p>
    <div class="semester-intro__meta">
      <div><span>时间</span><p>2023 年 2 月 — 7 月</p></div>
      <div><span>年龄</span><p>3 岁 9 个月 → 4 岁</p></div>
      <div><span>新老师</span><p>米老师 · 马尾辫会跳舞</p></div>
      <div><span>大事件</span><p>春天的种子 · 帐篷里的周末</p></div>
    </div>
  </section>
`;

const teacherFeature = () => {
  const teacher = friends[0];
  return `
    <section class="section teacher-feature" id="teacher-mi">
      <div class="teacher-feature__grid">
        <figure class="teacher-feature__portrait">
          <img src="${asset('images/characters/teacher-mi.webp')}" alt="米老师：扎着高高的马尾辫、穿米白色针织开衫、别着向日葵胸针的年轻女老师，笑着蹲下来" width="900" height="1200" loading="lazy" />
          <figcaption>米老师 · 小一班新班主任</figcaption>
        </figure>
        <div class="teacher-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>新来的班主任</p>
          <h2>她的马尾辫，会跳舞</h2>
          <span class="tag" style="--tag-color:#C77B8B;--tag-soft:#FBE9EC">“米饭的米”</span>
          <p>林老师调走了。开学那天，教室门口站着一位扎马尾辫的老师。她一转身，那条“马尾巴”就“啪”地甩到另一边去。她叫米老师，米饭的米。她会蹲下来和小朋友一样高，会记住谁的小杯子是什么颜色，也会在笑的时候，让整个教室都跟着笑起来。</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“因为它要看着你们呀。”</p>
          </blockquote>
          <ul class="trait-list" aria-label="米老师的样子">
            <li>爱笑</li>
            <li>会玩游戏</li>
            <li>记得每个名字</li>
            <li>有自己的小原则</li>
          </ul>
          <a class="text-link" href="#/characters#teacher-mi">认识米老师 ${icon('arrowRight')}</a>
        </div>
      </div>
      <p class="teacher-feature__note">${icon('leaf')} 米老师的样子一直很清楚：高高的马尾辫、米白色针织开衫、一枚小小的向日葵胸针。从二月到七月，她都在。</p>
    </section>
  `;
};

const joyeIntro = () => {
  const joye = friendById('joye');
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个还很小，但每天都在长大一点点的女孩</h2>
        <p>她喜欢小书包、滑梯和画画。她会想妈妈，会着急，也会在害怕的时候，再试一次。这个学期，她还学会了等一颗种子发芽。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · 3 岁 9 个月 → 4 岁</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识小一班的朋友们 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const characterCard = (friend) => `
  <a class="character-card" href="#/characters#${friend.id}" style="--character-color:${friend.color};--character-soft:${friend.soft}">
    <div class="character-card__image">
      <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
      <span class="character-card__badge">${friend.badge}</span>
    </div>
    <div class="character-card__body">
      <h3>${friend.name}<small>${friend.age}</small></h3>
      <p>${escapeHTML(friend.tagline)}</p>
      <span class="character-card__more">${icon('arrowRight')}</span>
    </div>
  </a>
`;

const characterCards = () => `
  <section class="section characters-preview">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>我的好朋友们</p>
        <h2>三个人，三种小小的样子</h2>
        <p>他们不一样，所以在一起的时候，一天会变得长一点，也会变得好玩一点。</p>
      </div>
      <a class="text-link" href="#/characters">看看他们的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--three">
      ${coreIds.map((id) => characterCard(friendById(id))).join('')}
    </div>
    <div class="classmates-strip">
      <div class="classmates-strip__head">
        <h3>同班的其他朋友</h3>
        <p>一个喜欢公主裙，一个想当超级英雄。小一班的故事里，他们也在。</p>
      </div>
      <div class="character-grid character-grid--two">
        ${otherIds.map((id) => characterCard(friendById(id))).join('')}
      </div>
    </div>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>幼儿园小班下学期，分成五段小路</h2>
      <p>每一段都有自己的天气、问题和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>35 篇小日记</p>
        <h2>从春天到夏天，一眼看见</h2>
        <p>从第一声“米老师”，到夏天的一包向日葵种子。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="35 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从一声“米老师”开始</strong>
        <p>如果你不知道从哪里读起，可以从第一篇，也可以随手翻开一页。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>最近的三篇</h3>
        <span>学期快结束了，我们想给米老师一个惊喜</span>
      </div>
      <div class="story-grid story-grid--three">
        ${stories.slice(-3).map((story) => storyCard(story)).join('')}
      </div>
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const campingFeature = () => {
  const campStories = [22, 23, 24, 25, 26, 27, 28].map((id) => getStoryById(id));
  return `
    <section class="section camping-feature" id="camping">
      <div class="camping-feature__banner">
        <img src="${asset('images/chapters/chapter-4.webp')}" alt="傍晚的草地上搭起一顶顶帐篷，远处的大人守着篝火，四个小朋友坐在野餐垫上" width="1536" height="1024" loading="lazy" />
        <div class="camping-feature__banner-text">
          <span class="camping-feature__badge">${icon('tent')} 第四章 · 第 22—28 篇</span>
          <h2>帐篷里的周末</h2>
          <p>佳宜和朋友们的露营故事：自己收背包、一起搭帐篷、在小溪边等鱼、在草地上找四叶草，还有那个把大家吓了一跳、又把大家抱在一起的晚上。</p>
        </div>
      </div>
      <div class="camping-feature__body">
        <div class="camping-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>一次完整的露营</p>
          <h3>从星期五的清单，到星期天的松果</h3>
          <p>这一章不是七个小片段，是同一个周末：前一天晚上收背包，第二天搭帐篷、钓鱼、烤红薯，晚上围着篝火唱歌，最后带着一墙的回忆回幼儿园。方嘉桐在篝火边紧张起来的那一段，也是这个周末的一部分。</p>
          <a class="text-link" href="#/chapters/4">走进第 4 章 ${icon('arrowRight')}</a>
        </div>
        <ol class="camping-steps">
          ${campStories
            .map(
              (story) => `<li>
                <a href="#/stories/${story.id}">
                  <span>${String(story.id).padStart(2, '0')}</span>
                  <strong>${escapeHTML(story.title)}</strong>
                  <small>${escapeHTML(story.summary.slice(0, 24))}…</small>
                </a>
              </li>`
            )
            .join('')}
        </ol>
        <p class="camping-feature__safety">${icon('sun')} 火和热水，不自己碰，请大人来帮忙。故事里的篝火，一直由大人管理，小朋友坐在石头圈外面的木头上。</p>
      </div>
    </section>
  `;
};

const entryTimeline = () => {
  const milestones = [
    { date: '2023-02-06', title: '新老师来了', text: '林老师调走了，米老师的马尾辫甩进了教室。', href: '#/stories/1' },
    { date: '2023-03-20', title: '佳悦的春天计划', text: '穿新裙子、种一朵花、和好朋友野餐。', href: '#/stories/9' },
    { date: '2023-04-19', title: '四叶草基地', text: '毯子一盖，小桌子变成了秘密基地。', href: '#/stories/14' },
    { date: '2023-05-30', title: '春游，背错了包', text: '点心的黄袋子没带，朋友们把点心分给她。', href: '#/stories/20' },
    { date: '2023-06-13', title: '爸爸说，去露营', text: '端午节，全班和爸爸妈妈一起去郊外。', href: '#/stories/22' },
    { date: '2023-06-22', title: '帐篷站起来了', text: '先钉地钉，再撑杆子，草地上的小房子。', href: '#/stories/24' },
    { date: '2023-07-21', title: '一包向日葵种子', text: '学期最后一天，米老师把种子放进每个手心。', href: '#/stories/35' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>这个学期的时间线</p>
        <h2>从“米老师是谁”，到“米老师，明年见”</h2>
        <p>一个三岁九个月的小孩，走过一个春天和一个夏天。</p>
      </div>
      <ol class="timeline">
        ${milestones
          .map(
            (item, index) => `
          <li class="timeline__item" style="--timeline-color:${index === milestones.length - 1 ? '#5E8B7D' : '#B98A3E'}">
            <span class="timeline__dot">${String(index + 1).padStart(2, '0')}</span>
            <div class="timeline__content">
              <span class="timeline__date">${formatDate(item.date)}</span>
              <h3><a href="${item.href}">${item.title}</a></h3>
              <p>${item.text}</p>
            </div>
          </li>
        `
          )
          .join('')}
      </ol>
    </section>
  `;
};

const lifeGallery = () => {
  const scenes = [
    { src: 'images/decorations/gate.webp', label: '幼儿园门口', note: '早春的早上，米老师在门口等我们' },
    { src: 'images/decorations/classroom.webp', label: '小一班教室', note: '小椅子、小柜子，和贴得满满的画墙' },
    { src: 'images/decorations/nap-room.webp', label: '午睡室', note: '小床在窗边，被子叠成小方块' },
    { src: 'images/decorations/playground.webp', label: '操场和滑梯', note: '春天在滑梯下面，冒出了第一朵蒲公英' },
    { src: 'images/decorations/art-room.webp', label: '美工区', note: '蜡笔、围裙和一整墙的朋友' },
    { src: 'images/decorations/home.webp', label: '家里的书桌', note: '爸爸的电脑，妈妈的清单，我的露营背包' },
    { src: 'images/decorations/piano-room.webp', label: '李老师的琴房', note: '星期六的上午，小星星贴纸' },
    { src: 'images/decorations/spring-window.webp', label: '春天的窗台', note: '小豆子的杯子，排成一排' },
    { src: 'images/decorations/camping.webp', label: '露营的草地', note: '六顶帐篷，一堆被石头围住的火' }
  ];
  return `
    <section class="section life-gallery" id="places">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>幼儿园生活插画</p>
        <h2>一个三岁小孩的世界，其实很小也很满</h2>
        <p>一扇门、一张小床、一个窗台，还有一片搭帐篷的草地。故事就发生在这些地方。</p>
      </div>
      <div class="scene-gallery">
        ${scenes
          .map(
            (scene) => `<figure class="scene-card">
              <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
              <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
            </figure>`
          )
          .join('')}
      </div>
    </section>
  `;
};

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读理念</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会想妈妈，会和好朋友吵架，会在新老师面前先偷偷看一会儿，也会在篝火边害怕。故事不急着讲道理，只把一个三岁小孩的一天认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、小一班、于佳宜和她的朋友们，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从三岁小孩的小事出发</h3>
        <p>一次换座位、一包拿错的点心、一双抖着的手。成长很少惊天动地，它更多藏在一个午睡、一句“你还好吗”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>给亲子共读留一把椅子</h3>
        <p>每篇故事后面有两个问题，不是考试，而是聊天的入口。参考答案只是大人的扶手，孩子自己的回答，才是故事的另一半。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>十八个学期，六百三十个小故事</strong>
        <p>目前完整发布的是 K1-S1（小班上学期）和 K1-S2（小班下学期）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${semesterIntro()}
        ${teacherFeature()}
        ${joyeIntro()}
        ${characterCards()}
        ${chapterNav()}
        ${storyEntrance()}
        ${recommendation()}
        ${campingFeature()}
        ${entryTimeline()}
        ${philosophy()}
        ${lifeGallery()}
      </div>
    </div>
  `
};
