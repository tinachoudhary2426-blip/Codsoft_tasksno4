// Pure Vanilla JavaScript Blog Engine for Chronicle Journal
// No React, No TypeScript, No extra frameworks. 100% pure standard JS.

// Initial Data preserved exactly from original dataset
const INITIAL_POSTS = [
  {
    id: "1",
    title: "The Art of Minimalism in Modern UI Design",
    excerpt: "Discover why less is more in digital interface design. Learn how negative space, simple color palettes, and clean typography elevate user experience and brand value.",
    content: `In a digital landscape cluttered with information, minimalism has transitioned from a design trend to an essential philosophy. Users don't just prefer clean interfaces—they crave the mental space that minimalist design affords.

### What is Minimalist UI?
Minimalism is not the absence of design; it is the perfect execution of simplicity. It means removing all unnecessary elements and focusing entirely on what matters. Every element left on the screen must serve a specific utility or aesthetic goal.

### Core Principles of Minimalist UI Design
1. **Strategic Negative Space**: Negative space (or whitespace) is the breathing room around your design elements. It guides the user's eye, establishes hierarchy, and creates a premium, calm feel.
2. **Intentional Color Palettes**: Limit your colors to a primary, secondary, and subtle neutral background tones. Use accents sparingly to draw attention to critical Call-To-Actions (CTAs).
3. **Typography as a Visual Element**: When other elements are stripped away, text becomes the design. Use high-contrast font pairings with large, bold headings to build character and guide scanning.
4. **Visual Hierarchy**: Make the most important elements the largest or highest in contrast. Simple size contrasts are more effective than busy graphics.

### The Benefits of Simplifying
* **Improved Cognitive Load**: Users can find information faster without getting distracted by decorative clutter.
* **Faster Loading Times**: Fewer heavy images, complex scripts, and styling overhead mean faster page speeds and better SEO.
* **Higher Accessibility**: High-contrast, clean text makes it easier for users of all abilities to navigate your application.

Minimalist design is about intentionality. By stripped away the excess, you make room for clarity, purpose, and elegance.`,
    category: "Design",
    tags: ["Minimalism", "UI/UX", "Typography", "Aesthetics"],
    coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Marcus is a veteran product designer obsessed with Swiss design, clean typography, and tactile digital interfaces."
    },
    publishDate: "2026-07-08",
    readTime: "5 min read",
    isFeatured: true,
    likes: 124,
    views: 1845
  },
  {
    id: "2",
    title: "Mastering React 19: New Hooks and Under-the-Hood Upgrades",
    excerpt: "Get a comprehensive look into React 19. Learn about the new React Compiler, Actions API, the use() hook, and Server Components that are shaping the web.",
    content: `React 19 has officially arrived, bringing massive upgrades to developer experience and application performance. In this article, we'll dive deep into the most exciting features and how to leverage them in your next project.

### 1. The React Compiler
For years, developers had to manually optimize renders using \`useMemo\`, \`useCallback\`, and \`React.memo\`. React 19 introduces an experimental compiler that automatically optimizes your component tree. It detects dependency paths and memoizes computations automatically!

### 2. The Actions API
React 19 introduces a unified way to handle data mutations and state transitions. Instead of manually writing loading states and error boundaries for async requests:
* You can pass async functions directly to HTML forms via the \`action\` attribute.
* Use \`useActionState\` to automatically track pending states, errors, and returned data.
* Use \`useOptimistic\` to build instantaneous feedback loops for users while background tasks execute.

### 3. The New \`use()\` Hook
The revolutionary new \`use\` function can consume promises and contexts inline! You no longer need to wrap logic at the top-level of components, enabling conditional context consumption and cleaner API integration.

### Summary
React 19 makes React cleaner, faster, and less reliant on boilerplate code. It's time to upgrade your skills and build the next generation of fast, responsive interfaces.`,
    category: "Coding",
    tags: ["React 19", "JavaScript", "Frontend", "Web Dev"],
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Sophia Chen",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Sophia is a senior software architect specializing in component-driven engineering, bundle optimization, and high-performance React architectures."
    },
    publishDate: "2026-07-05",
    readTime: "7 min read",
    isFeatured: false,
    likes: 89,
    views: 940
  },
  {
    id: "3",
    title: "The Rise of Generative AI in Creative Industries",
    excerpt: "Generative AI is transforming digital art, music composition, and copywriting. Let's analyze how professionals are co-creating with artificial intelligence.",
    content: `We are witnessing a fundamental paradigm shift. Artificial Intelligence is no longer just a tool for calculating statistics or predicting trends—it is co-creating side-by-side with human artists, writers, and designers.

### The New Co-Pilot
Rather than replacing artists, AI models are acting as hyper-efficient creative assistants. Writers use LLMs to brainstorm outlines and test dialogue paths, while visual designers use generative image networks to build quick storyboards and concept variations.

### Redefining Creative Speed
What used to take weeks—like rendering full-color architectural variations or composing orchestral game scores—can now be generated in minutes. This speed allows creators to experiment fearlessly. Iteration becomes virtually free.

### Legal and Ethical Horizons
As AI models trained on public datasets become commercialized, questions surrounding ownership, copyright, and artistic consent are coming to a head.
* **Sovereignty**: Who owns an AI-generated image? The prompt engineer, the model developers, or the artists in the training dataset?
* **Value of Human Effort**: As digital abundance increases, authentic, hand-made physical art and verified human creations will likely carry an unprecedented premium.

### Conclusion
AI is a mirror of human creativity. The future belongs not to machines alone, nor to humans resistant to change, but to creators who learn the language of collaborative AI promptcraft.`,
    category: "Technology",
    tags: ["AI", "Generative AI", "Future", "Creativity"],
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Liam O'Connor",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Liam is a tech ethicist and tech columnist covering the intersection of computational logic, human culture, and art."
    },
    publishDate: "2026-07-02",
    readTime: "6 min read",
    isFeatured: false,
    likes: 215,
    views: 2540
  },
  {
    id: "4",
    title: "Designing a Highly Productive Remote Workspace",
    excerpt: "Struggling to stay focused while working from home? Learn how ergonomics, smart lighting, and visual boundaries can dramatically boost your output.",
    content: `Working from home is a double-edged sword. While it offers unparalleled flexibility and zero commute times, it also blurs the lines between professional labor and personal leisure. Designing a dedicated workspace is the single most important step you can take to stay focused and energized.

### 1. Visual Boundaries Are Mental Boundaries
Your brain associates environments with states of mind. If you work from your bed, your brain will struggle to sleep there, and struggle to focus there.
* **Dedicated Desk**: Even a small corner desk is better than the kitchen table. Keep it free of non-work clutter.
* **Separation of Space**: Use physical room dividers, plants, or dynamic lighting schemes to signal the "work day" has begun or concluded.

### 2. Invest in Ergonomics
Your body's physical alignment dictates your focus lifespan.
* **Active Seating**: Invest in a high-quality chair with lumbar support. Your back will thank you.
* **Monitor Height**: The top third of your screen should be at eye-level to prevent neck strain.
* **Keyboard Position**: Keep your elbows at a comfortable 90-degree angle.

### 3. Let There Be Smart Light
Lighting heavily dictates circadian rhythms and focus levels.
* **Natural Light**: Place your desk near a window, ideally perpendicular to it to avoid monitor glare.
* **Cool Light for Focus**: Use cooler white lights (4000K-5000K) during the high-focus morning hours.
* **Warm Light for Wind-Down**: Transition to warm yellow lighting (2700K) in the evening to prepare your brain for rest.

### 4. Digital Cleanliness
Just as your physical desk should be neat, your desktop and browser should be free of digital clutter. Close tabs you aren't using, put your phone in another room, and schedule structured distraction-free blocks.`,
    category: "Productivity",
    tags: ["Remote Work", "Ergonomics", "Focus", "Desk Setup"],
    coverImage: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Elena is a workspace organizer and remote work consultant helping digital nomads and teams design optimal productivity habits."
    },
    publishDate: "2026-06-29",
    readTime: "4 min read",
    isFeatured: false,
    likes: 74,
    views: 650
  },
  {
    id: "5",
    title: "Mastering CSS Grid and Modern Container Queries",
    excerpt: "Stop relying solely on media queries. Discover how CSS Grid paired with container queries allows you to build true component-driven layouts.",
    content: `For over a decade, responsive design has relied on viewport width. But in modern web development, components are reused in sidebars, bento grids, and full-width layouts. This is where CSS Container Queries and advanced Grid logic change the game.

### Viewport vs. Container
Media queries look at the screen size: \`@media (max-width: 768px)\`. This works well for top-level pages, but fails for reusable components.
* If a card component is put in a narrow sidebar, it should look like a mobile card.
* If the same card is put in the main feed, it should look like a landscape card.
Container queries let us style components based on the size of their parent element rather than the entire browser viewport!

### Setting Up a Container
First, define a container context on the parent element:
\`\`\`css
.card-wrapper {
  container-type: inline-size;
  container-name: card-container;
}
\`\`\`
Now, you can style the child card based on this specific container:
\`\`\`css
@container card-container (min-width: 400px) {
  .card {
    display: flex;
    flex-direction: row;
    gap: 1.5rem;
  }
}
\`\`\`

### Combining with CSS Grid
CSS Grid is the perfect companion for container queries. Using grid properties like \`grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))\`, you can build layouts that naturally wrap and resize. Then, container queries can style the cards dynamically as they flow into different column spans.

This powerful combination represents the pinnacle of modern frontend design—true component-driven fluidity.`,
    category: "Coding",
    tags: ["CSS Grid", "Container Queries", "Tailwind", "Responsive"],
    coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Sophia Chen",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Sophia is a senior software architect specializing in component-driven engineering, bundle optimization, and high-performance React architectures."
    },
    publishDate: "2026-06-25",
    readTime: "8 min read",
    isFeatured: false,
    likes: 110,
    views: 1205
  },
  {
    id: "6",
    title: "Understanding Color Theory: How to Choose Perfect Brand Palettes",
    excerpt: "Color speaks louder than words. Learn the psychology of color relationships, contrast guidelines, and how to craft cohesive UI palettes.",
    content: `Colors are emotional shortcuts. Long before a user reads your blog titles or understands your products, they have formed a subconscious impression based entirely on your website's color palette. Choosing the right colors is a science as much as an art.

### The Color Wheel and Classic Harmonies
To choose colors that naturally look good together, we can turn to classic geometric harmonies on the color wheel:
1. **Monochromatic**: Using different tints, tones, and shades of a single base color. This creates a highly cohesive, modern, and soothing look.
2. **Analogous**: Choosing three colors next to each other on the wheel (e.g., green, blue-green, and blue). It feels natural and serene, common in nature.
3. **Complementary**: High-contrast pairings from opposite sides of the wheel (e.g., blue and orange). These colors command attention and are perfect for call-to-actions, but can feel chaotic if overused.

### Color Psychology
Each hue triggers distinct neurological associations:
* **Blue**: Trust, security, intelligence. The overwhelming favorite for corporate, tech, and banking interfaces.
* **Green**: Growth, health, sustainability, serenity.
* **Black/Charcoal**: Sophistication, luxury, power, minimalism.
* **Warm Red/Orange**: Urgency, energy, excitement, hunger.

### Contrast is Accessibility
When selecting color schemes, usability must come first. The WCAG guidelines state that text must maintain a contrast ratio of at least **4.5:1** against its background (and **3:1** for large text) to remain accessible to all readers. Never sacrifice legibility for a "cool" aesthetic.

By understanding the rules of color relationships, contrast, and psychological associations, you can build brand experiences that feel unified, professional, and accessible.`,
    category: "Design",
    tags: ["Color Theory", "Branding", "UI/UX", "Aesthetics"],
    coverImage: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Marcus is a veteran product designer obsessed with Swiss design, clean typography, and tactile digital interfaces."
    },
    publishDate: "2026-06-20",
    readTime: "5 min read",
    isFeatured: false,
    likes: 95,
    views: 1100
  },
  {
    id: "7",
    title: "The Future of Web Development: What to Expect by 2027",
    excerpt: "Edge computing, WebAssembly modules, fully decentralized backends, and AI-driven static generation are shaping a faster, safer internet.",
    content: `The pace of web development is accelerating. Technologies that were experimental curiosities a year ago are now standard expectations. Let's peek into the horizon and see where frontend and backend systems are going.

### 1. Edge-Native Architectures
Serverless functions are transitioning to the "Edge". Instead of running code in centralized cloud data centers, requests are processed at CDN nodes physically closest to the end-user. This reduces latency to single-digit milliseconds and turns dynamic pages into ultra-fast responses.

### 2. WebAssembly (Wasm) Maturity
WebAssembly allows languages like Rust, Go, and C++ to compile and run directly in the browser at near-native speeds. We will see increasingly complex apps—such as video editors, heavy game engines, and physical simulators—run seamlessly inside standard browser tabs without heavy downloads.

### 3. Native AI-Infused DevTools
AI-powered code suggestions, real-time testing agents, and auto-correcting build systems are becoming standard. Developers will act more as high-level architects, managing agent swarms that write, document, test, and deploy functional modules in seconds.

### 4. Zero-JS Framework Trends
While heavy Javascript frameworks dominated the 2010s, the current decade is pivoting towards light, interactive HTML with zero client-side JavaScript by default. Hydration costs are being eliminated, resulting in instant loading speeds on mobile devices with poor connection signals.

The web of tomorrow is faster, lighter, and more secure than ever before. Exciting times lie ahead!`,
    category: "Technology",
    tags: ["Web Dev", "Edge Computing", "WebAssembly", "Future"],
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Liam O'Connor",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Liam is a tech ethicist and tech columnist covering the intersection of computational logic, human culture, and art."
    },
    publishDate: "2026-06-15",
    readTime: "6 min read",
    isFeatured: false,
    likes: 184,
    views: 2190
  },
  {
    id: "8",
    title: "Simplifying Your Life with Atomic Habits",
    excerpt: "Small actions, massive compound interest. Learn how a 1% daily improvement can completely transform your personal and professional trajectory.",
    content: `Many people believe that monumental success requires monumental changes. We expect that to lose weight, write a novel, or master a programming language, we must make a massive, overnight overhaul. In reality, real change comes from the compound interest of hundreds of small decisions.

### The Power of 1%
If you can get 1% better at a specific skill every day for a year, you will end up **37 times better** by the end of that year. Conversely, if you get 1% worse each day, you will decline almost down to zero. Small daily choices accumulate into massive outcomes.

### How to Build a Better Habit
1. **Make it Obvious**: Don't just say "I'm going to code more." Say "I will write code for 20 minutes at 8:00 AM at my study desk." Set up physical cues, like leaving your laptop open with the editor ready.
2. **Make it Attractive**: Pair the habit you need to do with an activity you want to do (e.g., "I will only listen to my favorite podcast while exercising").
3. **Make it Easy**: Reduce friction. If you want to read, place a book on your pillow. If you want to study, prepare your notes the night before. Keep the habit starting phase under 2 minutes.
4. **Make it Satisfying**: Use habit trackers or reward systems to mark your daily victories immediately. Visualizing your progress is incredibly motivating.

### Conclusion
Habits are the compound interest of self-improvement. Focus not on your goals, but on your systems. By designing small, predictable systems of daily action, success becomes an inevitable side-effect of your lifestyle.`,
    category: "Productivity",
    tags: ["Habits", "Productivity", "Mindset", "Life Hacks"],
    coverImage: "https://images.unsplash.com/photo-1484480974693-2ca0a72f3a25?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Elena is a workspace organizer and remote work consultant helping digital nomads and teams design optimal productivity habits."
    },
    publishDate: "2026-06-10",
    readTime: "4 min read",
    isFeatured: false,
    likes: 62,
    views: 520
  }
];

