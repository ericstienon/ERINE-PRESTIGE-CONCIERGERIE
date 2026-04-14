export default function ErinePrestigeSite() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800">
      <section className="relative bg-[url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600')] bg-cover bg-center brightness-110 contrast-110">
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 py-28 text-white drop-shadow-[0_12px_50px_rgba(0,0,0,0.9)]">
          <p className="uppercase tracking-[0.4em] text-sm mb-4 text-[#d4af37]">ERINE PRESTIGE CONCIERGERIE</p>
          <h1 className="text-5xl md:text-7xl font-light leading-tight max-w-4xl text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]">
            L’excellence au service de votre bien
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-2xl text-white/90 drop-shadow-[0_6px_20px_rgba(0,0,0,0.85)] leading-8">
            Confiez votre logement à une conciergerie haut de gamme dans les Ardennes et le Grand Est. Gestion complète ou services à la carte : vous choisissez la solution qui vous ressemble.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#gestion-complete"
              className="rounded-2xl bg-white/95 backdrop-blur-md text-black px-8 py-4 font-medium shadow-2xl hover:scale-105 hover:shadow-white/30 transition"
            >
              Découvrir la gestion complète
            </a>
            <a
              href="#service-carte"
              className="rounded-2xl border border-white/60 px-8 py-4 font-medium backdrop-blur-sm hover:bg-white/20 transition"
            >
              Voir les services à la carte
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">
        {[
          ["+6 ans d’expérience", "Une expertise reconnue dans la gestion de locations saisonnières."],
          ["Rentabilité optimisée", "Valorisez votre bien et maximisez vos revenus sans effort."],
          ["Service premium", "Discrétion, réactivité et exigence à chaque étape."],
        ].map(([title, text]) => (
          <div key={title} className="bg-white rounded-3xl p-8 shadow-lg border border-neutral-100">
            <h3 className="text-2xl font-semibold mb-4">{title}</h3>
            <p className="text-neutral-600 leading-7">{text}</p>
          </div>
        ))}
      </section>

      <section id="gestion-complete" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-neutral-500 mb-4">Gestion complète</p>
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Confiez-nous tout, profitez pleinement de vos revenus
            </h2>
            <p className="text-lg text-neutral-600 leading-8 mb-8">
              Avec ERINE PRESTIGE CONCIERGERIE, nous prenons en charge l’intégralité de la gestion de votre logement afin de vous offrir une tranquillité absolue.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 text-neutral-700">
              {[
                "Création et optimisation de l’annonce",
                "Gestion des réservations",
                "Communication voyageurs 7j/7",
                "Accueil personnalisé",
                "Ménage professionnel",
                "Linge de qualité hôtelière",
                "Suivi du logement",
                "Optimisation de vos revenus",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 bg-neutral-50 rounded-2xl p-4">
                  <div className="w-2 h-2 rounded-full bg-black mt-3" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-neutral-100 rounded-[2rem] p-10 shadow-2xl">
            <h3 className="text-3xl font-semibold mb-6">Pourquoi choisir la gestion complète ?</h3>
            <div className="space-y-6 text-neutral-600 leading-7">
              <p>Vous restez propriétaire de votre annonce et conservez une visibilité totale sur les échanges avec les voyageurs.</p>
              <p>Nous nous occupons de chaque détail afin que votre bien soit toujours prêt à accueillir vos visiteurs dans les meilleures conditions.</p>
              <p className="font-medium text-neutral-800">Vous gagnez du temps, de la sérénité et une meilleure rentabilité.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="service-carte" className="py-24 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <p className="uppercase tracking-[0.3em] text-sm text-neutral-400 mb-4">ERINE PRESTIGE</p>
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Des services à la carte, selon vos besoins
            </h2>
            <p className="text-lg text-neutral-300 leading-8">
              Vous souhaitez garder la main sur votre location tout en bénéficiant d’un accompagnement haut de gamme ? Sélectionnez uniquement les prestations qui vous intéressent.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {[
              ["Ménage & remise en état", "Un logement impeccable après chaque séjour."],
              ["Gestion du linge", "Linge propre, fourni et renouvelé selon vos besoins."],
              ["Accueil voyageurs", "Remise des clés et accompagnement personnalisé."],
              ["Optimisation d’annonce", "Photos, textes et conseils pour booster vos réservations."],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-3xl bg-white/10 border border-white/10 p-8 backdrop-blur-sm hover:bg-white/15 transition">
                <h3 className="text-2xl font-semibold mb-4">{title}</h3>
                <p className="text-neutral-300 leading-7">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Parlons de votre projet
          </h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-8 mb-10">
            Que vous souhaitiez une gestion complète ou quelques prestations ponctuelles, nous vous proposons une solution sur-mesure adaptée à votre logement.
          </p>
          <div className="inline-flex flex-col sm:flex-row gap-4 items-center justify-center">
            <a
              href="tel:0650870095"
              className="rounded-2xl bg-black text-white px-8 py-4 text-lg font-medium hover:opacity-90 transition"
            >
              06 50 87 00 95
            </a>
            <span className="text-neutral-500">Intervention dans les Ardennes et le Grand Est</span>
          </div>
        </div>
      </section>
    </div>
  )
}
