import { JugGame } from "@/components/JugGame";
import whaleImg from "@/assets/whale.png";
import fishImg from "@/assets/fish.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-ocean-light">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-ocean py-16 px-6">
        <div className="absolute top-10 right-10 opacity-90">
          <img src={fishImg} alt="" className="w-32 h-24" />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            O Tema da 22ª SNCT
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mb-6">
            O tema da 22ª edição da Semana Nacional de Ciência e Tecnologia é{" "}
            <span className="font-bold">"Planeta Água: a cultura oceânica para enfrentar as mudanças climáticas no meu território."</span>
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white/95 space-y-4 max-w-4xl">
            <p>
              O oceano cobre 70% da superfície da Terra e é essencial para a vida: regula o clima,
              garante a biodiversidade, e sustenta economias e comunidades conectadas à cultura oceânica nos
              territórios costeiros. Cuidar e proteger esse recurso vital nos convida a refletir
              sobre como nossas escolhas, pesquisas e práticas podem construir um futuro mais sustentável para o planeta.
            </p>
            <p className="font-semibold">
              A temática é especialmente relevante, já que estamos no meio da Década da Ciência
              Oceânica (2021-2030), promovida pela UNESCO para o Desenvolvimento Sustentável. Eventos como
              o Brasil sediará e presidirá a trigésima Conferência das Nações Unidas sobre as
              Mudanças Climáticas em Belém.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-12 px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Introduction */}
          <section className="bg-card rounded-2xl shadow-ocean p-8">
            <h2 className="text-3xl font-bold text-primary mb-4">
              O Desafio dos Jarros de Água
            </h2>
            <div className="space-y-4 text-foreground">
              <p>
                A gente sabe que está faltando água no mundo. Uma solução comum é a dessalinização
                (tirar sal do mar), mas ela tem um custo alto: gasta uma energia absurda para coletar
                a água e ainda gera um resíduo (salmoura) que precisa ser descartado.
              </p>
              <p className="font-semibold text-primary">
                O ponto central do nosso projeto é provar que a <span className="text-accent">eficiência do processo</span> é o que mais importa.
              </p>
              <p>
                Vamos mostrar que, usando a sequência de passos correta (um algoritmo otimizado),
                podemos conseguir essa água de forma inteligente e sem desperdício, ao contrário de
                um processo "burro" que gasta muito mais recurso para atingir o mesmo objetivo.
              </p>
            </div>
          </section>

          {/* Algorithm Explanation */}
          <section className="bg-card rounded-2xl shadow-ocean p-8">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Como Funciona o Algoritmo
            </h2>
            <div className="space-y-4 text-foreground">
              <p>
                O jogo do jarro de água consiste em <strong>medir uma quantidade específica</strong> usando
                dois jarros de capacidades diferentes, realizando apenas três ações:{" "}
                <span className="text-accent font-semibold">encher, esvaziar ou transferir</span> água entre eles.
              </p>
              <div className="bg-ocean-light p-6 rounded-xl space-y-3">
                <h3 className="font-bold text-lg text-primary">Busca em Profundidade (DFS) com Heurística Gulosa</h3>
                <ul className="list-disc list-inside space-y-2 text-sm">
                  <li>Cada situação possível é representada por um <strong>estado (A, B)</strong></li>
                  <li>A busca sempre tenta seguir o <strong>caminho mais profundo</strong> possível</li>
                  <li>Uma <strong>heurística gulosa</strong> estima a proximidade do objetivo</li>
                  <li>Estados são ordenados para explorar os mais <strong>promissores primeiro</strong></li>
                  <li>Um conjunto de "visitados" <strong>evita ciclos</strong> e desperdício</li>
                </ul>
              </div>
              <p className="text-sm text-muted-foreground">
                A base teórica engloba conceitos de lógica, teoria de busca, grafos e teoria dos números.
                Somente medidas múltiplas do MDC (Máximo Divisor Comum) das capacidades dos jarros podem ser atingidas.
              </p>
            </div>
          </section>

          {/* Interactive Game */}
          <section>
            <h2 className="text-3xl font-bold text-primary mb-6 text-center">
              Experimente o Jogo Interativo
            </h2>
            <JugGame />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-primary py-8 px-6 mt-16">
        <div className="max-w-6xl mx-auto text-center text-primary-foreground">
          <p className="text-sm">
            22ª Semana Nacional de Ciência e Tecnologia - Planeta Água
          </p>
          <p className="text-xs mt-2 opacity-80">
            Demonstração interativa do algoritmo de busca em profundidade com heurística gulosa
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
