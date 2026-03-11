export interface PoliticalRepresentative {
  name: string
  role: string
}

export interface Country {
  name: string
  code: string
  continent: string
  joinedUN: number
  currentPresident: string
  pastPresidents: string[]
  governmentUrl: string
  representatives: PoliticalRepresentative[]
}

export const countriesRow1: Country[] = [
  {
    name: "Brasil",
    code: "br",
    continent: "América do Sul",
    joinedUN: 1945,
    currentPresident: "Luiz Inácio Lula da Silva",
    pastPresidents: ["Jair Bolsonaro", "Michel Temer", "Dilma Rousseff", "Luiz Inácio Lula da Silva", "Fernando Henrique Cardoso"],
    governmentUrl: "https://www.gov.br",
    representatives: [
      { name: "Luiz Inácio Lula da Silva", role: "Presidente da República" },
      { name: "Geraldo Alckmin", role: "Vice-Presidente" },
      { name: "Arthur Lira", role: "Presidente da Câmara dos Deputados" }
    ]
  },
  {
    name: "Estados Unidos",
    code: "us",
    continent: "América do Norte",
    joinedUN: 1945,
    currentPresident: "Joe Biden",
    pastPresidents: ["Donald Trump", "Barack Obama", "George W. Bush", "Bill Clinton", "George H. W. Bush"],
    governmentUrl: "https://www.usa.gov",
    representatives: [
      { name: "Joe Biden", role: "Presidente" },
      { name: "Kamala Harris", role: "Vice-Presidente" },
      { name: "Mike Johnson", role: "Presidente da Câmara dos Representantes" }
    ]
  },
  {
    name: "Reino Unido",
    code: "gb",
    continent: "Europa",
    joinedUN: 1945,
    currentPresident: "Keir Starmer (Primeiro-Ministro)",
    pastPresidents: ["Rishi Sunak", "Liz Truss", "Boris Johnson", "Theresa May", "David Cameron"],
    governmentUrl: "https://www.gov.uk",
    representatives: [
      { name: "Rei Charles III", role: "Monarca" },
      { name: "Keir Starmer", role: "Primeiro-Ministro" },
      { name: "Angela Rayner", role: "Vice-Primeira-Ministra" }
    ]
  },
  {
    name: "França",
    code: "fr",
    continent: "Europa",
    joinedUN: 1945,
    currentPresident: "Emmanuel Macron",
    pastPresidents: ["François Hollande", "Nicolas Sarkozy", "Jacques Chirac", "François Mitterrand", "Valéry Giscard d'Estaing"],
    governmentUrl: "https://www.gouvernement.fr",
    representatives: [
      { name: "Emmanuel Macron", role: "Presidente da República" },
      { name: "Gabriel Attal", role: "Primeiro-Ministro" },
      { name: "Gérard Larcher", role: "Presidente do Senado" }
    ]
  },
  {
    name: "Alemanha",
    code: "de",
    continent: "Europa",
    joinedUN: 1973,
    currentPresident: "Olaf Scholz (Chanceler)",
    pastPresidents: ["Angela Merkel", "Gerhard Schröder", "Helmut Kohl", "Helmut Schmidt", "Willy Brandt"],
    governmentUrl: "https://www.bundesregierung.de",
    representatives: [
      { name: "Frank-Walter Steinmeier", role: "Presidente Federal" },
      { name: "Olaf Scholz", role: "Chanceler Federal" },
      { name: "Bärbel Bas", role: "Presidente do Bundestag" }
    ]
  },
  {
    name: "Japão",
    code: "jp",
    continent: "Ásia",
    joinedUN: 1956,
    currentPresident: "Fumio Kishida (Primeiro-Ministro)",
    pastPresidents: ["Yoshihide Suga", "Shinzo Abe", "Yoshihiko Noda", "Naoto Kan", "Yukio Hatoyama"],
    governmentUrl: "https://www.japan.go.jp",
    representatives: [
      { name: "Imperador Naruhito", role: "Imperador" },
      { name: "Shigeru Ishiba", role: "Primeiro-Ministro" },
      { name: "Fukushiro Nukaga", role: "Presidente da Câmara dos Representantes" }
    ]
  },
  {
    name: "Polônia",
    code: "pl",
    continent: "Europa",
    joinedUN: 1945,
    currentPresident: "Andrzej Duda",
    pastPresidents: ["Bronisław Komorowski", "Lech Kaczyński", "Aleksander Kwaśniewski", "Lech Wałęsa", "Wojciech Jaruzelski"],
    governmentUrl: "https://www.gov.pl",
    representatives: [
      { name: "Andrzej Duda", role: "Presidente da República" },
      { name: "Donald Tusk", role: "Primeiro-Ministro" },
      { name: "Szymon Hołownia", role: "Presidente do Sejm" }
    ]
  },
  {
    name: "Grécia",
    code: "gr",
    continent: "Europa",
    joinedUN: 1945,
    currentPresident: "Katerina Sakellaropoulou",
    pastPresidents: ["Prokopis Pavlopoulos", "Karolos Papoulias", "Konstantinos Stephanopoulos", "Konstantinos Karamanlis", "Christos Sartzetakis"],
    governmentUrl: "https://www.gov.gr",
    representatives: [
      { name: "Katerina Sakellaropoulou", role: "Presidente da República" },
      { name: "Kyriakos Mitsotakis", role: "Primeiro-Ministro" },
      { name: "Konstantinos Tasoulas", role: "Presidente do Parlamento" }
    ]
  },
  {
    name: "Turquia",
    code: "tr",
    continent: "Europa/Ásia",
    joinedUN: 1945,
    currentPresident: "Recep Tayyip Erdoğan",
    pastPresidents: ["Abdullah Gül", "Ahmet Necdet Sezer", "Süleyman Demirel", "Turgut Özal", "Kenan Evren"],
    governmentUrl: "https://www.turkiye.gov.tr",
    representatives: [
      { name: "Recep Tayyip Erdoğan", role: "Presidente da República" },
      { name: "Cevdet Yılmaz", role: "Vice-Presidente" },
      { name: "Numan Kurtulmuş", role: "Presidente da Grande Assembleia Nacional" }
    ]
  },
]

