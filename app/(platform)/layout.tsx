import Navbar from '@/components/global/nav-bar'
import React from 'react'

const PlatformLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Navbar />
      {children}
    </div>
  )
}

export default PlatformLayout
