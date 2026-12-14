// Dummy blog posts for testing. Replace with your own content later.
const posts = [
  {
    slug: "hello-world",
    cover: "assets/covers/hello-world.svg",
    title: "Hello, World!",
    date: "2026-12-10",
    excerpt: "The very first post on my new blog. A short introduction to what this place is all about.",
    content: [
      { type: "p", text: "Welcome to my blog! This is a dummy post used for testing the layout and navigation." },
      { type: "p", text: "I plan to write about software development, security research, and whatever else catches my interest. Thanks for stopping by." },
      { type: "h2", text: "What to expect" },
      { type: "ul", items: ["Technical deep dives", "Project write-ups", "Notes and experiments"] },
      { type: "p", text: "Stay tuned for more posts soon." }
    ]
  },
  {
    slug: "building-this-blog",
    cover: "assets/covers/building-this-blog.svg",
    title: "Building This Blog with GitHub Pages",
    date: "2026-12-12",
    excerpt: "How this site is put together: plain HTML, CSS, and a little JavaScript, hosted for free on GitHub Pages.",
    content: [
      { type: "p", text: "This blog is intentionally simple. There is no build step and no framework, just a few static files served by GitHub Pages." },
      { type: "h2", text: "The stack" },
      { type: "ul", items: ["HTML for structure", "CSS for a dark, eye-friendly theme", "A small JavaScript file holding the posts"] },
      { type: "p", text: "To add a new post, append an entry to the posts array in assets/posts.js and it will show up on the homepage." },
      { type: "pre", code: "{\n  slug: \"my-new-post\",\n  title: \"My New Post\",\n  date: \"2026-12-14\",\n  excerpt: \"A short summary.\",\n  content: [{ type: \"p\", text: \"Hello!\" }]\n}" }
    ]
  },
  {
    slug: "a-little-about-me",
    cover: "assets/covers/a-little-about-me.svg",
    title: "A Little About Me",
    date: "2026-12-14",
    excerpt: "A quick introduction to who I am and the kinds of things I like to work on.",
    content: [
      { type: "p", text: "Hi, I'm Bahy. This is a dummy third post so the homepage has a few entries to display." },
      { type: "p", text: "I enjoy building things, breaking things (ethically), and sharing what I learn along the way." },
      { type: "h2", text: "Currently" },
      { type: "ul", items: ["Learning more about web security", "Tinkering with side projects", "Setting up this blog"] }
    ]
  }
];
