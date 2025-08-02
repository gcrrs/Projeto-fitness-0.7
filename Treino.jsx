import React, { useState } from 'react';
import { gerarProgramaAvancado, validarPrograma, analisarPrograma } from '../utils/geradorAvancado';
import ModalExercicio from './ModalExercicio.jsx';
import Card from './ui/Card.jsx';
import QuestionarioTreino from './QuestionarioTreino.jsx';
import ModalSubstituirExercicio from './ModalSubstituirExercicio.jsx';

const Treino = ({ userProfile }) => {
  const [programa, setPrograma] = useState(() => {
    const saved = localStorage.getItem('fitcoreProgramaTreino');
    return saved ? JSON.parse(saved) : null;
  });
  const [diaAtivo, setDiaAtivo] = useState(0);
  const [exercicioDetalhe, setExercicioDetalhe] = useState(null);
  const [exercicioSubstituir, setExercicioSubstituir] = useState(null);
  const [mostrarEstatisticas, setMostrarEstatisticas] = useState(false);

  const handleTrocarPrograma = () => {
    setPrograma(null);
    localStorage.removeItem('fitcoreProgramaTreino');
  };

  const handleSubstituirExercicio = (exAtual, novoEx) => {
    const novoPrograma = { ...programa };
    novoPrograma.divisao[diaAtivo].exercicios = novoPrograma.divisao[diaAtivo].exercicios.map(ex =>
      ex.id === exAtual.id ? { ...novoEx, series: exAtual.series, repeticoes: exAtual.repeticoes, descanso: exAtual.descanso, cadencia: exAtual.cadencia, carga: exAtual.carga } : ex
    );
    setPrograma(novoPrograma);
    setExercicioSubstituir(null);
    localStorage.setItem('fitcoreProgramaTreino', JSON.stringify(novoPrograma));
  };

  // Primeiro verifica se programa existe
  if (!programa) {
    return (
      <QuestionarioTreino
        onProgramaGerado={(perfil) => {
          console.log('Gerando programa com perfil:', perfil); // Debug
          
          const novo = gerarProgramaAvancado(perfil, perfil.split);
          console.log('Programa gerado:', novo); // Debug
          
          if (validarPrograma(novo)) {
            setPrograma(novo);
            localStorage.setItem('fitcoreProgramaTreino', JSON.stringify(novo));
            setDiaAtivo(0);
            
            // Mostrar estatísticas no console
            const stats = analisarPrograma(novo);
            console.log('Estatísticas do programa:', stats);
            
            // Mostrar recomendações se existirem
            if (novo.metadados?.recomendacoes?.length > 0) {
              console.log('Recomendações:', novo.metadados.recomendacoes);
            }
          } else {
            console.error('Programa inválido gerado');
            alert('Erro ao gerar programa. Verifique se selecionou equipamentos suficientes e tente novamente.');
          }
        }}
      />
    );
  }

  // Só depois verifica se a divisão existe
  if (!programa.divisao || !programa.divisao[diaAtivo]) {
    return (
      <div className="text-center mt-10">
        <p className="text-gray-600 mb-4">Erro ao carregar o treino.</p>
        <button 
          onClick={handleTrocarPrograma}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Criar Novo Treino
        </button>
      </div>
    );
  }

  const treinoDoDia = programa.divisao[diaAtivo];
  const estatisticas = analisarPrograma(programa);

  return (
    <>
      <Card>
        {/* Cabeçalho com informações do programa */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">{programa.nomePrograma}</h2>
            <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-2">
              <span>📊 {estatisticas?.totalExercicios} exercícios</span>
              <span>⏱️ ~{estatisticas?.tempoMedioTreino} min/treino</span>
              <span>🎯 {programa.objetivo?.replace('_', ' ')}</span>
              <span>📈 {programa.experiencia}</span>
            </div>
            <p className="text-gray-500 mt-1">Clique em um exercício para ver detalhes ou substituí-lo.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button 
              onClick={() => setMostrarEstatisticas(!mostrarEstatisticas)} 
              className="px-4 py-2 bg-blue-100 text-blue-800 text-sm font-semibold rounded-lg hover:bg-blue-200 transition-colors"
            >
              {mostrarEstatisticas ? 'Ocultar' : 'Ver'} Estatísticas
            </button>
            <button 
              onClick={handleTrocarPrograma} 
              className="px-4 py-2 bg-red-100 text-red-800 text-sm font-semibold rounded-lg hover:bg-red-200 transition-colors"
            >
              Criar Nova Ficha
            </button>
          </div>
        </div>

        {/* Estatísticas detalhadas (opcionais) */}
        {mostrarEstatisticas && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
            <h3 className="font-semibold text-gray-700 mb-3">📈 Estatísticas do Programa</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Total de Dias:</span>
                <p className="font-semibold">{estatisticas?.totalDias}</p>
              </div>
              <div>
                <span className="text-gray-600">Total Exercícios:</span>
                <p className="font-semibold">{estatisticas?.totalExercicios}</p>
              </div>
              <div>
                <span className="text-gray-600">Tempo Médio:</span>
                <p className="font-semibold">{estatisticas?.tempoMedioTreino} min</p>
              </div>
              <div>
                <span className="text-gray-600">Versão:</span>
                <p className="font-semibold">{programa.metadados?.versao || '1.0'}</p>
              </div>
            </div>
            
            {/* Recomendações */}
            {programa.metadados?.recomendacoes && programa.metadados.recomendacoes.length > 0 && (
              <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">💡 Recomendações Personalizadas:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  {programa.metadados.recomendacoes.map((rec, index) => (
                    <li key={index}>• {rec}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Navegação entre dias */}
        <div className="border-b border-gray-200 mb-4">
          <nav className="-mb-px flex space-x-6 overflow-x-auto">
            {programa.divisao.map((dia, index) => (
              <button 
                key={index} 
                onClick={() => setDiaAtivo(index)} 
                className={`whitespace-nowrap py-3 px-2 border-b-2 font-medium text-sm transition-colors ${
                  diaAtivo === index 
                    ? 'border-blue-500 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {dia.nome.split(' - ')[0]}
                <span className="block text-xs text-gray-400">
                  {dia.exercicios?.length} ex. • {dia.tempoEstimado}min
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Informações do treino do dia */}
        <div className="mb-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold text-gray-700">{treinoDoDia.nome}</h3>
            <div className="text-sm text-gray-500">
              <span>🎯 Foco: {treinoDoDia.focoPrincipal}</span>
            </div>
          </div>
        </div>

        {/* Tabela de exercícios */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Exercício
                </th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Séries
                </th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Reps
                </th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Descanso
                </th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Cadência
                </th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Carga
                </th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {treinoDoDia.exercicios.map((ex, index) => (
                <tr key={ex.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-start">
                      <span className="text-xs text-gray-400 mr-3 mt-1">{index + 1}.</span>
                      <div>
                        <div 
                          className="font-medium text-gray-800 cursor-pointer hover:text-blue-600 transition-colors" 
                          onClick={() => setExercicioDetalhe(ex)}
                        >
                          {ex.nome}
                        </div>
                        <div className="text-xs text-gray-500 capitalize mt-1">
                          {ex.musculo_principal} • {ex.equipamento.replace('_', ' ')}
                        </div>
                        {ex.observacoes && (
                          <div className="text-xs text-blue-600 mt-1" title={ex.observacoes}>
                            💡 {ex.observacoes.length > 30 ? ex.observacoes.substring(0, 30) + '...' : ex.observacoes}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="text-center font-medium">{ex.series}</td>
                  <td className="text-center">{ex.repeticoes}</td>
                  <td className="text-center">{ex.descanso}</td>
                  <td className="text-center text-xs">{ex.cadencia}</td>
                  <td className="text-center">
                    <input 
                      type="text" 
                      defaultValue={ex.carga}
                      className="w-16 text-center text-sm border rounded px-1 py-1"
                      placeholder="kg"
                    />
                  </td>
                  <td className="text-center">
                    <button 
                      onClick={() => setExercicioSubstituir(ex)} 
                      className="text-blue-600 hover:text-blue-800 hover:underline text-sm transition-colors"
                      title="Substituir exercício"
                    >
                      🔄
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Rodapé com informações do treino */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <strong>Tempo estimado:</strong> {treinoDoDia.tempoEstimado} minutos
            </div>
            <div>
              <strong>Exercícios:</strong> {treinoDoDia.exercicios.length}
            </div>
            <div>
              <strong>Gerado em:</strong> {new Date(programa.metadados?.dataGeracao || Date.now()).toLocaleDateString('pt-BR')}
            </div>
          </div>
        </div>
      </Card>

      {/* Modais */}
      {exercicioDetalhe && (
        <ModalExercicio 
          exercicio={exercicioDetalhe} 
          onClose={() => setExercicioDetalhe(null)} 
        />
      )}

      {exercicioSubstituir && (
        <ModalSubstituirExercicio
          exercicioOriginal={exercicioSubstituir}
          userProfile={userProfile}
          onClose={() => setExercicioSubstituir(null)}
          onSelect={(novoEx) => handleSubstituirExercicio(exercicioSubstituir, novoEx)}
        />
      )}
    </>
  );
};

export default Treino;