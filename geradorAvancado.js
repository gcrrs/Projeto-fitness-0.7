// Sistema de Geração de Treinos Inteligente e Aprimorado - FitCore v2.0
import { exercicios } from '../data/exercicios.js';

// Configurações mais detalhadas por objetivo
const configsPorObjetivo = {
  ganhar_massa: { 
    series: [3, 4, 5], 
    repeticoes: ['6-8', '8-10', '8-12', '10-12'], 
    descanso: [90, 120, 150], 
    cadencia: ['3010', '2012', '4010'],
    intensidade: 'alta',
    volume: 'alto'
  },
  definir: { 
    series: [3, 4], 
    repeticoes: ['12-15', '15-20', '12-18'], 
    descanso: [45, 60, 75], 
    cadencia: ['1011', '2011', '1010'],
    intensidade: 'moderada',
    volume: 'moderado'
  },
  emagrecer: { 
    series: [2, 3, 4], 
    repeticoes: ['15-20', '20-25', '12-20'], 
    descanso: [30, 45, 60], 
    cadencia: ['1010', '2010', '1011'],
    intensidade: 'moderada',
    volume: 'alto'
  },
  manter: { 
    series: [3, 4], 
    repeticoes: ['8-12', '10-15', '12-15'], 
    descanso: [60, 75, 90], 
    cadencia: ['2011', '2012', '3011'],
    intensidade: 'moderada',
    volume: 'moderado'
  }
};

// Divisões de treino expandidas e otimizadas
const divisoesDeTreino = {
  full_body: {
    nome: 'Full Body',
    frequencia_recomendada: [2, 3],
    nivel_recomendado: ['iniciante'],
    dias: [{
      nome: 'Treino A - Corpo Inteiro',
      musculos: ['peito', 'lats', 'quadriceps', 'ombros', 'biceps', 'triceps'],
      prioridade: ['peito', 'quadriceps', 'lats']
    }]
  },
  ab: {
    nome: 'Upper/Lower (AB)',
    frequencia_recomendada: [3, 4],
    nivel_recomendado: ['iniciante', 'intermediario'],
    dias: [
      {
        nome: 'Treino A - Superiores',
        musculos: ['peito', 'lats', 'ombros', 'biceps', 'triceps'],
        prioridade: ['peito', 'lats']
      },
      {
        nome: 'Treino B - Inferiores',
        musculos: ['quadriceps', 'hamstrings', 'glutes', 'panturrilhas'],
        prioridade: ['quadriceps', 'glutes']
      }
    ]
  },
  abc: {
    nome: 'Push/Pull/Legs (ABC)',
    frequencia_recomendada: [3, 4, 5, 6],
    nivel_recomendado: ['intermediario', 'avancado'],
    dias: [
      {
        nome: 'Treino A - Empurrar (Push)',
        musculos: ['peito', 'ombros', 'triceps'],
        prioridade: ['peito', 'ombros']
      },
      {
        nome: 'Treino B - Puxar (Pull)',
        musculos: ['lats', 'middle_back', 'biceps', 'trapezio'],
        prioridade: ['lats', 'middle_back']
      },
      {
        nome: 'Treino C - Pernas (Legs)',
        musculos: ['quadriceps', 'hamstrings', 'glutes', 'panturrilhas'],
        prioridade: ['quadriceps', 'hamstrings', 'glutes']
      }
    ]
  },
  abcd: {
    nome: 'Treino ABCD',
    frequencia_recomendada: [4, 5],
    nivel_recomendado: ['intermediario', 'avancado'],
    dias: [
      {
        nome: 'Treino A - Peito e Tríceps',
        musculos: ['peito', 'triceps'],
        prioridade: ['peito']
      },
      {
        nome: 'Treino B - Costas e Bíceps',
        musculos: ['lats', 'middle_back', 'biceps'],
        prioridade: ['lats', 'middle_back']
      },
      {
        nome: 'Treino C - Pernas Completo',
        musculos: ['quadriceps', 'hamstrings', 'glutes', 'panturrilhas'],
        prioridade: ['quadriceps', 'glutes']
      },
      {
        nome: 'Treino D - Ombros e Abdômen',
        musculos: ['ombros', 'abdominais', 'trapezio'],
        prioridade: ['ombros']
      }
    ]
  },
  abcde: {
    nome: 'Treino ABCDE',
    frequencia_recomendada: [5, 6],
    nivel_recomendado: ['avancado'],
    dias: [
      {
        nome: 'Treino A - Peito',
        musculos: ['peito'],
        prioridade: ['peito']
      },
      {
        nome: 'Treino B - Costas',
        musculos: ['lats', 'middle_back', 'trapezio'],
        prioridade: ['lats', 'middle_back']
      },
      {
        nome: 'Treino C - Pernas',
        musculos: ['quadriceps', 'hamstrings', 'glutes', 'panturrilhas'],
        prioridade: ['quadriceps', 'hamstrings', 'glutes']
      },
      {
        nome: 'Treino D - Ombros',
        musculos: ['ombros'],
        prioridade: ['ombros']
      },
      {
        nome: 'Treino E - Braços e Core',
        musculos: ['biceps', 'triceps', 'abdominais'],
        prioridade: ['biceps', 'triceps']
      }
    ]
  }
};

