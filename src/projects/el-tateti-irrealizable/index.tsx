'use client'

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLanguage } from '@/src/i18n/LanguageProvider'
import { useParallax } from '@/src/hooks/useParallax'
import { PI } from '@/src/components/parallax/ParallaxImg'
import { Carousel } from '@/src/components/media/Carousel'
import { MARQUEE, PARALLAX } from '@/src/motion/tokens'
import { ASSETS } from './assets'
import { COPY } from './content'
import styles from './project.module.css'

export { meta } from './meta'

function Collage({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useParallax(ref, { triggerRef: ref, speed: PARALLAX.speed.depthLow, intensity: 64 })
  return <div ref={ref} className={`${styles.collage} ${className}`}>{children}</div>
}

function Photo({ image, className, parallax = false }: { image: number; className: string; parallax?: boolean }) {
  const { locale } = useLanguage()
  const asset = ASSETS.images[image - 1]
  return <figure className={`${styles.photo} ${className}`}>
    <PI src={asset.src} width={asset.width} height={asset.height}
      alt={`${COPY[locale].altTitle}, ${locale === 'en' ? 'photograph' : 'fotografía'} ${image}`}
      loading="lazy" decoding="async" speed={parallax ? PARALLAX.speed.depthLow : 0} intensity={64} />
  </figure>
}

function Animation({ index, className }: { index: number; className: string }) {
  const { locale } = useLanguage()
  const asset = ASSETS.animations[index - 1]
  return <figure className={`${styles.photo} ${className}`}>
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={asset.poster} />
      <img src={asset.src} width={asset.width} height={asset.height} loading="lazy" decoding="async"
        alt={`${COPY[locale].altTitle}, ${locale === 'en' ? 'animated view' : 'vista animada'} ${index}`} />
    </picture>
  </figure>
}

function Marquee({ text, className = '' }: { text: string; className?: string }) {
  return <div className={`${styles.marquee} ${className}`}>
    <p className={styles.srOnly}>{text}</p>
    <div className={styles.marqueeTrack} aria-hidden="true"
      style={{ animationDuration: `${text.length * MARQUEE.secondsPerChar}s` }}>
      {[0, 1].map(set => <div className={styles.marqueeSet} key={set}>
        {Array.from({ length: MARQUEE.setRepeat }, (_, i) => <span key={i}>{text}</span>)}
      </div>)}
    </div>
  </div>
}

function InteractionCarousel() {
  const { locale } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const [copies, setCopies] = useState(2)
  const images = useMemo(() => Array.from({ length: copies }, () => ASSETS.carousel.map((image, i) => ({
    ...image, alt: `${COPY[locale].altTitle}, ${COPY[locale].process.toLowerCase()} ${i + 1}`,
  }))).flat(), [copies, locale])

  useEffect(() => {
    const container = ref.current
    if (!container) return
    const measure = () => setCopies(Math.max(2, Math.ceil(container.clientWidth / (7 * Math.round(330 * 442 / 662)))))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref}><Carousel images={images} height="330px" priority /></div>
}

export function Component() {
  const { locale } = useLanguage()
  const copy = COPY[locale]
  return <article className={styles.page} lang={locale} aria-labelledby="tateti-title">
    <h1 id="tateti-title" className={styles.srOnly}>{copy.title}</h1>
    <figure className={styles.hero} data-project-image>
      <picture>
        <source media="(max-width: 768px)" srcSet={ASSETS.mobileHero} width={1170} height={2010} />
        <img src={ASSETS.hero} width={2880} height={1310} alt={copy.altTitle} loading="eager" fetchPriority="high" />
      </picture>
      <figcaption className={styles.srOnly}>{copy.exhibition}. {copy.context}.</figcaption>
    </figure>

    <Marquee text={copy.classification} className={styles.category} />
    <section className={`${styles.grid} ${styles.intro}`} aria-label={locale === 'en' ? 'Project details' : 'Ficha técnica'}>
      <div className={styles.facts}>
        <p><strong>“{copy.title}”</strong> {copy.by} Constanza Schwartz</p>
        {copy.facts.map(([label, value]) => <p key={label}><strong>{label}</strong> {value}</p>)}
      </div>
      <div className={`${styles.copy} ${styles.introCopy}`}><p>{copy.intro}</p><p>{copy.rotation}</p></div>
    </section>

    <Collage className={styles.opening}>
      <Animation index={1} className={styles.openingFirst} />
      <Photo image={1} className={styles.openingSecond} />
      <Marquee text={copy.marquees[0]} className={styles.openingMarquee} />
    </Collage>

    <Marquee text={copy.marquees[1]} className={styles.playMarquee} />
    <div className={styles.grid}><p className={`${styles.copy} ${styles.experimentCopy}`}>{copy.experiment}</p></div>
    <Photo image={2} className={`${styles.fullBleed} ${styles.wide}`} />

    <Collage className={`${styles.steps} ${styles.stepsFirst}`}>
      <Photo image={3} className={styles.upperRight} />
      <Photo image={4} className={styles.middle} />
      <Photo image={5} className={styles.lowerLeft} />
      <Marquee text={copy.marquees[2]} className={styles.controlMarquee} />
    </Collage>

    <div className={`${styles.grid} ${styles.light}`}><p className={`${styles.copy} ${styles.lightCopy}`}>{copy.light}</p></div>
    <Collage className={`${styles.steps} ${styles.stepsSecond}`}>
      <Photo image={6} className={styles.upperLeft} />
      <Photo image={7} className={styles.middle} />
      <Photo image={8} className={styles.lowerRight} />
    </Collage>
    <Photo image={9} className={`${styles.fullBleed} ${styles.wide}`} />

    <section className={`${styles.grid} ${styles.interaction}`} aria-label={copy.process}>
      <Photo image={10} className={styles.interactionPortrait} parallax />
      <p className={`${styles.copy} ${styles.fragmentedCopy}`}>{copy.fragmented}</p>
      <Collage className={styles.interactionPair}>
        <Photo image={11} className={styles.detailFirst} />
        <Photo image={12} className={styles.detailSecond} />
      </Collage>
    </section>

    <section className={styles.carousel} aria-label={locale === 'en' ? 'Interaction photographs' : 'Fotografías de interacción'}>
      <InteractionCarousel />
    </section>
    <Photo image={13} className={styles.interior} parallax />
    <div className={`${styles.grid} ${styles.social}`}><p className={`${styles.copy} ${styles.socialCopy}`}>{copy.social}</p></div>

    <Collage className={`${styles.steps} ${styles.stepsInterior}`}>
      <Photo image={14} className={styles.upperLeft} />
      <Photo image={15} className={styles.middle} />
      <Photo image={16} className={styles.lowerRight} />
    </Collage>
    <Photo image={17} className={`${styles.fullBleed} ${styles.wide}`} />
    <Collage className={styles.closing}>
      <Animation index={2} className={styles.closingAnimation} />
      <Marquee text={copy.marquees[3]} className={styles.closingMarquee} />
    </Collage>
  </article>
}
