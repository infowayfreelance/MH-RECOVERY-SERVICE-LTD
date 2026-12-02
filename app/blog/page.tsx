import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { SITE_URL, OG_IMAGE } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'Breakdown & Recovery Guides for Sheffield | MH Recovery',
  description:
    'Plain guides for Sheffield drivers: breaking down on the M1 or Snake Pass, accidents, car parks, flat batteries on hills, lost keys and getting towed.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Breakdown & Recovery Guides for Sheffield | MH Recovery',
    description:
      'Plain guides for Sheffield drivers: breaking down on the M1 or Snake Pass, accidents, car parks, flat batteries on hills, lost keys and getting towed.',
    url: `${SITE_URL}/blog`,
    siteName: 'MH Recovery Service Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'MH Recovery Service Ltd – Guides' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Breakdown & Recovery Guides for Sheffield | MH Recovery',
    description:
      'Plain guides for Sheffield drivers: breaking down on the M1 or Snake Pass, accidents, car parks, flat batteries on hills, lost keys and getting towed.',
    images: [OG_IMAGE],
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
  ],
}

const posts = [
  {
  "href": "/blog/lost-car-keys-sheffield",
  "title": "Lost Your Car Keys in Sheffield? Your Next Steps",
  "description": "Lost car keys in Sheffield? Check your spare and cover. A locksmith or dealer makes new keys; MH Recovery Service Ltd helps with entry and recovery.",
  "image": "/blog/lost-car-keys-sheffield/lost-car-keys-sheffield-featured.webp",
  "imageAlt": "Driver realising the car keys are missing"
},
  {
  "href": "/blog/broken-down-on-the-snake-pass-a57",
  "title": "Broken Down on the Snake Pass (A57)? What to Do Between Sheffield and the Peaks",
  "description": "Broken down on the Snake Pass? Safe stopping, poor phone signal, winter road checks and what to tell recovery when arranging a move back to Sheffield.",
  "image": "/blog/broken-down-on-the-snake-pass-a57/broken-down-snake-pass-a57-featured.webp",
  "imageAlt": "Car with hazard lights on in a lay-by on the Snake Pass"
},
  {
  "href": "/blog/leaving-a-broken-down-car-on-the-road-sheffield",
  "title": "Can I Leave My Broken-Down Car on the Road in Sheffield? Your Questions Answered",
  "description": "Car died outside your house or on a Sheffield street? How long it can stay, parking, tax and insurance rules, when it can be removed and how to move it.",
  "image": "/blog/leaving-a-broken-down-car-on-the-road-sheffield/broken-down-car-on-the-road-sheffield-featured.webp",
  "imageAlt": "Broken-down car parked on a steep terraced street in Sheffield."
},
  {
  "href": "/blog/broken-down-on-the-m1-near-sheffield",
  "title": "Broken Down on the M1 Near Sheffield? What to Do, Step by Step",
  "description": "Broken down on the M1 around Sheffield? Where to stop, how to stay safe, what to do in a live lane, who to call and how recovery to a garage or home works.",
  "image": "/broken-down-on-the-m1-near-sheffield-featured.webp",
  "imageAlt": "Car stopped in a motorway emergency area with people waiting safely behind the barrier."
},
  {
  "href": "/blog/jump-start-car-on-a-hill-sheffield",
  "title": "Car Won't Start on a Steep Sheffield Street? Is It Safe to Jump Start on a Hill?",
  "description": "Flat battery on a steep Sheffield street? When a jump start on a hill is safe, why a push or bump start isn't, and when to call for help or recovery.",
  "image": "/blog-jump-start-car-on-a-hill-sheffield-featured.webp",
  "imageAlt": "Technician jump starting a car parked on a steep Sheffield street."
},
  {
    "href": "/blog/long-distance-car-recovery-cost-sheffield",
    "title": "How Is Long-Distance Car Recovery Priced? Questions to Ask Before You Book From Sheffield",
    "description": "What affects the cost of long-distance car recovery from Sheffield, what to tell the operator for an accurate quote, and the questions to ask before you book.",
    "image": "/blog-long-distance-recovery-cost-sheffield-featured.webp",
    "imageAlt": "Flatbed recovery truck carrying a car on a motorway near Sheffield at dusk"
},
  {
    "href": "/blog/how-to-get-car-towed-to-garage-sheffield",
    "title": "How to Get Your Car Towed to a Garage in Sheffield: A Step-by-Step Guide",
    "description": "Need your car towed to a garage in Sheffield? What to sort with the garage first, what to tell the recovery driver, MOT rules, and how the tow usually works.",
    "image": "/blog-car-towed-to-garage-sheffield-featured.webp",
    "imageAlt": "Car loaded on a flatbed recovery truck outside a garage workshop in Sheffield"
},
  {
    "href": "/blog/accident-recovery-sheffield",
    "title": "Been in a Car Accident in Sheffield? What to Do Next, and How Recovery Usually Works",
    "description": "What to do after a car accident in Sheffield: safety first, which details to exchange, when to call the police, and how vehicle recovery usually works.",
    "image": "/blog-accident-recovery-sheffield-featured.webp",
    "imageAlt": "Hatchback with mild front bumper damage parked safely beside a Sheffield street"
},
  {
    "href": "/blog/car-park-recovery-sheffield",
    "title": "Broken Down in a Sheffield Car Park? How Recovery Works in Multi-Storeys and Tight Spaces",
    "description": "What happens if your car breaks down in a Sheffield car park or multi-storey: how to stay safe, what to tell the operator, and how recovery usually works in tight spaces.",
    "image": "/blog-car-park-recovery-sheffield-featured.webp",
    "imageAlt": "Hatchback parked in a tight bay inside a multi-storey car park"
},
  {
    href: '/blog/car-recovery-without-keys',
    title: 'Can a Car Be Recovered Without Keys?',
    description:
      'Find out how a car can be recovered without keys, what can make collection harder and what details to share with a recovery company.',
    image: '/blog-recovery-without-keys-calling.webp',
    imageAlt: 'Person calling MH Recovery Service Ltd while holding a business card next to a car',
  },
]

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://mhrecoveryserviceltd.co.uk/blog#page",
  "url": "https://mhrecoveryserviceltd.co.uk/blog",
  "name": "Breakdown & Recovery Guides for Sheffield",
  "description": "Plain guides for Sheffield drivers: breaking down on the M1 or Snake Pass, accidents, car parks, flat batteries on hills, lost keys and getting towed.",
  "inLanguage": "en-GB",
  "publisher": {
    "@type": "Organization",
    "name": "MH Recovery Service Ltd",
    "url": "https://mhrecoveryserviceltd.co.uk"
  },
  "mainEntity": {
    "@type": "ItemList",
    "itemListOrder": "https://schema.org/ItemListOrderDescending",
    "itemListElement": posts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}${post.href}`,
      name: post.title,
    }))
  }
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://mhrecoveryserviceltd.co.uk/blog#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "I've broken down on the M1 near Sheffield. Which guide should I read?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Read broken down on the M1 near Sheffield for where to stop, how to stay safe and how recovery works. If you're in a live lane and can't get out safely, keep your seat belt on and call 999 first."
      }
    },
    {
      "@type": "Question",
      "name": "Can I leave my broken-down car outside my house?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on where it is parked and whether it is taxed and insured. Our guide can I leave my broken-down car on the road in Sheffield? explains the rules and how to get it moved."
      }
    },
    {
      "@type": "Question",
      "name": "I've lost my car keys. Can MH Recovery Service Ltd make new ones?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. A locksmith or main dealer makes new keys. We can help with recovery, for example taking the car to the dealer. See lost your car keys in Sheffield? and can a car be recovered without keys?."
      }
    },
    {
      "@type": "Question",
      "name": "How much does car recovery cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on the vehicle, where it is, where it's going and the distance. Our guide on how long-distance car recovery is priced lists what affects the price and the questions to ask. Call 07799 180009 and we will send you a quote via WhatsApp."
      }
    },
    {
      "@type": "Question",
      "name": "My car won't start on a steep street. Is it safe to jump start it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sometimes. Read is it safe to jump start on a hill? before you try, and see our jump starts service if you need help."
      }
    },
    {
      "@type": "Question",
      "name": "Can I get advice about my own situation?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The guides are general information and can't cover every situation. Call 07799 180009: we're available 24/7, including bank holidays, or use the contact page."
      }
    }
  ]
}

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      <main>

        {/* Header */}
        <section className="pt-24 md:pt-28 pb-10 md:pb-14 px-4 md:px-6 bg-surface border-b border-outline/10">
          <div className="max-w-7xl mx-auto">
            <p className="text-primary text-xs font-bold uppercase tracking-widest mb-3">MH Recovery Service Ltd</p>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tighter leading-tight text-on-surface mb-4">
              Breakdown &amp; Recovery Guides for Sheffield
            </h1>
            <p className="text-on-surface-variant text-base font-sans max-w-xl leading-relaxed">
              Practical guides for drivers in Sheffield and South Yorkshire: what to do when you break down, how recovery works and how to arrange help.
            </p>
            <p className="text-on-surface-variant text-base font-sans max-w-xl leading-relaxed"><strong>Broken down right now?</strong> If you&apos;re on a motorway or fast road, get yourself somewhere safe first; if you can&apos;t get out of the car safely, keep your seat belt on and call 999 (<a href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" target="_blank" rel="noopener" className="text-primary underline">The Highway Code</a>). Then call us on 07799 180009.</p>
          </div>
        </section>

        <section className="py-10 md:py-16 px-4 md:px-6 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-3 text-on-surface">Start Here: Find the Guide for Your Situation</h2>
            <ul className="text-on-surface-variant text-base font-sans leading-relaxed">
              <li><strong>Stopped on the M1:</strong> <Link href="/blog/broken-down-on-the-m1-near-sheffield" className="text-primary underline">broken down on the M1 near Sheffield</Link>.</li>
              <li><strong>On the Snake Pass (A57):</strong> <Link href="/blog/broken-down-on-the-snake-pass-a57" className="text-primary underline">what to do between Sheffield and the Peaks</Link>.</li>
              <li><strong>In a car park or multi-storey:</strong> <Link href="/blog/car-park-recovery-sheffield" className="text-primary underline">how recovery works in tight spaces</Link>.</li>
              <li><strong>Won&apos;t start on a steep street:</strong> <Link href="/blog/jump-start-car-on-a-hill-sheffield" className="text-primary underline">is it safe to jump start on a hill?</Link> · our <Link href="/services/jump-starts-sheffield" className="text-primary underline">jump starts</Link> service.</li>
              <li><strong>After an accident:</strong> <Link href="/blog/accident-recovery-sheffield" className="text-primary underline">what to do next, and how recovery usually works</Link> · our <Link href="/services/accident-recovery-sheffield" className="text-primary underline">accident recovery</Link> service.</li>
              <li><strong>Lost or locked-in keys:</strong> <Link href="/blog/lost-car-keys-sheffield" className="text-primary underline">your next steps</Link> and <Link href="/blog/car-recovery-without-keys" className="text-primary underline">can a car be recovered without keys?</Link> · our <Link href="/services/lost-car-keys-help-sheffield" className="text-primary underline">lost car keys help</Link>.</li>
              <li><strong>Car stuck outside your house:</strong> <Link href="/blog/leaving-a-broken-down-car-on-the-road-sheffield" className="text-primary underline">can I leave my broken-down car on the road?</Link>.</li>
              <li><strong>Planning a tow or a longer move:</strong> <Link href="/blog/how-to-get-car-towed-to-garage-sheffield" className="text-primary underline">getting your car towed to a garage</Link> and <Link href="/blog/long-distance-car-recovery-cost-sheffield" className="text-primary underline">how long-distance recovery is priced</Link> · our <Link href="/services/car-towing-sheffield" className="text-primary underline">vehicle towing</Link> and <Link href="/services/long-distance-recovery-sheffield" className="text-primary underline">long distance recovery</Link> services.</li>
            </ul>
          </div>
        </section>

        {/* Post grid */}
        <section className="py-10 md:py-16 px-4 md:px-6 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map(({ href, title, description, image, imageAlt }) => (
                <Link
                  key={href}
                  href={href}
                  className="group bg-surface-container-high border border-outline/20 rounded-xl overflow-hidden hover:border-primary transition-colors flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5 flex flex-col gap-3 flex-1">
                    <h2 className="text-base font-bold text-on-surface leading-snug group-hover:text-primary transition-colors">
                      {title}
                    </h2>
                    <p className="text-on-surface-variant text-sm font-sans leading-relaxed flex-1">
                      {description}
                    </p>
                    <span className="text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-1 mt-1">
                      Read guide
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">arrow_forward</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 md:py-16 px-4 md:px-6 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-3 text-on-surface">About These Guides</h2>
            <p className="text-on-surface-variant text-base font-sans max-w-xl leading-relaxed">These guides are written for drivers in Sheffield and South Yorkshire and explain what to do first, what to tell a recovery operator and how recovery usually works. They are general information and can&apos;t cover every situation. Where official rules apply, such as the <a href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" target="_blank" rel="noopener" className="text-primary underline">Highway Code&apos;s breakdown rules</a>, we link to them. Not sure which service you need? See <Link href="/services" className="text-primary underline">our services</Link>, or <Link href="/contact" className="text-primary underline">contact us</Link>.</p>
          </div>
        </section>

        <section id="faq" className="bg-surface py-16 md:py-24 px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 md:mb-14">
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-on-surface">Common <span className="text-primary">Questions</span></h2>
            </div>
            <div className="space-y-0 divide-y divide-outline">
              <details className="group py-5">
                <summary className="flex justify-between items-start gap-4 cursor-pointer list-none font-bold text-base md:text-lg text-on-surface tracking-tight">
                  <h3 className="flex-1">I&apos;ve broken down on the M1 near Sheffield. Which guide should I read?</h3>
                  <span className="material-symbols-outlined text-primary shrink-0 transition-transform group-open:rotate-180 mt-0.5" aria-hidden="true">expand_more</span>
                </summary>
                <p className="mt-3 text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">Read <Link href="/blog/broken-down-on-the-m1-near-sheffield" className="text-primary underline">broken down on the M1 near Sheffield</Link> for where to stop, how to stay safe and how recovery works. If you&apos;re in a live lane and can&apos;t get out safely, keep your seat belt on and call 999 first.</p>
              </details>
              <details className="group py-5">
                <summary className="flex justify-between items-start gap-4 cursor-pointer list-none font-bold text-base md:text-lg text-on-surface tracking-tight">
                  <h3 className="flex-1">Can I leave my broken-down car outside my house?</h3>
                  <span className="material-symbols-outlined text-primary shrink-0 transition-transform group-open:rotate-180 mt-0.5" aria-hidden="true">expand_more</span>
                </summary>
                <p className="mt-3 text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">It depends on where it is parked and whether it is taxed and insured. Our guide <Link href="/blog/leaving-a-broken-down-car-on-the-road-sheffield" className="text-primary underline">can I leave my broken-down car on the road in Sheffield?</Link> explains the rules and how to get it moved.</p>
              </details>
              <details className="group py-5">
                <summary className="flex justify-between items-start gap-4 cursor-pointer list-none font-bold text-base md:text-lg text-on-surface tracking-tight">
                  <h3 className="flex-1">I&apos;ve lost my car keys. Can MH Recovery Service Ltd make new ones?</h3>
                  <span className="material-symbols-outlined text-primary shrink-0 transition-transform group-open:rotate-180 mt-0.5" aria-hidden="true">expand_more</span>
                </summary>
                <p className="mt-3 text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">No. A locksmith or main dealer makes new keys. We can help with recovery, for example taking the car to the dealer. See <Link href="/blog/lost-car-keys-sheffield" className="text-primary underline">lost your car keys in Sheffield?</Link> and <Link href="/blog/car-recovery-without-keys" className="text-primary underline">can a car be recovered without keys?</Link>.</p>
              </details>
              <details className="group py-5">
                <summary className="flex justify-between items-start gap-4 cursor-pointer list-none font-bold text-base md:text-lg text-on-surface tracking-tight">
                  <h3 className="flex-1">How much does car recovery cost?</h3>
                  <span className="material-symbols-outlined text-primary shrink-0 transition-transform group-open:rotate-180 mt-0.5" aria-hidden="true">expand_more</span>
                </summary>
                <p className="mt-3 text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">It depends on the vehicle, where it is, where it&apos;s going and the distance. Our guide on <Link href="/blog/long-distance-car-recovery-cost-sheffield" className="text-primary underline">how long-distance car recovery is priced</Link> lists what affects the price and the questions to ask. Call 07799 180009 and we will send you a quote via WhatsApp.</p>
              </details>
              <details className="group py-5">
                <summary className="flex justify-between items-start gap-4 cursor-pointer list-none font-bold text-base md:text-lg text-on-surface tracking-tight">
                  <h3 className="flex-1">My car won&apos;t start on a steep street. Is it safe to jump start it?</h3>
                  <span className="material-symbols-outlined text-primary shrink-0 transition-transform group-open:rotate-180 mt-0.5" aria-hidden="true">expand_more</span>
                </summary>
                <p className="mt-3 text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">Sometimes. Read <Link href="/blog/jump-start-car-on-a-hill-sheffield" className="text-primary underline">is it safe to jump start on a hill?</Link> before you try, and see our <Link href="/services/jump-starts-sheffield" className="text-primary underline">jump starts</Link> service if you need help.</p>
              </details>
              <details className="group py-5">
                <summary className="flex justify-between items-start gap-4 cursor-pointer list-none font-bold text-base md:text-lg text-on-surface tracking-tight">
                  <h3 className="flex-1">Can I get advice about my own situation?</h3>
                  <span className="material-symbols-outlined text-primary shrink-0 transition-transform group-open:rotate-180 mt-0.5" aria-hidden="true">expand_more</span>
                </summary>
                <p className="mt-3 text-on-surface-variant font-sans text-sm md:text-base leading-relaxed">Yes. The guides are general information and can&apos;t cover every situation. Call 07799 180009: we&apos;re available 24/7, including bank holidays, or use the <Link href="/contact" className="text-primary underline">contact page</Link>.</p>
              </details>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-10 md:py-14 bg-primary px-4 md:px-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none select-none" aria-hidden="true">
            <span className="material-symbols-outlined text-on-primary" style={{ fontSize: '400px', position: 'absolute', right: '-60px', top: '-80px' }}>directions_car</span>
          </div>
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-3 text-on-primary">
              Need Recovery Help in Sheffield?
            </h2>
            <p className="text-on-primary/80 text-base font-sans mb-8 leading-relaxed">
              Tell us where your car is and where it needs to go. We will check availability and help you plan the next step.
              Available 24/7, including bank holidays. Call 07799 180009.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+447799180009"
                className="flex items-center justify-center gap-2 bg-on-primary text-primary py-4 px-6 font-extrabold text-base tracking-tight active:scale-95 transition-transform rounded min-h-[52px] hover:opacity-90"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0" aria-hidden="true">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                </svg>
                Call Now
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 border-2 border-on-primary text-on-primary py-4 px-6 font-extrabold text-base tracking-tight active:scale-95 transition-all rounded min-h-[52px] hover:bg-on-primary hover:text-primary"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}




