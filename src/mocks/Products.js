import prato1 from "../assets/Images/cardapio/lombo.jpg";
import prato2 from "../assets/Images/cardapio/carpaccio.jpg";
import prato3 from "../assets/Images/cardapio/tournedos.jpg";
import prato4 from "../assets/Images/cardapio/magret.jpg";
import prato5 from "../assets/Images/cardapio/tartar.jpeg";
import prato6 from "../assets/Images/cardapio/ceviche.jpg";
import prato7 from "../assets/Images/cardapio/salmão.jpg";
import prato8 from "../assets/Images/cardapio/bacalhau.jpg";
import prato9 from "../assets/Images/cardapio/tarte-cebola.jpg";
import prato10 from "../assets/Images/cardapio/ravioli.jpg";
import prato11 from "../assets/Images/cardapio/risoto-de-Limao.jpg";
import prato12 from "../assets/Images/cardapio/risoto.jpg";
import prato13 from "../assets/Images/cardapio/creme.jpg";
import prato14 from "../assets/Images/cardapio/tarte-pera.jpg";
import prato15 from "../assets/Images/cardapio/mousse.jpg";
import prato16 from "../assets/Images/cardapio/panna.jpg";

import bebidaLimonada from "../assets/Images/cardapio/limonada-suica.jpg";
import bebidaSoda from "../assets/Images/cardapio/soda-frutas-vermelhas.jpg";
import bebidaMaracuja from "../assets/Images/cardapio/suco-maracuja.jpg";
import bebidaMocktail from "../assets/Images/cardapio/mocktail-abacaxi-hortela.jpg";
import drinkMojito from "../assets/Images/cardapio/mojito.jpg";
import drinkAperol from "../assets/Images/cardapio/aperol-spritz.jpg";
import drinkMoscow from "../assets/Images/cardapio/moscow-mule.jpg";
import drinkNegroni from "../assets/Images/cardapio/negroni.jpg";

