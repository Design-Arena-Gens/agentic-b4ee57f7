'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo}>
            <div className={styles.logoCircle}></div>
            <div className={styles.logoSquare}></div>
            <div className={styles.logoTriangle}></div>
          </div>
          <h1>Bauhaus Design System</h1>
        </div>
      </header>

      <nav className={styles.nav}>
        <button
          className={activeTab === 'overview' ? styles.activeTab : ''}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={activeTab === 'colors' ? styles.activeTab : ''}
          onClick={() => setActiveTab('colors')}
        >
          Colors
        </button>
        <button
          className={activeTab === 'typography' ? styles.activeTab : ''}
          onClick={() => setActiveTab('typography')}
        >
          Typography
        </button>
        <button
          className={activeTab === 'components' ? styles.activeTab : ''}
          onClick={() => setActiveTab('components')}
        >
          Components
        </button>
        <button
          className={activeTab === 'shapes' ? styles.activeTab : ''}
          onClick={() => setActiveTab('shapes')}
        >
          Geometric Shapes
        </button>
      </nav>

      <main className={styles.main}>
        {activeTab === 'overview' && <OverviewSection />}
        {activeTab === 'colors' && <ColorsSection />}
        {activeTab === 'typography' && <TypographySection />}
        {activeTab === 'components' && <ComponentsSection />}
        {activeTab === 'shapes' && <ShapesSection />}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerShapes}>
          <div className={styles.footerCircle}></div>
          <div className={styles.footerSquare}></div>
          <div className={styles.footerTriangle}></div>
        </div>
        <p>Inspired by the Bauhaus Movement (1919-1933)</p>
      </footer>
    </div>
  )
}

function OverviewSection() {
  return (
    <div className={styles.section}>
      <h2>Design Philosophy</h2>
      <p className={styles.intro}>
        This design system is inspired by the Bauhaus movement, emphasizing simplicity,
        geometric forms, and primary colors. Form follows function.
      </p>

      <div className={styles.principles}>
        <div className={styles.principleCard}>
          <div className={styles.principleIcon} style={{backgroundColor: 'var(--bauhaus-red)'}}>
            <div className={styles.iconCircle}></div>
          </div>
          <h3>Simplicity</h3>
          <p>Strip away the unnecessary. Every element serves a purpose.</p>
        </div>

        <div className={styles.principleCard}>
          <div className={styles.principleIcon} style={{backgroundColor: 'var(--bauhaus-blue)'}}>
            <div className={styles.iconSquare}></div>
          </div>
          <h3>Geometry</h3>
          <p>Built on basic shapes: circles, squares, and triangles.</p>
        </div>

        <div className={styles.principleCard}>
          <div className={styles.principleIcon} style={{backgroundColor: 'var(--bauhaus-yellow)'}}>
            <div className={styles.iconTriangle}></div>
          </div>
          <h3>Function</h3>
          <p>Form follows function. Design serves utility.</p>
        </div>
      </div>

      <div className={styles.heroComposition}>
        <div className={styles.heroCircle}></div>
        <div className={styles.heroSquare}></div>
        <div className={styles.heroTriangle}></div>
        <div className={styles.heroLine1}></div>
        <div className={styles.heroLine2}></div>
      </div>
    </div>
  )
}

function ColorsSection() {
  return (
    <div className={styles.section}>
      <h2>Color Palette</h2>
      <p className={styles.intro}>
        Primary colors form the foundation of the Bauhaus aesthetic, complemented by black, white, and gray.
      </p>

      <div className={styles.colorGrid}>
        <div className={styles.colorCard}>
          <div className={styles.colorSwatch} style={{backgroundColor: 'var(--bauhaus-red)'}}></div>
          <h3>Bauhaus Red</h3>
          <code>#E1000F</code>
          <p>Primary action color</p>
        </div>

        <div className={styles.colorCard}>
          <div className={styles.colorSwatch} style={{backgroundColor: 'var(--bauhaus-blue)'}}></div>
          <h3>Bauhaus Blue</h3>
          <code>#0033A0</code>
          <p>Links and information</p>
        </div>

        <div className={styles.colorCard}>
          <div className={styles.colorSwatch} style={{backgroundColor: 'var(--bauhaus-yellow)'}}></div>
          <h3>Bauhaus Yellow</h3>
          <code>#FFD100</code>
          <p>Highlights and accents</p>
        </div>

        <div className={styles.colorCard}>
          <div className={styles.colorSwatch} style={{backgroundColor: 'var(--bauhaus-black)'}}></div>
          <h3>Black</h3>
          <code>#000000</code>
          <p>Text and structure</p>
        </div>

        <div className={styles.colorCard}>
          <div className={styles.colorSwatch} style={{backgroundColor: 'var(--bauhaus-white)', border: '2px solid #000'}}></div>
          <h3>White</h3>
          <code>#FFFFFF</code>
          <p>Background and space</p>
        </div>

        <div className={styles.colorCard}>
          <div className={styles.colorSwatch} style={{backgroundColor: 'var(--bauhaus-gray)'}}></div>
          <h3>Gray</h3>
          <code>#E8E8E8</code>
          <p>Secondary backgrounds</p>
        </div>
      </div>
    </div>
  )
}