const INITIAL_COMMENTS = [
  {
    id: "c1",
    postId: "1",
    authorName: "Sarah Jenkins",
    content: "This is a beautifully written piece. Negative space is indeed the most underutilized tool in junior designers' toolkits. Less is so much more!",
    date: "2026-07-09 10:15",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&h=80&q=80"
  },
  {
    id: "c2",
    postId: "1",
    authorName: "Devon Miller",
    content: "Absolutely love the typography recommendations! Do you have any favorite Swiss sans-serif typefaces you recommend pairing with monospace labels?",
    date: "2026-07-09 14:32",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80"
  },
  {
    id: "c3",
    postId: "2",
    authorName: "Alex Rivera",
    content: "The Action API seems like a huge step forward for forms. Manually setting state to pending was getting quite repetitive. Excited to try useOptimistic too!",
    date: "2026-07-06 09:44",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=80"
  }
];

const PRESET_IMAGES = [
  { name: "Minimal Workstation", url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" },
  { name: "Abstract Digital Canvas", url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80" },
  { name: "Eco Tech Facility", url: "https://images.unsplash.com/photo-1581291518066-8e2029e847c5?auto=format&fit=crop&w=800&q=80" },
  { name: "Swiss Architecture Lines", url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" }
];

// App State Management
let posts = JSON.parse(localStorage.getItem("chronicle_posts")) || INITIAL_POSTS;
let comments = JSON.parse(localStorage.getItem("chronicle_comments")) || INITIAL_COMMENTS;
let likedPostIds = JSON.parse(localStorage.getItem("chronicle_liked_posts")) || [];

let currentCategory = "All";
let currentTag = null;
let searchQuery = "";
let sortBy = "date"; // 'date' | 'likes' | 'views'
let activePostId = null; // null means list view, otherwise ID of selected blog post
let currentPage = 1;
const postsPerPage = 4;
let theme = localStorage.getItem("chronicle_theme") || "light";

// State synchronization function
function saveState() {
  localStorage.setItem("chronicle_posts", JSON.stringify(posts));
  localStorage.setItem("chronicle_comments", JSON.stringify(comments));
  localStorage.setItem("chronicle_liked_posts", JSON.stringify(likedPostIds));
}

// Inline Icon definitions (returns clean SVG tags)
const Icons = {
  BookOpen: (cls = "w-5 h-5") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>`,
  PenTool: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>`,
  Search: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>`,
  Moon: (cls = "w-5 h-5") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>`,
  Sun: (cls = "w-5 h-5") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.364l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"></path></svg>`,
  ThumbsUp: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"></path></svg>`,
  Eye: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg><svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>`,
  ArrowRight: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>`,
  ArrowLeft: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>`,
  ChevronLeft: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"></path></svg>`,
  ChevronRight: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>`,
  Filter: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>`,
  Compass: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 11c0-.552-.448-1-1-1s-1 .448-1 1 .448 1 1 1 1-.448 1-1zm6.364-6.364l-4.243 1.414-1.414 4.243-1.414-4.243-4.243-1.414 4.243 1.414 1.414 4.243 1.414-4.243 4.243 1.414zM12 2a10 10 0 100 20 10 10 0 000-20z"></path></svg>`,
  TrendingUp: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>`,
  Bookmark: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path></svg>`,
  Link: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>`,
  Check: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>`,
  MessageSquare: (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>`,
  X: (cls = "w-5 h-5") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>`
};

// Color badge selector
function getCategoryBadgeClass(cat) {
  switch (cat.toLowerCase()) {
    case "design":
      return "bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 border-teal-100 dark:border-teal-900/40";
    case "coding":
      return "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border-blue-100 dark:border-blue-900/40";
    case "technology":
      return "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-100 dark:border-amber-900/40";
    case "productivity":
      return "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400 border-purple-100 dark:border-purple-900/40";
    default:
      return "bg-gray-50 text-gray-700 dark:bg-slate-900 dark:text-gray-400 border-gray-100 dark:border-slate-800";
  }
}

// Format raw string values helper
function formatDate(dateStr) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateStr).toLocaleDateString('en-US', options);
}

// Mini Markdown-like content parser
function parseArticleContent(content) {
  if (!content) return "";
  const lines = content.split("\n");
  let html = "";
  let insideList = false;

  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed) {
      if (insideList) {
        html += "</ul>";
        insideList = false;
      }
      return;
    }

    // Markdown Headers: ### Header
    if (trimmed.startsWith("###")) {
      if (insideList) { html += "</ul>"; insideList = false; }
      html += `<h3 class="text-xl font-bold font-sans text-gray-900 dark:text-white mt-6 mb-3 tracking-tight">${trimmed.replace("###", "").trim()}</h3>`;
    }
    // Markdown Lists: * or -
    else if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
      if (!insideList) {
        html += `<ul class="list-disc pl-5 mb-4 text-gray-700 dark:text-gray-300 space-y-2">`;
        insideList = true;
      }
      html += `<li>${parseInlineCode(trimmed.slice(2))}</li>`;
    }
    // Numbered lists: 1.
    else if (/^\d+\.\s/.test(trimmed)) {
      if (insideList) { html += "</ul>"; insideList = false; }
      const content = trimmed.replace(/^\d+\.\s/, "");
      const num = trimmed.match(/^\d+/)[0];
      html += `
        <div class="flex gap-3 mb-4 text-gray-700 dark:text-gray-300 align-top">
          <span class="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-mono text-xs font-bold mt-0.5">${num}</span>
          <p class="flex-1 leading-relaxed">${parseInlineCode(content)}</p>
        </div>
      `;
    }
    // Code blocks: ```css ... ```
    else if (trimmed.startsWith("```")) {
      if (insideList) { html += "</ul>"; insideList = false; }
      // Simply render pre tags without complex markdown parser
      return;
    }
    // Paragraph or generic text
    else {
      if (insideList) { html += "</ul>"; insideList = false; }
      // Render code block styling if it contains `backticks`
      html += `<p class="leading-relaxed text-gray-700 dark:text-gray-300 mb-4 text-justify">${parseInlineCode(trimmed)}</p>`;
    }
  });

  if (insideList) {
    html += "</ul>";
  }

  return html;
}

