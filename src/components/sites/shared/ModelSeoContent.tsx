import { Link } from '@/core/i18n/navigation';
import { getLocale } from '@/paraglide/runtime.js';

export type ModelSeoKey =
  | 'nano-banana-2'
  | 'seedance-2-5'
  | 'wan-3-0'
  | 'kling-3-0-turbo'
  | 'minimax-hailuo-2-3';

interface ModelSeoData {
  promptsTitle: string;
  promptsIntro: string;
  prompts: { label: string; text: string; tip: string }[];
  guideTitle: string;
  guideParagraphs: string[];
  specs: { label: string; value: string }[];
  useCasesTitle: string;
  useCases: { title: string; body: string }[];
  compareTitle: string;
  compareParagraphs: string[];
}

const CONTENT_EN: Record<ModelSeoKey, ModelSeoData> = {
  'nano-banana-2': {
    promptsTitle: 'Ready-to-Use Prompt Blueprints',
    promptsIntro:
      'Strong visual generation starts with a clear subject, deliberate lighting, and a defined framing style. Use the templates below as starting structures and swap in your own product, character, or environment details.',
    prompts: [
      {
        label: 'E-Commerce Product Hero',
        text: 'Minimalist ceramic pour-over coffee dripper on warm travertine stone, morning sunlight casting crisp diagonal shadows, neutral linen backdrop, 85mm studio macro photography, high material clarity.',
        tip: 'Keep the background uncluttered so you can overlay headlines or animate the frame later into a short video clip.',
      },
      {
        label: 'Editorial Lifestyle Portrait',
        text: 'Candid three-quarter portrait of an architect sketching at a sunlit oak desk, soft window rim light, natural skin texture, shallow depth of field, documentary film color palette, 50mm lens.',
        tip: 'Specify one light direction and one camera focal length instead of stacking conflicting photographic buzzwords.',
      },
      {
        label: 'Stylized Keyframe Illustration',
        text: 'Hand-painted gouache illustration of a cozy hillside bookstore at dusk, warm glowing windows, cobblestone path wet from light rain, balanced rule-of-thirds composition, rich matte texture.',
        tip: 'Works well as a clean starting frame when you plan to animate drifting rain or glowing lights in an image-to-video workspace.',
      },
      {
        label: 'Architectural Interior Concept',
        text: 'Scandinavian living room with pale ash timber ceiling, floor-to-ceiling glass overlooking misty pines, low linen sofa, diffused overcast daylight, straight vertical perspective lines, architectural digest photography.',
        tip: 'Mentioning straight vertical lines helps preserve realistic room geometry across wide 16:9 aspect ratios.',
      },
    ],
    guideTitle: 'Resolution, Aspect Ratio & Credit Efficiency Guide',
    guideParagraphs: [
      'Choosing the right output settings before you click generate saves credits while keeping visual sharpness aligned with where the artwork will be published. For rapid creative exploration, start at 1K resolution to test composition, color balance, and framing. Once a concept matches your creative brief, step up to 2K or 4K for print-ready mockups, hero banners, or high-resolution product cards.',
      'Aspect ratio selection should match the destination channel from the very first draft rather than relying on heavy cropping afterward. Use 1:1 for catalog thumbnails and social carousels, 16:9 for YouTube thumbnails, blog covers, and desktop banners, and 9:16 for vertical mobile stories or short-form video starting frames. When switching to Image to Image mode, upload a clean source photo with clear subject separation and describe only the adjustments you want—such as lighting shifts, surface materials, or style restyling—so the underlying structure stays intact.',
    ],
    specs: [
      {
        label: 'Supported Modes',
        value: 'Text to Image & Image to Image editing',
      },
      {
        label: 'Output Resolutions',
        value: '1K (fast drafts), 2K (web hero), 4K (ultra-HD)',
      },
      { label: 'Aspect Ratios', value: '1:1, 16:9, 9:16, 4:3, 3:4' },
      {
        label: 'Billing Model',
        value: 'One-time credit packs with live pre-render estimates',
      },
    ],
    useCasesTitle: 'Where Creators Use This Image Studio Every Day',
    useCases: [
      {
        title: 'Product Photography & Ad Creatives',
        body: 'Generate consistent studio backdrops, seasonal campaign variants, and lifestyle staging for online stores without booking a physical shoot for every SKU.',
      },
      {
        title: 'Video Storyboarding & Starting Frames',
        body: 'Design crisp keyframes in 16:9 or 9:16, then send your favorite still straight into our browser video studio to add gentle camera pans, lighting sweeps, or character movement.',
      },
      {
        title: 'Blog Headers & Social Visuals',
        body: 'Produce cohesive editorial illustrations and clean hero banners with intentional negative space for headlines, captions, and brand typography.',
      },
      {
        title: 'Iterative Style Exploration',
        body: 'Use Image to Image mode to test alternative color palettes, time-of-day lighting, or material finishes on an existing reference photo in seconds.',
      },
    ],
    compareTitle: 'Building a Complete Image-to-Video Pipeline',
    compareParagraphs: [
      'Many creators pair fast daily image rendering with dedicated motion engines in a single browser session. After generating a clean starting frame here, you can animate it with Seedance 2.5 for expressive 5-second or 10-second motion, Wan 3.0 for cost-efficient 720p and 1080p drafts, Kling 3.0 Turbo for realistic physical movement, or Hailuo 2.3 for smooth 6-second portrait expressions.',
      'Every step runs online without installing desktop plugins or subscribing to separate tools. Review your credit estimate before submitting, download clean assets directly to your device, and keep full control over your creative workflow from first sketch to finished MP4.',
    ],
  },
  'seedance-2-5': {
    promptsTitle: 'Motion Prompt Templates for Cinematic Clips',
    promptsIntro:
      'When animating a still photograph, the uploaded frame already establishes wardrobe, colors, and setting. Focus your text prompt on one primary action, one smooth camera trajectory, and subtle environmental physics.',
    prompts: [
      {
        label: 'Expressive Portrait Motion',
        text: 'Gentle breeze moving loose hair strands, natural eye blink and subtle smile toward the camera, slow cinematic dolly-in, warm golden-hour rim light, steady focus.',
        tip: 'Start from a sharp, well-lit portrait with uncluttered background lighting for the cleanest facial stability.',
      },
      {
        label: 'Dynamic Character Action',
        text: 'Character steps forward along the rain-slicked street, coat flowing naturally with movement, smooth low-angle tracking shot, neon reflections shimmering on wet pavement.',
        tip: 'Choose 10s duration when the action needs extra breathing room to unfold without rushing.',
      },
      {
        label: 'Product Showcase Orbit',
        text: 'Controlled 20-degree camera orbit around the watch resting on dark slate, soft specular highlight gliding across brushed metal, locked macro focus, studio atmosphere.',
        tip: 'Test framing at 480p or 720p first, then render the final approved prompt at 1080p.',
      },
      {
        label: 'First-to-Last Frame Transition',
        text: 'Smooth continuous camera glide transitioning from wide architectural exterior into the sunlit interior doorway, natural daylight shift, steady cinematic pacing.',
        tip: 'Upload both a starting frame and an ending frame to anchor composition at both ends of the shot.',
      },
    ],
    guideTitle: 'Choosing Duration, Resolution & Credit Strategy',
    guideParagraphs: [
      'A disciplined two-pass workflow helps you get cinema-grade results while stretching every credit pack further. Begin with a 5-second draft at 480p to validate how the camera moves, whether the subject holds its proportions, and whether the pacing feels natural. Because the workspace displays the exact credit cost before every render, you can compare 480p, 720p, and 1080p transparently with zero surprises.',
      'Once your prompt and reference frame produce the motion you want, upgrade to 720p for social feeds or 1080p for widescreen hero sections and client presentations. First-and-last-frame guidance is especially useful for e-commerce reveals, before-and-after transitions, and storyboard continuity where you want tight control over how a clip finishes.',
    ],
    specs: [
      {
        label: 'Clip Durations',
        value: '5s (quick social beats) & 10s (extended storytelling)',
      },
      { label: 'Resolutions', value: '480p, 720p, 1080p' },
      {
        label: 'Frame Guidance',
        value: 'Single start frame or First + Last frame control',
      },
      {
        label: 'Aspect Ratios',
        value: '16:9 widescreen, 9:16 vertical, 1:1 square',
      },
    ],
    useCasesTitle: 'Practical Creative Workflows',
    useCases: [
      {
        title: 'Short-Form Vertical Ads (9:16)',
        body: 'Animate vertical product photos and lifestyle shots into eye-catching 5-second hooks tailored for TikTok, Instagram Reels, and YouTube Shorts.',
      },
      {
        title: 'Character Storytelling & Concept Trailers',
        body: 'Bring illustrated characters or AI-generated keyframes to life with expressive body language, cloth physics, and controlled camera moves.',
      },
      {
        title: 'Before-and-After Visual Transitions',
        body: 'Pair a starting image and ending image to create smooth architectural, interior design, or styling reveals without manual keyframing.',
      },
      {
        title: 'Music Visualizers & Atmospheric Loops',
        body: 'Turn album covers and scenic photography into moody 10-second motion loops with drifting fog, water ripples, or slow camera pushes.',
      },
    ],
    compareTitle: 'How It Fits Alongside Other Video Engines',
    compareParagraphs: [
      'Every generative video engine has a distinct strength. Choose this dynamic engine when you need 10-second clips, expressive character animation, or multi-tier 480p/720p/1080p flexibility with first-and-last-frame control.',
      'If you want lower per-clip cost for rapid 5-second 720p drafts, try Wan 3.0. For fast realistic outdoor tracking shots, switch to Kling 3.0 Turbo. For gentle 6-second facial expressions and portrait pans, Hailuo 2.3 is a strong complement—all accessible in the same browser studio with one shared credit balance.',
    ],
  },
  'wan-3-0': {
    promptsTitle: 'High-Clarity Motion Prompts for Crisp 5-Second Clips',
    promptsIntro:
      'Clean, single-focus motion descriptions deliver the sharpest temporal consistency. Pair a high-contrast still photo with one deliberate camera instruction from the templates below.',
    prompts: [
      {
        label: 'Clean Studio Product Reveal',
        text: 'Slow horizontal slider move past the glass perfume bottle, soft caustics dancing across white marble, crisp focus, minimal luxury lighting.',
        tip: 'Ideal for 720p draft testing followed by a 1080p export for landing pages and ad placements.',
      },
      {
        label: 'Natural Scenic Atmosphere',
        text: 'Gentle drone push-in over alpine lake at sunrise, subtle water ripples, low mist drifting slowly across pine trees, balanced natural color.',
        tip: 'Avoid stacking multiple rapid camera angles inside a 5-second clip.',
      },
      {
        label: 'Editorial Fashion Lookbook',
        text: 'Subtle handheld camera sway, model shifts posture slightly as linen jacket catches a light breeze, soft studio daylight, crisp fabric detail.',
        tip: 'Use 9:16 vertical framing for Reels and TikTok lookbook sequences.',
      },
      {
        label: 'Keyframed A-to-B Transition',
        text: 'Smooth linear camera zoom connecting the closed package to the open unboxed layout, even overhead lighting, clean commercial pacing.',
        tip: 'Upload both start and end frames to keep layout geometry locked.',
      },
    ],
    guideTitle: '720p vs 1080p & Smart Credit Management',
    guideParagraphs: [
      'One of the biggest advantages of running a 5-second focused workflow is speed and budget predictability. Starting at 720p lets you iterate through three or four creative directions—testing different camera speeds, lighting cues, or starting frames—at a fraction of the credit cost of heavier long-duration renders.',
      'When a test render nails the framing and motion stability, switch to 1080p for crisp edges, fine texture retention, and clean playback on desktop screens. Because there are no mandatory monthly subscriptions, your one-time credits remain available whenever new campaign assets are needed.',
    ],
    specs: [
      { label: 'Clip Duration', value: '5s high-stability clips' },
      {
        label: 'Resolutions',
        value: '720p (fast drafts) & 1080p (sharp finals)',
      },
      {
        label: 'Frame Control',
        value: 'Supports First Frame & Optional Last Frame',
      },
      {
        label: 'Platform Formats',
        value: '16:9, 9:16, 1:1 browser MP4 export',
      },
    ],
    useCasesTitle: 'Best Everyday Applications',
    useCases: [
      {
        title: 'Rapid Creative Testing for Marketers',
        body: 'Test multiple ad hooks and visual angles from existing product photography before committing budget to full campaigns.',
      },
      {
        title: 'E-Commerce Gallery Motion Loops',
        body: 'Upgrade static catalog images into subtle 5-second motion clips that catch shopper attention on product detail pages.',
      },
      {
        title: 'Social Media B-Roll & Story Backgrounds',
        body: 'Generate clean 9:16 atmospheric clips that sit naturally behind voiceovers, captions, and text overlays.',
      },
      {
        title: 'Consistent Frame-to-Frame Storyboards',
        body: 'Use first-and-last-frame anchoring to bridge two still frames cleanly when assembling multi-shot edits.',
      },
    ],
    compareTitle: 'Choosing the Right Engine for Each Shot',
    compareParagraphs: [
      'Pick this crisp 5-second workflow whenever credit efficiency, clean visual detail, and rapid iteration matter most. It pairs naturally with Nano Banana 2 for generating clean starting keyframes before animation.',
      'When a project calls for 10-second sequences or high-energy character action, switch to Seedance 2.5 or Kling 3.0 Turbo directly from the model selector above without leaving your workspace.',
    ],
  },
  'kling-3-0-turbo': {
    promptsTitle: 'Action & Camera Tracking Prompt Templates',
    promptsIntro:
      'Fast, physics-aware rendering shines when you describe grounded motion—real camera rigs, natural light shifts, and believable subject momentum.',
    prompts: [
      {
        label: 'Outdoor Lifestyle Tracking Shot',
        text: 'Smooth gimbal tracking shot moving alongside a runner on a coastal boardwalk at sunrise, ocean spray catching golden light, crisp realistic motion.',
        tip: 'Works well in both 5s social cuts and 10s narrative sequences.',
      },
      {
        label: 'Automotive & Motion B-Roll',
        text: 'Low-angle rolling shot following a matte sports coupe along a mountain highway, crisp reflections sliding across bodywork, natural daylight, cinematic shutter motion.',
        tip: 'Use 16:9 aspect ratio at 1080p for widescreen commercial edits.',
      },
      {
        label: 'Food & Beverage Commercial',
        text: 'Close-up slow-motion pour of iced espresso into a tall glass with swirling milk clouds, crisp condensation droplets, bright cafe side lighting.',
        tip: 'Upload a sharp starting photograph to lock brand colors and glass shape.',
      },
      {
        label: 'Urban Documentary Push-In',
        text: 'Steady forward camera move through a lively evening night market, warm lantern glow, steam rising gently from street food stalls, shallow focus.',
        tip: 'Keep camera speed descriptors moderate ("steady", "smooth") for cleaner frame stability.',
      },
    ],
    guideTitle: 'Fast Turnaround Workflow: 5s vs 10s & 720p vs 1080p',
    guideParagraphs: [
      'Fast cloud rendering makes it practical to iterate live during a creative review. Draft your camera trajectory at 5s and 720p to confirm motion physics and lighting continuity, then switch to 10s or 1080p once the core shot is approved.',
      'Every parameter adjustment updates the displayed credit estimate immediately before submission, and any system-level render failure automatically returns your credits so you can refine prompts risk-free.',
    ],
    specs: [
      { label: 'Clip Durations', value: '5s & 10s' },
      { label: 'Resolutions', value: '720p & 1080p' },
      { label: 'Input Modes', value: 'Text to Video & Image to Video' },
      { label: 'Aspect Ratios', value: '16:9, 9:16, 1:1' },
    ],
    useCasesTitle: 'Ideal Production Scenarios',
    useCases: [
      {
        title: 'Commercial B-Roll & Product Spots',
        body: 'Produce realistic motion clips for beverage, apparel, automotive, and tech launches directly from product stills.',
      },
      {
        title: 'Fast Social Video Turnaround',
        body: 'Move from raw photo to downloadable 9:16 MP4 in minutes without waiting in local render queues.',
      },
      {
        title: 'Cinematic Scene Extensions',
        body: 'Extend key narrative moments into smooth 10-second tracking shots with coherent lighting and natural depth of field.',
      },
      {
        title: 'Multi-Shot Pitch Decks',
        body: 'Give clients tangible motion previews instead of static moodboards during creative sign-off.',
      },
    ],
    compareTitle: 'Comparing Turbo Rendering with Sibling Models',
    compareParagraphs: [
      'Use this fast tracking engine when realistic physical motion and quick 5s/10s turnaround are top priorities. For dual-frame A-to-B transitions, switch to Seedance 2.5 or Wan 3.0; for nuanced 6-second facial expressions, explore Hailuo 2.3.',
      'All models share one clean browser interface and transparent one-time credit packs.',
    ],
  },
  'minimax-hailuo-2-3': {
    promptsTitle: 'Portrait & Cinematic Pan Prompt Templates',
    promptsIntro:
      'Six-second clips give subtle facial expressions and smooth camera pans enough time to feel natural rather than rushed. Try these focused starting structures.',
    prompts: [
      {
        label: 'Natural Portrait Expression',
        text: 'Gentle eye contact with a warm subtle smile, natural blinking, soft breeze lifting hair slightly, slow intimate push-in, diffused window light.',
        tip: 'Best results come from front-facing or three-quarter portraits with even lighting.',
      },
      {
        label: 'Cinematic Establishing Pan',
        text: 'Smooth horizontal camera pan across a misty harbor at dawn, fishing boats rocking gently on calm water, soft pastel sky reflections.',
        tip: 'A single steady pan across 6 seconds feels much more cinematic than rapid zoom changes.',
      },
      {
        label: 'Character Emotion Beat',
        text: 'Subject looks thoughtfully toward the window as warm afternoon light shifts across the room, subtle breathing motion, shallow cinematic bokeh.',
        tip: 'Keep the background simple so attention stays on facial nuance.',
      },
      {
        label: 'Cozy Tabletop Atmosphere',
        text: 'Gentle steam curling upward from a ceramic teacup beside an open notebook, soft camera drift, warm amber lamp light, tranquil mood.',
        tip: 'Great for lo-fi backgrounds, newsletter visuals, and calm social reels.',
      },
    ],
    guideTitle: 'Getting the Most Out of 6-Second Clips',
    guideParagraphs: [
      'That extra second compared to standard 5-second clips makes a noticeable difference in portrait pacing: a character can blink, shift gaze, and settle into a natural expression without feeling sped up. Before clicking generate, verify your uploaded photo is crisp (JPG, PNG, or WebP) and avoid crowding the frame with multiple overlapping faces.',
      'All rendering happens in the cloud through your desktop or mobile browser, with live credit transparency and automatic refunds if a system generation error occurs.',
    ],
    specs: [
      { label: 'Clip Duration', value: '6s smooth narrative pacing' },
      { label: 'Input Modes', value: 'Image to Video & Text to Video' },
      { label: 'Aspect Ratios', value: '16:9, 9:16, 1:1' },
      { label: 'Workflow', value: '100% browser-based, no app installation' },
    ],
    useCasesTitle: 'Where 6-Second Expressive Motion Shines',
    useCases: [
      {
        title: 'Authorized Portrait & Avatar Animation',
        body: 'Bring personal portraits or permitted brand ambassadors to life with subtle, lifelike eye movement and natural smiles.',
      },
      {
        title: 'Storytelling & Visual Essays',
        body: 'Create calm, emotionally resonant 6-second establishing shots that pair cleanly with narration and ambient sound.',
      },
      {
        title: 'Calm Lifestyle & Hospitality Visuals',
        body: 'Animate hotel interiors, cafes, and travel photography with smooth horizontal camera pans.',
      },
      {
        title: 'Illustrated Character Moments',
        body: 'Add gentle breathing, blinking, and atmospheric lighting to stylized character art generated in Nano Banana 2.',
      },
    ],
    compareTitle: 'Exploring Other Models in One Studio',
    compareParagraphs: [
      'When your project centers on smooth 6-second portraits and steady pans, this engine is an effortless pick. If you later need 10-second action shots or first-and-last-frame transitions, switch directly to Seedance 2.5, Kling 3.0 Turbo, or Wan 3.0 from the model selector above.',
    ],
  },
};