export const countriesRow2: Country[] = [
  {
    name: "China",
    code: "cn",
    continent: "Ásia",
    joinedUN: 1945,
    currentPresident: "Xi Jinping",
    pastPresidents: ["Hu Jintao", "Jiang Zemin", "Yang Shangkun", "Li Xiannian", "Deng Xiaoping"],
    governmentUrl: "https://www.gov.cn",
    representatives: [
      { name: "Xi Jinping", role: "Presidente da República Popular" },
      { name: "Li Qiang", role: "Premier do Conselho de Estado" },
      { name: "Zhao Leji", role: "Presidente do Congresso Nacional do Povo" }
    ]
  },
  {
    name: "Índia",
    code: "in",
    continent: "Ásia",
    joinedUN: 1945,
    currentPresident: "Droupadi Murmu",
    pastPresidents: ["Ram Nath Kovind", "Pranab Mukherjee", "Pratibha Patil", "A.P.J. Abdul Kalam", "K.R. Narayanan"],
    governmentUrl: "https://www.india.gov.in",
    representatives: [
      { name: "Droupadi Murmu", role: "Presidente da Índia" },
      { name: "Narendra Modi", role: "Primeiro-Ministro" },
      { name: "Jagdeep Dhankhar", role: "Vice-Presidente" }
    ]
  },
  {
    name: "Rússia",
    code: "ru",
    continent: "Europa/Ásia",
    joinedUN: 1945,
    currentPresident: "Vladimir Putin",
    pastPresidents: ["Dmitry Medvedev", "Vladimir Putin", "Boris Yeltsin", "Mikhail Gorbachev", "Konstantin Chernenko"],
    governmentUrl: "http://government.ru",
    representatives: [
      { name: "Vladimir Putin", role: "Presidente da Federação Russa" },
      { name: "Mikhail Mishustin", role: "Primeiro-Ministro" },
      { name: "Valentina Matviyenko", role: "Presidente do Conselho da Federação" }
    ]
  },
  {
    name: "Canadá",
    code: "ca",
    continent: "América do Norte",
    joinedUN: 1945,
    currentPresident: "Justin Trudeau (Primeiro-Ministro)",
    pastPresidents: ["Stephen Harper", "Paul Martin", "Jean Chrétien", "Kim Campbell", "Brian Mulroney"],
    governmentUrl: "https://www.canada.ca",
    representatives: [
      { name: "Rei Charles III", role: "Monarca" },
      { name: "Justin Trudeau", role: "Primeiro-Ministro" },
      { name: "Mary Simon", role: "Governadora-Geral" }
    ]
  },
  {
    name: "Austrália",
    code: "au",
    continent: "Oceania",
    joinedUN: 1945,
    currentPresident: "Anthony Albanese (Primeiro-Ministro)",
    pastPresidents: ["Scott Morrison", "Malcolm Turnbull", "Tony Abbott", "Kevin Rudd", "Julia Gillard"],
    governmentUrl: "https://www.australia.gov.au",
    representatives: [
      { name: "Rei Charles III", role: "Monarca" },
      { name: "Anthony Albanese", role: "Primeiro-Ministro" },
      { name: "David Hurley", role: "Governador-Geral" }
    ]
  },
  {
    name: "México",
    code: "mx",
    continent: "América do Norte",
    joinedUN: 1945,
    currentPresident: "Claudia Sheinbaum",
    pastPresidents: ["Andrés Manuel López Obrador", "Enrique Peña Nieto", "Felipe Calderón", "Vicente Fox", "Ernesto Zedillo"],
    governmentUrl: "https://www.gob.mx",
    representatives: [
      { name: "Claudia Sheinbaum", role: "Presidente da República" },
      { name: "Ifigenia Martínez", role: "Presidente da Câmara dos Deputados" },
      { name: "Gerardo Fernández Noroña", role: "Presidente do Senado" }
    ]
  },
  {
    name: "Indonésia",
    code: "id",
    continent: "Ásia",
    joinedUN: 1950,
    currentPresident: "Prabowo Subianto",
    pastPresidents: ["Joko Widodo", "Susilo Bambang Yudhoyono", "Megawati Sukarnoputri", "Abdurrahman Wahid", "B.J. Habibie"],
    governmentUrl: "https://www.indonesia.go.id",
    representatives: [
      { name: "Prabowo Subianto", role: "Presidente da República" },
      { name: "Gibran Rakabuming Raka", role: "Vice-Presidente" },
      { name: "Puan Maharani", role: "Presidente da Câmara dos Representantes" }
    ]
  },
  {
    name: "Arábia Saudita",
    code: "sa",
    continent: "Ásia",
    joinedUN: 1945,
    currentPresident: "Salman bin Abdulaziz Al Saud (Rei)",
    pastPresidents: ["Abdullah bin Abdulaziz", "Fahd bin Abdulaziz", "Khalid bin Abdulaziz", "Faisal bin Abdulaziz", "Saud bin Abdulaziz"],
    governmentUrl: "https://www.my.gov.sa",
    representatives: [
      { name: "Salman bin Abdulaziz Al Saud", role: "Rei e Guardião das Duas Mesquitas Sagradas" },
      { name: "Mohammed bin Salman", role: "Príncipe Herdeiro e Primeiro-Ministro" },
      { name: "Abdulaziz bin Salman", role: "Ministro da Energia" }
    ]
  },
  {
    name: "Irã",
    code: "ir",
    continent: "Ásia",
    joinedUN: 1945,
    currentPresident: "Masoud Pezeshkian",
    pastPresidents: ["Ebrahim Raisi", "Hassan Rouhani", "Mahmoud Ahmadinejad", "Mohammad Khatami", "Akbar Hashemi Rafsanjani"],
    governmentUrl: "https://www.president.ir",
    representatives: [
      { name: "Ali Khamenei", role: "Líder Supremo" },
      { name: "Masoud Pezeshkian", role: "Presidente da República" },
      { name: "Mohammad Bagher Ghalibaf", role: "Presidente do Parlamento" }
    ]
  },
]

