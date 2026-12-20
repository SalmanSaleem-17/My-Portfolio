// src/app/sitemap.ts
// Generates /sitemap.xml at build time — helps Google discover and index every
// route, including each project case-study page.

import type { MetadataRoute } from 'next'
import { projects } from '@/utils/data'
import { SITE, getSlug } from '@/utils/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-07-03')

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE.url,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE.url}/resume`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      // Privacy policy for the PrintBridge Android app — must stay crawlable and
      // reachable: Google Play and AdMob both verify this URL.
      url: `${SITE.url}/privacy/printbridge`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      // Terms of Service for PrintBridge - linked from its privacy policy and from
      // Google Play's App content declaration.
      url: `${SITE.url}/terms/printbridge`,
      lastModified: new Date('2026-12-17'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      // Privacy policy for the Calc441 scientific calculator app — linked from the
      // app's Settings screen and verified by Google Play / AdMob.
      url: `${SITE.url}/privacy/calc441`,
      lastModified: new Date('2026-09-16'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      // Terms of Service for Calc441 - linked from its privacy policy and from
      // Google Play's App content declaration.
      url: `${SITE.url}/terms/calc441`,
      lastModified: new Date('2026-12-20'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      // Privacy policy for the Checkers Master: Draughts game - linked from the
      // app's Settings screen and verified by Google Play / AdMob.
      url: `${SITE.url}/privacy/checkers-master`,
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      // Terms of Service for the Checkers Master: Draughts game - linked from its
      // privacy policy and from Google Play's App content declaration.
      url: `${SITE.url}/terms/checkers-master`,
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      // Account deletion for the Checkers Master: Draughts game - the address
      // given to Google Play as the "Delete account URL" in the Data safety form.
      url: `${SITE.url}/delete-account/checkers-master`,
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      // Privacy policy for the ScanDoc document scanner app - linked from the
      // app's Settings screen and verified by Google Play.
      url: `${SITE.url}/privacy/scandoc`,
      lastModified: new Date('2026-09-25'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      // Terms of Service for ScanDoc - linked from its privacy policy and from
      // Google Play's App content declaration.
      url: `${SITE.url}/terms/scandoc`,
      lastModified: new Date('2026-12-20'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      // Privacy policy for the Sudoku Vault game - linked from the app's
      // Settings screen and verified by Google Play / AdMob.
      url: `${SITE.url}/privacy/sudoku-studio`,
      lastModified: new Date('2026-11-23'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      // Terms of Service for the Sudoku Vault game - linked from the app's
      // Settings screen and from Google Play's App content declaration.
      url: `${SITE.url}/terms/sudoku-studio`,
      lastModified: new Date('2026-11-23'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${SITE.url}/projects/${getSlug(p.title)}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...projectRoutes]
}
