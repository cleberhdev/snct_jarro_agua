import { useState } from "react";
import { WaterJug } from "./WaterJug";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Play, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface State {
  jarroA: number;
  jarroB: number;
}

interface Stats {
  gerados: number;
  avaliados: number;
  total: number;
}

export const JugGame = () => {
  const [capacityA, setCapacityA] = useState(4);
  const [capacityB, setCapacityB] = useState(3);
  const [target, setTarget] = useState(2);
  const [currentState, setCurrentState] = useState<State>({ jarroA: 0, jarroB: 0 });
  const [solution, setSolution] = useState<State[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [stats, setStats] = useState<Stats>({ gerados: 0, avaliados: 0, total: 0 });

  const heuristica = (jarroA: number, jarroB: number, objetivo: number): number => {
    return Math.min(Math.abs(objetivo - jarroA), Math.abs(objetivo - jarroB));
  };

  const resolverJarro = () => {
    let gerados = 0;
    let avaliados = 0;
    const pilha: State[][] = [[{ jarroA: 0, jarroB: 0 }]];
    const visitados = new Set<string>(["0,0"]);

    while (pilha.length > 0) {
      const caminhoAtual = pilha.pop()!;
      avaliados++;
      
      const estado = caminhoAtual[caminhoAtual.length - 1];
      const { jarroA, jarroB } = estado;

      if (jarroA === target || jarroB === target) {
        setSolution(caminhoAtual);
        setStats({ gerados, avaliados, total: gerados + avaliados });
        return caminhoAtual;
      }

      const transferAparaB = Math.min(jarroA, capacityB - jarroB);
      const transferBparaA = Math.min(jarroB, capacityA - jarroA);

      const novosEstados: State[] = [
        { jarroA: capacityA, jarroB },
        { jarroA, jarroB: capacityB },
        { jarroA: 0, jarroB },
        { jarroA, jarroB: 0 },
        { jarroA: jarroA - transferAparaB, jarroB: jarroB + transferAparaB },
        { jarroA: jarroA + transferBparaA, jarroB: jarroB - transferBparaA },
      ];

      const estadosComHeuristica = novosEstados
        .filter(e => {
          const key = `${e.jarroA},${e.jarroB}`;
          if (visitados.has(key)) return false;
          visitados.add(key);
          gerados++;
          return true;
        })
        .map(e => ({
          estado: e,
          h: heuristica(e.jarroA, e.jarroB, target)
        }))
        .sort((a, b) => a.h - b.h);

      for (const { estado } of estadosComHeuristica) {
        pilha.push([...caminhoAtual, estado]);
      }
    }

    return null;
  };

  const handleStart = () => {
    const solucao = resolverJarro();
    if (solucao) {
      setIsRunning(true);
      setCurrentStep(0);
      animateSolution(solucao);
    }
  };

  const animateSolution = (solucao: State[]) => {
    let step = 0;
    const interval = setInterval(() => {
      if (step < solucao.length) {
        setCurrentState(solucao[step]);
        setCurrentStep(step);
        step++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 1500);
  };

  const handleReset = () => {
    setCurrentState({ jarroA: 0, jarroB: 0 });
    setSolution([]);
    setCurrentStep(0);
    setIsRunning(false);
    setStats({ gerados: 0, avaliados: 0, total: 0 });
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <Card className="shadow-ocean">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">Configuração do Jogo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground">Capacidade Jarro A (mL)</label>
              <Input
                type="number"
                value={capacityA}
                onChange={(e) => setCapacityA(Number(e.target.value))}
                disabled={isRunning}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Capacidade Jarro B (mL)</label>
              <Input
                type="number"
                value={capacityB}
                onChange={(e) => setCapacityB(Number(e.target.value))}
                disabled={isRunning}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Objetivo (mL)</label>
              <Input
                type="number"
                value={target}
                onChange={(e) => setTarget(Number(e.target.value))}
                disabled={isRunning}
                className="mt-1"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <Button onClick={handleStart} disabled={isRunning} className="bg-gradient-ocean">
              <Play className="mr-2 h-4 w-4" />
              Iniciar Busca
            </Button>
            <Button onClick={handleReset} variant="outline">
              <RotateCcw className="mr-2 h-4 w-4" />
              Resetar
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="shadow-ocean">
          <CardHeader>
            <CardTitle className="text-xl text-primary">Visualização dos Jarros</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center gap-12 py-8">
              <WaterJug
                capacity={capacityA}
                current={currentState.jarroA}
                label="Jarro A"
              />
              <WaterJug
                capacity={capacityB}
                current={currentState.jarroB}
                label="Jarro B"
              />
            </div>
            {solution.length > 0 && (
              <div className="text-center mt-4 space-y-4">
                <p className="text-lg font-semibold text-primary">
                  Passo {currentStep + 1} de {solution.length}
                </p>
                <div className="flex justify-center gap-4">
                  <Button
                    onClick={() => {
                      if (currentStep > 0) {
                        setCurrentStep(currentStep - 1);
                        setCurrentState(solution[currentStep - 1]);
                      }
                    }}
                    disabled={currentStep === 0 || isRunning}
                    variant="outline"
                  >
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    Anterior
                  </Button>
                  <Button
                    onClick={() => {
                      if (currentStep < solution.length - 1) {
                        setCurrentStep(currentStep + 1);
                        setCurrentState(solution[currentStep + 1]);
                      }
                    }}
                    disabled={currentStep === solution.length - 1 || isRunning}
                    variant="outline"
                  >
                    Próximo
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-ocean">
          <CardHeader>
            <CardTitle className="text-xl text-primary">Estatísticas da Busca</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-ocean-light p-4 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Gerados</p>
                <p className="text-3xl font-bold text-primary">{stats.gerados}</p>
              </div>
              <div className="bg-ocean-light p-4 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Avaliados</p>
                <p className="text-3xl font-bold text-primary">{stats.avaliados}</p>
              </div>
              <div className="bg-ocean-light p-4 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-3xl font-bold text-primary">{stats.total}</p>
              </div>
            </div>
            {solution.length > 0 && (
              <div className="bg-card p-4 rounded-lg border-2 border-accent">
                <h4 className="font-semibold text-accent mb-2">Solução Encontrada!</h4>
                <p className="text-sm text-foreground">
                  Total de passos: <span className="font-bold">{solution.length}</span>
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {solution.length > 0 && (
        <Card className="shadow-ocean">
          <CardHeader>
            <CardTitle className="text-xl text-primary">Sequência de Passos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {solution.map((estado, index) => (
                <div
                  key={index}
                  className={cn(
                    "p-3 rounded-lg border-2 text-center transition-all",
                    index === currentStep
                      ? "bg-gradient-ocean border-accent scale-110 shadow-lg"
                      : "bg-card border-border"
                  )}
                >
                  <p className="text-xs text-muted-foreground mb-1">Passo {index + 1}</p>
                  <p className="font-semibold text-sm">
                    ({estado.jarroA}, {estado.jarroB})
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
