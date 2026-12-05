'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useParallax } from '@/src/hooks/useParallax'
import { PI } from '@/src/components/parallax/ParallaxImg'
import { Carousel } from '@/src/components/media/Carousel'
import { MARQUEE, PARALLAX } from '@/src/motion/tokens'
import { ASSETS } from './assets'
import { COPY } from './content'
import styles from './project.module.css'

export { meta } from './meta'

function ProcessCarousel() {
  const ref = useRef<HTMLDivElement>(null)
  const [copies, setCopies] = useState(2)
  const images = useMemo(() => Array.from({ length: copies }, () => [...ASSETS.carousel]).flat(), [copies])

  useEffect(() => {
    const container = ref.current
    if (!container) return
    const measure = () => {
      const sequenceWidth = ASSETS.carousel.length * Math.round(330 * 442 / 662)
      setCopies(Math.max(2, Math.ceil(container.clientWidth / sequenceWidth)))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref}><Carousel images={images} height="330px" priority /></div>
}

function Collage({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null)
  // Move overlapping photographs together so scroll cannot change their composition.
  useParallax(ref, { speed: PARALLAX.speed.depthLow, intensity: 64 })
  return <div ref={ref} className={`${styles.collage} ${className}`}>{children}</div>
}

function Photo({ image, className, parallax = false }: { image: number; className: string; parallax?: boolean }) {
  const asset = ASSETS.images[image - 1]
  return (
    <figure className={`${styles.photo} ${className}`}>
      <PI
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading="lazy"
        decoding="async"
        speed={parallax ? PARALLAX.speed.depthLow : 0}
        intensity={64}
      />
    </figure>
  )
}

function Marquee({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div className={`${styles.marquee} ${className}`}>
      <p className={styles.srOnly}>{text}</p>
      <div
        className={styles.marqueeTrack}
        style={{ animationDuration: `${text.length * MARQUEE.secondsPerChar}s` }}
        aria-hidden="true"
      >
        {[0, 1].map(set => (
          <div className={styles.marqueeSet} key={set}>
            {Array.from({ length: MARQUEE.setRepeat }, (_, index) => (
              <span key={index}>{text}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Component() {
  return (
    <article className={styles.page} lang="es" aria-labelledby="inocencia-title">
      <h1 id="inocencia-title" className={styles.srOnly}>{COPY.title}</h1>

      <div className={styles.hero} data-project-image>
        {/* The same approved cover is cropped centrally on small screens. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ASSETS.hero}
          width={2880}
          height={1310}
          alt="Inocencia Indómita: retratos y reflejos en la escultura de Constanza Schwartz"
          fetchPriority="high"
          loading="eager"
        />
      </div>

      <Marquee text={COPY.classification} className={styles.category} />

      <section className={`${styles.grid} ${styles.intro}`} aria-label="Ficha técnica y presentación">
        <div className={styles.facts}>
          <p><strong>“INOCENCIA INDÓMITA”</strong> por Constanza Schwartz</p>
          {COPY.facts.map(([label, value]) => <p key={label}><strong>{label}</strong> {value}</p>)}
        </div>
        <p className={`${styles.copy} ${styles.introCopy}`}>{COPY.intro}</p>
      </section>

      <section className={`${styles.grid} ${styles.opening}`} aria-label="La obra y el paisaje">
        <Collage className={styles.openingCollage}>
          <Photo image={1} className={styles.openingFirst} />
          <Photo image={2} className={styles.openingSecond} />
        </Collage>
        <p className={`${styles.copy} ${styles.landscapeCopy}`}>{COPY.landscape}</p>
      </section>

      <div className={`${styles.grid} ${styles.nature}`}>
        <p className={`${styles.copy} ${styles.natureCopy}`}>{COPY.nature}</p>
      </div>
      <Marquee text={COPY.marquees[0]} className={styles.natureMarquee} />
      <Photo image={3} className={styles.fullBleed} parallax />

      <section className={`${styles.grid} ${styles.reflections}`} aria-label="Una experiencia compartida">
        <p className={`${styles.copy} ${styles.participationCopy}`}>{COPY.participation}</p>
        <Collage className={styles.reflectionCollage}>
          <Photo image={4} className={styles.reflectionFirst} />
          <Photo image={5} className={styles.reflectionSecond} />
        </Collage>
      </section>

      <div className={`${styles.grid} ${styles.bridge}`}>
        <Photo image={6} className={styles.bridgePhoto} parallax />
      </div>
      <Marquee text={COPY.marquees[1]} className={styles.ancestralMarquee} />

      <section className={`${styles.grid} ${styles.perception}`} aria-label="El cuerpo y el entorno">
        <Collage className={styles.perceptionCollage}>
          <Photo image={7} className={styles.perceptionFirst} />
          <Photo image={8} className={styles.perceptionSecond} />
        </Collage>
        <p className={`${styles.copy} ${styles.ancestralCopy}`}>{COPY.ancestral}</p>
      </section>

      <section className={styles.carousel} aria-label="Proceso de montaje de Inocencia Indómita">
        <ProcessCarousel />
      </section>

      <section className={`${styles.grid} ${styles.memory}`} aria-label="Memoria y percepción">
        <p className={`${styles.copy} ${styles.memoryCopy}`}>{COPY.memory}</p>
        <Collage className={styles.memoryCollage}>
          <Photo image={9} className={styles.memoryFirst} />
          <Photo image={10} className={styles.memorySecond} />
        </Collage>
        <Marquee text={COPY.marquees[2]} className={styles.memoryMarquee} />
      </section>

      <div className={`${styles.grid} ${styles.conclusion}`}>
        <p className={`${styles.copy} ${styles.innocenceCopy}`}>{COPY.innocence}</p>
      </div>

      <section className={`${styles.grid} ${styles.places}`} aria-label="La escultura en el espacio público">
        <Collage className={styles.placesCollage}>
          <Photo image={11} className={styles.placesFirst} />
          <Photo image={12} className={styles.placesSecond} />
          <Photo image={13} className={styles.placesThird} />
        </Collage>
        <Marquee text={COPY.marquees[3]} className={styles.closingMarquee} />
      </section>

      <section className={`${styles.grid} ${styles.installation}`} aria-label="Detalles de realización">
        <Collage className={styles.installationCollage}>
          <Photo image={14} className={styles.installationFirst} />
          <Photo image={15} className={styles.installationSecond} />
        </Collage>
      </section>
    </article>
  )
}
