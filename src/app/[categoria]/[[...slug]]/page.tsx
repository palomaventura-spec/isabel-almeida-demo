
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Shield,
  Sparkles,
  BookOpen,
  Mic,
  CheckCircle,
  GraduationCap,
} from "lucide-react";

export const instant = false;

const produtos = [
  {
    slug: "blindadas-3d",
    categoria: "cursos",
    tipo: "MENTORIA EXCLUSIVA",
    titulo: "Método Blindadas 3D",
    subtitulo: "Fortaleça sua identidade. Transforme sua liderança.",
    descricao:
      "Uma jornada de desenvolvimento da mulher empresária, integrando espiritualidade, equilíbrio emocional e conhecimento jurídico.",
    preco: 497,
    anterior: 697,
    cor: "#123e35",
    icone: Shield,
    beneficios: [
      "Fortalecimento da identidade",
      "Desenvolvimento emocional",
      "Liderança com propósito",
      "Conhecimento e proteção",
      "Materiais complementares",
      "Acesso à área exclusiva da aluna",
    ],
    modulos: [
      "Identidade e propósito",
      "Fortalecimento espiritual",
      "Inteligência emocional",
      "Liderança consciente",
      "Proteção e crescimento",
    ],
  },
  {
    slug: "vozes-do-poder",
    categoria: "cursos",
    tipo: "IMERSÃO",
    titulo: "Vozes do Poder",
    subtitulo: "Resgate sua identidade e seu propósito.",
    descricao:
      "Uma experiência de transformação pessoal para mulheres que desejam reconhecer seu potencial e fortalecer sua voz.",
    preco: 97.9,
    anterior: 197,
    cor: "#0c2033",
    icone: Sparkles,
    beneficios: [
      "Reconhecimento da identidade",
      "Desenvolvimento da autoconfiança",
      "Fortalecimento emocional",
      "Reflexões sobre propósito",
      "Conteúdos exclusivos",
    ],
    modulos: [
      "Reconheça sua voz",
      "Transforme suas crenças",
      "Viva seu propósito",
    ],
  },
  {
    slug: "alem-da-performance",
    categoria: "produtos",
    tipo: "LIVRO DIGITAL",
    titulo: "Além da Performance",
    subtitulo: "Liderança de excelência.",
    descricao:
      "Uma jornada de superação, cura emocional e descoberta da identidade. Uma reflexão sobre liderança, fé e propósito.",
    preco: 49.9,
    anterior: 79.9,
    cor: "#542c3b",
    icone: BookOpen,
    beneficios: [
      "Livro em formato digital",
      "Leitura no celular ou computador",
      "Reflexões sobre liderança",
      "Desenvolvimento pessoal",
      "Acesso após a compra",
    ],
    modulos: [
      "Identidade",
      "Liderança",
      "Propósito",
      "Transformação",
    ],
  },
  {
    slug: "lideranca-com-proposito",
    categoria: "palestras",
    tipo: "PALESTRAS E WORKSHOPS",
    titulo: "Liderança com Propósito",
    subtitulo: "Experiências que inspiram transformação.",
    descricao:
      "Palestras e encontros voltados ao desenvolvimento de mulheres, líderes e equipes empresariais.",
    preco: 0,
    anterior: 0,
    cor: "#542c3b",
    icone: Mic,
    beneficios: [
      "Eventos corporativos",
      "Workshops personalizados",
      "Liderança feminina",
      "Desenvolvimento de equipes",
      "Eventos presenciais e online",
    ],
    modulos: [
      "Liderança consciente",
      "Identidade profissional",
      "Equilíbrio emocional",
    ],
  },
  {
    slug: "biblioteca-recomendada",
    categoria: "recomendacoes",
    tipo: "CURADORIA ESPECIAL",
    titulo: "Biblioteca Recomendada",
    subtitulo: "Conhecimento para sua evolução.",
    descricao:
      "Uma seleção ilustrativa de livros e materiais para desenvolvimento pessoal, liderança e espiritualidade.",
    preco: 0,
    anterior: 0,
    cor: "#123e35",
    icone: BookOpen,
    beneficios: [
      "Desenvolvimento pessoal",
      "Liderança feminina",
      "Espiritualidade",
      "Autoconhecimento",
    ],
    modulos: [],
  },
];

const categorias: Record<
  string,
  { titulo: string; descricao: string }
