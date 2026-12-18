const IMAGES = [
  '/images/IMG_7375.jpg',
  '/images/IMG_7682.jpg',
  '/images/IMG_8037.jpg',
  '/images/IMG_8059.jpg',
  '/images/IMG_8399.jpg',
  '/images/IMG_8269.jpg',
  '/images/IMG_8276.jpg',
  '/images/WhatsApp Image 2026-12-18 at 23.11.23.jpeg',
  '/images/WhatsApp Image 2026-12-18 at 23.12.00.jpeg',
];

const PARAGRAPHS = [
  `Many programs and funds support the celebration of cultural heritage: traditions, clothing, folklore, legends and many other unique aspects.`,
  `One of these programs, Erasmus+, funded by the European Union, recently supported an international exchange of young people aged 18-30 from Turkiye, Lithuania, Spain, and Serbia, including participants with ethnic roots from Pakistan, Kazakhstan, Portugal, France, and Tunisia.`,
  `The exchange was organised in Side, a small, cosy city in southern Turkiye. The goal of this youth exchange was for youth to learn and brainstorm on the challenges faced by rural and urban youth, focusing on traditions as a bridging tool.`,
  `The programme uses non-formal education methods, where a designated facilitator guides participants into self-managed discussions, performances, games, presentations and even debates. The non-formal approach to education allows participants to take on leading roles, speak up in safe environments, share their true thoughts and present their talents without fear of judgement.`,
  `For instance, participants in mixed groups brainstormed on rural and urban youth's lives in different countries, acted out modern youth problems through theatre performances, and presented their traditional dances and songs. Through such activities, young people improve their teamwork, public speaking, leadership, listening skills as well as tolerance and respect for others.`,
  `This project lasted seven days and had an impact on the lives of 36 people from many different backgrounds. The young people shared rooms (separated by gender), had meals together, and explored the surroundings in their free time. In this way, exchange helped broaden youth's horizons through both the planned programme and informal activities outside the schedule.`,
  `Erasmus+ is a great opportunity that covers many countries. However, some countries far from Europe cannot benefit from such initiatives. Nevertheless, we believe that similar programs and funds implemented in other regions, connecting more distant parts of the world, can be a great opportunity to support young people lacking spaces where they can learn through experiences, rather than lectures.`,
];

export default function LivingHeritage() {
  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="bg-heritage-500 py-20 px-4 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            Youth Exchange
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-4">
            Living Heritage Beyond Borders
          </h1>
          <p className="text-heritage-100 text-lg">
            An Erasmus+ Youth Exchange — Rural Outreach of Traditional Sounds
          </p>
        </div>
      </section>

      {/* Article */}
      <section className="max-w-3xl mx-auto px-4 py-16 space-y-6">
        {PARAGRAPHS.map((p, i) => (
          <p key={i} className="text-stone-600 dark:text-stone-400 leading-relaxed text-base">
            {p}
          </p>
        ))}
      </section>

      {/* Photo Gallery */}
      {IMAGES.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 pb-20">
          <h2 className="font-serif text-2xl font-bold text-stone-800 dark:text-stone-100 mb-8 text-center">
            Snapshots from the Exchange
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {IMAGES.map((src, i) => (
              <div key={i} className="overflow-hidden rounded-xl aspect-square">
                <img
                  src={src}
                  alt={`Exchange snapshot ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="text-center py-8 text-sm text-stone-400 dark:text-stone-500 border-t border-stone-200 dark:border-stone-700">
        © {new Date().getFullYear()} Karachi Living Heritage Platform. Built with ❤️ for preservation.
      </footer>
    </div>
  );
}
