import { useState, useEffect } from 'react'

export interface PlatformInfo {
  isMobile: boolean
  isDesktop: boolean
  width: number
}

export function usePlatform(): PlatformInfo {
  const [platform, setPlatform] = useState<PlatformInfo>({
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
    isDesktop: typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
  })

  useEffect(() => {
    function handleResize() {
      const w = window.innerWidth
      setPlatform({
        isMobile: w < 768,
        isDesktop: w >= 768,
        width: w,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return platform
}
