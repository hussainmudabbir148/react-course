import React from 'react'
import blogVistaLogo from '../assets/BlogVista.png'

function Logo({width = '100px'}) {
  return (
    <img
      src={blogVistaLogo}
      alt="BlogVista - Read, Learn, Be Inspired"
      title="BlogVista"
      style={{ width }}
      className="h-auto object-contain"
    />
  )
}

export default Logo