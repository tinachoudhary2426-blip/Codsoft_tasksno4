// data.js
// Seed content used the first time the app runs (before anything is saved
// to localStorage). Nothing in here is computed — it's just content.

export const INITIAL_POSTS = [
  {
    id: "1",
    title: "The Art of Minimalism in Modern UI Design",
    excerpt: "Discover why less is more in digital interface design. Learn how negative space, simple color palettes, and clean typography elevate user experience and brand value.",
    content: `In a digital landscape cluttered with information, minimalism has transitioned from a design trend to an essential philosophy. Users don't just prefer clean interfaces—they crave the mental space that minimalist design affords.\n\n### What is Minimalist UI?\nMinimalism is not the absence of design; it is the perfect execution of simplicity. It means removing all unnecessary elements and focusing entirely on what matters. Every element left on the screen must serve a specific utility or aesthetic goal.\n\n### Core Principles of Minimalist UI Design\n1. **Strategic Negative Space**: Negative space (or whitespace) is the breathing room around your design elements. It guides the user's eye, establishes hierarchy, and creates a premium, calm feel.\n2. **Intentional Color Palettes**: Limit your colors to a primary, secondary, and subtle neutral background tones. Use accents sparingly to draw attention to critical Call-To-Actions (CTAs).\n3. **Typography as a Visual Element**: When other elements are stripped away, text becomes the design. Use high-contrast font pairings with large, bold headings to build character and guide scanning.\n4. **Visual Hierarchy**: Make the most important elements the largest or highest in contrast. Simple size contrasts are more effective than busy graphics.\n\n### The Benefits of Simplifying\n* **Improved Cognitive Load**: Users can find information faster without getting distracted by decorative clutter.\n* **Faster Loading Times**: Fewer heavy images, complex scripts, and styling overhead mean faster page speeds and better SEO.\n* **Higher Accessibility**: High-contrast, clean text makes it easier for users of all abilities to navigate your application.\n\nMinimalist design is about intentionality. By stripped away the excess, you make room for clarity, purpose, and elegance.`,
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
    content: `React 19 has officially arrived, bringing massive upgrades to developer experience and application performance. In this article, we'll dive deep into the most exciting features and how to leverage them in your next project.\n\n### 1. The React Compiler\nFor years, developers had to manually optimize renders using \`useMemo\`, \`useCallback\`, and \`React.memo\`. React 19 introduces an experimental compiler that automatically optimizes your component tree. It detects dependency paths and memoizes computations automatically!\n\n### 2. The Actions API\nReact 19 introduces a unified way to handle data mutations and state transitions. Instead of manually writing loading states and error boundaries for async requests:\n* You can pass async functions directly to HTML forms via the \`action\` attribute.\n* Use \`useActionState\` to automatically track pending states, errors, and returned data.\n* Use \`useOptimistic\` to build instantaneous feedback loops for users while background tasks execute.\n\n### 3. The New \`use()\` Hook\nThe revolutionary new \`use\` function can consume promises and contexts inline! You no longer need to wrap logic at the top-level of components, enabling conditional context consumption and cleaner API integration.\n\n### Summary\nReact 19 makes React cleaner, faster, and less reliant on boilerplate code. It's time to upgrade your skills and build the next generation of fast, responsive interfaces.`,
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
    content: `We are witnessing a fundamental paradigm shift. Artificial Intelligence is no longer just a tool for calculating statistics or predicting trends—it is co-creating side-by-side with human artists, writers, and designers.\n\n### The New Co-Pilot\nRather than replacing artists, AI models are acting as hyper-efficient creative assistants. Writers use LLMs to brainstorm outlines and test dialogue paths, while visual designers use generative image networks to build quick storyboards and concept variations.\n\n### Redefining Creative Speed\nWhat used to take weeks—like rendering full-color architectural variations or composing orchestral game scores—can now be generated in minutes. This speed allows creators to experiment fearlessly. Iteration becomes virtually free.\n\n### Legal and Ethical Horizons\nAs AI models trained on public datasets become commercialized, questions surrounding ownership, copyright, and artistic consent are coming to a head.\n* **Sovereignty**: Who owns an AI-generated image? The prompt engineer, the model developers, or the artists in the training dataset?\n* **Value of Human Effort**: As digital abundance increases, authentic, hand-made physical art and verified human creations will likely carry an unprecedented premium.\n\n### Conclusion\nAI is a mirror of human creativity. The future belongs not to machines alone, nor to humans resistant to change, but to creators who learn the language of collaborative AI promptcraft.`,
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
    content: `Working from home is a double-edged sword. While it offers unparalleled flexibility and zero commute times, it also blurs the lines between professional labor and personal leisure. Designing a dedicated workspace is the single most important step you can take to stay focused and energized.\n\n### 1. Visual Boundaries Are Mental Boundaries\nYour brain associates environments with states of mind. If you work from your bed, your brain will struggle to sleep there, and struggle to focus there.\n* **Dedicated Desk**: Even a small corner desk is better than the kitchen table. Keep it free of non-work clutter.\n* **Separation of Space**: Use physical room dividers, plants, or dynamic lighting schemes to signal the "work day" has begun or concluded.\n\n### 2. Invest in Ergonomics\nYour body's physical alignment dictates your focus lifespan.\n* **Active Seating**: Invest in a high-quality chair with lumbar support. Your back will thank you.\n* **Monitor Height**: The top third of your screen should be at eye-level to prevent neck strain.\n* **Keyboard Position**: Keep your elbows at a comfortable 90-degree angle.\n\n### 3. Let There Be Smart Light\nLighting heavily dictates circadian rhythms and focus levels.\n* **Natural Light**: Place your desk near a window, ideally perpendicular to it to avoid monitor glare.\n* **Cool Light for Focus**: Use cooler white lights (4000K-5000K) during the high-focus morning hours.\n* **Warm Light for Wind-Down**: Transition to warm yellow lighting (2700K) in the evening to prepare your brain for rest.\n\n### 4. Digital Cleanliness\nJust as your physical desk should be neat, your desktop and browser should be free of digital clutter. Close tabs you aren't using, put your phone in another room, and schedule structured distraction-free blocks.`,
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
    content: `For over a decade, responsive design has relied on viewport width. But in modern web development, components are reused in sidebars, bento grids, and full-width layouts. This is where CSS Container Queries and advanced Grid logic change the game.\n\n### Viewport vs. Container\nMedia queries look at the screen size: \`@media (max-width: 768px)\`. This works well for top-level pages, but fails for reusable components.\n* If a card component is put in a narrow sidebar, it should look like a mobile card.\n* If the same card is put in the main feed, it should look like a landscape card.\nContainer queries let us style components based on the size of their parent element rather than the entire browser viewport!\n\n### Setting Up a Container\nFirst, define a container context on the parent element:\n\`\`\`css\n.card-wrapper {\n  container-type: inline-size;\n  container-name: card-container;\n}\n\`\`\`\nNow, you can style the child card based on this specific container:\n\`\`\`css\n@container card-container (min-width: 400px) {\n  .card {\n    display: flex;\n    flex-direction: row;\n    gap: 1.5rem;\n  }\n}\n\`\`\`\n\n### Combining with CSS Grid\nCSS Grid is the perfect companion for container queries. Using grid properties like \`grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))\`, you can build layouts that naturally wrap and resize. Then, container queries can style the cards dynamically as they flow into different column spans.\n\nThis powerful combination represents the pinnacle of modern frontend design—true component-driven fluidity.`,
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
    content: `Colors are emotional shortcuts. Long before a user reads your blog titles or understands your products, they have formed a subconscious impression based entirely on your website's color palette. Choosing the right colors is a science as much as an art.\n\n### The Color Wheel and Classic Harmonies\nTo choose colors that naturally look good together, we can turn to classic geometric harmonies on the color wheel:\n1. **Monochromatic**: Using different tints, tones, and shades of a single base color. This creates a highly cohesive, modern, and soothing look.\n2. **Analogous**: Choosing three colors next to each other on the wheel (e.g., green, blue-green, and blue). It feels natural and serene, common in nature.\n3. **Complementary**: High-contrast pairings from opposite sides of the wheel (e.g., blue and orange). These colors command attention and are perfect for call-to-actions, but can feel chaotic if overused.\n\n### Color Psychology\nEach hue triggers distinct neurological associations:\n* **Blue**: Trust, security, intelligence. The overwhelming favorite for corporate, tech, and banking interfaces.\n* **Green**: Growth, health, sustainability, serenity.\n* **Black/Charcoal**: Sophistication, luxury, power, minimalism.\n* **Warm Red/Orange**: Urgency, energy, excitement, hunger.\n\n### Contrast is Accessibility\nWhen selecting color schemes, usability must come first. The WCAG guidelines state that text must maintain a contrast ratio of at least **4.5:1** against its background (and **3:1** for large text) to remain accessible to all readers. Never sacrifice legibility for a "cool" aesthetic.\n\nBy understanding the rules of color relationships, contrast, and psychological associations, you can build brand experiences that feel unified, professional, and accessible.`,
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
    content: `The pace of web development is accelerating. Technologies that were experimental curiosities a year ago are now standard expectations. Let's peek into the horizon and see where frontend and backend systems are going.\n\n### 1. Edge-Native Architectures\nServerless functions are transitioning to the "Edge". Instead of running code in centralized cloud data centers, requests are processed at CDN nodes physically closest to the end-user. This reduces latency to single-digit milliseconds and turns dynamic pages into ultra-fast responses.\n\n### 2. WebAssembly (Wasm) Maturity\nWebAssembly allows languages like Rust, Go, and C++ to compile and run directly in the browser at near-native speeds. We will see increasingly complex apps—such as video editors, heavy game engines, and physical simulators—run seamlessly inside standard browser tabs without heavy downloads.\n\n### 3. Native AI-Infused DevTools\nAI-powered code suggestions, real-time testing agents, and auto-correcting build systems are becoming standard. Developers will act more as high-level architects, managing agent swarms that write, document, test, and deploy functional modules in seconds.\n\n### 4. Zero-JS Framework Trends\nWhile heavy Javascript frameworks dominated the 2010s, the current decade is pivoting towards light, interactive HTML with zero client-side JavaScript by default. Hydration costs are being eliminated, resulting in instant loading speeds on mobile devices with poor connection signals.\n\nThe web of tomorrow is faster, lighter, and more secure than ever before. Exciting times lie ahead!`,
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
    content: `Many people believe that monumental success requires monumental changes. We expect that to lose weight, write a novel, or master a programming language, we must make a massive, overnight overhaul. In reality, real change comes from the compound interest of hundreds of small decisions.\n\n### The Power of 1%\nIf you can get 1% better at a specific skill every day for a year, you will end up **37 times better** by the end of that year. Conversely, if you get 1% worse each day, you will decline almost down to zero. Small daily choices accumulate into massive outcomes.\n\n### How to Build a Better Habit\n1. **Make it Obvious**: Don't just say "I'm going to code more." Say "I will write code for 20 minutes at 8:00 AM at my study desk." Set up physical cues, like leaving your laptop open with the editor ready.\n2. **Make it Attractive**: Pair the habit you need to do with an activity you want to do (e.g., "I will only listen to my favorite podcast while exercising").\n3. **Make it Easy**: Reduce friction. If you want to read, place a book on your pillow. If you want to study, prepare your notes the night before. Keep the habit starting phase under 2 minutes.\n4. **Make it Satisfying**: Use habit trackers or reward systems to mark your daily victories immediately. Visualizing your progress is incredibly motivating.\n\n### Conclusion\nHabits are the compound interest of self-improvement. Focus not on your goals, but on your systems. By designing small, predictable systems of daily action, success becomes an inevitable side-effect of your lifestyle.`,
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

export const INITIAL_COMMENTS = [
  { id: "c1", postId: "1", authorName: "Sarah Jenkins", content: "This is a beautifully written piece. Negative space is indeed the most underutilized tool in junior designers' toolkits. Less is so much more!", date: "2026-07-09 10:15", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&h=80&q=80" },
  { id: "c2", postId: "1", authorName: "Devon Miller", content: "Absolutely love the typography recommendations! Do you have any favorite Swiss sans-serif typefaces you recommend pairing with monospace labels?", date: "2026-07-09 14:32", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80" },
  { id: "c3", postId: "2", authorName: "Alex Rivera", content: "The Action API seems like a huge step forward for forms. Manually setting state to pending was getting quite repetitive. Excited to try useOptimistic too!", date: "2026-07-06 09:44", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=80" }
];

export const PRESET_IMAGES = [
  { name: "Minimal Workstation", url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" },
  { name: "Abstract Digital Canvas", url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80" },
  { name: "Eco Tech Facility", url: "https://images.unsplash.com/photo-1581291518066-8e2029e847c5?auto=format&fit=crop&w=800&q=80" },
  { name: "Swiss Architecture Lines", url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" }
];