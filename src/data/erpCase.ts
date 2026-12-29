export const erpCase = {
  title: 'De 2 horas para 5 minutos na consulta de notas',
  highlight: 'Uma consulta de notas que levava 2 horas passou a levar 5 minutos',
  meta: {
    empresa: 'V360',
    periodo: 'Set 2024 a nov 2026',
    papel: 'Desenvolvedor full stack',
    tecnologias: 'Ruby on Rails, Sidekiq',
  },
  timeComparison: {
    beforeMinutes: 120,
    afterMinutes: 5,
    caption: 'Barras em escala real de tempo. Projeto feito na V360, com Ruby on Rails e Sidekiq.',
  },
  problema: 'O sistema consultava em lote o status das notas no ERP. A consulta chegava a 2 horas e esbarrava em timeout.',
  mudancas: [
    {
      titulo: 'Lotes menores',
      texto: 'Cada chamada passou a consultar menos notas, dentro do que o ERP conseguia responder.',
    },
    {
      titulo: 'Limite de tempo',
      texto: 'A consulta que demorava demais era encerrada, sem segurar as outras.',
    },
    {
      titulo: 'Match em outra ordem',
      texto:
        'A comparação entre o número do pedido e seus itens mudou de sequência e passou a encontrar o par mais cedo.',
    },
  ],
  resultado:
    'Também montei um catálogo de erros de integração. Com mensagens que apontam a causa, os chamados caíram 40% e o diagnóstico ficou mais rápido.',
}
