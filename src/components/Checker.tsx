

function Checker({ className = '' }: { className?: string }) {
  return <div className={`checker ${className}`} aria-hidden="true" />
}

export default Checker;