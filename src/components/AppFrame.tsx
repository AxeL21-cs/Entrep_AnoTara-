import type { PropsWithChildren } from 'react'

export function AppFrame({ children }: PropsWithChildren) {
  return (
    <main className="desktop-stage">
      <div className="stage-text" aria-hidden="true">
        <p>UST campus food guide</p>
        <span>Ano Tara?</span>
      </div>
      <div className="phone-hardware">
        <div className="phone-button phone-button-left" />
        <div className="phone-button phone-button-right" />
        <div className="phone-screen">
          <div className="phone-notch" />
          {children}
        </div>
      </div>
    </main>
  )
}
