

function Logo({ small = false }: { small?: boolean }) {
  return (
    <a href="#home" className={`logo ${small ? 'logo-sm' : ''}`} aria-label="Pine Brew">
      <span>PINE</span>
      <span>BREW</span>
    </a>
  )
}

export default Logo;