// Sistema de pontuação para exercícios
const avaliarExercicio = (exercicio, objetivo, experiencia, equipamentos) => {
  let pontuacao = 0;

  // Pontuação base por tipo de exercício
  if (exercicio.tags?.includes('composto')) pontuacao += 15;
  if (exercicio.tags?.includes('isolador')) pontuacao += 8;
  if (exercicio.tags?.includes('força')) pontuacao += 12;
  if (exercicio.tags?.includes('hipertrofia')) pontuacao += 10;

  // Pontuação por objetivo
  if (objetivo === 'ganhar_massa' && exercicio.tags?.includes('composto')) pontuacao += 10;
  if (objetivo === 'definir' && exercicio.tags?.includes('isolador')) pontuacao += 8;
  if (objetivo === 'emagrecer' && exercicio.equipamento === 'body_only') pontuacao += 5;

  // Pontuação por experiência vs dificuldade
  const matchExperiencia = {
    'iniciante': { 'iniciante': 10, 'intermediario': -5, 'avancado': -10 },
    'intermediario': { 'iniciante': 5, 'intermediario': 10, 'avancado': 5 },
    'avancado': { 'iniciante': 3, 'intermediario': 8, 'avancado': 15 }
  };
  pontuacao += matchExperiencia[experiencia]?.[exercicio.dificuldade] || 0;

  // Pontuação por disponibilidade de equipamento
  if (equipamentos.includes(exercicio.equipamento)) pontuacao += 15;
  if (exercicio.equipamento === 'body_only') pontuacao += 5;

  return Math.max(0, pontuacao);
};

// Função para embaralhar array de forma mais eficiente
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Função para selecionar valor aleatório de array
const escolherAleatorio = (array) => array[Math.floor(Math.random() * array.length)];

// Sistema inteligente de seleção de exercícios
const selecionarExercicios = (musculos, exerciciosDisponiveis, objetivo, experiencia, equipamentos, usados) => {
  const exerciciosSelecionados = [];

  musculos.forEach(musculo => {
    // Filtrar exercícios disponíveis para este músculo
    const candidatos = exerciciosDisponiveis.filter(ex => 
      ex.musculo_principal === musculo && !usados.has(ex.id)
    );

    if (candidatos.length === 0) return;

    // Avaliar e ordenar candidatos por pontuação
    const candidatosAvaliados = candidatos.map(ex => ({
      exercicio: ex,
      pontuacao: avaliarExercicio(ex, objetivo, experiencia, equipamentos)
    })).sort((a, b) => b.pontuacao - a.pontuacao);

    // Determinar quantidade de exercícios por músculo
    const isMusculoGrande = ['peito', 'lats', 'middle_back', 'quadriceps', 'glutes', 'hamstrings'].includes(musculo);
    const isMusculoPequeno = ['biceps', 'triceps', 'panturrilhas', 'abdominais'].includes(musculo);
    
    let quantidade = 1; // Padrão
    if (isMusculoGrande) {
      quantidade = objetivo === 'ganhar_massa' && experiencia !== 'iniciante' ? 3 : 2;
    } else if (isMusculoPequeno && objetivo === 'ganhar_massa') {
      quantidade = 2;
    }

    // Selecionar os melhores exercícios (com alguma aleatoriedade nos top candidatos)
    const topCandidatos = candidatosAvaliados.slice(0, Math.min(quantidade * 2, candidatosAvaliados.length));
    const exerciciosEscolhidos = shuffleArray(topCandidatos).slice(0, quantidade);

    exerciciosEscolhidos.forEach(({ exercicio }) => {
      exerciciosSelecionados.push(exercicio);
      usados.add(exercicio.id);
    });
  });

  return exerciciosSelecionados;
};