const CONTENT_ZH: Record<ModelSeoKey, ModelSeoData> = {
  'nano-banana-2': {
    promptsTitle: '可直接套用的提示词模板',
    promptsIntro:
      '高质量出图的核心是“明确主体 + 清晰光线 + 干净构图”。直接套用以下结构，替换你的商品、人物或场景细节即可。',
    prompts: [
      {
        label: '电商商品棚拍大片',
        text: '极简陶瓷手冲咖啡壶放置在温暖洞石台面上，晨光斜射出利落阴影，浅米色亚麻背景，85mm 棚拍微距摄影，材质纹理清晰。',
        tip: '保持背景简洁，方便后续加标题文案或直接导入图生视频做动态展示。',
      },
      {
        label: '杂志感人物肖像',
        text: '建筑师在洒满阳光的橡木书桌前画草图的四分之三侧面肖像，柔和窗侧轮廓光，自然肤质，浅景深，纪实胶片色调，50mm 镜头。',
        tip: '明确单一光源与焦段，比堆砌大量冲突形容词更容易出好图。',
      },
      {
        label: '氛围感插画首帧',
        text: '手绘水粉插画，黄昏时分的山坡书店，暖光从橱窗透出，细雨打湿石板路，经典三分法构图，细腻哑光笔触。',
        tip: '非常适合作为图生视频的首帧，后续轻松加入细雨飘落与暖光闪烁动态。',
      },
      {
        label: '室内空间概念图',
        text: '北欧极简客厅，浅白蜡木吊顶，落地窗外是薄雾松林，低矮亚麻沙发，柔和阴天漫射光，竖直线条笔直，建筑摄影质感。',
        tip: '强调竖直线条笔直有助于在 16:9 宽屏下保持真实建筑几何结构。',
      },
    ],
    guideTitle: '分辨率、画幅与省积分实战指南',
    guideParagraphs: [
      '提交前选对参数能明显提升积分利用率。探索构图与配色阶段优先用 1K 快速试稿；确认画面满意后再升级到 2K 或 4K 导出高清成片，用于官网首屏、电商主图或高清海报。',
      '画幅建议一步到位：商品图与轮播选 1:1，博客封面与宽屏横幅选 16:9，短视频首帧与手机海报选 9:16。使用图生图模式时，只需描述想调整的光影、材质或风格变化，避免重写整张原图。',
    ],
    specs: [
      { label: '支持模式', value: '文生图与图生图编辑' },
      {
        label: '输出分辨率',
        value: '1K（快速试稿）、2K（网页主图）、4K（超清）',
      },
      { label: '画幅比例', value: '1:1、16:9、9:16、4:3、3:4' },
      { label: '计费方式', value: '一次性积分包，提交前实时显示积分预估' },
    ],
    useCasesTitle: '创作者高频使用场景',
    useCases: [
      {
        title: '电商主图与广告素材',
        body: '无需每次都搭棚实拍，快速生成统一质感的场景图、节日营销变体与商品展示图。',
      },
      {
        title: 'AI 视频首帧与分镜设计',
        body: '先生成高清 16:9 或 9:16 关键帧，再一键导入视频工作台制作推镜、环绕或人物动画。',
      },
      {
        title: '博客配图与社媒封面',
        body: '生成风格统一的专题头图，并为标题和品牌排版预留干净的留白区域。',
      },
      {
        title: '参考图风格快速探索',
        body: '通过图生图模式在几秒内对比不同光影时段、配色方案与表面材质。',
      },
    ],
    compareTitle: '打通“高清出图 → 动态视频”一站式流程',
    compareParagraphs: [
      '你可以在同一个浏览器工作台里无缝衔接图像与视频创作：先在这里生成理想首帧，再直接切换到 Seedance 2.5（5 秒/10 秒高动态）、Wan 3.0（高性价比 720p/1080p）、Kling 3.0 Turbo（极速写实运镜）或 Hailuo 2.3（丝滑 6 秒人物微表情）让画面动起来。',
    ],
  },
  'seedance-2-5': {
    promptsTitle: '电影感动态提示词模板',
    promptsIntro:
      '上传照片后，画面主体与色彩已经由首帧决定。提示词只需聚焦“一个主动作 + 一个平稳运镜 + 细微环境动态”。',
    prompts: [
      {
        label: '自然人物肖像动画',
        text: '微风轻拂发丝，自然眨眼并朝镜头轻柔微笑，缓慢电影感推镜，温暖黄昏轮廓光，焦点稳定。',
        tip: '选择光线干净、主体清晰的肖像照可显著提升面部一致性。',
      },
      {
        label: '角色动态跟拍',
        text: '人物沿雨后湿润街道向前迈步，大衣随步伐自然摆动，低机位平稳跟拍，霓虹倒影在路面微微闪烁。',
        tip: '动作幅度较大时建议选择 10 秒时长，给镜头更舒展的叙事空间。',
      },
      {
        label: '商品细节环绕镜头',
        text: '镜头围绕深色石板上的腕表平稳环绕 20 度，柔和金属高光缓缓扫过表盘，微距锁定焦点。',
        tip: '先用 480p 或 720p 验证运镜，确认效果后再出 1080p 成片。',
      },
      {
        label: '首尾帧平滑过渡',
        text: '镜头从建筑外立面平滑推进至洒满阳光的室内门口，自然光线过渡，节奏稳健。',
        tip: '同时上传首帧与尾帧可牢牢锁定起止构图。',
      },
    ],
    guideTitle: '时长、分辨率与省积分策略',
    guideParagraphs: [
      '推荐采用“两步法”：先用 5 秒 480p 测试运镜方向与主体稳定性，确认提示词与照片契合后，再升级到 720p 或 1080p 导出最终成片。',
      '工作台在点击生成前会实时显示准确积分消耗，支持首尾帧控制，非常适合电商展示、前后对比与连贯分镜制作。',
    ],
    specs: [
      { label: '视频时长', value: '5 秒（短视频快节奏）与 10 秒（完整叙事）' },
      { label: '分辨率档位', value: '480p、720p、1080p' },
      { label: '帧控制', value: '支持单首帧与首尾帧双图引导' },
      { label: '画幅比例', value: '16:9 横屏、9:16 竖屏、1:1 方形' },
    ],
    useCasesTitle: '实用创作场景',
    useCases: [
      {
        title: '9:16 短视频广告素材',
        body: '把静态商品图或生活方式照片转为吸睛的 5 秒动态开场，适配 TikTok、Reels 与 Shorts。',
      },
      {
        title: '角色动画与概念预告',
        body: '让插画角色或 AI 关键帧动起来，呈现自然的肢体动作、布料飘动与镜头推拉。',
      },
      {
        title: '前后对比视觉转场',
        body: '结合首尾帧功能，无需复杂剪辑即可做出流畅的室内改造或造型变换转场。',
      },
      {
        title: '音乐氛围循环背景',
        body: '将专辑封面或风景照化作 10 秒氛围动态片段，搭配雾气流动或水面微澜。',
      },
    ],
    compareTitle: '与站内其他视频模型如何搭配',
    compareParagraphs: [
      '需要 10 秒时长、强表现力人物动作或 480p/720p/1080p 多档分辨率时优先选 Seedance 2.5；追求高性价比 5 秒 720p 快速试稿可选 Wan 3.0；偏爱快速写实跟拍可选 Kling 3.0 Turbo；需要温柔细腻的 6 秒人物微表情可选 Hailuo 2.3。',
    ],
  },
  'wan-3-0': {
    promptsTitle: '高清晰度 5 秒动态提示词示例',
    promptsIntro:
      '简洁单一的动作描述能带来最稳定的画面连贯性，直接套用以下模板测试：',
    prompts: [
      {
        label: '极简商品滑轨展示',
        text: '镜头沿玻璃香水瓶缓慢横向滑轨移动，柔和焦散光影在白色大理石面流动，焦点锐利。',
        tip: '720p 快速试稿，确认后一键升级 1080p 导出。',
      },
      {
        label: '自然风景航拍氛围',
        text: '无人机在日出时分缓慢推近高山湖泊，湖面泛起微澜，低空薄雾缓缓掠过松林。',
        tip: '5 秒片段内尽量只写一种镜头运动。',
      },
      {
        label: '服装穿搭动态展示',
        text: '轻微手持镜头晃动，模特自然微调站姿，微风吹动亚麻外套下摆，柔和日光质感。',
        tip: '搭配 9:16 竖屏比例直接适配短视频平台。',
      },
      {
        label: '首尾帧开箱过渡',
        text: '俯拍镜头平滑拉近，从合上的礼盒自然过渡到展开陈列的商品，光线均匀干净。',
        tip: '上传首尾两帧可显著提升几何稳定性。',
      },
    ],
    guideTitle: '720p 与 1080p 组合省积分技巧',
    guideParagraphs: [
      '聚焦 5 秒高清片段的核心优势是出稿快、单条成本可控。你可以先在 720p 下低成本验证 3~4 种运镜与光线创意，挑出最佳版本再切到 1080p 输出成片。',
      '站内采用一次性积分包、无强制月费，同一账户余额可随时切换全部图像与视频模型。',
    ],
    specs: [
      { label: '视频时长', value: '5 秒高稳定性片段' },
      { label: '输出分辨率', value: '720p 与 1080p' },
      { label: '帧控制', value: '支持首帧与可选尾帧' },
      { label: '导出格式', value: '浏览器直出 MP4（16:9 / 9:16 / 1:1）' },
    ],
    useCasesTitle: '典型日常应用',
    useCases: [
      {
        title: '营销素材快速测款',
        body: '用现有商品照批量测试不同动态钩子，低成本验证高点击率创意。',
      },
      {
        title: '商品详情页微动效',
        body: '把静态详情图升级为 5 秒细腻动态循环，提升页面停留与质感。',
      },
      {
        title: '短视频背景 B-Roll',
        body: '快速生成干净的 9:16 氛围空镜，配合口播与字幕发布。',
      },
      {
        title: '首尾帧连贯分镜',
        body: '用双帧引导稳定衔接多组静态分镜。',
      },
    ],
    compareTitle: '按场景自由切换站内模型',
    compareParagraphs: [
      '当你需要高性价比 5 秒清晰画质时选 Wan 3.0；需要 10 秒时长或更强动态幅度时，可直接切到 Seedance 2.5 或 Kling 3.0 Turbo，无需更换平台。',
    ],
  },
  'kling-3-0-turbo': {
    promptsTitle: '写实跟拍与物理动态提示词模板',
    promptsIntro:
      '聚焦真实镜头运动与自然物理细节，能充分发挥快速写实渲染的优势：',
    prompts: [
      {
        label: '户外运动跟拍',
        text: '稳定器沿清晨海滨木栈道平稳跟拍跑者，海浪水雾映出金色晨光，动作利落自然。',
        tip: '5 秒与 10 秒均能保持流畅跟拍节奏。',
      },
      {
        label: '汽车与速度感空镜',
        text: '低机位跟拍哑光跑车驶过山间公路，车身反射干净流动的天光云影，电影感动态模糊。',
        tip: '横屏广告推荐 16:9 + 1080p。',
      },
      {
        label: '饮品商业慢镜头',
        text: '冰美式缓缓倒入高脚玻璃杯的特写慢镜，奶液在冰块间翻涌扩散，杯壁凝结细腻水珠。',
        tip: '上传清晰商品照片可锁定杯型与品牌色。',
      },
      {
        label: '城市夜景推进镜头',
        text: '镜头平稳穿过热闹的夜晚市集，暖色灯笼微晃，小吃摊升腾柔和白雾，浅景深层次分明。',
        tip: '用“平稳”“缓慢”控制运镜速度，画面更干净。',
      },
    ],
    guideTitle: '5 秒 / 10 秒与 720p / 1080p 实战建议',
    guideParagraphs: [
      '极速云端渲染非常适合在创意评审过程中实时迭代：先用 5 秒 720p 确认物理动态与光线连贯，再放大到 10 秒或 1080p 出最终成片。',
      '提交前实时展示积分预估，系统级失败自动退回积分，试错无负担。',
    ],
    specs: [
      { label: '视频时长', value: '5 秒与 10 秒' },
      { label: '输出分辨率', value: '720p 与 1080p' },
      { label: '创作模式', value: '文生视频与图生视频' },
      { label: '画幅比例', value: '16:9、9:16、1:1' },
    ],
    useCasesTitle: '高匹配度制作场景',
    useCases: [
      {
        title: '商业 B-Roll 与产品短片',
        body: '直接用产品静物图制作饮品、服饰、数码与汽车类的写实动态镜头。',
      },
      {
        title: '短视频极速出片',
        body: '从上传照片到导出 9:16 MP4 全程在浏览器完成，无需本地显卡排队。',
      },
      {
        title: '10 秒长镜头延展',
        body: '为叙事片段提供更连贯的跟拍与景深变化。',
      },
      {
        title: '提案动态分镜',
        body: '用可播放的动态预览替代静态情绪板，加速客户确认。',
      },
    ],
    compareTitle: '多模型协同工作流',
    compareParagraphs: [
      '追求真实物理运动与出片速度时选 Kling 3.0 Turbo；需要首尾帧双图控制时切换 Seedance 2.5 或 Wan 3.0；偏爱温柔 6 秒人物微表情时切换 Hailuo 2.3。',
    ],
  },
  'minimax-hailuo-2-3': {
    promptsTitle: '人像微表情与丝滑平移提示词模板',
    promptsIntro:
      '6 秒时长让表情转换和镜头平移更加从容自然，推荐从以下单动作模板起步：',
    prompts: [
      {
        label: '自然肖像微笑',
        text: '自然眼神交流伴随温暖轻笑，轻微眨眼，微风轻轻吹动发丝，缓慢推进镜头，柔和窗光。',
        tip: '正脸或四分之三侧面、光线均匀的清晰人像效果最佳。',
      },
      {
        label: '电影感水平平移',
        text: '黎明薄雾港口平稳横向摇镜，渔船在平静水面轻轻起伏，柔和晨光倒映海面。',
        tip: '6 秒内保持单一平稳摇镜比频繁变焦更有电影感。',
      },
      {
        label: '人物情绪特写',
        text: '人物若有所思地望向窗外，午后暖光缓慢移过脸庞，自然呼吸起伏，柔和背景虚化。',
        tip: '背景越简洁，面部微表情越稳定。',
      },
      {
        label: '静物桌面氛围',
        text: '热茶杯口缓缓升起轻烟，翻开的笔记本旁灯光温暖柔和，镜头微微漂移。',
        tip: '非常适合治愈系短视频与配乐背景。',
      },
    ],
    guideTitle: '用好 6 秒叙事节奏的实用技巧',
    guideParagraphs: [
      '相比常见的 5 秒片段，多出的 1 秒让人物眨眼、转头和情绪过渡更从容，不会显得仓促。上传清晰单人照（JPG/PNG/WebP）并避免画面中多人重叠，可获得更稳定的主体表现。',
      '全部渲染均在云端完成，手机和电脑浏览器随时可用，系统级失败自动退还积分。',
    ],
    specs: [
      { label: '视频时长', value: '6 秒舒缓叙事节奏' },
      { label: '创作模式', value: '图生视频与文生视频' },
      { label: '画幅比例', value: '16:9、9:16、1:1' },
      { label: '运行方式', value: '纯浏览器云端渲染，免安装' },
    ],
    useCasesTitle: '6 秒细腻动态的最佳场景',
    useCases: [
      {
        title: '授权肖像与数字形象动画',
        body: '让本人照片或获授权的品牌人像呈现自然眼神与微笑动态。',
      },
      {
        title: '叙事短片与视觉散文',
        body: '制作情绪饱满的 6 秒定场镜头，轻松搭配旁白与氛围音乐。',
      },
      {
        title: '文旅与生活方式展示',
        body: '将酒店空间、咖啡馆与旅行风景照转化为丝滑平移镜头。',
      },
      {
        title: '插画角色鲜活化',
        body: '给 Nano Banana 2 生成的角色插画加上自然呼吸、眨眼与光影流动。',
      },
    ],
    compareTitle: '同一工作台探索更多模型',
    compareParagraphs: [
      '需要 6 秒自然微表情与平移镜头时选 Hailuo 2.3；若需 10 秒长动作或首尾帧控制，可随时在上方切换 Seedance 2.5、Kling 3.0 Turbo 或 Wan 3.0。',
    ],
  },
};

