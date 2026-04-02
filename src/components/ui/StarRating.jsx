import { MdStar, MdStarHalf, MdStarOutline } from 'react-icons/md'

export default function StarRating({ rating, max = 5, size = 16 }) {
  return (
    <div style={{ display: 'flex', gap: 2, color: '#ff9f0a' }}>
      {Array.from({ length: max }).map((_, i) => {
        if (i + 1 <= rating) return <MdStar key={i} size={size} />
        if (i + 0.5 <= rating) return <MdStarHalf key={i} size={size} />
        return <MdStarOutline key={i} size={size} />
      })}
    </div>
  )
}
