export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  updatedAt: string;
  readTime: string;
  tag: string;
  image: string;
  content: Array<{
    heading?: string;
    paragraphs: string[];
    list?: string[];
  }>;
}

export const BLOG_POSTS: Record<string, BlogPost> = {
  '4-nano-banana-2-prompts': {
    slug: '4-nano-banana-2-prompts',
    title: '4 Nano Banana 2 Prompt Examples for Studio Art',
    description:
      'Four prompt ideas for exploring composition, lighting, style, and structure with Nano Banana 2.',
    updatedAt: '2026-10-24',
    readTime: '3 min read',
    tag: 'Prompt Guide',
    image: '/oss/display/home/image-to-image-ai-1.webp',
    content: [
      {
        heading: 'Mastering Nano Banana 2',
        paragraphs: [
          'Use these four starting points to explore product mockups, character art, and architectural scenes. Adjust the subject, lighting, and composition to suit your project.',
        ],
        list: [
          'Rainy city street at night, a single cyclist in the lower-left third, neon reflections on wet asphalt, low street-level viewpoint, documentary photography, muted blue shadows and warm shop windows. Leave the upper-right area uncluttered for a headline.',
          'Macro product photograph of a mechanical hummingbird built from polished brass and exposed gears, perched on a dark stone base, side lighting to reveal the metal texture, shallow depth of field, plain charcoal background, the full beak and both wings inside the frame.',
          'Nordic minimalist kitchen with pale oak cabinets and a white stone island, warm morning light entering from a window on the left, eye-level wide composition, straight vertical lines, a single ceramic bowl on the counter, realistic architectural photography.',
          'A small clay forest explorer with a green coat and round backpack, standing on a mossy path in a miniature fantasy forest, handmade clay texture, soft overhead light, full-body three-quarter view, a clear silhouette against the background, square composition.',
        ],
      },
      {
        heading: 'Prompt Engineering Best Practices',
        paragraphs: [
          'Start with subject, environment, lighting, viewpoint, and visual style. These examples are writing templates, not a tested benchmark or a guarantee of a particular model output. Camera terms describe a desired appearance; they do not configure a physical camera.',
          'For the street scene, inspect whether the cyclist remains the main subject and whether the headline area is clear. For the hummingbird, check cropped wings and implausible gear shapes. For the kitchen, inspect cabinet geometry and vertical lines. For the clay character, check the silhouette, hands, and backpack attachment.',
          'Change one instruction at a time: first simplify the subject, then adjust composition, then lighting. Save the prompt and selected settings alongside each result so you can compare attempts. Repeating the same prompt can still produce different images; extra attempts consume additional credits.',
          'Choose Nano Banana 2 in the image workspace if that is the model you intend to use, then check the displayed resolution and credit estimate before generating. Use reference images only when you have the required rights. Review faces, text, logos, and small details before publishing; generating an image does not establish legal clearance for its contents.',
        ],
      },
    ],
  },
  'photo-to-video-ai-prompt-guide': {
    slug: 'photo-to-video-ai-prompt-guide',
    title:
      'Photo to Video AI Prompt Guide: How to Animate Still Images Smoothly',
    description:
      'Learn how to write focused motion prompts for photo to video AI, control camera direction, and avoid flickering or subject drift.',
    updatedAt: '2026-11-22',
    readTime: '4 min read',
    tag: 'Photo to Video Guide',
    image: '/oss/display/home/text-to-video-ai-cover.webp',
    content: [
      {
        heading: 'Why Short Motion Prompts Beat Long Descriptions',
        paragraphs: [
          'When you use a photo to video AI generator, your uploaded image already defines the subject, clothing, colors, and background. Repeating everything in the photo inside your text prompt often confuses the model and causes jitter or unwanted morphing.',
          'Instead, write only what should move: one primary subject action, one camera motion, and one lighting or atmosphere cue.',
        ],
        list: [
          'Portrait animation: "Subtle head turn toward the camera, natural blinking, soft breeze moving hair, slow dolly-in, warm window light."',
          'Product showcase: "Smooth 15-degree orbit around the bottle, gentle specular light sweep across the glass, locked focus, studio backdrop."',
          'Landscape scene: "Slow drone push-in over the valley, drifting low clouds, gentle water ripples, golden-hour sun rays."',
        ],
      },
      {
        heading: 'Camera Terms That Work Reliably in Image-to-Video',
        paragraphs: [
          'Simple cinematographic cues—such as slow pan, gentle dolly-in, static tripod shot, or subtle orbit—give the video model a single coherent trajectory. Avoid stacking competing moves like "fast zoom in while spinning 360 degrees and tracking backward" in a 5-second clip.',
          'If you want a controlled transition between two compositions, upload both a starting frame and an ending frame in Seedance 2.5 or Wan 3.0 inside the Genematic AI video studio.',
        ],
      },
    ],
  },
  'seedance-2-5-vs-wan-3-0': {
    slug: 'seedance-2-5-vs-wan-3-0',
    title: 'Seedance 2.5 vs Wan 3.0: Choosing the Right AI Video Model',
    description:
      'Compare Seedance 2.5 and Wan 3.0 across resolution, clip duration, motion style, and credit efficiency for photo to video AI workflows.',
    updatedAt: '2026-11-22',
    readTime: '4 min read',
    tag: 'Model Comparison',
    image: '/imgs/blocks/block-video.jpg',
    content: [
      {
        heading: 'Key Differences at a Glance',
        paragraphs: [
          'Both Seedance 2.5 and Wan 3.0 support image-to-video with first-and-last-frame guidance in Genematic AI, but they shine in different production stages.',
        ],
        list: [
          'Seedance 2.5 supports 5s and 10s durations across 480p, 720p, and 1080p, making it strong for expressive character motion and longer action shots.',
          'Wan 3.0 focuses on crisp 5s clips in 720p and 1080p with lower per-clip credit cost, making it ideal for fast creative drafts, product loops, and social reels.',
        ],
      },
      {
        heading: 'Recommended Workflow to Save Credits',
        paragraphs: [
          'Start by testing your framing and motion prompt at a lower resolution or with Wan 3.0 at 720p. Once you confirm the camera move and subject stability look right, upgrade your winning prompt to 1080p or a 10-second Seedance 2.5 render.',
          'Before clicking generate, always check the live credit estimate shown in the workspace so you know the exact cost for your selected model, duration, and resolution.',
        ],
      },
    ],
  },
  'vertical-ai-videos-tiktok-reels': {
    slug: 'vertical-ai-videos-tiktok-reels',
    title: 'How to Turn Photos into 9:16 AI Videos for TikTok and Reels',
    description:
      'A practical browser workflow for animating vertical photos into 9:16 AI videos ready for TikTok, Instagram Reels, and YouTube Shorts.',
    updatedAt: '2026-11-22',
    readTime: '3 min read',
    tag: 'Social Video',
    image: '/oss/display/home/image-to-image-ai-2.webp',
    content: [
      {
        heading: 'Start with a Vertical-Friendly Frame',
        paragraphs: [
          'To avoid awkward cropping on mobile feeds, start with a portrait-oriented JPG, PNG, or WebP photo where the subject sits in the center third, leaving headroom for captions and bottom space for platform UI overlays.',
          'Select the 9:16 aspect ratio preset in the Genematic AI Photo to Video studio before rendering.',
        ],
      },
      {
        heading: 'Keep the First Two Seconds Visually Active',
        paragraphs: [
          'Short-form viewers scroll quickly. Describe an immediate subtle motion right from frame one—like a camera push-in, turning gaze, or drifting light—rather than waiting for a dramatic scene change.',
          'Export your finished 5s or 10s MP4 directly from your browser and pair it with trending audio or voiceover in your preferred mobile editor.',
        ],
      },
    ],
  },
  'best-photo-to-video-ai-tools': {
    slug: 'best-photo-to-video-ai-tools',
    title: 'Best Photo to Video AI Tools Online (2026 Practical Guide)',
    description:
      'Compare the top photo to video AI workflows online—what to look for in motion quality, aspect ratios, pricing transparency, and browser speed.',
    updatedAt: '2026-11-22',
    readTime: '5 min read',
    tag: 'Tool Guide',
    image: '/imgs/blocks/block-video.jpg',
    content: [
      {
        heading: 'What Actually Matters When Picking a Photo to Video AI Tool',
        paragraphs: [
          'Most creators searching for a photo to video AI generator run into the same three frustrations: forced monthly subscriptions, hidden per-clip credit costs, and single-model lock-in.',
          'A practical studio should let you compare multiple video engines in one place, preview the exact credit cost before rendering, and export clean 16:9, 9:16, or 1:1 MP4 files directly from your browser.',
        ],
        list: [
          'Multi-model flexibility: switch between Seedance 2.5, Wan 3.0, Kling 3.0 Turbo, and Hailuo 2.3 depending on whether you need fast 5s drafts, 6s facial motion, or 10s cinematic shots.',
          'First-and-last-frame control: anchor both the start and end of a transition so your subject stays on model.',
          'One-time credit packs: pay only for what you render instead of losing unused monthly quota.',
        ],
      },
      {
        heading: 'How to Test a Photo to Video AI Workflow in Under 2 Minutes',
        paragraphs: [
          'Start with a well-lit photo that has a clear foreground subject, choose 720p for your first pass, and write a single-action prompt. Once the camera movement feels natural, step up to 1080p for your final export.',
        ],
      },
    ],
  },
  'viggle-ai-alternatives': {
    slug: 'viggle-ai-alternatives',
    title:
      'Top Viggle AI Alternatives for Character Animation & Photo to Video',
    description:
      'Looking for Viggle AI alternatives for animating photos and characters online? Compare browser-based multi-model studios with flexible aspect ratios and credit packs.',
    updatedAt: '2026-11-22',
    readTime: '4 min read',
    tag: 'Alternatives',
    image: '/imgs/blocks/block-img.jpg',
    content: [
      {
        heading: 'Why Creators Explore Viggle AI Alternatives',
        paragraphs: [
          'Viggle AI popularized meme-style character motion transfer, but creators working on cinematic shots, product showcases, or realistic portrait animation often want broader camera control, higher resolution options, and multiple generative video engines in one workspace.',
        ],
        list: [
          'Genematic AI: runs Seedance 2.5, Wan 3.0, Kling 3.0 Turbo, and Hailuo 2.3 in one browser studio with dedicated Photo to Video and AI Dance Video Generator pages.',
          'Dedicated motion prompts: control camera pan, dolly-in, lighting, and subtle facial animation without needing a reference skeleton video.',
          'No forced monthly subscription: start with free starter credits and top up with one-time credit packs only when needed.',
        ],
      },
      {
        heading: 'Matching the Right Model to Your Character Shot',
        paragraphs: [
          'Use Hailuo 2.3 for expressive 6-second facial animation, Seedance 2.5 for dynamic full-body or 10-second sequences, and Wan 3.0 for quick 720p/1080p iterations.',
        ],
      },
    ],
  },
  'kling-3-0-vs-hailuo-2-3-vs-seedance-2-5': {
    slug: 'kling-3-0-vs-hailuo-2-3-vs-seedance-2-5',
    title: 'Kling 3.0 vs Hailuo 2.3 vs Seedance 2.5: AI Video Model Comparison',
    description:
      'Side-by-side guide to Kling 3.0 Turbo, Hailuo 2.3, and Seedance 2.5—strengths, clip durations, resolutions, and best use cases for image-to-video.',
    updatedAt: '2026-11-22',
    readTime: '4 min read',
    tag: 'Model Comparison',
    image: '/imgs/blocks/block-video.jpg',
    content: [
      {
        heading: 'Quick Strength Breakdown',
        paragraphs: [
          'Instead of guessing which AI video model fits your shot, match each engine to the type of motion you need:',
        ],
        list: [
          'Kling 3.0 Turbo (5s / 10s, 720p & 1080p): fast turnaround with realistic physics—great for product B-roll, outdoor movement, and tracking shots.',
          'Hailuo 2.3 (6s): smooth lifelike facial expressions and steady camera pans—great for portraits and storytelling.',
          'Seedance 2.5 (5s / 10s, 480p / 720p / 1080p, first & last frame): expressive character motion and multi-resolution flexibility.',
        ],
      },
      {
        heading: 'Try All Three in One Studio',
        paragraphs: [
          'In Genematic AI, you can switch between Kling 3.0 Turbo, Hailuo 2.3, Seedance 2.5, and Wan 3.0 without leaving the page or juggling separate subscriptions.',
        ],
      },
    ],
  },
};

