'use client'

import dynamic from 'next/dynamic'

const Scene = dynamic(() => import('./Scene'), {
  ssr: false,
  loading: () => null,
})

export function SceneWrapper() {
  return (
    <div className="absolute inset-0">
      <Scene className="w-full h-full" />
    </div>
  )
}
