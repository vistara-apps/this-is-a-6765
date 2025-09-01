export default function AuthenticityBadge({ score, variant = 'medium' }) {
  const getVariant = () => {
    if (score >= 90) return 'high'
    if (score >= 70) return 'medium'
    return 'low'
  }

  const variant_type = getVariant()
  
  const colors = {
    high: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    low: 'bg-red-100 text-red-800 border-red-200'
  }

  const labels = {
    high: 'Excellent',
    medium: 'Good',
    low: 'Caution'
  }

  return (
    <div className="text-center">
      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${colors[variant_type]}`}>
        {score}% {labels[variant_type]}
      </div>
      <div className="text-xs text-text-secondary mt-1">Authenticity</div>
    </div>
  )
}