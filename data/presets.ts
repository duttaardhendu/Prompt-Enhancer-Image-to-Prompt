
export interface Preset {
  id: number;
  title: string;
  prompt: string;
  author: string;
  likes: number;
  image: string;
  premium: boolean;
}

export const presets: Preset[] = [
  {
    id: 1,
    title: 'PROPT MOTO ESPORTIVA',
    prompt: 'Ultra-realistic, cinematic photo of a confident man in all-black attire sitting on a glossy black sports motorcycle. Bright, outdoor daylight. Sharp focus, professional color grading. 8K, photorealistic.',
    author: 'by @tiago.santana',
    likes: 101,
    image: 'https://images.pexels.com/photos/1715193/pexels-photo-1715193.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    premium: false,
  },
  {
    id: 2,
    title: 'GOLDEN HOUR REVERIE',
    prompt: 'A handsome man in a white shirt stands in a wheat field during golden hour. Soft, warm light. Dreamy, nostalgic atmosphere. Shot on Portra 400 film, shallow depth of field, looking off-camera.',
    author: 'by BKD',
    likes: 98,
    image: 'https://images.pexels.com/photos/1499591/pexels-photo-1499591.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    premium: true,
  },
  {
    id: 3,
    title: 'MONOCHROMATIC MINIMALISM',
    prompt: 'High-contrast black and white portrait of a stylish man with sunglasses and a turtleneck. Dramatic side lighting, creating deep shadows. Minimalist background. Tense, mysterious mood.',
    author: 'by Ahmed Khalil',
    likes: 92,
    image: 'https://images.pexels.com/photos/3779760/pexels-photo-3779760.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    premium: false,
  },
  {
    id: 4,
    title: 'GHIBLI STYLE CONVERSION',
    prompt: 'A beautiful portrait of a woman in the style of Studio Ghibli. Soft, painterly details, vibrant natural colors, gentle and wholesome expression. Anime film screencap, detailed background.',
    author: 'by @ghibli.fan',
    likes: 91,
    image: 'https://images.pexels.com/photos/3775120/pexels-photo-3775120.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    premium: false,
  },
  {
    id: 5,
    title: 'NEON NOIR PORTRAIT',
    prompt: 'A striking portrait of a man with a beard, illuminated by dramatic dual-colored lighting, half face in blue, half in pink neon light. Dark, moody background. Cyberpunk aesthetic, cinematic.',
    author: 'by Knot Squared',
    likes: 84,
    image: 'https://images.pexels.com/photos/8452077/pexels-photo-8452077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    premium: false,
  },
  {
    id: 6,
    title: 'FIGURINE MINIATURE',
    prompt: 'Macro photo of a tiny, detailed clay figurine of a stylish businessman looking at his reflection. Tilt-shift effect, miniature faking, extremely detailed, selective focus on the figurine.',
    author: 'by Vitor Reggiani',
    likes: 84,
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    premium: false,
  },
  {
    id: 7,
    title: 'LOW-KEY PORTRAIT PHO...',
    prompt: 'A dramatic low-key studio portrait of a man with a determined expression, wearing a black v-neck t-shirt. Rembrandt lighting, dark background, emphasizing facial features, high contrast.',
    author: 'by @hooman_fl',
    likes: 76,
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    premium: false,
  },
  {
    id: 8,
    title: 'UNIFY WITH OLD AND NEW',
    prompt: 'A surreal and emotional scene showing a man tenderly face to face with a majestic lion, symbolizing unifying with his old and new self. Muted colors, spiritual atmosphere, highly detailed.',
    author: 'by @robsonazevedo',
    likes: 73,
    image: 'https://images.pexels.com/photos/2220336/pexels-photo-2220336.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    premium: false,
  },
  {
    id: 9,
    title: 'COUPLE POLAROID',
    prompt: 'A candid photo of a happy couple, taken with a Polaroid camera. The photo should look like an ordinary, spontaneous photograph. Soft flash, slightly faded colors, authentic moment.',
    author: 'by @promptwithmeal',
    likes: 71,
    image: 'https://images.pexels.com/photos/3206079/pexels-photo-3206079.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    premium: false,
  },
];
