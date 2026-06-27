import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export interface BlogMetadata {
  title: string
  description: string
  date: string
  author: string
  category: string[]
  readTime: string
  image?: string
  keywords?: string[]
  slug?: string
}

export interface BlogPost extends BlogMetadata {
  content: string
}

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')
const CASE_STUDIES_DIR = path.join(process.cwd(), 'content', 'case-studies')

function getAllMDXFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return []
  }
  return fs.readdirSync(dir).filter((file) => file.endsWith('.mdx'))
}

function parseMDXFile(filePath: string): BlogPost {
  const source = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(source)
  const slug = path.basename(filePath, '.mdx')

  return {
    slug,
    ...(data as BlogMetadata),
    content,
  }
}

export function getBlogPosts(): BlogPost[] {
  const files = getAllMDXFiles(BLOG_DIR)
  const posts = files.map((file) => parseMDXFile(path.join(BLOG_DIR, file)))
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) {
    return null
  }
  return parseMDXFile(filePath)
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return getBlogPosts().filter((post) =>
    post.category.some((cat) => cat.toLowerCase() === category.toLowerCase())
  )
}

export function getCaseStudies(): BlogPost[] {
  const files = getAllMDXFiles(CASE_STUDIES_DIR)
  const posts = files.map((file) =>
    parseMDXFile(path.join(CASE_STUDIES_DIR, file))
  )
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getCaseStudyBySlug(slug: string): BlogPost | null {
  const filePath = path.join(CASE_STUDIES_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) {
    return null
  }
  return parseMDXFile(filePath)
}

export function getUniqueBlogCategories(): string[] {
  const posts = getBlogPosts()
  const categories = new Set<string>()
  posts.forEach((post) => {
    post.category.forEach((cat) => categories.add(cat))
  })
  return Array.from(categories).sort()
}
