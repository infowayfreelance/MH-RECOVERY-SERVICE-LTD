import data from '@/lib/googleReviews.json'

// Google reviews copied word for word. Count, rating and reviews all come from lib/googleReviews.json.
export default function GoogleReviews() {
  if (data.reviews.length === 0) return null
  return (
    <section className="bg-surface py-12 md:py-20 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black uppercase mb-3 tracking-tight text-center text-balance text-on-surface">
          Google <span className="text-primary">Reviews</span>
        </h2>
        <p className="text-center text-on-surface-variant mb-8 md:mb-12">
          {data.rating} out of 5 on Google ({data.count} reviews)
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {data.reviews.map((review) => (
            <li key={review.id} className="bg-surface-container-high border border-outline/20 rounded-xl p-4 md:p-6 min-w-0">
              <div className="flex items-center gap-3 mb-3">
                {review.avatar && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={review.avatar.src} alt="" width={40} height={40} loading="lazy" decoding="async" className="w-10 h-10 rounded-full object-cover shrink-0" />
                )}
                <div className="min-w-0">
                  <p className="font-bold text-sm text-on-surface break-words">{review.name}</p>
                  {review.details && <p className="text-xs text-on-surface-variant">{review.details}</p>}
                </div>
              </div>
              <p className="text-yellow-400 text-sm mb-2" role="img" aria-label={`${review.rating} out of 5 stars`}>
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </p>
              <p className="text-on-surface-variant text-sm leading-relaxed whitespace-pre-line break-words">{review.text}</p>
              {review.photos.map((photo) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={photo.src} src={photo.src} alt={`Photo from ${review.name}'s Google review`} width={photo.width} height={photo.height} loading="lazy" decoding="async" className="mt-3 w-full h-48 object-cover rounded-lg" />
              ))}
              <a href={review.link} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sm text-primary font-semibold underline">
                View this review on Google
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