> = {
  cursos: {
    titulo: "Cursos e Mentorias",
    descricao:
      "Invista em sua identidade, liderança e transformação.",
  },
  produtos: {
    titulo: "Biblioteca Digital",
    descricao:
      "Conhecimento e materiais para sua jornada de evolução.",
  },
  palestras: {
    titulo: "Palestras e Experiências",
    descricao:
      "Encontros que inspiram, fortalecem e transformam.",
  },
  recomendacoes: {
    titulo: "Bel Recomenda",
    descricao:
      "Uma curadoria especial para mulheres que desejam evoluir.",
  },
};

const moeda = (valor: number) =>
  valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

function Cabecalho() {
  return (
    <header className="border-b border-[#c6a46b40] bg-[#0c2033] text-[#f7f0e3]">
      <div className="container-site flex flex-wrap items-center justify-between gap-6 py-6">
        <Link href="/" className="flex items-center gap-4">
          <span className="font-serif text-5xl text-[#c6a46b]">
            IA
          </span>

          <div>
            <p className="font-serif text-xl">
              ISABEL ALMEIDA
            </p>
            <p className="mt-1 text-[9px] tracking-[3px] text-[#c6a46b]">
              LIDERANÇA COM PROPÓSITO
            </p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-5 text-sm">
          <Link href="/">Início</Link>
          <Link href="/cursos">Mentorias</Link>
          <Link href="/produtos">Produtos</Link>
          <Link href="/palestras">Palestras</Link>
          <Link href="/recomendacoes">
            Recomendações
          </Link>

          <Link href="/carrinho" aria-label="Carrinho">
            <ShoppingBag className="text-[#c6a46b]" />
          </Link>

          <Link href="/academia" className="gold-button">
            Área da aluna
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Rodape() {
  return (
    <footer className="bg-[#081725] py-12 text-center text-[#f7f0e3]">
      <p className="font-serif text-5xl text-[#c6a46b]">
        IA
      </p>

      <p className="mt-5 font-serif text-xl">
        Isabel Almeida
      </p>

      <p className="mt-3 text-xs tracking-widest text-[#c6a46b]">
        AUTORIDADE COM PROPÓSITO
      </p>

      <p className="mt-8 text-xs text-[#b7c0c7]">
        Protótipo demonstrativo • UXLab360
      </p>
    </footer>
  );
}

export default async function CategoriaPage({
  params,
}: {
  params: Promise<{
    categoria: string;
    slug?: string[];
  }>;
}) {
  const { categoria, slug } = await params;

  const dados = categorias[categoria];

  if (!dados) notFound();

  const lista = produtos.filter(
    (item) => item.categoria === categoria
  );

  const produto = slug?.length
    ? lista.find(
        (item) => item.slug === slug[0]
      )
    : undefined;

  if (slug?.length && (!produto || slug.length !== 1)) {
    notFound();
  }

  return (
    <main>
      <Cabecalho />

      {!produto ? (
        <>
          {/* Apresentação do catálogo */}

          <section className="bg-[#0c2033] py-24 text-center text-[#f7f0e3]">
            <div className="container-site">
              <p className="eyebrow">
                ECOSSISTEMA ISABEL ALMEIDA
              </p>

              <h1 className="mt-6 text-5xl md:text-7xl">
                {dados.titulo}
              </h1>

              <p className="mx-auto mt-6 max-w-xl leading-8 text-[#cbd1d5]">
                {dados.descricao}
              </p>
            </div>
          </section>

          {/* Produtos */}

          <section className="py-20">
            <div className="container-site">

              <Link
                href="/"
                className="mb-10 inline-flex items-center gap-3 text-sm"
              >
                <ArrowLeft size={16} />
                Voltar ao início
              </Link>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                {lista.map((item) => (
                  <article
                    key={item.slug}
                    className="product-card"
                  >
                    <div
                      style={{ background: item.cor }}
                      className="flex min-h-[280px] flex-col items-center justify-center p-8 text-center"
                    >
                      <item.icone
                        size={48}
                        className="text-[#c6a46b]"
                      />

                      <p className="mt-6 text-[10px] tracking-[3px] text-[#c6a46b]">
                        {item.tipo}
                      </p>

                      <h2 className="mt-4 text-3xl text-[#f7f0e3]">
                        {item.titulo}
                      </h2>

                      <div className="mx-auto mt-6 h-px w-14 bg-[#c6a46b]" />

                      <p className="mt-4 text-xs tracking-widest text-[#c6a46b]">
                        ISABEL ALMEIDA
                      </p>
                    </div>

                    <div className="p-8">
                      <h3 className="text-2xl">
                        {item.titulo}
                      </h3>

                      <p className="mt-4 min-h-[90px] text-sm leading-7 text-[#786b59]">
                        {item.descricao}
                      </p>

                      {item.preco > 0 && (
                        <div className="mt-5">
                          <p className="text-sm text-gray-500 line-through">
                            {moeda(item.anterior)}
                          </p>

                          <p className="mt-2 font-serif text-4xl text-[#123e35]">
                            {moeda(item.preco)}
                          </p>
                        </div>
                      )}

                      <Link
                        href={`/${categoria}/${item.slug}`}
                        className="gold-button mt-7 w-full"
                      >
                        Conhecer detalhes
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  </article>
                ))}

              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Detalhes individuais */}

          <section className="py-16">
            <div className="container-site">

              <Link
                href={`/${categoria}`}
                className="mb-10 inline-flex items-center gap-3 text-sm"
              >
                <ArrowLeft size={17} />
                Voltar ao catálogo
              </Link>

              <div className="grid items-center gap-14 lg:grid-cols-2">

                <div
                  style={{ background: produto.cor }}
                  className="flex min-h-[450px] flex-col items-center justify-center border border-[#c6a46b] p-12 text-center"
                >
                  <produto.icone
                    size={64}
                    className="text-[#c6a46b]"
                  />

                  <p className="mt-8 text-xs tracking-[4px] text-[#c6a46b]">
                    {produto.tipo}
                  </p>

                  <h1 className="mt-7 text-5xl text-[#f7f0e3]">
                    {produto.titulo}
                  </h1>

                  <div className="my-8 h-px w-24 bg-[#c6a46b]" />

                  <p className="font-serif text-xl italic text-[#ddc79d]">
                    {produto.subtitulo}
                  </p>

                  <p className="mt-12 text-xs tracking-[4px] text-[#c6a46b]">
                    ISABEL ALMEIDA
                  </p>
                </div>

                <div>
                  <p className="eyebrow">
                    {produto.tipo}
                  </p>

                  <h2 className="mt-6 text-5xl">
                    {produto.titulo}
                  </h2>

                  <p className="mt-5 font-serif text-2xl italic text-[#a17c40]">
                    {produto.subtitulo}
                  </p>

                  <div className="luxury-line" />

                  <p className="leading-8 text-[#625e58]">
                    {produto.descricao}
                  </p>

                  <div className="mt-8 space-y-4">
                    {produto.beneficios.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle
                          size={18}
                          className="shrink-0 text-[#123e35]"
                        />
                        <span className="text-sm">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  {produto.preco > 0 ? (
                    <div className="mt-9 border-t border-[#c6a46b50] pt-7">

                      <p className="text-sm text-gray-500 line-through">
                        De {moeda(produto.anterior)}
                      </p>

                      <p className="mt-2 font-serif text-5xl text-[#123e35]">
                        {moeda(produto.preco)}
                      </p>

                      <Link
                        href={`/carrinho?produto=${produto.slug}`}
                        className="gold-button mt-7 w-full"
                      >
                        <ShoppingBag size={20} />
                        Adicionar ao carrinho
                      </Link>

                      <p className="mt-4 text-center text-xs text-gray-500">
                        Compra demonstrativa
                      </p>

                    </div>
                  ) : (
                    <div className="mt-8">
                      <Link
                        href="/contato"
                        className="gold-button w-full"
                      >
                        {categoria === "palestras"
                          ? "Solicitar contratação"
                          : "Solicitar informações"}
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Conteúdo programático */}

          {produto.modulos.length > 0 && (
            <section className="bg-[#123e35] py-20 text-[#f7f0e3]">
              <div className="container-site">

                <GraduationCap
                  size={40}
                  className="text-[#c6a46b]"
                />

                <h2 className="mt-5 text-4xl">
                  O que você encontrará
                </h2>

                <div className="mt-10 grid gap-4 md:grid-cols-2">
                  {produto.modulos.map((modulo, i) => (
                    <div
                      key={modulo}
                      className="flex items-center gap-6 border border-[#c6a46b50] p-7"
                    >
                      <span className="font-serif text-3xl text-[#c6a46b]">
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <h3 className="text-xl">
                        {modulo}
                      </h3>
                    </div>
                  ))}
                </div>

              </div>
            </section>
          )}
        </>
      )}

      <Rodape />
    </main>
  );
}
