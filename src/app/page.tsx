
import Link from "next/link";
import {
  ArrowRight,
  ShoppingBag,
  GraduationCap,
  BookOpen,
  Mic,
  Shield,
  Heart,
  Sparkles,
  Menu,
  Camera,
  PlayCircle,
} from "lucide-react";

const produtos = [
  {
    titulo: "Método Blindadas 3D",
    categoria: "MENTORIA",
    descricao:
      "Uma jornada de fortalecimento, identidade e liderança para mulheres empresárias.",
    cor: "#123e35",
    rota: "/cursos/blindadas-3d",
    icone: Shield,
  },
  {
    titulo: "Vozes do Poder",
    categoria: "IMERSÃO",
    descricao:
      "Resgate sua identidade, reconheça seu propósito e fortaleça sua voz.",
    cor: "#0c2033",
    rota: "/cursos/vozes-do-poder",
    icone: Sparkles,
  },
  {
    titulo: "Além da Performance",
    categoria: "LIVRO DIGITAL",
    descricao:
      "Uma reflexão sobre liderança, desenvolvimento pessoal e propósito.",
    cor: "#542c3b",
    rota: "/produtos/alem-da-performance",
    icone: BookOpen,
  },
];

export default function Home() {
  return (
    <main>

      {/* Barra superior */}

      <div className="bg-[#081725] py-3 text-center text-[10px] tracking-[3px] text-[#c6a46b]">
        FÉ • IDENTIDADE • LIDERANÇA • PROPÓSITO
      </div>

      {/* Menu principal */}

      <header className="sticky top-0 z-50 border-b border-[#c6a46b25] bg-[#0c2033] text-white">
        <div className="container-site flex min-h-[88px] items-center justify-between gap-6">

          <Link href="/" className="flex items-center gap-4">
            <span className="font-serif text-5xl text-[#c6a46b]">
              IA
            </span>

            <div>
              <div className="font-serif text-xl tracking-wider">
                ISABEL ALMEIDA
              </div>
              <div className="mt-1 text-[9px] tracking-[3px] text-[#c6a46b]">
                LIDERANÇA COM PROPÓSITO
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-xs xl:flex">
            <Link href="/">Início</Link>
            <a href="#sobre">Sobre</a>
            <a href="#metodo">Método 3D</a>
            <Link href="/cursos">Mentorias</Link>
            <Link href="/produtos">Produtos</Link>
            <Link href="/palestras">Palestras</Link>
            <Link href="/recomendacoes">Recomendações</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/carrinho" aria-label="Carrinho">
              <ShoppingBag size={21} color="#c6a46b" />
            </Link>

            <Link
              href="/academia"
              className="gold-button hidden md:inline-flex"
            >
              Área da aluna
            </Link>

            <a href="#menu-rapido" aria-label="Menu">
              <Menu className="xl:hidden" />
            </a>
          </div>

        </div>
      </header>

      {/* Hero principal */}

      <section className="overflow-hidden bg-[#0c2033] text-[#f7f0e3]">
        <div className="container-site grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-2">

          <div>
            <p className="eyebrow">
              Uma nova dimensão da liderança
            </p>

            <h1 className="mt-7 text-5xl leading-[1.08] md:text-7xl">
              Lidere com
              <br />
              sabedoria.
              <br />
              <em className="text-[#c6a46b]">
                Prospere com propósito.
              </em>
            </h1>

            <div className="luxury-line" />

            <p className="max-w-xl text-base leading-8 text-[#d5d8da]">
              Uma jornada de transformação para mulheres
              que desejam construir negócios sólidos,
              fortalecer sua identidade e viver uma
              liderança alinhada aos seus valores.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a href="#metodo" className="gold-button">
                Conheça o Método Blindadas 3D
                <ArrowRight size={16} />
              </a>

              <Link href="/cursos" className="outline-button">
                Explorar mentorias
              </Link>

            </div>
          </div>

          {/* Arte conceitual sem fotografia */}

          <div className="hero-art">

            <div className="relative z-10 px-8 text-center">

              <Sparkles
                size={30}
                className="mx-auto mb-5 text-[#c6a46b]"
              />

              <div className="font-serif text-[130px] leading-none text-[#c6a46b] md:text-[180px]">
                IA
              </div>

              <div className="mx-auto my-5 h-px w-24 bg-[#c6a46b]" />

              <h2 className="text-2xl tracking-[5px]">
                ISABEL ALMEIDA
              </h2>

              <p className="mt-5 text-[10px] tracking-[4px] text-[#c6a46b]">
                IMPERIAL ESSENCE
              </p>

              <p className="mt-3 font-serif text-lg italic">
                Autoridade com propósito
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* Pilares */}

      <section className="border-y border-[#c6a46b40] bg-[#eee4d3] py-9">
        <div className="container-site grid grid-cols-2 gap-8 text-center md:grid-cols-4">

          {[
            {
              icone: Sparkles,
              titulo: "Espiritualidade",
              texto: "Fé e propósito",
            },
            {
              icone: Heart,
              titulo: "Identidade",
              texto: "Fortalecimento emocional",
            },
            {
              icone: Shield,
              titulo: "Proteção",
              texto: "Segurança e consciência",
            },
            {
              icone: GraduationCap,
              titulo: "Liderança",
              texto: "Crescimento com sabedoria",
            },
          ].map((item) => (
            <div key={item.titulo}>
              <item.icone
                size={32}
                className="mx-auto mb-3 text-[#a17c40]"
              />
              <h3 className="text-xl">{item.titulo}</h3>
              <p className="mt-2 text-xs text-[#786b59]">
                {item.texto}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Sobre Isabel */}

      <section id="sobre" className="py-24">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">

          <div className="flex min-h-[380px] items-center justify-center border border-[#c6a46b] bg-[#123e35] p-12 text-center text-[#f7f0e3]">

            <div>
              <span className="font-serif text-8xl text-[#c6a46b]">
                IA
              </span>
              <p className="mt-8 font-serif text-3xl italic leading-relaxed">
                “Liderar é reconhecer quem você é
                e viver o seu propósito.”
              </p>
              <p className="mt-6 text-xs tracking-[3px] text-[#c6a46b]">
                ISABEL ALMEIDA
              </p>
            </div>

          </div>

          <div>
            <p className="eyebrow">Conheça minha trajetória</p>

            <h2 className="mt-5 text-5xl">
              Muito além da
              <br />
              <em>performance.</em>
            </h2>

            <div className="luxury-line" />

            <p className="leading-8 text-[#625e58]">
              Isabel Almeida reúne mais de duas décadas
              de experiência profissional e uma abordagem
              multidisciplinar voltada ao desenvolvimento
              da mulher empresária.
            </p>

            <p className="mt-5 leading-8 text-[#625e58]">
              Sua missão é fortalecer mulheres para que
              possam liderar com consciência, identidade,
              equilíbrio emocional e propósito.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <div className="font-serif text-5xl text-[#a17c40]">
                  25+
                </div>
                <p className="mt-2 text-sm">
                  Anos de trajetória profissional
                </p>
              </div>

              <div>
                <div className="font-serif text-5xl text-[#a17c40]">
                  3D
                </div>
                <p className="mt-2 text-sm">
                  Uma metodologia de desenvolvimento
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Método Blindadas */}

      <section
        id="metodo"
        className="bg-[#123e35] py-24 text-[#f7f0e3]"
      >

        <div className="container-site text-center">

          <p className="eyebrow">Metodologia autoral</p>

          <h2 className="mt-5 text-5xl md:text-6xl">
            Método Blindadas 3D
          </h2>

          <p className="mx-auto mt-6 max-w-2xl font-serif text-2xl italic text-[#ddc79d]">
            Empresas não adoecem sozinhas.
            Pessoas adoecem primeiro.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {[
              {
                numero: "01",
                titulo: "Espiritual",
                texto: "A base: fé, identidade e propósito.",
              },
              {
                numero: "02",
                titulo: "Emocional",
                texto: "O governo: consciência e equilíbrio.",
              },
              {
                numero: "03",
                titulo: "Jurídico",
                texto: "A armadura: conhecimento e proteção.",
              },
            ].map((item) => (
              <div
                key={item.numero}
                className="border border-[#c6a46b50] p-10"
              >
                <p className="font-serif text-4xl text-[#c6a46b]">
                  {item.numero}
                </p>

                <h3 className="mt-5 text-3xl">
                  {item.titulo}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#d5ddd6]">
                  {item.texto}
                </p>
              </div>
            ))}

          </div>

          <Link
            href="/cursos/blindadas-3d"
            className="gold-button mt-12"
          >
            Conheça o programa
            <ArrowRight size={17} />
          </Link>

        </div>
      </section>

      {/* Cursos e produtos */}

      <section id="produtos" className="py-24">

        <div className="container-site">

          <div className="text-center">
            <p className="eyebrow">
              Invista na sua evolução
            </p>

            <h2 className="mt-5 text-5xl">
              Conhecimento que transforma
            </h2>

            <p className="mt-5 text-[#786b59]">
              Descubra cursos, mentorias e produtos digitais.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">

            {produtos.map((produto) => (

              <article
                key={produto.rota}
                className="product-card"
              >

                <div
                  style={{ backgroundColor: produto.cor }}
                  className="flex min-h-[245px] flex-col items-center justify-center p-8 text-center"
                >

                  <produto.icone
                    size={45}
                    className="mb-6 text-[#c6a46b]"
                  />

                  <p className="text-[10px] tracking-[4px] text-[#c6a46b]">
                    {produto.categoria}
                  </p>

                  <h3 className="mt-4 text-3xl text-[#f7f0e3]">
                    {produto.titulo}
                  </h3>

                  <div className="mt-6 h-px w-14 bg-[#c6a46b]" />

                  <p className="mt-5 text-[10px] tracking-[3px] text-[#c6a46b]">
                    ISABEL ALMEIDA
                  </p>

                </div>

                <div className="p-7">

                  <p className="eyebrow">
                    {produto.categoria}
                  </p>

                  <h3 className="mt-3 text-2xl">
                    {produto.titulo}
                  </h3>

                  <p className="mt-4 min-h-[75px] text-sm leading-7 text-[#786b59]">
                    {produto.descricao}
                  </p>

                  <Link
                    href={produto.rota}
                    className="gold-button mt-6 w-full"
                  >
                    Saiba mais
                    <ArrowRight size={16} />
                  </Link>

                </div>

              </article>

            ))}

          </div>

          <div className="mt-12 text-center">
            <Link
              href="/cursos"
              className="inline-flex items-center gap-3 border-b border-[#a17c40] pb-2 text-sm"
            >
              Explorar catálogo completo
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>
      </section>

      {/* Serviços e experiências */}

      <section id="menu-rapido" className="bg-[#eae0cf] py-20">

        <div className="container-site grid gap-8 md:grid-cols-2">

          <div className="border border-[#c6a46b70] bg-[#f7f0e3] p-10">

            <Mic size={36} className="text-[#a17c40]" />

            <h2 className="mt-6 text-4xl">
              Palestras e experiências
            </h2>

            <p className="mt-5 leading-7 text-[#786b59]">
              Encontros, workshops e experiências voltadas
              ao desenvolvimento de mulheres e equipes.
            </p>

            <Link
              href="/palestras"
              className="gold-button mt-7"
            >
              Conhecer experiências
              <ArrowRight size={16} />
            </Link>

          </div>

          <div className="border border-[#c6a46b70] bg-[#f7f0e3] p-10">

            <ShoppingBag
              size={36}
              className="text-[#a17c40]"
            />

            <h2 className="mt-6 text-4xl">
              Bel Recomenda
            </h2>

            <p className="mt-5 leading-7 text-[#786b59]">
              Uma curadoria de produtos e conteúdos
              selecionados para sua jornada de evolução.
            </p>

            <Link
              href="/recomendacoes"
              className="gold-button mt-7"
            >
              Ver recomendações
              <ArrowRight size={16} />
            </Link>

          </div>

        </div>
      </section>

      {/* Área da aluna */}

      <section className="bg-[#0c2033] py-24 text-center text-[#f7f0e3]">

        <div className="container-site">

          <PlayCircle
            size={50}
            className="mx-auto text-[#c6a46b]"
          />

          <p className="eyebrow mt-6">
            Ambiente exclusivo
          </p>

          <h2 className="mt-5 text-5xl">
            Bel Academy
          </h2>

          <p className="mx-auto mt-6 max-w-lg leading-8 text-[#cbd1d5]">
            Acesse seus cursos, acompanhe suas aulas
            e continue sua jornada de transformação
            em um ambiente dedicado ao seu crescimento.
          </p>

          <Link
            href="/academia"
            className="gold-button mt-8"
          >
            Acessar área da aluna
            <ArrowRight size={16} />
          </Link>

        </div>
      </section>

      {/* Rodapé */}

      <footer className="border-t border-[#c6a46b30] bg-[#081725] py-14 text-[#f7f0e3]">

        <div className="container-site grid gap-10 md:grid-cols-3">

          <div>
            <span className="font-serif text-5xl text-[#c6a46b]">
              IA
            </span>

            <h3 className="mt-4 text-xl tracking-wider">
              ISABEL ALMEIDA
            </h3>

            <p className="mt-4 text-sm text-[#c6a46b]">
              Autoridade com propósito.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-xl">Explore</h3>

            <div className="flex flex-col gap-3 text-sm text-[#bdc6cd]">
              <Link href="/cursos">Cursos e mentorias</Link>
              <Link href="/produtos">Produtos digitais</Link>
              <Link href="/palestras">Palestras</Link>
              <Link href="/recomendacoes">Recomendações</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-xl">Conecte-se</h3>

            <a
              href="https://www.instagram.com/isabel.almeida.mentora/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-[#c6a46b]"
            >
              <Camera size={20} />
              Instagram
            </a>

            <Link
              href="/academia"
              className="mt-5 block text-sm"
            >
              Área da aluna
            </Link>

          </div>

        </div>

        <div className="container-site mt-12 border-t border-[#c6a46b30] pt-6 text-center text-xs text-[#9ba7b0]">
          Isabel Almeida © 2026 • Protótipo demonstrativo
          <br />
          <span className="mt-3 inline-block text-[#c6a46b]">
            Desenvolvido por UXLab360
          </span>
        </div>

      </footer>

    </main>
  );
}
