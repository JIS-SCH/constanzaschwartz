'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useLanguage } from '@/src/i18n/LanguageProvider'
import { projectRegistry } from '@/src/projects/registry'
import { useTransition } from '@/src/contexts/TransitionContext'
import { ParallaxGallery } from '@/src/components/parallax/ParallaxGallery'

export function ProjectView({ slug }: { slug: string }) {
  const router = useRouter()
  const { localizedPath } = useLanguage()
  const { state, reveal } = useTransition()

  const mod = projectRegistry[slug]

  useEffect(() => {
    if (state.phase === 'expanded') {
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => reveal())
      })
      return () => cancelAnimationFrame(id)
    }
  }, [state.phase, reveal])

  if (!mod) {
    return (
      <div style={{ padding: '80px 24px', color: '#fff' }}>
        <p>Project not found.</p>
        <button onClick={() => router.push(localizedPath('/'))} style={{ color: '#999', marginTop: 16 }}>
          Back
        </button>
      </div>
    )
  }

  const { Component, gallery } = mod
  const isWideCreditsProject = ['eco-al-infinito', 'mas-alla-del-infinito', 'alterego'].includes(slug)

  return (
    <div
      className={'project-page-padding'}
      style={{ minHeight: '100vh', color: '#fff', paddingTop: isWideCreditsProject ? 0 : ['inocencia-indomita', 'el-tateti-irrealizable'].includes(slug) ? '110px' : '80px', paddingBottom: isWideCreditsProject ? 0 : undefined }}
    >
      <Component />
      {gallery && <ParallaxGallery images={gallery} />}
      {['inocencia-indomita', 'el-tateti-irrealizable'].includes(slug) && (
        <div aria-hidden="true" data-project-ending-space style={{ height: 40 }} />
      )}
    </div>
  )
}
