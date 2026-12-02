
const services = [
  {
    number: "01",
    title: "Desenvolvimento de soluções",
    description:
      "Sites, plataformas e sistemas personalizados para conectar tecnologia às necessidades do seu negócio.",
  },
  {
    number: "02",
    title: "Business Intelligence",
    description:
      "Transformamos dados em informações estratégicas para decisões mais inteligentes e eficientes.",
  },
  {
    number: "03",
    title: "Automação de processos",
    description:
      "Simplificamos atividades operacionais por meio de tecnologia, integração e automação.",
  },
  {
    number: "04",
    title: "Consultoria empresarial",
    description:
      "Identificamos oportunidades e desenvolvemos soluções para melhorar processos e resultados.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F4F7FB] text-[#101E38]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
        <a href="#" className="text-2xl font-bold tracking-[0.18em]">
          NORTEA<span className="text-[#789BC9]">.</span>
        </a>

        <nav className="hidden items-center gap-9 text-sm font-medium md:flex">
          <a href="#inicio" className="hover:text-[#789BC9]">Início</a>
          <a href="#solucoes" className="hover:text-[#789BC9]">Soluções</a>
          <a href="#sobre" className="hover:text-[#789BC9]">Sobre nós</a>
          <a href="#contato" className="hover:text-[#789BC9]">Contato</a>
        </nav>

        <a
          href="#contato"
          className="rounded-full bg-[#101E38] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#233D63]"
        >
          Fale conosco
        </a>
      </header>

      <section
        id="inicio"
        className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-20 lg:grid-cols-2 lg:px-12 lg:pb-36 lg:pt-28"
      >
        <div>
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D8E3F0] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#55769F]">
            Tecnologia · Estratégia · Inovação
          </span>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            O futuro do seu negócio começa com{" "}
            <span className="text-[#789BC9]">novas possibilidades.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-[#64748B]">
            Unimos tecnologia, inteligência e estratégia para desenvolver
            soluções que simplificam processos e impulsionam negócios.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#solucoes"
              className="rounded-full bg-[#101E38] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#233D63]"
            >
              Conheça nossas soluções →
            </a>
            <a
              href="#sobre"
              className="rounded-full border border-[#CBD7E5] bg-white px-7 py-4 text-sm font-semibold transition hover:border-[#789BC9]"
            >
              Conheça a NORTEA
            </a>
          </div>
        </div>

        <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[2rem] bg-[#101E38] p-8 sm:min-h-[460px]">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#345782] opacity-50 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#789BC9] opacity-30 blur-3xl" />

          <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-white/10 p-7 backdrop-blur-sm">
            <div className="mb-10 flex items-center justify-between">
              <span className="text-sm font-semibold tracking-[0.2em] text-white">
                NORTEA
              </span>
              <span className="h-2 w-2 rounded-full bg-[#A9C4E8]" />
            </div>

            <p className="text-xs uppercase tracking-[0.2em] text-[#A9C4E8]">
              Uma nova perspectiva
            </p>

            <h2 className="mt-4 text-4xl font-medium leading-tight text-white">
              Tecnologia que transforma. Estratégia que direciona.
            </h2>

            <div className="mt-10 h-px bg-white/20" />

            <div className="mt-5 flex justify-between text-xs text-[#C7D6E9]">
              <span>INOVAÇÃO</span>
              <span>INTELIGÊNCIA</span>
              <span>RESULTADOS</span>
            </div>
          </div>
        </div>
      </section>

      <section id="solucoes" className="bg-white px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#789BC9]">
              O que fazemos
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Soluções pensadas para evoluir negócios.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#64748B]">
              Da estratégia à execução, conectamos conhecimento empresarial
              e tecnologia para enfrentar desafios reais.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.number}
                className="rounded-2xl border border-[#E5EBF2] bg-[#F8FAFD] p-7 transition hover:-translate-y-1 hover:border-[#A9C4E8] hover:shadow-lg"
              >
                <span className="text-sm font-semibold text-[#789BC9]">
                  {service.number}
                </span>
                <h3 className="mt-10 text-xl font-semibold">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#64748B]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="px-6 py-24 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#789BC9]">
              Sobre a NORTEA
            </span>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Mais do que tecnologia. Uma nova forma de pensar negócios.
            </h2>
          </div>
          <p className="text-lg leading-8 text-[#64748B]">
            A NORTEA nasce com o propósito de aproximar tecnologia e gestão.
            Acreditamos que cada desafio empresarial pode se transformar em
            uma oportunidade de inovação, eficiência e crescimento.
          </p>
        </div>
      </section>

      <section id="contato" className="bg-[#101E38] px-6 py-24 text-white lg:px-12">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A9C4E8]">
            Vamos conversar?
          </span>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Seu próximo projeto começa com uma boa ideia.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-[#C7D6E9]">
            Estamos construindo novas possibilidades por meio da tecnologia
            e da inteligência empresarial.
          </p>
          <a
            href="mailto:contato@nortea.com.br"
            className="mt-9 inline-flex rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#101E38] transition hover:bg-[#E7EFF8]"
          >
            Entre em contato →
          </a>
        </div>
      </section>

      <footer className="bg-[#0B172B] px-6 py-8 text-center text-sm text-[#A9B8CC]">
        © {new Date().getFullYear()} NORTEA. Todos os direitos reservados.
      </footer>
    </main>
  );
}
