
"use client";

import Link from "next/link";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

import {
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Trash2,
  ShieldCheck,
  Lock,
  CreditCard,
  BookOpen,
  Sparkles,
  Shield,
} from "lucide-react";

const produtos = [
  {
    slug: "blindadas-3d",
    titulo: "Método Blindadas 3D",
    tipo: "Mentoria exclusiva",
    preco: 497,
    cor: "#123e35",
    icone: Shield,
  },
  {
    slug: "vozes-do-poder",
    titulo: "Vozes do Poder",
    tipo: "Imersão",
    preco: 97.9,
    cor: "#0c2033",
    icone: Sparkles,
  },
  {
    slug: "alem-da-performance",
    titulo: "Além da Performance",
    tipo: "Livro digital",
    preco: 49.9,
    cor: "#542c3b",
    icone: BookOpen,
  },
];

const moeda = (valor: number) =>
  valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

function Carrinho() {
  const searchParams = useSearchParams();

  const [itens, setItens] = useState<string[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    let salvos: string[] = [];

    try {
      const dados = JSON.parse(
        localStorage.getItem("bel-carrinho") || "[]"
      );

      if (Array.isArray(dados)) {
        salvos = dados.filter((slug) =>
          produtos.some((p) => p.slug === slug)
        );
      }
    } catch {
      salvos = [];
    }

    const novo = searchParams.get("produto");

    if (
      novo &&
      produtos.some((p) => p.slug === novo) &&
      !salvos.includes(novo)
    ) {
      salvos.push(novo);
    }

    localStorage.setItem(
      "bel-carrinho",
      JSON.stringify(salvos)
    );

    setItens(salvos);
    setCarregado(true);

    if (novo) {
      window.history.replaceState(
        null,
        "",
        "/carrinho"
      );
    }
  }, [searchParams]);

  function remover(slug: string) {
    const novos = itens.filter(
      (item) => item !== slug
    );

    setItens(novos);

    localStorage.setItem(
      "bel-carrinho",
      JSON.stringify(novos)
    );
  }

  const selecionados = produtos.filter(
    (produto) => itens.includes(produto.slug)
  );

  const total = selecionados.reduce(
    (soma, produto) => soma + produto.preco,
    0
  );

  return (
    <main className="min-h-screen">

      {/* Cabeçalho */}

      <header className="bg-[#0c2033] text-[#f7f0e3]">
        <div className="container-site flex flex-wrap items-center justify-between gap-5 py-7">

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

          <Link
            href="/cursos"
            className="outline-button"
          >
            <ArrowLeft size={17} />
            Continuar comprando
          </Link>

        </div>
      </header>

      {/* Apresentação */}

      <section className="bg-[#0c2033] py-16 text-center text-[#f7f0e3]">

        <ShoppingBag
          size={42}
          className="mx-auto text-[#c6a46b]"
        />

        <p className="eyebrow mt-6">
          Sua jornada começa aqui
        </p>

        <h1 className="mt-5 text-5xl">
          Meu carrinho
        </h1>

        <p className="mt-5 text-sm text-[#cbd1d5]">
          Invista em conhecimento e transformação.
        </p>

      </section>

      {/* Etapas de compra */}

      <div className="border-b border-[#c6a46b40] bg-[#eee4d3] py-6">

        <div className="container-site flex flex-wrap items-center justify-center gap-5 text-xs md:gap-12 md:text-sm">

          <span className="font-semibold text-[#123e35]">
            01. Carrinho
          </span>

          <ArrowRight size={15} />

          <span className="text-[#786b59]">
            02. Pagamento
          </span>

          <ArrowRight size={15} />

          <span className="text-[#786b59]">
            03. Confirmação
          </span>

        </div>

      </div>

      <section className="container-site py-16">

        {!carregado ? (

          <p className="py-20 text-center">
            Carregando carrinho...
          </p>

        ) : selecionados.length === 0 ? (

          <div className="border border-[#c6a46b50] bg-[#fffdf8] py-24 text-center">

            <ShoppingBag
              size={60}
              className="mx-auto text-[#c6a46b]"
            />

            <h2 className="mt-7 text-3xl">
              Seu carrinho está vazio
            </h2>

            <p className="mt-5 text-[#786b59]">
              Explore nossos cursos e produtos digitais.
            </p>

            <Link
              href="/cursos"
              className="gold-button mt-8"
            >
              Explorar catálogo
              <ArrowRight size={17} />
            </Link>

          </div>

        ) : (

          <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">

            {/* Produtos selecionados */}

            <div>

              <h2 className="mb-7 text-3xl">
                Seus produtos ({selecionados.length})
              </h2>

              <div className="space-y-5">

                {selecionados.map((produto) => (

                  <article
                    key={produto.slug}
                    className="flex flex-wrap items-center gap-5 border border-[#c6a46b50] bg-[#fffdf8] p-5"
                  >

                    <div
                      style={{
                        backgroundColor: produto.cor,
                      }}
                      className="flex h-28 w-28 shrink-0 flex-col items-center justify-center"
                    >

                      <produto.icone
                        size={32}
                        className="text-[#c6a46b]"
                      />

                      <span className="mt-3 font-serif text-xl text-[#c6a46b]">
                        IA
                      </span>

                    </div>

                    <div className="min-w-[140px] flex-1">

                      <p className="text-xs uppercase tracking-widest text-[#a17c40]">
                        {produto.tipo}
                      </p>

                      <h3 className="mt-3 text-2xl">
                        {produto.titulo}
                      </h3>

                      <p className="mt-3 text-sm text-[#786b59]">
                        Produto digital
                      </p>

                    </div>

                    <div>

                      <p className="font-serif text-2xl text-[#123e35]">
                        {moeda(produto.preco)}
                      </p>

                      <button
                        onClick={() => remover(produto.slug)}
                        className="mt-5 flex items-center gap-2 text-xs text-[#98606b]"
                      >
                        <Trash2 size={15} />
                        Remover
                      </button>

                    </div>

                  </article>

                ))}

              </div>

              <div className="mt-8 flex flex-wrap gap-6">

                <Link
                  href="/cursos"
                  className="inline-flex items-center gap-3 text-sm"
                >
                  <ArrowLeft size={17} />
                  Ver mais cursos
                </Link>

                <Link
                  href="/produtos"
                  className="inline-flex items-center gap-3 text-sm"
                >
                  Ver produtos digitais
                  <ArrowRight size={17} />
                </Link>

              </div>

            </div>

            {/* Resumo do pedido */}

            <aside className="border border-[#c6a46b70] bg-[#fffdf8] p-8">

              <p className="eyebrow">
                Sua escolha
              </p>

              <h2 className="mt-4 text-3xl">
                Resumo do pedido
              </h2>

              <div className="mt-8 space-y-5">

                {selecionados.map((produto) => (

                  <div
                    key={produto.slug}
                    className="flex justify-between gap-4 text-sm"
                  >

                    <span>
                      {produto.titulo}
                    </span>

                    <span className="shrink-0">
                      {moeda(produto.preco)}
                    </span>

                  </div>

                ))}

              </div>

              <div className="mt-8 border-t border-[#c6a46b50] pt-6">

                <p className="text-sm text-[#786b59]">
                  Investimento total
                </p>

                <p className="mt-3 font-serif text-5xl text-[#123e35]">
                  {moeda(total)}
                </p>

              </div>

              <Link
                href="/checkout"
                className="gold-button mt-8 w-full"
              >
                Finalizar compra
                <ArrowRight size={18} />
              </Link>

              <div className="mt-7 space-y-4 border-t border-[#c6a46b40] pt-7 text-xs text-[#786b59]">

                <div className="flex items-center gap-3">
                  <Lock size={18} />
                  Ambiente de pagamento demonstrativo
                </div>

                <div className="flex items-center gap-3">
                  <CreditCard size={18} />
                  Pix e cartão de crédito
                </div>

                <div className="flex items-center gap-3">
                  <ShieldCheck size={18} />
                  Acesso aos conteúdos após a compra
                </div>

              </div>

            </aside>

          </div>

        )}

      </section>

      {/* Rodapé */}

      <footer className="bg-[#081725] py-12 text-center text-[#f7f0e3]">

        <p className="font-serif text-5xl text-[#c6a46b]">
          IA
        </p>

        <p className="mt-5 font-serif text-xl">
          Isabel Almeida
        </p>

        <p className="mt-4 text-xs tracking-widest text-[#c6a46b]">
          AUTORIDADE COM PROPÓSITO
        </p>

        <p className="mt-8 text-xs text-[#a0aeb8]">
          Protótipo demonstrativo • UXLab360
        </p>

      </footer>

    </main>
  );
}

export default function CarrinhoPage() {
  return (
    <Suspense
      fallback={
        <div className="p-20 text-center">
          Carregando...
        </div>
      }
    >
      <Carrinho />
    </Suspense>
  );
}