// Função para gerar observações específicas
function generateObservacoes(exercicio, objetivo, experiencia) {
  const observacoes = [];

  if (exercicio.tags?.includes('composto')) {
    observacoes.push('Exercício base - foque na técnica');
  }

  if (objetivo === 'ganhar_massa' && exercicio.tags?.includes('isolador')) {
    observacoes.push('Controle a fase excêntrica');
  }

  if (experiencia === 'iniciante' && exercicio.dificuldade === 'intermediario') {
    observacoes.push('Peça supervisão inicial');
  }

  if (exercicio.equipamento === 'body_only') {
    observacoes.push('Pode ser feito em casa');
  }

  return observacoes.length > 0 ? observacoes.join(' | ') : null;
}

// Função para calcular tempo estimado do treino
function calcularTempoTreino(exercicios) {
  let tempoTotal = 0;
  
  exercicios.forEach(ex => {
    const series = ex.series;
    const descanso = parseInt(ex.descanso.replace('s', ''));
    const tempoExecucao = 45; // segundos médios por série
    
    tempoTotal += (series * tempoExecucao) + ((series - 1) * descanso);
  });

  // Adicionar tempo de aquecimento e alongamento
  tempoTotal += 600; // 10 minutos

  return Math.round(tempoTotal / 60); // retorna em minutos
}

// Função para gerar recomendações personalizadas
function gerarRecomendacoes(userProfile, divisao) {
  const recomendacoes = [];

  if (userProfile.experiencia === 'iniciante') {
    recomendacoes.push('Comece com cargas leves e foque na técnica correta');
    recomendacoes.push('Considere ter supervisão nas primeiras semanas');
  }

  if (userProfile.objetivo === 'ganhar_massa') {
    recomendacoes.push('Mantenha uma alimentação rica em proteínas');
    recomendacoes.push('Aumente progressivamente as cargas a cada semana');
  }

  if (userProfile.objetivo === 'emagrecer') {
    recomendacoes.push('Combine com exercícios cardiovasculares');
    recomendacoes.push('Mantenha um déficit calórico moderado');
  }

  if (divisao.dias.length >= 4) {
    recomendacoes.push('Garanta pelo menos 1 dia de descanso entre treinos do mesmo grupo muscular');
  }

  return recomendacoes;
}

