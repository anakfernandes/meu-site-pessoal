import AJ from "./AjurccPhotos";
import WIE from "./WiePhotos";

export const chapters = [
  {
    path: "/ajurcc",
    name: "AJURCC",
    tag: "Educação digital",
    image: AJ[6],
    tagline:
      "Das oficinas de informática à tutoria de duas turmas de front-end.",
    intro:
      "Comecei como educadora social na Associação de Juventudes Cultura e Cidadania. Na Paraíba, ensinei informática a jovens e adultos e acompanhei turmas que estavam dando os primeiros passos na programação.",
    sections: [
      {
        id: "em-poder-1",
        title: "Em Poder e Ação 1",
        tag: "Cinco comunidades da Paraíba",
        image: AJ[3],
        text: "Foi no Em Poder e Ação que comecei a ensinar informática básica. Na primeira edição, a equipe da AJURCC levou as oficinas a cinco comunidades da Paraíba.",
        note: "Em Boa Vista, participei de encontros com mulheres da comunidade quilombola de Santa Cruz. Na foto, a turma apresenta seus certificados ao lado da bandeira da comunidade.",
      },
      {
        id: "em-poder-2",
        title: "Em Poder e Ação 2",
        tag: "Campina Grande · PB",
        image: AJ[0],
        text: "A segunda edição aconteceu em Campina Grande. Como educadora, participei da formação de jovens e mulheres negras. Além das aulas de informática, realizamos rodas de conversa sobre direitos, ancestralidade e inclusão digital.",
        note: "Uma das parcerias da AJURCC na cidade foi com a Associação das Trabalhadoras Domésticas de Campina Grande.",
      },
      {
        title: "Oficinas em comunidades indígenas",
        tag: "Paraíba",
        image: AJ[17],
        text: "Como professora de informática básica, trabalhei com jovens e adultos em comunidades indígenas da Paraíba. Uma pergunta que levo dessas aulas para o meu trabalho com tecnologia é o que cada pessoa quer conseguir fazer por conta própria.",
      },
      {
        title: "Bolsa Futuro Digital",
        tag: "Tutoria de front-end",
        text: "Acompanhei duas turmas na trilha de front-end, em uma parceria entre AJURCC, Softex e MCTI. Entre os exercícios em JavaScript está o Botão da Sorte. A cada clique, uma nova mensagem aparece na tela.",
        href: "https://github.com/anakfernandes/Bolsa-Futuro-Digital-Trilha--Front-End/tree/main/botaoDaSorte",
        label: "Explorar o código do exercício",
        demo: true,
      },
    ],
    reflection:
      "O que uma turma de informática me ensina sobre desenvolver software? Nas duas situações, preciso ouvir antes de propor uma solução. É por isso que gosto de começar perguntando o que a pessoa quer fazer com aquela tecnologia.",
    albums: {
      "Em Poder e Ação": [0, 3, 4, 5, 7, 8, 9, 10, 12, 14, 15].map(
        (i) => AJ[i],
      ),
      "Oca dos Encantados": [AJ[17], AJ[18]],
      "Oficinas e encontros": [1, 2, 6, 11, 13, 16].map((i) => AJ[i]),
    },
  },
  {
    path: "/wie",
    name: "IEEE WIE UFCG",
    tag: "Voluntariado e liderança",
    image: WIE[0],
    tagline: "Três anos no Women in Engineering, de webmaster à presidência.",
    intro:
      "Entrei no Women in Engineering da UFCG para conhecer outras mulheres da engenharia e da computação. Em três anos de voluntariado, cuidei da presença digital do grupo, fui vice-presidente e depois presidente.",
    sections: [
      {
        title: "Da comunicação à presidência",
        tag: "Minha atuação",
        image: WIE[1],
        text: "Comecei como webmaster, divulgando o trabalho do grupo. Com o tempo, passei a organizar atividades e a representar o WIE UFCG em encontros com estudantes de outras universidades.",
        note: "Como presidente, liderei o projeto que conquistou o 2º lugar na categoria Projeto WIE do concurso Casos de Sucesso da Seção Nordeste Brasil do IEEE.",
      },
      {
        title: "Oficinas e ação social",
        tag: "Projetos da equipe",
        image: WIE[2],
        text: "Participei da organização de um workshop de Power BI e das visitas à Casa da Criança Dr. João Moura. Também apresentei as causas sociais apoiadas pelo grupo.",
      },
      {
        title: "Mulheres na inteligência artificial",
        tag: "Palestra",
        image: WIE[11],
        text: "Na UFCG, o grupo reuniu estudantes para discutir a participação das mulheres na inteligência artificial e os desafios de trabalhar na área.",
      },
      {
        title: "Encontro de ramos estudantis",
        tag: "IEEE · Encontro nacional",
        image: WIE[10],
        text: "Representei o WIE UFCG no encontro nacional do IEEE, onde conheci iniciativas de outros ramos estudantis e compartilhei as experiências do nosso grupo.",
      },
    ],
    // For each confirmed appearance, add { title, outlet, url, date }.
    media: [
      {
        title: "Mulheres se reúnem para debate sobre presença feminina em áreas de tecnologia",
        outlet: "JPB 2ª Edição · TV Paraíba",
        date: "4 abr 2025",
        url: "https://globoplay.globo.com/v/13491614/",
        label: "Assistir no Globoplay",
        duration: "3 min",
      },
      {
        title: "Como incentivar mais meninas a seguir carreira na ciência?",
        outlet: "Hora do Povo · TV Borborema",
        date: "12 fev 2025",
        description: "Como presidente do IEEE WIE UFCG, participei de uma entrevista com Délis Gonçalves, vice-presidente, e Vanessa Batista, tutora do grupo. Em celebração ao Dia Internacional das Mulheres e Meninas na Ciência, contamos como chegamos à tecnologia e conversamos sobre o apoio que faz diferença para quem está começando.",
        url: "https://www.youtube.com/watch?v=JyYK491tm5Q&t=280s",
        label: "Assistir à entrevista · 4min40s",
        reel: "https://www.instagram.com/reel/DF-xkJgpMDL/",
      },
    ],
    albums: {
      Eventos: [0, 3, 4, 7, 8, 10, 11].map((i) => WIE[i]),
      "Projetos e apresentações": [1, 2, 5, 6].map((i) => WIE[i]),
      Premiação: [WIE[9]],
    },
  },
  {
    path: "/kunumi",
    name: "Kunumi Colab",
    tag: "Pesquisa e desenvolvimento",
    tagline:
      "Agentes de IA e cidadania digital no projeto Agents4Good, na UFCG.",
    intro:
      "Em outubro de 2026, comecei como bolsista de Pesquisa, Desenvolvimento e Inovação na Kunumi Colab, na UFCG. Hoje faço parte da equipe de Cidadania Digital do Agents4Good.",
    sections: [
      {
        title: "Agents4Good",
        tag: "Cidadania digital",
        text: "Desenvolvo com a equipe um chatbot para responder a perguntas sobre política. Trabalho com Python, LangChain, LangGraph e APIs de modelos de linguagem.",
        note: "Uma das técnicas que usamos é a geração aumentada por recuperação (RAG). Antes de elaborar uma resposta, o sistema busca trechos de documentos que podem ajudar a responder à pergunta.",
        diagram: true,
      },
      {
        title: "Meu primeiro trimestre",
        tag: "Outubro a dezembro de 2026",
        moments: [
          [
            "Hackathon",
            "Nos meus primeiros meses na Kunumi, participei de um hackathon com a equipe.",
          ],
          [
            "Confraternização",
            "Fechamos o ano com um encontro da equipe da Kunumi Colab.",
          ],
        ],
      },
    ],
  },
];
