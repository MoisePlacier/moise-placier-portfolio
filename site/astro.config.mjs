import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/moise-placier-portfolio" : "/",
  integrations: [mdx({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] })],
  output: "static",
  build: {
    format: "directory"
  }
});
