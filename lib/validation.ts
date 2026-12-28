import { z } from 'zod'

export const loginSchema = z.object({
  username: z.string().min(1, 'กรุณากรอกชื่อผู้ใช้'),
  password: z.string().min(1, 'กรุณากรอกรหัสผ่าน'),
})

export const profileSchema = z.object({
  name: z.string().min(1, 'กรุณากรอกชื่อ').max(60),
  username: z.string().min(1, 'กรุณากรอก username').max(40),
  bio: z.string().max(300).optional().or(z.literal('')),
  location: z.string().max(80).optional().or(z.literal('')),
  onlineStatus: z.boolean().optional(),
  siteTitle: z.string().max(80).optional().or(z.literal('')),
  siteDescription: z.string().max(200).optional().or(z.literal('')),
  seoTitle: z.string().max(80).optional().or(z.literal('')),
  seoDescription: z.string().max(200).optional().or(z.literal('')),
  ogImage: z.string().url('URL ไม่ถูกต้อง').optional().or(z.literal('')),
  favicon: z.string().url('URL ไม่ถูกต้อง').optional().or(z.literal('')),
  accentColor: z.string().optional(),
  footerText: z.string().max(200).optional().or(z.literal('')),
})

export const linkSchema = z.object({
  title: z.string().min(1, 'กรุณากรอกชื่อลิงก์').max(80),
  description: z.string().max(200).optional().or(z.literal('')),
  url: z.string().min(1, 'กรุณากรอก URL').max(500),
  icon: z.enum([
    'GITHUB', 'INSTAGRAM', 'FACEBOOK', 'TIKTOK', 'YOUTUBE', 'X',
    'DISCORD', 'TELEGRAM', 'LINE', 'WEBSITE', 'EMAIL', 'CUSTOM',
  ]),
  customIcon: z.string().optional().or(z.literal('')),
  isEnabled: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  sortOrder: z.number().int().nonnegative().optional(),
})

export const projectSchema = z.object({
  name: z.string().min(1, 'กรุณากรอกชื่อโปรเจกต์').max(80),
  description: z.string().max(300).optional().or(z.literal('')),
  imageUrl: z.string().url('URL ไม่ถูกต้อง').optional().or(z.literal('')),
  projectUrl: z.string().url('URL ไม่ถูกต้อง').optional().or(z.literal('')),
  githubUrl: z.string().url('URL ไม่ถูกต้อง').optional().or(z.literal('')),
  sortOrder: z.number().int().nonnegative().optional(),
})

export type LoginInput = z.infer<typeof loginSchema>
export type ProfileInput = z.infer<typeof profileSchema>
export type LinkInput = z.infer<typeof linkSchema>
export type ProjectInput = z.infer<typeof projectSchema>
