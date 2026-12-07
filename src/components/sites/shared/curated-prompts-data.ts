export interface CuratedPrompt {
  id: string;
  type: 'video' | 'image';
  modelId: string;
  modelName: string;
  category: string;
  title: string;
  prompt: string;
  tip: string;
  targetRoute: string;
}

export const CURATED_PROMPTS_EN: CuratedPrompt[] = [
  {
    id: 'video-golden-hour-portrait',
    type: 'video',
    modelId: 'seedance-2-5',
    modelName: 'Seedance 2.5',
    category: 'Photo to Video · Portrait',
    title: 'Golden-Hour Portrait Dolly-In',
    prompt:
      'Slow cinematic dolly-in on the portrait subject, gentle evening breeze lifting loose strands of hair, natural blinking and subtle head turn toward the lens, warm golden-hour rim light, smooth 24fps film motion.',
    tip: 'Works best with a sharp, well-lit head-and-shoulders photo in 5s 720p.',
    targetRoute: '/ai-video-generator',
  },
  {
    id: 'video-product-turntable',
    type: 'video',
    modelId: 'wan-3-0',
    modelName: 'Wan 3.0',
    category: 'Product Showcase',
    title: 'Studio Product Orbit Shot',
    prompt:
      'Smooth 180-degree orbital camera pan around a matte ceramic espresso cup on a dark slate counter, soft steam rising continuously, crisp rim reflections along the rim, controlled studio key lighting, zero background jitter.',
    tip: 'Keep camera speed slow so product labels and edges stay crisp.',
    targetRoute: '/ai-video-generator',
  },
  {
    id: 'video-rainy-tokyo-walk',
    type: 'video',
    modelId: 'kling-3-0-turbo',
    modelName: 'Kling 3.0 Turbo',
    category: 'Cinematic Street',
    title: 'Rainy Neon Alley Tracking Shot',
    prompt:
      'Steady handheld tracking shot from behind a traveler holding a clear umbrella down a rain-slicked Tokyo alley at night, neon signs reflecting across wet cobblestones, light drizzle falling through glowing streetlights, anamorphic depth of field.',
    tip: 'Ideal for 16:9 widescreen clips; specify one clear camera movement.',
    targetRoute: '/ai-video-generator',
  },
  {
    id: 'video-coastal-drone-reveal',
    type: 'video',
    modelId: 'seedance-2-5',
    modelName: 'Seedance 2.5',
    category: 'Landscape · Aerial',
    title: 'Coastal Cliff Drone Reveal',
    prompt:
      'Sweeping aerial drone pull-back revealing rugged basalt sea cliffs at sunrise, white ocean foam washing smoothly over dark rocks below, low coastal mist drifting across the horizon, natural documentary color grading.',
    tip: 'Use 10s duration when you want a slow, dramatic landscape reveal.',
    targetRoute: '/ai-video-generator',
  },
  {
    id: 'video-editorial-smile',
    type: 'video',
    modelId: 'minimax-hailuo-2-3',
    modelName: 'Hailuo 2.3',
    category: 'Character Expression',
    title: 'Subtle Café Window Micro-Expression',
    prompt:
      'Close-up medium shot of a person seated beside a sunlit café window, glancing up from a notebook with a warm natural smile, soft dappled sunlight shifting across the table, shallow depth of field, gentle tripod breathing.',
    tip: 'Avoid stacking multiple rapid actions in one 5–6s clip for cleaner facial stability.',
    targetRoute: '/ai-video-generator',
  },
  {
    id: 'image-editorial-watch',
    type: 'image',
    modelId: 'nano-banana-2',
    modelName: 'Nano Banana 2',
    category: 'Commercial Product',
    title: 'Luxury Minimalist Watch Hero',
    prompt:
      'Ultra-clean commercial product photograph of a brushed titanium wristwatch resting on a wet black volcanic stone, dramatic softbox rim light highlighting the sapphire crystal and dial texture, 85mm macro lens, crisp focus, minimalist dark background.',
    tip: 'Great as a clean first frame before animating into a product video.',
    targetRoute: '/ai-image-generator',
  },
  {
    id: 'image-scandi-interior',
    type: 'image',
    modelId: 'nano-banana-pro',
    modelName: 'Nano Banana Pro',
    category: 'Architecture · Interior',
    title: 'Sunlit Scandinavian Living Room',
    prompt:
      'Architectural interior photograph of a calm Scandinavian living room, pale oak herringbone floor, linen sofa, ceramic vase with olive branches, late afternoon sunlight casting long geometric window shadows, shot on 24mm tilt-shift lens, natural editorial tones.',
    tip: 'Choose 2K resolution when generating architectural interiors with fine wood grain.',
    targetRoute: '/ai-image-generator',
  },
  {
    id: 'image-cyberpunk-portrait',
    type: 'image',
    modelId: 'gpt-image-2',
    modelName: 'GPT Image 2',
    category: 'Portrait · Stylized',
    title: 'Rain-Lit Editorial Street Portrait',
    prompt:
      'Editorial street portrait of a young photographer wearing a dark waterproof trench coat in a rainy evening city, cyan and amber storefront reflections on wet glass, crisp catchlights in the eyes, 50mm f/1.4 prime lens, fine 35mm film grain.',
    tip: 'Specify lens focal length and lighting color temperature for consistent realism.',
    targetRoute: '/ai-image-generator',
  },
  {
    id: 'image-matcha-flatlay',
    type: 'image',
    modelId: 'nano-banana-2',
    modelName: 'Nano Banana 2',
    category: 'Food & Lifestyle',
    title: 'Artisanal Matcha Tea Flat Lay',
    prompt:
      'Overhead flat-lay food photograph of freshly whisked ceremonial matcha in a handcrafted speckled stoneware bowl, bamboo chasen whisk beside it on raw linen cloth, soft diffused morning window light, rich natural greens, magazine editorial styling.',
    tip: 'Overhead framing keeps layouts balanced for social posts and blog headers.',
    targetRoute: '/ai-image-generator',
  },
  {
    id: 'image-isometric-diorama',
    type: 'image',
    modelId: 'seedream-5-0-pro',
    modelName: 'Seedream 5.0 Pro',
    category: '3D Illustration',
    title: 'Cozy Isometric Bookstore Diorama',
    prompt:
      'Detailed 3D isometric miniature diorama of a two-story independent bookstore at dusk, glowing warm desk lamps inside tiny windows, wooden bookshelves packed with colorful spines, a sleeping tabby cat on the doorstep, soft clay-render textures, clean off-white backdrop.',
    tip: 'Adding a clean backdrop makes isometric assets easy to reuse on landing pages.',
    targetRoute: '/ai-image-generator',
  },
];

