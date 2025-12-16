const KEY = "blogs";

/*
  Real trending tech topics (2024–2025)
  Written in professional blog tone
*/
const initialBlogs = [
  {
    id: "1",
    title: "AI Agents Are Redefining Software Development",
    description:
      "AI agents like Devin, AutoGPT, and OpenAI Assistants are moving beyond chatbots. They can plan, write code, debug, and deploy applications autonomously. This shift is changing how developers work, reducing repetitive tasks and accelerating product development.",
    category: "Artificial Intelligence",
    author: "OpenAI & Industry Research",
  },
  {
    id: "2",
    title: "Why React Server Components Matter in Modern Web Apps",
    description:
      "React Server Components allow developers to render components on the server without sending extra JavaScript to the client. This leads to faster load times, smaller bundles, and better performance for large-scale applications in 2025 and beyond.",
    category: "Frontend Development",
    author: "Meta Engineering Team",
  },
  {
    id: "3",
    title: "WebAssembly Is Powering the Next Generation of Web Apps",
    description:
      "WebAssembly enables near-native performance in browsers, allowing languages like Rust, C++, and Go to run on the web. It is being adopted for gaming, video editing, AI inference, and high-performance web platforms.",
    category: "Web Technology",
    author: "Mozilla Developer Network",
  },
];

export const getBlogs = () => {
  const data = localStorage.getItem(KEY);
  if (!data) {
    localStorage.setItem(KEY, JSON.stringify(initialBlogs));
    return initialBlogs;
  }
  return JSON.parse(data);
};

export const saveBlogs = blogs => {
  localStorage.setItem(KEY, JSON.stringify(blogs));
};