export const countriesRow3: Country[] = [
  {
    name: "Argentina",
    code: "ar",
    continent: "América do Sul",
    joinedUN: 1945,
    currentPresident: "Javier Milei",
    pastPresidents: ["Alberto Fernández", "Mauricio Macri", "Cristina Fernández de Kirchner", "Néstor Kirchner", "Eduardo Duhalde"],
    governmentUrl: "https://www.argentina.gob.ar",
    representatives: [
      { name: "Javier Milei", role: "Presidente da Nação" },
      { name: "Victoria Villarruel", role: "Vice-Presidente" },
      { name: "Martín Menem", role: "Presidente da Câmara dos Deputados" }
    ]
  },
  {
    name: "Itália",
    code: "it",
    continent: "Europa",
    joinedUN: 1955,
    currentPresident: "Sergio Mattarella",
    pastPresidents: ["Giorgio Napolitano", "Carlo Azeglio Ciampi", "Oscar Luigi Scalfaro", "Francesco Cossiga", "Sandro Pertini"],
    governmentUrl: "https://www.governo.it",
    representatives: [
      { name: "Sergio Mattarella", role: "Presidente da República" },
      { name: "Giorgia Meloni", role: "Presidente do Conselho de Ministros" },
      { name: "Lorenzo Fontana", role: "Presidente da Câmara dos Deputados" }
    ]
  },
  {
    name: "Espanha",
    code: "es",
    continent: "Europa",
    joinedUN: 1955,
    currentPresident: "Pedro Sánchez (Primeiro-Ministro)",
    pastPresidents: ["Mariano Rajoy", "José Luis Rodríguez Zapatero", "José María Aznar", "Felipe González", "Leopoldo Calvo-Sotelo"],
    governmentUrl: "https://www.lamoncloa.gob.es",
    representatives: [
      { name: "Rei Felipe VI", role: "Rei de Espanha" },
      { name: "Pedro Sánchez", role: "Presidente do Governo" },
      { name: "Francina Armengol", role: "Presidente do Congresso dos Deputados" }
    ]
  },
  {
    name: "Portugal",
    code: "pt",
    continent: "Europa",
    joinedUN: 1955,
    currentPresident: "Marcelo Rebelo de Sousa",
    pastPresidents: ["Aníbal Cavaco Silva", "Jorge Sampaio", "Mário Soares", "António Ramalho Eanes", "Francisco da Costa Gomes"],
    governmentUrl: "https://www.portugal.gov.pt",
    representatives: [
      { name: "Marcelo Rebelo de Sousa", role: "Presidente da República" },
      { name: "Luís Montenegro", role: "Primeiro-Ministro" },
      { name: "José Pedro Aguiar-Branco", role: "Presidente da Assembleia da República" }
    ]
  },
  {
    name: "Coreia do Sul",
    code: "kr",
    continent: "Ásia",
    joinedUN: 1991,
    currentPresident: "Yoon Suk-yeol",
    pastPresidents: ["Moon Jae-in", "Park Geun-hye", "Lee Myung-bak", "Roh Moo-hyun", "Kim Dae-jung"],
    governmentUrl: "https://www.korea.go.kr",
    representatives: [
      { name: "Yoon Suk-yeol", role: "Presidente da República" },
      { name: "Han Duck-soo", role: "Primeiro-Ministro" },
      { name: "Woo Won-shik", role: "Presidente da Assembleia Nacional" }
    ]
  },
  {
    name: "África do Sul",
    code: "za",
    continent: "África",
    joinedUN: 1945,
    currentPresident: "Cyril Ramaphosa",
    pastPresidents: ["Jacob Zuma", "Kgalema Motlanthe", "Thabo Mbeki", "Nelson Mandela", "F.W. de Klerk"],
    governmentUrl: "https://www.gov.za",
    representatives: [
      { name: "Cyril Ramaphosa", role: "Presidente da República" },
      { name: "Paul Mashatile", role: "Vice-Presidente" },
      { name: "Thoko Didiza", role: "Presidente da Assembleia Nacional" }
    ]
  },
  {
    name: "Chile",
    code: "cl",
    continent: "América do Sul",
    joinedUN: 1945,
    currentPresident: "Gabriel Boric",
    pastPresidents: ["Sebastián Piñera", "Michelle Bachelet", "Sebastián Piñera", "Michelle Bachelet", "Ricardo Lagos"],
    governmentUrl: "https://www.gob.cl",
    representatives: [
      { name: "Gabriel Boric", role: "Presidente da República" },
      { name: "Carolina Tohá", role: "Ministra do Interior" },
      { name: "Karol Cariola", role: "Presidente da Câmara dos Deputados" }
    ]
  },
  {
    name: "Colômbia",
    code: "co",
    continent: "América do Sul",
    joinedUN: 1945,
    currentPresident: "Gustavo Petro",
    pastPresidents: ["Iván Duque", "Juan Manuel Santos", "Álvaro Uribe", "Andrés Pastrana", "Ernesto Samper"],
    governmentUrl: "https://www.gov.co",
    representatives: [
      { name: "Gustavo Petro", role: "Presidente da República" },
      { name: "Francia Márquez", role: "Vice-Presidente" },
      { name: "Efraín Cepeda", role: "Presidente do Senado" }
    ]
  },
  {
    name: "Peru",
    code: "pe",
    continent: "América do Sul",
    joinedUN: 1945,
    currentPresident: "Dina Boluarte",
    pastPresidents: ["Pedro Castillo", "Francisco Sagasti", "Manuel Merino", "Martín Vizcarra", "Pedro Pablo Kuczynski"],
    governmentUrl: "https://www.gob.pe",
    representatives: [
      { name: "Dina Boluarte", role: "Presidente da República" },
      { name: "Gustavo Adrianzén", role: "Presidente do Conselho de Ministros" },
      { name: "Eduardo Salhuana", role: "Presidente do Congresso" }
    ]
  },
]