// Função principal melhorada para gerar programa
export function gerarProgramaAvancado(userProfile, tipoSplit) {
  const { objetivo, experiencia, equipamentos, frequencia } = userProfile;
  
  // Validações de entrada
  if (!objetivo || !experiencia || !equipamentos || !Array.isArray(equipamentos)) {
    console.error('Perfil de usuário incompleto:', userProfile);
    return null;
  }

  const config = configsPorObjetivo[objetivo];
  const divisao = divisoesDeTreino[tipoSplit];
  
  if (!config || !divisao) {
    console.error('Configuração inválida:', { objetivo, tipoSplit });
    return null;
  }

  // Verificar se a divisão é adequada para o nível do usuário
  if (!divisao.nivel_recomendado.includes(experiencia)) {
    console.warn(`Divisão ${tipoSplit} pode não ser ideal para nível ${experiencia}`);
  }

  // Verificar se a frequência é adequada para a divisão
  if (frequencia && !divisao.frequencia_recomendada.includes(frequencia)) {
    console.warn(`Frequência ${frequencia}x pode não ser ideal para divisão ${tipoSplit}`);
  }

  // Filtrar exercícios disponíveis baseado em experiência e equipamentos
  const dificuldadesPermitidas = {
    'iniciante': ['iniciante'],
    'intermediario': ['iniciante', 'intermediario'],
    'avancado': ['iniciante', 'intermediario', 'avancado']
  }[experiencia] || ['iniciante'];

  const exerciciosDisponiveis = exercicios.filter(ex =>
    (equipamentos.includes(ex.equipamento) || ex.equipamento === 'body_only') &&
    dificuldadesPermitidas.includes(ex.dificuldade)
  );

  if (exerciciosDisponiveis.length < 10) {
    console.warn('Poucos exercícios disponíveis com os equipamentos selecionados');
  }

  // Gerar programa otimizado
  const usadosGlobal = new Set(); // Para evitar repetição entre dias
  const programaFinal = divisao.dias.map((dia, index) => {
    const usadosLocal = new Set(); // Para este dia específico

    // Selecionar exercícios inteligentemente
    const exerciciosDoDia = selecionarExercicios(
      dia.musculos,
      exerciciosDisponiveis,
      objetivo,
      experiencia,
      equipamentos,
      usadosLocal
    );

    // Aplicar configurações de treino variadas
    const exerciciosFormatados = exerciciosDoDia.map((ex, exIndex) => {
      const isComposto = ex.tags?.includes('composto');
      const isPrioridade = dia.prioridade?.includes(ex.musculo_principal);

      // Séries: mais para exercícios compostos e músculos prioritários
      let series = escolherAleatorio(config.series);
      if (isComposto && isPrioridade) series = Math.max(series, 4);
      if (!isComposto && experiencia === 'iniciante') series = Math.min(series, 3);

      // Repetições: variar conforme posição no treino
      let repeticoes = escolherAleatorio(config.repeticoes);
      if (exIndex === 0 && isComposto) {
        // Primeiro exercício composto = menos reps, mais força
        repeticoes = objetivo === 'ganhar_massa' ? '6-8' : '8-10';
      }

      // Descanso: mais para exercícios compostos
      let descanso = escolherAleatorio(config.descanso);
      if (isComposto) descanso = Math.max(descanso, 90);
      if (!isComposto) descanso = Math.min(descanso, 75);

      // Cadência: variar conforme objetivo
      const cadencia = escolherAleatorio(config.cadencia);

      return {
        ...ex,
        series,
        repeticoes,
        descanso: `${descanso}s`,
        cadencia,
        carga: '___ kg',
        observacoes: generateObservacoes(ex, objetivo, experiencia)
      };
    });

    // Adicionar exercícios usados ao set global
    exerciciosDoDia.forEach(ex => usadosGlobal.add(ex.id));

    return {
      nome: dia.nome,
      exercicios: exerciciosFormatados,
      tempoEstimado: calcularTempoTreino(exerciciosFormatados),
      focoPrincipal: dia.prioridade?.[0] || dia.musculos[0]
    };
  });

  return {
    nomePrograma: `${divisao.nome} - ${objetivo.replace('_', ' ').toUpperCase()}`,
    divisao: programaFinal,
    objetivo,
    experiencia,
    equipamentos,
    metadados: {
      dataGeracao: new Date().toISOString(),
      versao: '2.0',
      totalExercicios: programaFinal.reduce((sum, dia) => sum + dia.exercicios.length, 0),
      tempoMedioTreino: Math.round(
        programaFinal.reduce((sum, dia) => sum + dia.tempoEstimado, 0) / programaFinal.length
      ),
      recomendacoes: gerarRecomendacoes(userProfile, divisao)
    }
  };
}

// Função para validar programa gerado
export function validarPrograma(programa) {
  if (!programa || !programa.divisao) return false;

  // Verificar se todos os dias têm exercícios
  const todosOsDiasTemExercicios = programa.divisao.every(dia => 
    dia.exercicios && dia.exercicios.length > 0
  );

  // Verificar se não há exercícios duplicados no mesmo dia
  const semDuplicatas = programa.divisao.every(dia => {
    const ids = dia.exercicios.map(ex => ex.id);
    return ids.length === new Set(ids).size;
  });

  return todosOsDiasTemExercicios && semDuplicatas;
}

// Função para estatísticas do programa
export function analisarPrograma(programa) {
  if (!programa || !programa.divisao) return null;

  const estatisticas = {
    totalDias: programa.divisao.length,
    totalExercicios: 0,
    exerciciosPorMusculo: {},
    tempoMedioTreino: 0,
    distribuicaoEquipamentos: {},
    distribuicaoDificuldade: {}
  };

  programa.divisao.forEach(dia => {
    estatisticas.totalExercicios += dia.exercicios.length;
    estatisticas.tempoMedioTreino += dia.tempoEstimado || 0;

    dia.exercicios.forEach(ex => {
      // Contar por músculo
      const musculo = ex.musculo_principal;
      estatisticas.exerciciosPorMusculo[musculo] = (estatisticas.exerciciosPorMusculo[musculo] || 0) + 1;

      // Contar por equipamento
      const equip = ex.equipamento;
      estatisticas.distribuicaoEquipamentos[equip] = (estatisticas.distribuicaoEquipamentos[equip] || 0) + 1;

      // Contar por dificuldade
      const dif = ex.dificuldade;
      estatisticas.distribuicaoDificuldade[dif] = (estatisticas.distribuicaoDificuldade[dif] || 0) + 1;
    });
  });

  estatisticas.tempoMedioTreino = Math.round(estatisticas.tempoMedioTreino / programa.divisao.length);

  return estatisticas;
}