export const BLOG_POSTS_LIST = [
  BLOG_POSTS['best-photo-to-video-ai-tools'],
  BLOG_POSTS['viggle-ai-alternatives'],
  BLOG_POSTS['kling-3-0-vs-hailuo-2-3-vs-seedance-2-5'],
  BLOG_POSTS['photo-to-video-ai-prompt-guide'],
  BLOG_POSTS['seedance-2-5-vs-wan-3-0'],
  BLOG_POSTS['vertical-ai-videos-tiktok-reels'],
  BLOG_POSTS['4-nano-banana-2-prompts'],
];

const BLOG_POSTS_ZH: Record<string, BlogPost> = {
  '4-nano-banana-2-prompts': {
    slug: '4-nano-banana-2-prompts',
    title: '4 个 Nano Banana 2 创意提示词示例',
    description:
      '通过四个提示词示例，探索主体、构图、光线和视觉风格的描述方式。',
    updatedAt: '2026-10-24',
    readTime: '阅读约 3 分钟',
    tag: '提示词指南',
    image: '/oss/display/home/image-to-image-ai-1.webp',
    content: [
      {
        heading: '从四个场景开始',
        paragraphs: [
          '以下示例可作为产品概念图、角色设计和建筑场景的创作起点。请根据自己的项目调整主体、光线和构图。',
        ],
        list: [
          '雨夜城市街道，一位骑行者位于画面左下三分之一处，霓虹映在湿润路面上，低机位纪实摄影，蓝色暗部与温暖橱窗形成对比，右上方留出干净的标题空间。',
          '机械蜂鸟产品微距照片，抛光黄铜与外露齿轮组成身体，停在深色石座上，侧光突出金属纹理，浅景深，纯炭灰背景，完整鸟喙和双翼都位于画面内。',
          '北欧极简厨房，浅橡木橱柜与白色石材中岛，晨光从左侧窗户照入，平视广角构图，竖直线条保持笔直，台面仅放一个陶碗，建筑摄影风格。',
          '微缩奇幻森林中的黏土探险者，身穿绿外套、背圆形背包，站在苔藓小径上，保留手工黏土纹理，柔和顶光，全身四分之三侧面视角，轮廓与背景分离，方形构图。',
        ],
      },
      {
        heading: '如何调整提示词',
        paragraphs: [
          '可以按“主体、环境、光照、镜头或视角、艺术风格”的顺序组织描述。先明确希望画面呈现的具体细节，再逐步调整单个要素。',
          '这些示例是写作模板，不是实测榜单，也不保证模型输出。镜头术语描述希望获得的画面观感，并不代表操作真实相机参数。',
          '街景先检查主体和标题留白；蜂鸟检查翅膀是否被裁切、齿轮结构是否合理；厨房检查橱柜几何和竖直线；黏土角色检查手部、轮廓和背包连接。',
          '每次只修改一项：先简化主体，再调整构图，最后调整光照。保存提示词和设置以便比较；相同提示词也可能产生不同图片，多次尝试会额外消耗积分。',
          '如果准备使用 Nano Banana 2，请先在图片工作区选择对应模型，再核对分辨率和积分估算。参考图片须具备使用授权。发布前检查人脸、文字、标志和细节；生成结果本身不代表已取得内容相关权利。',
        ],
      },
    ],
  },
  'photo-to-video-ai-prompt-guide': {
    slug: 'photo-to-video-ai-prompt-guide',
    title: '图片生成视频 AI 提示词指南：如何让静态照片流畅动起来',
    description:
      '学习如何编写聚焦动作的图片生成视频 AI 提示词，控制镜头运镜，减少画面闪烁与主体变形。',
    updatedAt: '2026-11-22',
    readTime: '阅读约 4 分钟',
    tag: '图生视频指南',
    image: '/oss/display/home/text-to-video-ai-cover.webp',
    content: [
      {
        heading: '为什么简短的动作提示词比长篇描述更有效',
        paragraphs: [
          '使用图片生成视频 AI 时，你上传的照片已经决定了主体、服装、色彩和背景。在提示词里重复描述整张图片反而容易让模型困惑，导致画面抖动或畸变。',
          '更稳妥的做法是只写“要动的部分”：一个主动作 + 一个镜头运动 + 一个光线或氛围线索。',
        ],
        list: [
          '人物肖像动画：“轻微转向镜头，自然眨眼，微风轻拂发丝，缓慢推进镜头，温暖窗光。”',
          '商品展示镜头：“围绕瓶身平滑环绕 15 度，玻璃表面柔和扫光，焦点锁定，棚拍背景。”',
          '风景航拍镜头：“无人机缓慢推近山谷，低空云雾飘动，水面泛起微澜，金色日落光线。”',
        ],
      },
      {
        heading: '图生视频最稳妥的镜头术语',
        paragraphs: [
          '简单明确的运镜词（如缓慢平移、轻柔推镜、固定机位、小角度环绕）能给视频模型清晰的运动轨迹，避免在 5 秒片段里叠加相互冲突的复杂运镜。',
          '如果需要精确控制两个画面之间的过渡，可以在 Genematic AI 视频工作台使用 Seedance 2.5 或 Wan 3.0 的首尾帧功能。',
        ],
      },
    ],
  },
  'seedance-2-5-vs-wan-3-0': {
    slug: 'seedance-2-5-vs-wan-3-0',
    title: 'Seedance 2.5 对比 Wan 3.0：如何选择最适合的 AI 视频模型',
    description:
      '从分辨率、时长、动作表现与积分性价比对比 Seedance 2.5 与 Wan 3.0，帮你选出最合适的图生视频工作流。',
    updatedAt: '2026-11-22',
    readTime: '阅读约 4 分钟',
    tag: '模型对比',
    image: '/imgs/blocks/block-video.jpg',
    content: [
      {
        heading: '核心差异一览',
        paragraphs: [
          'Seedance 2.5 和 Wan 3.0 在 Genematic AI 中都支持图生视频与首尾帧引导，但各自适合不同的创作阶段。',
        ],
        list: [
          'Seedance 2.5 支持 5 秒与 10 秒时长及 480p/720p/1080p，更适合人物表情丰富、动态幅度大的电影感镜头。',
          'Wan 3.0 聚焦 720p 与 1080p 的 5 秒清晰片段，单条积分门槛更低，适合快速试稿、商品循环展示和社交媒体短视频。',
        ],
      },
      {
        heading: '更省积分的实用工作流',
        paragraphs: [
          '建议先用较低分辨率或 Wan 3.0 720p 验证构图与运镜方向；确认动态自然稳定后，再升级到 1080p 或使用 Seedance 2.5 生成 10 秒成片。',
          '提交前请留意工作台实时显示的积分估算，确保参数与预期一致。',
        ],
      },
    ],
  },
  'vertical-ai-videos-tiktok-reels': {
    slug: 'vertical-ai-videos-tiktok-reels',
    title: '如何将照片变成 9:16 竖屏 AI 视频（适配 TikTok 与 Reels）',
    description:
      '一套实用的浏览器在线流程，教你把竖屏照片转化为适配 TikTok、Instagram Reels 和 YouTube Shorts 的 9:16 AI 视频。',
    updatedAt: '2026-11-22',
    readTime: '阅读约 3 分钟',
    tag: '短视频教程',
    image: '/oss/display/home/image-to-image-ai-2.webp',
    content: [
      {
        heading: '从适合竖屏构图的照片开始',
        paragraphs: [
          '为了避免发布到信息流时被裁切，优先选择主体位于画面中三分之一的竖屏 JPG、PNG 或 WebP 照片，并为顶部字幕和底部按钮留出安全边距。',
          '在 Genematic AI 图片生成视频工作台中选择 9:16 画幅预设后再开始渲染。',
        ],
      },
      {
        heading: '让前两秒立刻产生视觉吸引力',
        paragraphs: [
          '短视频用户的滑动速度极快，建议在提示词里描述从第一帧就开始的自然动态（如镜头缓缓推进、眼神转向或光影流动），渲染完成后直接下载 MP4 并配乐发布。',
        ],
      },
    ],
  },
  'best-photo-to-video-ai-tools': {
    slug: 'best-photo-to-video-ai-tools',
    title: '2026 好用的图片生成视频 AI 工具指南（在线实操对比）',
    description:
      '对比主流在线图片生成视频 AI 工作流：动态质量、画幅比例、计费透明度与多模型切换怎么选。',
    updatedAt: '2026-11-22',
    readTime: '阅读约 5 分钟',
    tag: '工具指南',
    image: '/imgs/blocks/block-video.jpg',
    content: [
      {
        heading: '挑选图片生成视频 AI 工具最该看什么',
        paragraphs: [
          '创作者在找图生视频工具时，最常见的三个痛点是：强制包月订阅、单条消耗不透明、以及单一模型效果不稳定。',
          '高效的工作台应该支持在一个页面里自由切换多款视频模型，提交前明确显示积分估算，并直接导出 16:9、9:16 或 1:1 的 MP4 成片。',
        ],
        list: [
          '多模型灵活切换：按场景在 Seedance 2.5、Wan 3.0、Kling 3.0 Turbo 与 Hailuo 2.3 之间自由选择。',
          '首尾帧引导：同时锁定起点和终点画面，大幅降低主体漂移。',
          '一次性积分包：按实际用量付费，不浪费每月过期额度。',
        ],
      },
      {
        heading: '两分钟跑通你的第一条图生视频',
        paragraphs: [
          '先选一张主体清晰、光线干净的照片，首轮用 720p 验证单个明确动作提示词；确认运镜自然后再升级到 1080p 导出成片。',
        ],
      },
    ],
  },
  'viggle-ai-alternatives': {
    slug: 'viggle-ai-alternatives',
    title: 'Viggle AI 替代工具推荐：人物动画与图片生成视频对比',
    description:
      '寻找 Viggle AI 的在线替代方案？对比支持多模型切换、高分辨率导出与灵活积分包的图片生成视频工作台。',
    updatedAt: '2026-11-22',
    readTime: '阅读约 4 分钟',
    tag: '替代方案',
    image: '/imgs/blocks/block-img.jpg',
    content: [
      {
        heading: '为什么创作者会寻找 Viggle AI 替代方案',
        paragraphs: [
          'Viggle AI 在趣味动作迁移上很出名，但当你需要更电影感的镜头运动、写实人物微表情或商品展示镜头时，多模型一站式工作台往往更顺手。',
        ],
        list: [
          'Genematic AI：集成 Seedance 2.5、Wan 3.0、Kling 3.0 Turbo 与 Hailuo 2.3，并内置照片转视频与 AI 舞蹈视频专题页。',
          '自然语言控制运镜：无需额外准备骨骼参考视频，直接用提示词控制推镜、环绕和光影。',
          '无需强制订阅：新账号赠送体验积分，按需购买一次性积分包即可。',
        ],
      },
      {
        heading: '不同人物镜头该怎么选模型',
        paragraphs: [
          '细腻面部表情选 Hailuo 2.3（6 秒），大幅度动作或 10 秒镜头选 Seedance 2.5，快速出稿迭代选 Wan 3.0。',
        ],
      },
    ],
  },
  'kling-3-0-vs-hailuo-2-3-vs-seedance-2-5': {
    slug: 'kling-3-0-vs-hailuo-2-3-vs-seedance-2-5',
    title: 'Kling 3.0 对比 Hailuo 2.3 对比 Seedance 2.5：AI 视频模型怎么选',
    description:
      '全面对比 Kling 3.0 Turbo、Hailuo 2.3 与 Seedance 2.5 的时长、分辨率、动态特长与最佳适用场景。',
    updatedAt: '2026-11-22',
    readTime: '阅读约 4 分钟',
    tag: '模型对比',
    image: '/imgs/blocks/block-video.jpg',
    content: [
      {
        heading: '三款主流模型核心优势速览',
        paragraphs: [
          '把每款模型匹配到它最擅长的镜头类型，能明显提升成片率并节省积分：',
        ],
        list: [
          'Kling 3.0 Turbo（5 秒/10 秒，720p/1080p）：生成快、物理动态真实，适合商品展示、户外跟拍与空镜。',
          'Hailuo 2.3（6 秒）：人物微表情生动、镜头平移丝滑，适合人像与叙事镜头。',
          'Seedance 2.5（5 秒/10 秒，480p/720p/1080p，支持首尾帧）：表现力强、分辨率档位最全。',
        ],
      },
      {
        heading: '一个工作台直接对比三款模型',
        paragraphs: [
          '在 Genematic AI 中无需切换多个平台或购买多份会员，同一张照片可直接切换三款模型测试效果。',
        ],
      },
    ],
  },
};

export function getBlogPost(
  slug: string,
  locale: string
): BlogPost | undefined {
  return (locale === 'zh' ? BLOG_POSTS_ZH : BLOG_POSTS)[slug];
}

export function getBlogPosts(locale: string): BlogPost[] {
  return locale === 'zh' ? Object.values(BLOG_POSTS_ZH) : BLOG_POSTS_LIST;
}