// Parse `code` tags inline
function parseInlineCode(text) {
  let inside = false;
  let result = "";
  const parts = text.split("`");
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 1) {
      result += `<code class="px-1.5 py-0.5 font-mono text-xs bg-gray-100 dark:bg-slate-950 text-blue-600 dark:text-blue-400 rounded border border-gray-200/40 dark:border-slate-800/60">${parts[i]}</code>`;
    } else {
      result += parts[i];
    }
  }
  return result;
}

// Root Application Mount & Logic
document.addEventListener("DOMContentLoaded", () => {
  // Check system dark mode
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  // Draw basic layout structure inside root
  const root = document.getElementById("root");
  root.innerHTML = `
    <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-200 flex flex-col transition-colors duration-300">
      <!-- Top Navigation -->
      <nav class="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 transition-colors">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-16">
            <!-- Left Side Logo -->
            <div id="nav-logo" class="flex items-center gap-2 cursor-pointer flex-shrink-0">
              <div class="p-2 bg-blue-600 dark:bg-blue-500 rounded-lg text-white">
                ${Icons.BookOpen("w-5 h-5")}
              </div>
              <span class="font-sans text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                Chronicle<span class="text-blue-600 dark:text-blue-400">.</span>
              </span>
            </div>

            <!-- Categories Tabs -->
            <div class="hidden md:flex items-center gap-2 bg-gray-50 dark:bg-slate-800/50 p-1 rounded-xl">
              ${["All", "Design", "Coding", "Technology", "Productivity"].map(cat => `
                <button
                  data-category="${cat}"
                  class="nav-cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200"
                >
                  ${cat}
                </button>
              `).join("")}
            </div>

            <!-- Right Utilities -->
            <div class="flex items-center gap-3">
              <!-- Search bar -->
              <div class="relative hidden sm:block">
                <input
                  type="text"
                  id="search-input"
                  placeholder="Search articles..."
                  class="w-48 xl:w-60 pl-9 pr-4 py-1.5 bg-gray-100 dark:bg-slate-800/60 border border-transparent rounded-full text-xs text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none outline-none transition-all duration-200"
                />
                <div class="absolute left-3 top-2.5 text-gray-400">
                  ${Icons.Search("w-3.5 h-3.5")}
                </div>
              </div>

              <!-- Theme Toggle -->
              <button id="theme-toggle-btn" class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-500 dark:text-gray-400 transition-colors">
                <span id="theme-icon"></span>
              </button>

              <!-- Write Button -->
              <button id="btn-write" class="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm shadow-blue-600/10 transition-colors">
                ${Icons.PenTool("w-3.5 h-3.5")}
                <span>Write</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main App Content Area -->
      <main class="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- List View -->
        <div id="list-view" class="space-y-12">
          <!-- Welcome Hero Hero Header -->
          <div id="welcome-header" class="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <h1 class="font-sans text-3xl sm:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
              The Chronicle <span class="text-blue-600 dark:text-blue-500">Blog</span>
            </h1>
            <p class="text-sm sm:text-base text-gray-500 dark:text-gray-400 font-normal leading-relaxed">
              Exploring pristine aesthetics, modern web development systems, clean design frameworks, and smart life philosophies.
            </p>
          </div>

          <!-- Active Filter Alert Panel -->
          <div id="filter-alert-panel" class="hidden mb-8 p-4 bg-white dark:bg-slate-900 border border-gray-200/50 dark:border-slate-850 rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-2">
              <span class="p-1.5 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-lg">
                ${Icons.Filter("w-4 h-4")}
              </span>
              <p class="text-sm font-medium text-gray-700 dark:text-gray-300">
                Active Filter Applied:
                <span id="active-filter-badge"></span>
              </p>
            </div>
            <button id="clear-filters-btn" class="text-xs font-bold text-red-600 dark:text-red-400 hover:underline">
              Reset Filters
            </button>
          </div>

          <!-- Featured Section container -->
          <div id="featured-post-container" class="animate-fade-in"></div>

          <!-- Layout Divider Grid (Blog Feed + Sidebar) -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <!-- Left Side Feed -->
            <div class="lg:col-span-8 space-y-8">
              <!-- Feed Header / Sorter -->
              <div class="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-4">
                <h3 class="font-sans text-lg font-extrabold text-gray-900 dark:text-white tracking-tight">Articles Feed</h3>
                <div class="flex items-center gap-1.5 text-xs text-gray-500">
                  <span>Sort by:</span>
                  <select id="sort-selector" class="bg-transparent text-gray-900 dark:text-white font-bold focus:outline-none cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <option value="date" class="dark:bg-slate-900">Newest</option>
                    <option value="likes" class="dark:bg-slate-900">Most Liked</option>
                    <option value="views" class="dark:bg-slate-900">Most Viewed</option>
                  </select>
                </div>
              </div>

              <!-- Posts Feed Grid -->
              <div id="posts-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-6"></div>

              <!-- Pagination Controls -->
              <div id="pagination-panel" class="flex items-center justify-between border-t border-gray-100 dark:border-slate-800 pt-6">
                <button id="prev-page-btn" class="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 disabled:opacity-40 disabled:hover:text-gray-500 transition-colors">
                  ${Icons.ChevronLeft("w-4 h-4")}
                  <span>Previous</span>
                </button>
                <div id="page-numbers" class="flex gap-1.5"></div>
                <button id="next-page-btn" class="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 disabled:opacity-40 disabled:hover:text-gray-500 transition-colors">
                  <span>Next</span>
                  ${Icons.ChevronRight("w-4 h-4")}
                </button>
              </div>
            </div>

            <!-- Right Sidebar Widgets -->
            <aside class="lg:col-span-4 space-y-8">
              <!-- Sidebar Category Card -->
              <div class="p-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl">
                <h4 class="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4 border-l-4 border-blue-600 pl-3 uppercase tracking-wider flex items-center gap-2">
                  <span>Categories</span>
                </h4>
                <div id="sidebar-categories" class="flex flex-col gap-1"></div>
              </div>

              <!-- Sidebar Popular Tags -->
              <div class="p-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl">
                <h4 class="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4 border-l-4 border-blue-600 pl-3 uppercase tracking-wider flex items-center gap-2">
                  ${Icons.Compass("w-4 h-4 text-blue-500")}
                  <span>Popular Tags</span>
                </h4>
                <div id="sidebar-tags" class="flex flex-wrap gap-1.5"></div>
              </div>

              <!-- Sidebar Trending -->
              <div class="p-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl">
                <h4 class="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4 border-l-4 border-blue-600 pl-3 uppercase tracking-wider flex items-center gap-2">
                  ${Icons.TrendingUp("w-4 h-4 text-blue-500")}
                  <span>Trending Now</span>
                </h4>
                <div id="sidebar-trending" class="space-y-4"></div>
              </div>

              <!-- Sidebar Newsletter -->
              <div class="p-6 bg-blue-600 dark:bg-blue-950 rounded-2xl text-white space-y-4">
                ${Icons.Bookmark("w-6 h-6 text-blue-200")}
                <div class="space-y-1">
                  <h3 class="font-sans text-base font-extrabold tracking-tight">Never miss an update.</h3>
                  <p class="text-xs text-blue-100 leading-relaxed">
                    Subscribe to our custom newsletter and get immediate premium content direct to your inbox.
                  </p>
                </div>
                <form id="sidebar-newsletter-form" class="space-y-2 pt-1">
                  <input
                    type="email"
                    id="side-newsletter-email"
                    required
                    placeholder="your@email.com"
                    class="w-full px-3 py-2 text-xs border border-transparent rounded-lg bg-white/10 placeholder-blue-200 text-white focus:outline-none focus:ring-2 focus:ring-white/20 focus:bg-white/15 transition-all"
                  />
                  <button type="submit" class="w-full py-2 bg-white text-blue-600 dark:text-blue-950 text-xs font-bold rounded-lg hover:bg-blue-50 transition-colors shadow-sm">
                    Subscribe Now
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </div>

        <!-- Detail View -->
        <div id="detail-view" class="hidden animate-fade-in"></div>
      </main>

      <!-- Footer Widget -->
      <footer class="bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 transition-colors mt-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8 pb-8 border-b border-gray-100 dark:border-slate-800/80">
            <!-- Brand Column -->
            <div class="md:col-span-4 space-y-4">
              <div class="flex items-center gap-2">
                <div class="p-1.5 bg-blue-600 dark:bg-blue-500 rounded text-white">
                  ${Icons.BookOpen("w-4 h-4")}
                </div>
                <span class="font-sans text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                  Chronicle<span class="text-blue-600 dark:text-blue-400">.</span>
                </span>
              </div>
              <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                A premium editorial platform highlighting design simplicity, engineering masterclass architectures, and smart workflows.
              </p>
            </div>

            <!-- Categories Links Column -->
            <div class="md:col-span-3">
              <h4 class="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">Categories</h4>
              <ul class="space-y-2">
                ${["Design", "Coding", "Technology", "Productivity"].map(cat => `
                  <li>
                    <button class="footer-cat-link text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" data-category="${cat}">
                      ${cat}
                    </button>
                  </li>
                `).join("")}
              </ul>
            </div>

            <!-- Resources Column -->
            <div class="md:col-span-2">
              <h4 class="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">Company</h4>
              <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</a></li>
                <li><a href="#" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Careers</a></li>
                <li><a href="#" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Newsletter</a></li>
              </ul>
            </div>

            <!-- Newsletter Box -->
            <div class="md:col-span-3">
              <h4 class="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">Stay Updated</h4>
              <p class="text-xs text-gray-500 dark:text-gray-400 mb-3">Get pristine articles delivered directly weekly.</p>
              <form id="footer-newsletter-form" class="flex gap-2">
                <input
                  type="email"
                  id="footer-newsletter-email"
                  required
                  placeholder="name@email.com"
                  class="flex-grow px-3 py-1.5 text-xs border border-gray-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                />
                <button type="submit" class="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                </button>
              </form>
            </div>
          </div>

          <!-- Bottom bar -->
          <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-400">
            <div>
              <span>&copy; 2026 Chronicle Journal. All rights reserved.</span>
            </div>
            <div class="flex gap-4">
              <a href="#" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms</a>
              <a href="#" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy</a>
              <span class="flex items-center gap-1.5 text-emerald-500">
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                System Online
              </span>
            </div>
          </div>
        </div>
      </footer>

      <!-- Create Post Modal Overlay -->
      <div id="create-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <div class="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-fade-in">
          <!-- Modal Header -->
          <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-slate-800">
            <h3 class="font-sans text-lg font-black tracking-tight text-gray-900 dark:text-white">Publish New Article</h3>
            <button id="close-modal-btn" class="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-600 dark:hover:text-gray-200 transition-all">
              ${Icons.X("w-5 h-5")}
            </button>
          </div>

          <!-- Modal Body -->
          <form id="create-post-form" class="flex-1 overflow-y-auto p-6 space-y-5">
            <!-- Row 1: Title & Author -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Article Title</label>
                <input
                  type="text"
                  id="modal-title"
                  required
                  placeholder="e.g. 10 Habits of Elite Programmers"
                  class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div class="space-y-1.5">
                <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Author Name</label>
                <input
                  type="text"
                  id="modal-author"
                  required
                  placeholder="e.g. Clara Thompson"
                  class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <!-- Row 2: Category, Read time, Tags -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="space-y-1.5">
                <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Category</label>
                <select
                  id="modal-category"
                  class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                >
                  <option value="Design">Design</option>
                  <option value="Coding">Coding</option>
                  <option value="Technology">Technology</option>
                  <option value="Productivity">Productivity</option>
                </select>
              </div>
              <div class="space-y-1.5">
                <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Read Time</label>
                <input
                  type="text"
                  id="modal-readtime"
                  required
                  placeholder="e.g. 5 min read"
                  class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div class="space-y-1.5">
                <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Tags (comma-separated)</label>
                <input
                  type="text"
                  id="modal-tags"
                  placeholder="e.g. Minimalist, Coding, Future"
                  class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <!-- Row 3: Excerpt -->
            <div class="space-y-1.5">
              <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Short Excerpt</label>
              <input
                type="text"
                id="modal-excerpt"
                required
                placeholder="Write a catchy 1-2 sentence overview of your post..."
                class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <!-- Row 4: Article Content -->
            <div class="space-y-1.5">
              <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Full Article Body</label>
              <textarea
                id="modal-content"
                required
                rows="6"
                placeholder="Start writing your article content here..."
                class="block w-full px-3.5 py-2.5 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none resize-y"
              ></textarea>
            </div>

            <!-- Row 5: Preset Images -->
            <div class="space-y-2">
              <label class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider block">Cover Image Choice</label>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                ${PRESET_IMAGES.map((img, index) => `
                  <button
                    type="button"
                    data-image-index="${index}"
                    class="preset-img-btn relative aspect-video rounded-xl overflow-hidden border-2 text-left transition-all border-gray-150 dark:border-slate-800"
                  >
                    <img src="${img.url}" class="w-full h-full object-cover" />
                    <div class="absolute inset-x-0 bottom-0 bg-black/60 p-1">
                      <p class="text-[9px] font-bold text-white truncate text-center">${img.name}</p>
                    </div>
                    <div class="check-badge hidden absolute top-1.5 right-1.5 p-0.5 bg-blue-600 rounded-full text-white">
                      ${Icons.Check("w-3 h-3")}
                    </div>
                  </button>
                `).join("")}
              </div>
              <div class="relative mt-2">
                <input
                  type="text"
                  id="modal-custom-image"
                  placeholder="Or paste a custom image URL (https://...)"
                  class="block w-full px-3.5 py-2 border border-gray-200 dark:border-slate-850 rounded-lg bg-gray-50/50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <!-- Modal Footer Controls -->
            <div class="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-slate-800">
              <button
                type="button"
                id="cancel-modal-btn"
                class="px-4 py-2 border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800/60 font-semibold rounded-lg text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-sm shadow-sm transition-colors"
              >
                Publish Article
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  // --- Theme Toggle Controller ---
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const themeIcon = document.getElementById("theme-icon");

  function updateThemeUI() {
    if (theme === "dark") {
      themeIcon.innerHTML = Icons.Sun("w-5 h-5");
    } else {
      themeIcon.innerHTML = Icons.Moon("w-5 h-5");
    }
  }
  updateThemeUI();

  themeToggleBtn.addEventListener("click", () => {
    if (theme === "light") {
      theme = "dark";
      document.documentElement.classList.add("dark");
    } else {
      theme = "light";
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("chronicle_theme", theme);
    updateThemeUI();
  });

  // --- Preset Image Select Controller ---
  let selectedCoverUrl = PRESET_IMAGES[0].url;
  const customImgInput = document.getElementById("modal-custom-image");

  function selectPresetImage(index) {
    const btns = document.querySelectorAll(".preset-img-btn");
    btns.forEach((btn, i) => {
      const badge = btn.querySelector(".check-badge");
      if (i === index) {
        btn.classList.remove("border-gray-150", "dark:border-slate-800");
        btn.classList.add("border-blue-600", "dark:border-blue-500", "ring-2", "ring-blue-500/20");
        badge.classList.remove("hidden");
        selectedCoverUrl = PRESET_IMAGES[i].url;
        customImgInput.value = ""; // Clear custom if preset chosen
      } else {
        btn.classList.add("border-gray-150", "dark:border-slate-800");
        btn.classList.remove("border-blue-600", "dark:border-blue-500", "ring-2", "ring-blue-500/20");
        badge.classList.add("hidden");
      }
    });
  }
  selectPresetImage(0); // Select first by default

  document.querySelectorAll(".preset-img-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = parseInt(e.currentTarget.getAttribute("data-image-index"));
      selectPresetImage(index);
    });
  });

  customImgInput.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    if (val) {
      selectedCoverUrl = val;
      // Deselect all presets
      document.querySelectorAll(".preset-img-btn").forEach(btn => {
        btn.classList.add("border-gray-150", "dark:border-slate-800");
        btn.classList.remove("border-blue-600", "dark:border-blue-500", "ring-2", "ring-blue-500/20");
        btn.querySelector(".check-badge").classList.add("hidden");
      });
    }
  });

  // --- Modal Visibility Controls ---
  const createModal = document.getElementById("create-modal");
  const btnWrite = document.getElementById("btn-write");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const cancelModalBtn = document.getElementById("cancel-modal-btn");
  const createPostForm = document.getElementById("create-post-form");

  function showModal() {
    createModal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }

  function hideModal() {
    createModal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    createPostForm.reset();
    selectPresetImage(0);
  }

  btnWrite.addEventListener("click", showModal);
  closeModalBtn.addEventListener("click", hideModal);
  cancelModalBtn.addEventListener("click", hideModal);

  createPostForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const titleVal = document.getElementById("modal-title").value.trim();
    const authorVal = document.getElementById("modal-author").value.trim();
    const catVal = document.getElementById("modal-category").value;
    const readVal = document.getElementById("modal-readtime").value.trim();
    const tagsVal = document.getElementById("modal-tags").value.trim();
    const excerptVal = document.getElementById("modal-excerpt").value.trim();
    const contentVal = document.getElementById("modal-content").value;

    const tagsArray = tagsVal
      ? tagsVal.split(",").map(t => t.trim()).filter(Boolean)
      : [catVal];

    const newPost = {
      id: String(Date.now()),
      title: titleVal,
      excerpt: excerptVal,
      content: contentVal,
      category: catVal,
      tags: tagsArray,
      coverImage: selectedCoverUrl,
      author: {
        name: authorVal,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80",
        bio: `${authorVal} is a guest contributor passionate about writing high-impact content.`
      },
      publishDate: new Date().toISOString().split("T")[0],
      readTime: readVal,
      isFeatured: false,
      likes: 0,
      views: 1
    };

    posts.unshift(newPost);
    saveState();
    hideModal();
    activePostId = newPost.id; // Go straight to detail view of new post
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // --- Filtering & Sorting Controllers ---
  const searchInput = document.getElementById("search-input");
  const sortSelector = document.getElementById("sort-selector");
  const filterAlertPanel = document.getElementById("filter-alert-panel");
  const activeFilterBadge = document.getElementById("active-filter-badge");
  const clearFiltersBtn = document.getElementById("clear-filters-btn");

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    currentPage = 1;
    activePostId = null; // Exit detail if searching
    renderApp();
  });

  sortSelector.addEventListener("change", (e) => {
    sortBy = e.target.value;
    renderApp();
  });

  clearFiltersBtn.addEventListener("click", () => {
    currentCategory = "All";
    currentTag = null;
    searchQuery = "";
    searchInput.value = "";
    renderApp();
  });

  // Logo Navigation (Home Reset)
  document.getElementById("nav-logo").addEventListener("click", () => {
    currentCategory = "All";
    currentTag = null;
    searchQuery = "";
    searchInput.value = "";
    activePostId = null;
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Category Nav bar clicks
  function setupCategoryNavigation() {
    const btns = document.querySelectorAll(".nav-cat-btn");
    btns.forEach(btn => {
      const cat = btn.getAttribute("data-category");
      if (cat === currentCategory) {
        btn.className = "nav-cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 transition-all duration-200 shadow-sm";
      } else {
        btn.className = "nav-cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-all duration-200";
      }

      btn.replaceWith(btn.cloneNode(true)); // reset listeners
    });

    document.querySelectorAll(".nav-cat-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        currentCategory = e.target.getAttribute("data-category");
        currentTag = null;
        activePostId = null; // Exit detail
        currentPage = 1;
        renderApp();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  // Related/Footer Category button clicks helper
  function applyCategoryFilter(cat) {
    currentCategory = cat;
    currentTag = null;
    activePostId = null;
    currentPage = 1;
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Main Render Routine
  function renderApp() {
    setupCategoryNavigation();

    // Check if filtering is active
    const isFiltered = currentCategory !== "All" || currentTag !== null || searchQuery !== "";
    if (isFiltered) {
      filterAlertPanel.classList.remove("hidden");
      let badgeHtml = "";
      if (currentCategory !== "All") {
        badgeHtml += `<span class="ml-1.5 px-2.5 py-0.5 text-xs font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-full border border-blue-100 dark:border-blue-900/30">Category: ${currentCategory}</span>`;
      }
      if (currentTag !== null) {
        badgeHtml += `<span class="ml-1.5 px-2.5 py-0.5 text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full border border-emerald-100 dark:border-emerald-900/30">Tag: #${currentTag}</span>`;
      }
      if (searchQuery !== "") {
        badgeHtml += `<span class="ml-1.5 px-2.5 py-0.5 text-xs font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 rounded-full border border-amber-100 dark:border-amber-900/30">Search: "${searchQuery}"</span>`;
      }
      activeFilterBadge.innerHTML = badgeHtml;
      document.getElementById("welcome-header").classList.add("hidden");
    } else {
      filterAlertPanel.classList.add("hidden");
      document.getElementById("welcome-header").classList.remove("hidden");
    }

    if (activePostId !== null) {
      // DETAIL VIEW
      document.getElementById("list-view").classList.add("hidden");
      document.getElementById("detail-view").classList.remove("hidden");
      renderDetailScreen();
    } else {
      // LIST VIEW
      document.getElementById("list-view").classList.remove("hidden");
      document.getElementById("detail-view").classList.add("hidden");

      // Filter logic
      let filtered = posts.filter(p => {
        const matchesCategory = currentCategory === "All" || p.category.toLowerCase() === currentCategory.toLowerCase();
        const matchesTag = !currentTag || p.tags.some(t => t.toLowerCase() === currentTag.toLowerCase());
        const matchesSearch = !searchQuery ||
          p.title.toLowerCase().includes(searchQuery) ||
          p.excerpt.toLowerCase().includes(searchQuery) ||
          p.content.toLowerCase().includes(searchQuery) ||
          p.author.name.toLowerCase().includes(searchQuery);

        return matchesCategory && matchesTag && matchesSearch;
      });

      // Sorting logic
      if (sortBy === "date") {
        filtered.sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate));
      } else if (sortBy === "likes") {
        filtered.sort((a, b) => b.likes - a.likes);
      } else if (sortBy === "views") {
        filtered.sort((a, b) => b.views - a.views);
      }

      // 1. Featured Post rendering (If not filtered and on page 1)
      const featuredPostContainer = document.getElementById("featured-post-container");
      const featuredPost = posts.find(p => p.isFeatured) || posts[0];

      if (!isFiltered && currentPage === 1 && featuredPost) {
        featuredPostContainer.classList.remove("hidden");
        featuredPostContainer.innerHTML = `
          <div class="group relative w-full aspect-[21/9] rounded-2xl overflow-hidden border border-gray-150 dark:border-slate-850 shadow-sm bg-white dark:bg-slate-900 flex flex-col md:flex-row cursor-pointer mb-10 transition-colors">
            <!-- Left Cover -->
            <div class="relative w-full md:w-3/5 h-64 md:h-auto overflow-hidden">
              <img
                src="${featuredPost.coverImage}"
                alt="${featuredPost.title}"
                class="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/80 via-black/30 to-transparent"></div>
              <div class="absolute top-4 left-4 flex gap-2">
                <span class="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                  Featured
                </span>
                <span class="px-2.5 py-1 text-xs font-semibold rounded-full border shadow-sm ${getCategoryBadgeClass(featuredPost.category)}">
                  ${featuredPost.category}
                </span>
              </div>
            </div>

            <!-- Right Content panel -->
            <div class="md:absolute md:inset-y-0 md:left-0 md:w-1/2 z-10 flex flex-col justify-end p-6 md:p-8 text-white">
              <div class="space-y-3">
                <div class="flex items-center gap-2 text-xs text-slate-300 font-mono">
                  <span>${formatDate(featuredPost.publishDate)}</span>
                  <span>•</span>
                  <span>${featuredPost.readTime}</span>
                </div>
                <h2 class="font-sans text-xl sm:text-2xl md:text-3xl font-bold tracking-tight group-hover:text-blue-200 transition-colors line-clamp-3">
                  ${featuredPost.title}
                </h2>
                <p class="text-xs sm:text-sm text-slate-300 line-clamp-2 md:line-clamp-3">
                  ${featuredPost.excerpt}
                </p>

                <div class="flex items-center justify-between pt-4 border-t border-white/10">
                  <div class="flex items-center gap-2.5">
                    <img src="${featuredPost.author.avatar}" class="w-7 h-7 rounded-full border border-white/20 object-cover" />
                    <span class="text-xs font-bold">${featuredPost.author.name}</span>
                  </div>
                  <span class="flex items-center gap-1 text-xs font-bold text-blue-400 group-hover:translate-x-1 transition-transform">
                    <span>Read Article</span>
                    ${Icons.ArrowRight("w-3.5 h-3.5")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        `;

        featuredPostContainer.firstElementChild.addEventListener("click", () => {
          handlePostClick(featuredPost.id);
        });
      } else {
        featuredPostContainer.classList.add("hidden");
      }

      // 2. Render normal feed grid
      const postsGrid = document.getElementById("posts-grid");
      if (filtered.length === 0) {
        postsGrid.className = "flex flex-col items-center justify-center py-16 text-center lg:col-span-8";
        postsGrid.innerHTML = `
          <div class="p-4 bg-gray-50 dark:bg-slate-900 rounded-full text-gray-400 mb-4">
            ${Icons.Filter("w-8 h-8")}
          </div>
          <h4 class="text-base font-bold text-gray-900 dark:text-white">No articles match your query</h4>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-sm">Try relaxing your search keywords, clearing filters, or exploring other tags.</p>
          <button id="grid-reset-btn" class="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors">
            Browse All Articles
          </button>
        `;
        document.getElementById("grid-reset-btn").addEventListener("click", () => {
          currentCategory = "All";
          currentTag = null;
          searchQuery = "";
          searchInput.value = "";
          renderApp();
        });

        document.getElementById("pagination-panel").classList.add("hidden");
      } else {
        postsGrid.className = "grid grid-cols-1 sm:grid-cols-2 gap-6";
        document.getElementById("pagination-panel").classList.remove("hidden");

        // Pagination calculations
        const totalPages = Math.ceil(filtered.length / postsPerPage);
        if (currentPage > totalPages) currentPage = totalPages || 1;
        const startIndex = (currentPage - 1) * postsPerPage;
        const pagePosts = filtered.slice(startIndex, startIndex + postsPerPage);

        postsGrid.innerHTML = pagePosts.map(post => `
          <article class="group bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-850 rounded-2xl overflow-hidden hover:shadow-md hover:border-blue-300 dark:hover:border-slate-750 transition-all duration-300 flex flex-col justify-between h-full cursor-pointer" data-id="${post.id}">
            <div>
              <!-- Cover image wrapper -->
              <div class="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-slate-950">
                <img src="${post.coverImage}" class="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                <span class="absolute top-3 left-3 px-2.5 py-0.5 text-[10px] font-bold rounded-full border shadow-sm ${getCategoryBadgeClass(post.category)}">
                  ${post.category}
                </span>
              </div>

              <!-- Text Content details -->
              <div class="p-5 space-y-3">
                <div class="flex items-center justify-between text-[11px] text-gray-400 dark:text-gray-500 font-mono">
                  <span>${formatDate(post.publishDate)}</span>
                  <span class="flex items-center gap-1">
                    ${Icons.Eye("w-3 h-3")}
                    <span>${post.views || 0}</span>
                  </span>
                </div>

                <h3 class="font-sans text-base font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-2 transition-colors duration-200">
                  ${post.title}
                </h3>
                <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 leading-relaxed">
                  ${post.excerpt}
                </p>
              </div>
            </div>

            <!-- Bottom info line -->
            <div class="px-5 pb-5 pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <img src="${post.author.avatar}" class="w-6 h-6 rounded-full object-cover" />
                <span class="text-xs font-semibold text-gray-700 dark:text-gray-300">${post.author.name}</span>
              </div>
              <div class="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500 font-mono">
                <span class="flex items-center gap-1">
                  ${Icons.ThumbsUp("w-3.5 h-3.5 text-blue-500")}
                  <span>${post.likes}</span>
                </span>
                <span>•</span>
                <span>${post.readTime}</span>
              </div>
            </div>
          </article>
        `).join("");

        // Attach listeners to grid items
        document.querySelectorAll("#posts-grid article").forEach(item => {
          item.addEventListener("click", () => {
            const id = item.getAttribute("data-id");
            handlePostClick(id);
          });
        });

        // Pagination buttons rendering
        const prevBtn = document.getElementById("prev-page-btn");
        const nextBtn = document.getElementById("next-page-btn");
        const pageNumbers = document.getElementById("page-numbers");

        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;

        let pagesHtml = "";
        for (let i = 1; i <= totalPages; i++) {
          const isActive = i === currentPage;
          pagesHtml += `
            <button
              data-page="${i}"
              class="page-num-btn w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-500/10"
                  : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-slate-800"
              }"
            >
              ${i}
            </button>
          `;
        }
        pageNumbers.innerHTML = pagesHtml;

        document.querySelectorAll(".page-num-btn").forEach(btn => {
          btn.addEventListener("click", (e) => {
            currentPage = parseInt(e.target.getAttribute("data-page"));
            renderApp();
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        });

        prevBtn.replaceWith(prevBtn.cloneNode(true));
        nextBtn.replaceWith(nextBtn.cloneNode(true));

        document.getElementById("prev-page-btn").addEventListener("click", () => {
          if (currentPage > 1) {
            currentPage--;
            renderApp();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });

        document.getElementById("next-page-btn").addEventListener("click", () => {
          if (currentPage < totalPages) {
            currentPage++;
            renderApp();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      }

      // 3. Render sidebar widgets
      renderSidebarWidgets();
    }
  }

  // Handle post clicks (Detail transitions)
  function handlePostClick(id) {
    activePostId = id;
    const clicked = posts.find(p => p.id === id);
    if (clicked) {
      clicked.views = (clicked.views || 0) + 1;
      saveState();
    }
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Sidebar widgets rendering
  function renderSidebarWidgets() {
    // Categories section
    const sidebarCats = document.getElementById("sidebar-categories");
    const counts = {};
    posts.forEach(p => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    sidebarCats.innerHTML = ["Design", "Coding", "Technology", "Productivity"].map(cat => {
      const active = currentCategory.toLowerCase() === cat.toLowerCase();
      const count = counts[cat] || 0;
      return `
        <button
          class="sidebar-cat-row flex items-center justify-between py-2 px-3 hover:bg-gray-50 dark:hover:bg-slate-850 rounded-xl text-xs font-semibold text-gray-700 dark:text-gray-300 transition-colors duration-200 text-left"
          data-category="${cat}"
        >
          <span class="${active ? "text-blue-600 dark:text-blue-400 font-bold" : ""}">${cat}</span>
          <span class="bg-gray-100 dark:bg-slate-800 text-gray-500 text-[10px] px-2 py-0.5 rounded-full">${count}</span>
        </button>
      `;
    }).join("");

    document.querySelectorAll(".sidebar-cat-row").forEach(row => {
      row.addEventListener("click", () => {
        applyCategoryFilter(row.getAttribute("data-category"));
      });
    });

    // Curated tags cloud
    const sidebarTags = document.getElementById("sidebar-tags");
    const allTags = Array.from(new Set(posts.flatMap(p => p.tags))).slice(0, 10);
    sidebarTags.innerHTML = allTags.map(tag => {
      const isTagActive = currentTag && currentTag.toLowerCase() === tag.toLowerCase();
      return `
        <button
          class="sidebar-tag-btn px-2.5 py-1 text-[11px] font-mono rounded-lg border transition-all ${
            isTagActive
              ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/30 font-bold"
              : "bg-gray-50/50 text-gray-600 dark:bg-slate-950 dark:text-gray-400 border-gray-150 dark:border-slate-850 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-950/30 dark:hover:text-blue-400"
          }"
          data-tag="${tag}"
        >
          #${tag}
        </button>
      `;
    }).join("");

    document.querySelectorAll(".sidebar-tag-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        currentTag = btn.getAttribute("data-tag");
        currentPage = 1;
        activePostId = null;
        renderApp();
      });
    });

    // Trending list
    const sidebarTrending = document.getElementById("sidebar-trending");
    const sortedByLikes = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 4);

    sidebarTrending.innerHTML = sortedByLikes.map((post, idx) => `
      <div class="flex gap-3 items-start cursor-pointer group" data-id="${post.id}">
        <span class="font-mono text-lg font-black text-gray-200 dark:text-slate-800 group-hover:text-blue-500 transition-colors">
          0${idx + 1}
        </span>
        <div class="space-y-0.5">
          <h4 class="text-xs font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-2 transition-colors">
            ${post.title}
          </h4>
          <p class="text-[10px] text-gray-400 font-mono">
            ${post.readTime} • ${post.likes} likes
          </p>
        </div>
      </div>
    `).join("");

    sidebarTrending.querySelectorAll(".group").forEach(row => {
      row.addEventListener("click", () => {
        handlePostClick(row.getAttribute("data-id"));
      });
    });
  }

  // Render full article detail view
  function renderDetailScreen() {
    const post = posts.find(p => p.id === activePostId);
    if (!post) {
      activePostId = null;
      renderApp();
      return;
    }

    const postComments = comments.filter(c => c.postId === post.id);
    const relatedPosts = posts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 3);
    const hasLiked = likedPostIds.includes(post.id);

    const detailView = document.getElementById("detail-view");
    detailView.innerHTML = `
      <!-- Back Link -->
      <button id="btn-back" class="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors mb-6 cursor-pointer">
        ${Icons.ArrowLeft("w-4 h-4")}
        <span>Back to Articles</span>
      </button>

      <!-- Details Header panel -->
      <div class="space-y-6">
        <div class="flex flex-wrap gap-2 items-center">
          <span class="px-3 py-1 text-xs font-bold rounded-full border shadow-sm ${getCategoryBadgeClass(post.category)}">
            ${post.category}
          </span>
          <span class="text-xs text-gray-400 font-mono">${post.readTime}</span>
        </div>

        <h1 class="font-sans text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white leading-tight">
          ${post.title}
        </h1>

        <!-- Author and stats layout -->
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 dark:border-slate-850 pb-6">
          <div class="flex items-center gap-3">
            <img src="${post.author.avatar}" class="w-10 h-10 rounded-full object-cover" />
            <div>
              <p class="text-sm font-bold text-gray-900 dark:text-white">${post.author.name}</p>
              <p class="text-xs text-gray-400">${formatDate(post.publishDate)}</p>
            </div>
          </div>

          <!-- Likes and social action controls -->
          <div class="flex items-center gap-3">
            <button
              id="like-btn"
              class="flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold transition-all shadow-sm ${
                hasLiked
                  ? "bg-blue-600 border-blue-600 text-white shadow-blue-500/15"
                  : "bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-850 text-gray-700 dark:text-gray-300"
              }"
            >
              ${Icons.ThumbsUp("w-4 h-4")}
              <span>${post.likes} Likes</span>
            </button>

            <!-- Share Button -->
            <button
              id="share-btn"
              class="flex items-center gap-2 p-2.5 rounded-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-500 hover:bg-gray-50 hover:text-blue-600 dark:hover:bg-slate-850 transition-colors"
              title="Copy Link"
            >
              <span id="share-status">${Icons.Link("w-4 h-4")}</span>
            </button>
          </div>
        </div>

        <!-- Cover Banner Image -->
        <div class="w-full aspect-[21/9] rounded-2xl overflow-hidden bg-gray-100 dark:bg-slate-950">
          <img src="${post.coverImage}" class="w-full h-full object-cover" />
        </div>

        <!-- Main split layout: Article body vs sidebar related -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4">
          <!-- Article core content column -->
          <div class="lg:col-span-8 space-y-10">
            <div class="prose max-w-none text-justify">
              ${parseArticleContent(post.content)}
            </div>

            <!-- Author Bio Segment card -->
            <div class="p-6 bg-gray-50 dark:bg-slate-900 border border-gray-150 dark:border-slate-850 rounded-2xl flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
              <img src="${post.author.avatar}" class="w-16 h-16 rounded-full object-cover" />
              <div class="space-y-2">
                <h4 class="text-sm font-bold text-gray-900 dark:text-white">Written by ${post.author.name}</h4>
                <p class="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">${post.author.bio}</p>
                <div class="flex justify-center sm:justify-start gap-3 text-xs font-mono text-gray-400 dark:text-gray-500">
                  <a href="#" class="hover:text-blue-600 transition-colors">Twitter</a>
                  <span>•</span>
                  <a href="#" class="hover:text-blue-600 transition-colors">Portfolio</a>
                  <span>•</span>
                  <a href="#" class="hover:text-blue-600 transition-colors">LinkedIn</a>
                </div>
              </div>
            </div>

            <!-- Discussion board forum area -->
            <section class="border-t border-gray-100 dark:border-slate-800/80 pt-8">
              <h3 class="font-sans text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                ${Icons.MessageSquare("w-5 h-5 text-blue-500")}
                <span>Discussion (${postComments.length})</span>
              </h3>

              <!-- Comment Form -->
              <form id="comment-form" class="space-y-4 mb-8 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-850 p-5 rounded-2xl">
                <h4 class="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Leave a comment</h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="space-y-1">
                    <label class="text-[10px] font-bold text-gray-500 uppercase">Your Name</label>
                    <input
                      type="text"
                      id="comment-author-name"
                      required
                      placeholder="Jane Doe"
                      class="block w-full px-3 py-2 border border-gray-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div class="space-y-1">
                  <label class="text-[10px] font-bold text-gray-500 uppercase">Comment Message</label>
                  <textarea
                    id="comment-text-body"
                    required
                    rows="3"
                    placeholder="Share your thoughts on this article..."
                    class="block w-full px-3 py-2 border border-gray-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-100 text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none resize-none"
                  ></textarea>
                </div>
                <button type="submit" class="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm">
                  <span>Post Comment</span>
                </button>
              </form>

              <!-- Comments Listing -->
              <div class="space-y-4">
                ${postComments.length === 0 ? `
                  <p class="text-xs text-gray-400 italic text-center py-6">No discussions yet. Be the first to start the conversation!</p>
                ` : postComments.map(comment => `
                  <div class="p-4 bg-gray-50/50 dark:bg-slate-900/40 border border-gray-100 dark:border-slate-850/60 rounded-xl flex gap-3.5">
                    <img src="${comment.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80'}" class="w-8 h-8 rounded-full object-cover" />
                    <div class="flex-1 space-y-1">
                      <div class="flex items-center justify-between">
                        <span class="text-xs font-bold text-gray-950 dark:text-gray-200">${comment.authorName}</span>
                        <span class="text-[10px] text-gray-400 font-mono">${comment.date}</span>
                      </div>
                      <p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">${comment.content}</p>
                    </div>
                  </div>
                `).join("")}
              </div>
            </section>
          </div>

          <!-- Right layout sidebar: Related Articles panel -->
          <div class="lg:col-span-4 space-y-6">
            <div class="p-6 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-850 rounded-2xl">
              <h4 class="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4 border-l-4 border-blue-600 pl-3">
                Related Articles
              </h4>
              <div class="space-y-4">
                ${relatedPosts.length === 0 ? `
                  <p class="text-xs text-gray-400 italic">No other articles in this category.</p>
                ` : relatedPosts.map(rPost => `
                  <div class="group flex gap-3 cursor-pointer" data-id="${rPost.id}">
                    <img src="${rPost.coverImage}" class="w-16 h-12 object-cover rounded-lg bg-gray-100 flex-shrink-0" />
                    <div class="flex-1 space-y-0.5 min-w-0">
                      <span class="text-[10px] font-bold text-blue-600 uppercase tracking-wide block">${rPost.category}</span>
                      <h4 class="text-xs font-bold text-gray-900 dark:text-white group-hover:text-blue-600 line-clamp-2 leading-snug truncate transition-colors">
                        ${rPost.title}
                      </h4>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Hook listeners for related articles
    detailView.querySelectorAll(".group[data-id]").forEach(item => {
      item.addEventListener("click", () => {
        handlePostClick(item.getAttribute("data-id"));
      });
    });

    // Back to articles click
    document.getElementById("btn-back").addEventListener("click", () => {
      activePostId = null;
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Liking Action Button handler
    document.getElementById("like-btn").addEventListener("click", () => {
      const isCurrentlyLiked = likedPostIds.includes(post.id);
      if (isCurrentlyLiked) {
        // unlike
        likedPostIds = likedPostIds.filter(id => id !== post.id);
        post.likes--;
      } else {
        // like
        likedPostIds.push(post.id);
        post.likes++;
      }
      saveState();
      renderApp(); // re-render to update detail screen state
    });

    // Share link copier handler
    const shareBtn = document.getElementById("share-btn");
    const shareStatus = document.getElementById("share-status");
    shareBtn.addEventListener("click", () => {
      const shareUrl = window.location.href;
      navigator.clipboard.writeText(shareUrl).then(() => {
        shareStatus.innerHTML = Icons.Check("w-4 h-4 text-emerald-500");
        setTimeout(() => {
          shareStatus.innerHTML = Icons.Link("w-4 h-4");
        }, 2000);
      });
    });

    // Post Comments Submit listener
    const commentForm = document.getElementById("comment-form");
    commentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const authorNameInput = document.getElementById("comment-author-name").value.trim();
      const textBodyInput = document.getElementById("comment-text-body").value.trim();

      const newComment = {
        id: "c_" + Date.now(),
        postId: post.id,
        authorName: authorNameInput,
        content: textBodyInput,
        date: new Date().toISOString().replace("T", " ").slice(0, 16),
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80"
      };

      comments.unshift(newComment);
      saveState();
      renderApp(); // re-render layout
    });
  }

  // Handle footer category filter clicks
  document.querySelectorAll(".footer-cat-link").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      applyCategoryFilter(btn.getAttribute("data-category"));
    });
  });

  // Handle sidebar newsletter form
  const sideNewsletter = document.getElementById("sidebar-newsletter-form");
  sideNewsletter.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("side-newsletter-email").value;
    alert(`Thank you! "${email}" has been successfully subscribed to Chronicle weekly digest.`);
    sideNewsletter.reset();
  });

  // Handle footer newsletter form
  const footerNewsletter = document.getElementById("footer-newsletter-form");
  footerNewsletter.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("footer-newsletter-email").value;
    alert(`Thank you! "${email}" has been successfully subscribed to Chronicle weekly digest.`);
    footerNewsletter.reset();
  });

  // Boot standard app
  renderApp();
});