const itens = [
  {
    name: "Lombo de Cordeiro com Purê de Batata Doce e Redução de Vinho Tinto",
    description: "Fatias de lombo de cordeiro grelhadas ao ponto, servidas com um purê aveludado de batata doce. O prato é complementado com uma redução de vinho tinto, que traz uma profundidade de sabor irresistível.",
    img: prato1,
    alt: "lombo",
    category: "carnes",
    price: 79.9,
    id: 1
  },
  {
    name: "Carpaccio de Wagyu com Pesto de Manjericão e Lascas de Queijo Parmesão",
    description: "Finas fatias de carne de Wagyu, uma das mais nobres e suculentas, servidas cruas com pesto de manjericão, azeite de oliva extra virgem e lascas de queijo parmesão envelhecido, criando uma entrada fresca e saborosa.",
    img: prato2,
    alt: "carpaccio",
    category: "carnes",
    price: 89.9,
    id: 2
  },
  {
    name: "Tournedos Rossini com Foie Gras e Molho de Madeira ",
    description: "Medalhões de filé mignon, acompanhados de foie gras grelhado e cobertos com um molho enriquecido de vinho tinto e caldo de carne, criando um prato sofisticado e indulgente.",
    img: prato3,
    alt: "tournedos",
    category: "carnes",
    price: 119.9,
    id: 3
  },
  {
    name: "Magret de Pato com Molho de Laranja e Gengibre",
    description: "Peito de pato grelhado, servido com um molho agridoce de laranja e gengibre, acompanhado de purê de batata trufado e vegetais assados, proporcionando um equilíbrio entre doçura, acidez e riqueza.",
    img: prato4,
    alt: "magret",
    category: "carnes",
    price: 86.9,
    id: 4
  },
  {
    name: "Tartar de Atum com Abacate e Molho de Soja",
    description: "Uma apresentação elegante de atum fresco cortado em cubos, combinado com fatias de abacate cremoso. A receita é finalizada com um delicado molho de soja, um toque de pimenta e um fio de azeite trufado.",
    img: prato5,
    alt: "tartar",
    category: "DoMar",
    price: 140.9,
    id: 5
  },
  {
    name: "Ceviche de Peixe Branco com Manga e Pimenta Rosa",
    description: "Peixe branco fresco marinado em suco de limão e laranja, misturado com fatias finas de manga, coentro e pimenta rosa. Uma combinação refrescante e picante, servida em uma apresentação minimalista e sofisticada.",
    img: prato6,
    alt: "ceviche",
    category: "DoMar",
    price: 140.9,
    id: 6
  },
  {
    name: "Salmão Selvagem com Crosta de Ervas e Molho de Limão Siciliano",
    description: "Um filé de salmão selvagem grelhado, coberto com uma crosta crocante de ervas finas, acompanhado de um molho de limão siciliano, que acrescenta frescor e leveza ao prato.",
    img: prato7,
    alt: "salmão",
    category: "DoMar",
    price: 140.9,
    id: 7
  },
  {
    name: "Bacalhau com Crosta de Azeitonas Pretas e Purê de Couve-Flor",
    description: "Posta de bacalhau assada, coberta por uma crosta crocante de azeitonas pretas e servida com um purê suave de couve-flor, resultando em uma combinação perfeita de sabores salgados e cremosos.",
    img: prato8,
    alt: "bacalhau",
    category: "DoMar",
    price: 140.9,
    id: 8
  },
  {
    name: "Tarte Tatin de Cebolas Caramelizadas e Queijo de Cabra",
    description: "Uma variação da clássica tarte tatin, com cebolas caramelizadas e queijo de cabra cremoso, servida em uma crosta folhada crocante, criando uma combinação de sabores doces e salgados que encanta o paladar.",
    img: prato9,
    alt: "tarte",
    category: "vegetariano",
    price: 74.9,
    id: 9
  },
  {
    name: "Ravioli de Abóbora com Manteiga de Sálvia",
    description: "Ravioli de abóbora com molho de manteiga e sálvia, finalizado com amêndoas torradas e notas levemente adocicadas.",
    img: prato10,
    alt: "ravioli",
    category: "vegetariano",
    price: 74.9,
    id: 10
  },
  {
    name: "Risoto de Aspargos Verdes e Limão Siciliano com Amêndoas Tostadas",
    description: "Risoto cremoso de arroz arbóreo com aspargos e toque de limão siciliano, crocância de amêndoas tostadas e finalização com parmesão ou queijo vegano, resultando em um prato leve e sofisticado.",
    img: prato11,
    alt: "risoto-doce",
    category: "vegetariano",
    price: 74.9,
    id: 11
  },
  {
    name: "Risoto de Cogumelos Selvagens com Parmesão e Trufas",
    description: "Risoto de cogumelos silvestres com trufa negra e parmesão, cremoso e de textura refinada.",
    img: prato12,
    alt: "risoto",
    category: "vegetariano",
    price: 74.9,
    id: 12
  },
  {
    name: "Creme Brûlée de Baunilha Bourbon com Frutas Vermelhas",
    description: "Uma clássica sobremesa francesa, com creme de baunilha feito com fava de baunilha bourbon, coberto com uma crosta de açúcar queimado e servido com frutas vermelhas frescas, trazendo um contraste entre o crocante e o cremoso.",
    img: prato13,
    alt: "creme",
    category: "sobremesas",
    price: 74.9,
    id: 13
  },
  {
    name: "Tarte Tatin de Pera com Caramelo de Baunilha e Amêndoas Torradas",
    description: "Uma versão sofisticada da tarte tatin, com peras caramelizadas que ganham sabor doce e profundo. A massa folhada crocante e o caramelo de baunilha adicionam riqueza, enquanto as amêndoas torradas proporcionam crocância. Servida quente, é finalizada com creme fresco ou sorvete de baunilha, criando uma sobremesa irresistível.",
    img: prato14,
    alt: "tarte",
    category: "sobremesas",
    price: 74.9,
    id: 14
  },
  {
    name: "Mousse de Chocolate Amargo com Framboesas e Crocante de Avelã",
    description: "Uma mousse cremosa e leve feita com chocolate amargo de alta qualidade, que derrete na boca e combina perfeitamente com o toque ácido das framboesas frescas. O crocante de avelã adiciona uma textura surpreendente, contrastando com a suavidade da mousse. A mistura de sabores intensos e frescos torna essa sobremesa elegante e refinada, ideal para finalizar um jantar gourmet.",
    img: prato15,
    alt: "mousse",
    category: "sobremesas",
    price: 74.9,
    id: 15
  },
  {
    name: "Panna Cotta de Coco com Coulis de Manga e Hortelã",
    description: "Uma panna cotta leve e cremosa, feita com leite de coco, que oferece um sabor suave e exótico. A camada de coulis de manga fresca traz um equilíbrio doce e ácido, enquanto a hortelã fresca adiciona um toque refrescante ao prato. Essa sobremesa delicada e de apresentação impecável é perfeita para quem busca uma opção fresca e sofisticada, com uma combinação de sabores tropicais.",
    img: prato16,
    alt: "panna",
    category: "sobremesas",
    price: 74.9,
    id: 16
  },

  {
    name: "Limonada Suíça",
    description: "Bebida refrescante preparada com limão, gelo e toque cremoso.",
    img: bebidaLimonada,
    alt: "Limonada Suíça",
    category: "SemAlcool",
    price: 18.9,
    id: 17,
  },

  {
    name: "Soda Italiana de Frutas Vermelhas",
    description: "Combinação de água com gás e xarope de frutas vermelhas, servida com gelo.",
    img: bebidaSoda,
    alt: "Soda Italiana de Frutas Vermelhas",
    category: "SemAlcool",
    price: 21.9,
    id: 18,
  },

  {
    name: "Suco Tropical de Maracujá",
    description: "Suco de maracujá servido gelado, com sabor tropical e refrescante.",
    img: bebidaMaracuja,
    alt: "Suco Tropical de Maracujá",
    category: "SemAlcool",
    price: 16.9,
    id: 19,
  },

  {
    name: "Mocktail de Abacaxi com Hortelã",
    description: "Drink sem álcool à base de abacaxi, hortelã e gelo.",
    img: bebidaMocktail,
    alt: "Mocktail de Abacaxi com Hortelã",
    category: "SemAlcool",
    price: 24.9,
    id: 20,
  },

  {
    name: "Mojito",
    description: "Clássico drink preparado com rum, hortelã, limão, açúcar e água com gás.",
    img: drinkMojito,
    alt: "Mojito",
    category: "Drinks",
    price: 29.9,
    id: 21,
  },

  {
    name: "Aperol Spritz",
    description: "Coquetel com Aperol, espumante e água com gás, servido com gelo e laranja.",
    img: drinkAperol,
    alt: "Aperol Spritz",
    category: "Drinks",
    price: 32.9,
    id: 22,
  },

  {
    name: "Moscow Mule",
    description: "Drink preparado com vodka, limão e bebida de gengibre, servido em caneca de cobre.",
    img: drinkMoscow,
    alt: "Moscow Mule",
    category: "Drinks",
    price: 31.9,
    id: 23,
  },

  {
    name: "Negroni",
    description: "Coquetel clássico de gin, vermute tinto e bitter, com gelo e casca de laranja.",
    img: drinkNegroni,
    alt: "Negroni",
    category: "Drinks",
    price: 33.9,
    id: 24,
  },
];
export default itens;