export const CURATED_PROMPTS_ZH: CuratedPrompt[] = [
  {
    id: 'video-golden-hour-portrait',
    type: 'video',
    modelId: 'seedance-2-5',
    modelName: 'Seedance 2.5',
    category: '图生视频 · 人像',
    title: '黄金时刻人像缓慢推镜',
    prompt:
      'Slow cinematic dolly-in on the portrait subject, gentle evening breeze lifting loose strands of hair, natural blinking and subtle head turn toward the lens, warm golden-hour rim light, smooth 24fps film motion.',
    tip: '适合清晰、光线均匀的半身人像照片，推荐 5 秒 720p。',
    targetRoute: '/ai-video-generator',
  },
  {
    id: 'video-product-turntable',
    type: 'video',
    modelId: 'wan-3-0',
    modelName: 'Wan 3.0',
    category: '电商产品展示',
    title: '棚拍产品环绕运镜',
    prompt:
      'Smooth 180-degree orbital camera pan around a matte ceramic espresso cup on a dark slate counter, soft steam rising continuously, crisp rim reflections along the rim, controlled studio key lighting, zero background jitter.',
    tip: '保持镜头匀速慢移，能让产品轮廓与材质细节更稳定。',
    targetRoute: '/ai-video-generator',
  },
  {
    id: 'video-rainy-tokyo-walk',
    type: 'video',
    modelId: 'kling-3-0-turbo',
    modelName: 'Kling 3.0 Turbo',
    category: '电影感街景',
    title: '雨夜霓虹巷道跟拍',
    prompt:
      'Steady handheld tracking shot from behind a traveler holding a clear umbrella down a rain-slicked Tokyo alley at night, neon signs reflecting across wet cobblestones, light drizzle falling through glowing streetlights, anamorphic depth of field.',
    tip: '适合 16:9 横屏片段，单镜头只给一个明确运镜方向效果最稳。',
    targetRoute: '/ai-video-generator',
  },
  {
    id: 'video-coastal-drone-reveal',
    type: 'video',
    modelId: 'seedance-2-5',
    modelName: 'Seedance 2.5',
    category: '风景 · 航拍',
    title: '海岸悬崖日出航拍拉远',
    prompt:
      'Sweeping aerial drone pull-back revealing rugged basalt sea cliffs at sunrise, white ocean foam washing smoothly over dark rocks below, low coastal mist drifting across the horizon, natural documentary color grading.',
    tip: '想做舒缓宏大的风景揭示镜头时，可以选择 10 秒时长。',
    targetRoute: '/ai-video-generator',
  },
  {
    id: 'video-editorial-smile',
    type: 'video',
    modelId: 'minimax-hailuo-2-3',
    modelName: 'Hailuo 2.3',
    category: '人物微表情',
    title: '咖啡馆窗边自然微笑',
    prompt:
      'Close-up medium shot of a person seated beside a sunlit café window, glancing up from a notebook with a warm natural smile, soft dappled sunlight shifting across the table, shallow depth of field, gentle tripod breathing.',
    tip: '5–6 秒内不要叠加过多剧烈动作，面部一致性会更好。',
    targetRoute: '/ai-video-generator',
  },
  {
    id: 'image-editorial-watch',
    type: 'image',
    modelId: 'nano-banana-2',
    modelName: 'Nano Banana 2',
    category: '商业产品摄影',
    title: '极简钛金属腕表主视觉',
    prompt:
      'Ultra-clean commercial product photograph of a brushed titanium wristwatch resting on a wet black volcanic stone, dramatic softbox rim light highlighting the sapphire crystal and dial texture, 85mm macro lens, crisp focus, minimalist dark background.',
    tip: '非常适合先生成干净首帧，再送入图生视频做产品动态展示。',
    targetRoute: '/ai-image-generator',
  },
  {
    id: 'image-scandi-interior',
    type: 'image',
    modelId: 'nano-banana-pro',
    modelName: 'Nano Banana Pro',
    category: '建筑 · 室内设计',
    title: '午后阳光北欧客厅',
    prompt:
      'Architectural interior photograph of a calm Scandinavian living room, pale oak herringbone floor, linen sofa, ceramic vase with olive branches, late afternoon sunlight casting long geometric window shadows, shot on 24mm tilt-shift lens, natural editorial tones.',
    tip: '室内木纹和织物细节较多时，建议选择 2K 分辨率。',
    targetRoute: '/ai-image-generator',
  },
  {
    id: 'image-cyberpunk-portrait',
    type: 'image',
    modelId: 'gpt-image-2',
    modelName: 'GPT Image 2',
    category: '人像 · 氛围街拍',
    title: '雨夜城市杂志感人像',
    prompt:
      'Editorial street portrait of a young photographer wearing a dark waterproof trench coat in a rainy evening city, cyan and amber storefront reflections on wet glass, crisp catchlights in the eyes, 50mm f/1.4 prime lens, fine 35mm film grain.',
    tip: '明确镜头焦段和冷暖光色温，能显著提升写实人像质感。',
    targetRoute: '/ai-image-generator',
  },
  {
    id: 'image-matcha-flatlay',
    type: 'image',
    modelId: 'nano-banana-2',
    modelName: 'Nano Banana 2',
    category: '美食与生活方式',
    title: '手作抹茶俯拍静物',
    prompt:
      'Overhead flat-lay food photograph of freshly whisked ceremonial matcha in a handcrafted speckled stoneware bowl, bamboo chasen whisk beside it on raw linen cloth, soft diffused morning window light, rich natural greens, magazine editorial styling.',
    tip: '俯拍构图整齐干净，适合社媒配图与博客封面。',
    targetRoute: '/ai-image-generator',
  },
  {
    id: 'image-isometric-diorama',
    type: 'image',
    modelId: 'seedream-5-0-pro',
    modelName: 'Seedream 5.0 Pro',
    category: '3D 微缩插画',
    title: '黄昏等距微缩独立书店',
    prompt:
      'Detailed 3D isometric miniature diorama of a two-story independent bookstore at dusk, glowing warm desk lamps inside tiny windows, wooden bookshelves packed with colorful spines, a sleeping tabby cat on the doorstep, soft clay-render textures, clean off-white backdrop.',
    tip: '搭配纯色背景，方便直接复用在落地页或演示文稿中。',
    targetRoute: '/ai-image-generator',
  },
];

export function getCuratedPrompts(
  locale: string,
  type?: 'image' | 'video'
): CuratedPrompt[] {
  const list = locale === 'zh' ? CURATED_PROMPTS_ZH : CURATED_PROMPTS_EN;
  return type ? list.filter((item) => item.type === type) : list;
}