const RELATED_TOOLS = [
  { href: '/', en: 'Photo to Video AI', zh: '图片生成视频 AI', key: 'home' },
  {
    href: '/nano-banana-2',
    en: 'Nano Banana 2',
    zh: 'Nano Banana 2 图像',
    key: 'nano-banana-2',
  },
  {
    href: '/seedance-2-5-video-generator',
    en: 'Seedance 2.5',
    zh: 'Seedance 2.5 视频',
    key: 'seedance-2-5',
  },
  {
    href: '/wan-3-0-video-generator',
    en: 'Wan 3.0',
    zh: 'Wan 3.0 视频',
    key: 'wan-3-0',
  },
  {
    href: '/kling-3-0-video-generator',
    en: 'Kling 3.0 Turbo',
    zh: 'Kling 3.0 视频',
    key: 'kling-3-0-turbo',
  },
  {
    href: '/hailuo-2-3-video-generator',
    en: 'Hailuo 2.3',
    zh: 'Hailuo 2.3 视频',
    key: 'minimax-hailuo-2-3',
  },
  {
    href: '/ai-dance-video-generator',
    en: 'AI Dance Video',
    zh: 'AI 舞蹈视频',
    key: 'dance',
  },
] as const;

export function ModelSeoContent({ modelId }: { modelId: ModelSeoKey }) {
  const locale = getLocale();
  const isZh = locale === 'zh';
  const data = isZh ? CONTENT_ZH[modelId] : CONTENT_EN[modelId];
  const siblings = RELATED_TOOLS.filter((t) => t.key !== modelId);

  return (
    <div className="space-y-16">
      {/* Prompt Blueprints */}
      <section className="mt-16 border-t pt-12">
        <h2 className="mb-3 text-2xl font-semibold">{data.promptsTitle}</h2>
        <p className="text-muted-foreground mb-8 max-w-3xl leading-7">
          {data.promptsIntro}
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {data.prompts.map((item) => (
            <div
              key={item.label}
              className="bg-card border-border/80 rounded-2xl border p-6"
            >
              <h3 className="mb-2 text-base font-semibold">{item.label}</h3>
              <p className="bg-muted/50 text-foreground/90 mb-3 rounded-xl p-3.5 text-sm leading-6">
                “{item.text}”
              </p>
              <p className="text-muted-foreground text-xs leading-6">
                {item.tip}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Parameter & Credit Guide */}
      <section className="border-t pt-12">
        <h2 className="mb-4 text-2xl font-semibold">{data.guideTitle}</h2>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {data.guideParagraphs.map((p, idx) => (
              <p key={idx} className="text-muted-foreground leading-7">
                {p}
              </p>
            ))}
          </div>
          <dl className="bg-card border-border/80 space-y-4 rounded-2xl border p-6">
            {data.specs.map((s) => (
              <div
                key={s.label}
                className="border-border/50 border-b pb-3 last:border-b-0 last:pb-0"
              >
                <dt className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                  {s.label}
                </dt>
                <dd className="text-foreground mt-1 text-sm font-medium">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Use Cases */}
      <section className="border-t pt-12">
        <h2 className="mb-8 text-2xl font-semibold">{data.useCasesTitle}</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {data.useCases.map((u) => (
            <div
              key={u.title}
              className="bg-card border-border/80 rounded-2xl border p-6"
            >
              <h3 className="mb-2 text-base font-semibold">{u.title}</h3>
              <p className="text-muted-foreground text-sm leading-7">
                {u.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison & Related Tools */}
      <section className="border-t pt-12">
        <h2 className="mb-4 text-2xl font-semibold">{data.compareTitle}</h2>
        <div className="max-w-4xl space-y-4">
          {data.compareParagraphs.map((p, idx) => (
            <p key={idx} className="text-muted-foreground leading-7">
              {p}
            </p>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {siblings.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="border-border/80 bg-card hover:border-primary/50 hover:text-primary rounded-full border px-4 py-2 text-xs font-semibold transition-colors"
            >
              {isZh ? tool.zh : tool.en}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