function TypographySection() {
  return (
    <div className={styles.section}>
      <h2>Typography</h2>
      <p className={styles.intro}>
        Clean, sans-serif typefaces with emphasis on hierarchy and readability.
      </p>

      <div className={styles.typeScale}>
        <div className={styles.typeExample}>
          <h1 style={{fontSize: '4rem', margin: '1rem 0'}}>Heading 1</h1>
          <code>4rem / 64px - Bold, Uppercase</code>
        </div>

        <div className={styles.typeExample}>
          <h2 style={{fontSize: '3rem', margin: '1rem 0'}}>Heading 2</h2>
          <code>3rem / 48px - Bold, Uppercase</code>
        </div>

        <div className={styles.typeExample}>
          <h3 style={{fontSize: '2rem', margin: '1rem 0'}}>Heading 3</h3>
          <code>2rem / 32px - Bold, Uppercase</code>
        </div>

        <div className={styles.typeExample}>
          <h4 style={{fontSize: '1.5rem', margin: '1rem 0'}}>Heading 4</h4>
          <code>1.5rem / 24px - Bold, Uppercase</code>
        </div>

        <div className={styles.typeExample}>
          <p style={{fontSize: '1rem', margin: '1rem 0'}}>
            Body text: The quick brown fox jumps over the lazy dog.
            Designed for optimal readability and clear communication.
          </p>
          <code>1rem / 16px - Regular</code>
        </div>
      </div>
    </div>
  )
}

function ComponentsSection() {
  const [buttonState, setButtonState] = useState('Click me')

  return (
    <div className={styles.section}>
      <h2>Components</h2>

      <div className={styles.componentGroup}>
        <h3>Buttons</h3>
        <div className={styles.componentRow}>
          <button className={styles.btnPrimary} onClick={() => setButtonState('Clicked!')}>
            {buttonState}
          </button>
          <button className={styles.btnSecondary}>Secondary</button>
          <button className={styles.btnOutline}>Outline</button>
        </div>
      </div>

      <div className={styles.componentGroup}>
        <h3>Cards</h3>
        <div className={styles.cardGrid}>
          <div className={styles.card}>
            <div className={styles.cardHeader} style={{backgroundColor: 'var(--bauhaus-red)'}}>
              <div className={styles.cardCircle}></div>
            </div>
            <div className={styles.cardBody}>
              <h4>Card Title</h4>
              <p>This is a card component with geometric header decoration.</p>
              <button className={styles.btnPrimary}>Action</button>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader} style={{backgroundColor: 'var(--bauhaus-blue)'}}>
              <div className={styles.cardSquare}></div>
            </div>
            <div className={styles.cardBody}>
              <h4>Card Title</h4>
              <p>Clean layouts with strong visual hierarchy.</p>
              <button className={styles.btnPrimary}>Action</button>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader} style={{backgroundColor: 'var(--bauhaus-yellow)'}}>
              <div className={styles.cardTriangle}></div>
            </div>
            <div className={styles.cardBody}>
              <h4>Card Title</h4>
              <p>Geometric shapes create visual interest.</p>
              <button className={styles.btnPrimary}>Action</button>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.componentGroup}>
        <h3>Forms</h3>
        <div className={styles.formExample}>
          <input type="text" className={styles.input} placeholder="Enter text" />
          <input type="email" className={styles.input} placeholder="Email address" />
          <textarea className={styles.textarea} placeholder="Message" rows="4"></textarea>
          <button className={styles.btnPrimary}>Submit</button>
        </div>
      </div>

      <div className={styles.componentGroup}>
        <h3>Badges</h3>
        <div className={styles.componentRow}>
          <span className={styles.badgeRed}>New</span>
          <span className={styles.badgeBlue}>Info</span>
          <span className={styles.badgeYellow}>Warning</span>
          <span className={styles.badgeBlack}>Default</span>
        </div>
      </div>
    </div>
  )
}

function ShapesSection() {
  return (
    <div className={styles.section}>
      <h2>Geometric Shapes</h2>
      <p className={styles.intro}>
        The fundamental building blocks of Bauhaus design: circle, square, and triangle.
      </p>

      <div className={styles.shapesGrid}>
        <div className={styles.shapeExample}>
          <div className={styles.shapeCircleLarge}></div>
          <h3>Circle</h3>
          <p>Represents movement, harmony, and infinity</p>
        </div>

        <div className={styles.shapeExample}>
          <div className={styles.shapeSquareLarge}></div>
          <h3>Square</h3>
          <p>Symbolizes stability, structure, and balance</p>
        </div>

        <div className={styles.shapeExample}>
          <div className={styles.shapeTriangleLarge}></div>
          <h3>Triangle</h3>
          <p>Conveys direction, energy, and dynamism</p>
        </div>
      </div>

      <div className={styles.compositionExample}>
        <h3>Geometric Compositions</h3>
        <div className={styles.compositions}>
          <div className={styles.composition1}>
            <div className={styles.comp1Circle}></div>
            <div className={styles.comp1Square}></div>
            <div className={styles.comp1Line}></div>
          </div>

          <div className={styles.composition2}>
            <div className={styles.comp2Triangle}></div>
            <div className={styles.comp2Circle}></div>
            <div className={styles.comp2Square}></div>
          </div>

          <div className={styles.composition3}>
            <div className={styles.comp3Circle1}></div>
            <div className={styles.comp3Circle2}></div>
            <div className={styles.comp3Square}></div>
            <div className={styles.comp3Line}></div>
          </div>
        </div>
      </div>
    </div>
  )
}
