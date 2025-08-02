import React, { useState } from 'react';

const QuestionarioTreino = ({ onProgramaGerado }) => {
  const [objetivo, setObjetivo] = useState('ganhar_massa');
  const [experiencia, setExperiencia] = useState('iniciante');
  const [equipamentos, setEquipamentos] = useState([]);
  const [frequencia, setFrequencia] = useState(3);
  const [split, setSplit] = useState('abc');

  const todosEquipamentos = [
    'barra', 'halteres', 'maquina', 'body_only', 'barra_fixa'
  ];

  const handleCheckboxChange = (equip) => {
    setEquipamentos(prev =>
      prev.includes(equip) ? prev.filter(e => e !== equip) : [...prev, equip]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validação básica
    if (equipamentos.length === 0) {
      alert('Por favor, selecione pelo menos um equipamento disponível.');
      return;
    }

    const perfil = {
      objetivo,
      experiencia,
      equipamentos,
      frequencia: parseInt(frequencia),
      split
    };
    
    console.log('Perfil enviado:', perfil); // Para debug
    onProgramaGerado(perfil);
  };

  // Função para recomendar split baseado na experiência e frequência
  const getRecomendacaoSplit = () => {
    const freq = parseInt(frequencia);
    
    if (experiencia === 'iniciante') {
      if (freq <= 3) return 'full_body ou ab';
      return 'ab';
    }
    
    if (experiencia === 'intermediario') {
      if (freq <= 3) return 'ab';
      if (freq <= 4) return 'abc ou abcd';
      return 'abcd';
    }
    
    if (experiencia === 'avancado') {
      if (freq <= 3) return 'abc';
      if (freq <= 5) return 'abcd';
      return 'abcde';
    }
    
    return 'abc';
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-6 mt-10">
      <h2 className="text-2xl font-bold mb-2 text-gray-800">Montar Treino Personalizado</h2>
      <p className="text-gray-600 mb-6">Preencha os dados abaixo para gerar seu programa de treino otimizado.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block font-medium text-gray-700 mb-2">Objetivo Principal:</label>
          <select 
            value={objetivo} 
            onChange={e => setObjetivo(e.target.value)} 
            className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ganhar_massa">💪 Ganhar Massa Muscular</option>
            <option value="definir">🎯 Definir e Tonificar</option>
            <option value="emagrecer">🔥 Emagrecer</option>
            <option value="manter">⚖️ Manter Forma Física</option>
          </select>
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-2">Nível de Experiência:</label>
          <select 
            value={experiencia} 
            onChange={e => setExperiencia(e.target.value)} 
            className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="iniciante">🌱 Iniciante (0-1 ano)</option>
            <option value="intermediario">🚀 Intermediário (1-3 anos)</option>
            <option value="avancado">⭐ Avançado (3+ anos)</option>
          </select>
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-2">Frequência Semanal:</label>
          <select 
            value={frequencia} 
            onChange={e => setFrequencia(e.target.value)} 
            className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="2">2x por semana</option>
            <option value="3">3x por semana</option>
            <option value="4">4x por semana</option>
            <option value="5">5x por semana</option>
            <option value="6">6x por semana</option>
          </select>
          <p className="text-sm text-gray-500 mt-1">
            💡 Recomendado para seu perfil: <strong>{getRecomendacaoSplit()}</strong>
          </p>
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-2">Equipamentos Disponíveis:</label>
          <div className="grid grid-cols-2 gap-3 mt-2">
            {todosEquipamentos.map(equip => (
              <label key={equip} className="inline-flex items-center p-2 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={equipamentos.includes(equip)}
                  onChange={() => handleCheckboxChange(equip)}
                  className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="text-sm font-medium">
                  {equip === 'barra' && '🏋️ Barras'}
                  {equip === 'halteres' && '🔩 Halteres'}
                  {equip === 'maquina' && '⚙️ Máquinas'}
                  {equip === 'body_only' && '🤸 Peso Corporal'}
                  {equip === 'barra_fixa' && '💪 Barra Fixa'}
                </span>
              </label>
            ))}
          </div>
          {equipamentos.length === 0 && (
            <p className="text-red-500 text-sm mt-2">⚠️ Selecione pelo menos um equipamento</p>
          )}
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-2">Divisão de Treino (Split):</label>
          <select 
            value={split} 
            onChange={e => setSplit(e.target.value)} 
            className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="full_body">🌟 Full Body (Corpo Inteiro)</option>
            <option value="ab">⬆️⬇️ Upper/Lower (AB)</option>
            <option value="abc">🔄 Push/Pull/Legs (ABC)</option>
            <option value="abcd">📋 ABCD (4 Divisões)</option>
            <option value="abcde">📊 ABCDE (5 Divisões)</option>
          </select>
          <div className="text-xs text-gray-500 mt-2 space-y-1">
            <p><strong>Full Body:</strong> Melhor para iniciantes (2-3x/semana)</p>
            <p><strong>AB:</strong> Superiores/Inferiores (3-4x/semana)</p>
            <p><strong>ABC:</strong> Empurrar/Puxar/Pernas (3-6x/semana)</p>
            <p><strong>ABCD:</strong> 4 grupos musculares (4-5x/semana)</p>
            <p><strong>ABCDE:</strong> 5 grupos específicos (5-6x/semana)</p>
          </div>
        </div>

        <button 
          type="submit" 
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-md hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-semibold text-lg shadow-lg"
        >
          🚀 Gerar Treino Personalizado
        </button>
      </form>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-blue-800 mb-2">💡 Dicas para melhor resultado:</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Selecione apenas equipamentos que você realmente tem acesso</li>
          <li>• Escolha uma frequência que consiga manter consistentemente</li>
          <li>• Iniciantes: comece com Full Body ou AB</li>
          <li>• O sistema otimizará automaticamente seu treino</li>
        </ul>
      </div>
    </div>
  );
};

export default QuestionarioTreino;