export const countriesRow4: Country[] = [
  {
    name: "Egito",
    code: "eg",
    continent: "África",
    joinedUN: 1945,
    currentPresident: "Abdel Fattah el-Sisi",
    pastPresidents: ["Mohamed Morsi", "Hosni Mubarak", "Anwar Sadat", "Gamal Abdel Nasser", "Muhammad Naguib"],
    governmentUrl: "https://www.egypt.gov.eg",
    representatives: [
      { name: "Abdel Fattah el-Sisi", role: "Presidente da República" },
      { name: "Mostafa Madbouly", role: "Primeiro-Ministro" },
      { name: "Hanafi Gebali", role: "Presidente da Câmara dos Representantes" }
    ]
  },
  {
    name: "Nigéria",
    code: "ng",
    continent: "África",
    joinedUN: 1960,
    currentPresident: "Bola Tinubu",
    pastPresidents: ["Muhammadu Buhari", "Goodluck Jonathan", "Umaru Yar'Adua", "Olusegun Obasanjo", "Sani Abacha"],
    governmentUrl: "https://www.nigeria.gov.ng",
    representatives: [
      { name: "Bola Tinubu", role: "Presidente da República Federal" },
      { name: "Kashim Shettima", role: "Vice-Presidente" },
      { name: "Godswill Akpabio", role: "Presidente do Senado" }
    ]
  },
  {
    name: "Suécia",
    code: "se",
    continent: "Europa",
    joinedUN: 1946,
    currentPresident: "Ulf Kristersson (Primeiro-Ministro)",
    pastPresidents: ["Magdalena Andersson", "Stefan Löfven", "Fredrik Reinfeldt", "Göran Persson", "Carl Bildt"],
    governmentUrl: "https://www.government.se",
    representatives: [
      { name: "Rei Carl XVI Gustaf", role: "Rei da Suécia" },
      { name: "Ulf Kristersson", role: "Primeiro-Ministro" },
      { name: "Andreas Norlén", role: "Presidente do Riksdag" }
    ]
  },
  {
    name: "Noruega",
    code: "no",
    continent: "Europa",
    joinedUN: 1945,
    currentPresident: "Jonas Gahr Støre (Primeiro-Ministro)",
    pastPresidents: ["Erna Solberg", "Jens Stoltenberg", "Kjell Magne Bondevik", "Thorbjørn Jagland", "Gro Harlem Brundtland"],
    governmentUrl: "https://www.regjeringen.no",
    representatives: [
      { name: "Rei Harald V", role: "Rei da Noruega" },
      { name: "Jonas Gahr Støre", role: "Primeiro-Ministro" },
      { name: "Masud Gharahkhani", role: "Presidente do Storting" }
    ]
  },
  {
    name: "Suíça",
    code: "ch",
    continent: "Europa",
    joinedUN: 2002,
    currentPresident: "Viola Amherd",
    pastPresidents: ["Alain Berset", "Ignazio Cassis", "Guy Parmelin", "Simonetta Sommaruga", "Ueli Maurer"],
    governmentUrl: "https://www.admin.ch",
    representatives: [
      { name: "Viola Amherd", role: "Presidente da Confederação" },
      { name: "Karin Keller-Sutter", role: "Vice-Presidente do Conselho Federal" },
      { name: "Eric Nussbaumer", role: "Presidente do Conselho Nacional" }
    ]
  },
  {
    name: "Holanda",
    code: "nl",
    continent: "Europa",
    joinedUN: 1945,
    currentPresident: "Dick Schoof (Primeiro-Ministro)",
    pastPresidents: ["Mark Rutte", "Jan Peter Balkenende", "Wim Kok", "Ruud Lubbers", "Dries van Agt"],
    governmentUrl: "https://www.government.nl",
    representatives: [
      { name: "Rei Willem-Alexander", role: "Rei dos Países Baixos" },
      { name: "Dick Schoof", role: "Primeiro-Ministro" },
      { name: "Martin Bosma", role: "Presidente da Câmara dos Representantes" }
    ]
  },
  {
    name: "Bélgica",
    code: "be",
    continent: "Europa",
    joinedUN: 1945,
    currentPresident: "Alexander De Croo (Primeiro-Ministro)",
    pastPresidents: ["Sophie Wilmès", "Charles Michel", "Elio Di Rupo", "Yves Leterme", "Guy Verhofstadt"],
    governmentUrl: "https://www.belgium.be",
    representatives: [
      { name: "Rei Philippe", role: "Rei dos Belgas" },
      { name: "Alexander De Croo", role: "Primeiro-Ministro" },
      { name: "Eliane Tillieux", role: "Presidente da Câmara dos Representantes" }
    ]
  },
  {
    name: "Áustria",
    code: "at",
    continent: "Europa",
    joinedUN: 1955,
    currentPresident: "Alexander Van der Bellen",
    pastPresidents: ["Heinz Fischer", "Thomas Klestil", "Kurt Waldheim", "Rudolf Kirchschläger", "Franz Jonas"],
    governmentUrl: "https://www.oesterreich.gv.at",
    representatives: [
      { name: "Alexander Van der Bellen", role: "Presidente Federal" },
      { name: "Karl Nehammer", role: "Chanceler Federal" },
      { name: "Wolfgang Sobotka", role: "Presidente do Conselho Nacional" }
    ]
  },
  {
    name: "Irlanda",
    code: "ie",
    continent: "Europa",
    joinedUN: 1955,
    currentPresident: "Michael D. Higgins",
    pastPresidents: ["Mary McAleese", "Mary Robinson", "Patrick Hillery", "Cearbhall Ó Dálaigh", "Erskine H. Childers"],
    governmentUrl: "https://www.gov.ie",
    representatives: [
      { name: "Michael D. Higgins", role: "Presidente da Irlanda" },
      { name: "Simon Harris", role: "Taoiseach (Primeiro-Ministro)" },
      { name: "Seán Ó Fearghaíl", role: "Presidente do Dáil Éireann" }
    ]
  },
]

export const allCountries: Country[] = [
  ...countriesRow1,
  ...countriesRow2,
  ...countriesRow3,
  ...countriesRow4,
]

export function getCountryByCode(code: string): Country | undefined {
  return allCountries.find(country => country.code === code)
}
