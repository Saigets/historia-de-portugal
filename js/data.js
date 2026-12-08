/* Project data. To add an era or a research topic, append an object to the matching array. */
window.PT = {};

/* Icons: inner markup of <svg viewBox="0 0 32 32">, drawn in the era colour */
PT.icons = {
  hand:'<path d="M11 28v-9l-3-4a2 2 0 0 1 3-2l2 2V6a2 2 0 0 1 4 0v8-10a2 2 0 0 1 4 0v10-8a2 2 0 0 1 4 0v14c0 5-3 8-7 8h-3"/>',
  hut:'<path d="M4 16 16 5l12 11"/><path d="M7 14v13h18V14"/><path d="M13 27v-7h6v7"/><circle cx="16" cy="16" r="13" stroke-dasharray="2 3"/>',
  column:'<path d="M6 7h20M8 7l2-3h12l2 3M9 10v15M14 10v15M18 10v15M23 10v15M6 25h20M4 28h24"/>',
  crown:'<path d="M5 24 3 10l7 6 6-9 6 9 7-6-2 14z"/><path d="M5 27h22"/>',
  moon:'<path d="M20 5a11 11 0 1 0 7 17 9 9 0 1 1-7-17z"/><path d="m24 9 1 2 2 .5-2 1 .5 2-1.5-1.5L22 14l.5-2-1.5-1.5 2-.2z"/>',
  castle:'<path d="M5 28V12h4v3h3v-3h4v3h4v-3h3v3h-0M23 12h4v16"/><path d="M5 12V8h4v4M23 12V8h4v4M13 28v-6a3 3 0 0 1 6 0v6M3 28h26"/><path d="M16 4v5M16 4h5l-2 1.5 2 1.5h-5"/>',
  tree:'<path d="M16 3 8 14h4l-6 8h20l-6-8h4z"/><path d="M16 22v7"/>',
  sword:'<path d="M24 4h4v4L13 23l-4-4z"/><path d="m7 17 8 8M9 23l-5 5M5 21l6 6"/>',
  ship:'<path d="M4 22h24l-4 6H8z"/><path d="M16 4v18M16 5c6 3 8 8 8 14h-8M16 7c-5 3-7 7-7 12h7"/>',
  flame:'<path d="M16 29c-6 0-9-4-9-9 0-6 5-9 6-15 3 3 4 6 4 9 2-1 3-3 3-5 3 3 5 7 5 11 0 5-3 9-9 9z"/><path d="M16 29c-2 0-4-2-4-4 0-3 2-4 3-7 2 2 5 4 5 7 0 2-2 4-4 4z"/>',
  crowns:'<path d="M3 20 2 10l5 4 3-6 3 6 4-4-1 10z"/><path d="M16 26l-1-10 5 4 3-6 3 6 4-4-1 10z" transform="translate(-1 0)"/>',
  key:'<circle cx="10" cy="16" r="6"/><path d="M16 16h13M24 16v5M28 16v4"/>',
  quake:'<path d="M3 16h4l2-6 3 12 3-16 3 18 3-12 2 4h6"/>',
  eagle:'<path d="M3 10c5 0 8 2 10 5l3-5 3 5c2-3 5-5 10-5-2 4-5 7-9 8l2 6h-12l2-6c-4-1-7-4-9-8z"/>',
  scroll:'<path d="M9 5h16v20a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-3h14v3a3 3 0 0 0 3 3"/><path d="M9 5a3 3 0 0 0-3 3v1h3M13 11h8M13 15h8"/>',
  flag:'<path d="M6 29V4"/><path d="M6 5h20v13H6"/><path d="M14 5v13"/><circle cx="14" cy="11.5" r="3"/>',
  lock:'<rect x="7" y="14" width="18" height="14" rx="2"/><path d="M11 14V9a5 5 0 0 1 10 0v5M16 19v4"/>',
  flower:'<path d="M16 15c-4-1-7-5-5-9 2 2 3 1 5-2 2 3 3 4 5 2 2 4-1 8-5 9z"/><path d="M16 15v14M16 24c-3-3-6-3-8-2M16 21c3-2 5-2 7-1"/>',
  stars:'<g>'+[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){var a=i*Math.PI/6;return '<circle cx="'+(16+10*Math.cos(a)).toFixed(1)+'" cy="'+(16+10*Math.sin(a)).toFixed(1)+'" r="1.6"/>'}).join('')+'</g>'
};

/* Large eras: the coloured strip under the timeline */
PT.eras = [
  {id:'antiga', n:'Древность', c:'#8a5a2b'},
  {id:'media', n:'Средние века', c:'#9b1d3c'},
  {id:'moderna', n:'Новое время', c:'#1a4fa0'},
  {id:'contemp', n:'Новейшее время', c:'#2d7a4b'}
];

/* Map places: [label, latitude, longitude]; islands use 0,0 and are drawn as insets */
PT.places = {
  coa:['Vale do Côa',41.08,-7.11], escoural:['Gruta do Escoural',38.55,-8.14],
  briteiros:['Citânia de Briteiros',41.53,-8.31], estrela:['Serra da Estrela',40.32,-7.61],
  braga:['Braga (Bracara Augusta)',41.55,-8.42], conimbriga:['Conímbriga',40.10,-8.49], evora:['Évora',38.57,-7.91], lisboa:['Lisboa',38.72,-9.14],
  silves:['Silves',37.19,-8.44], mertola:['Mértola',37.64,-7.66],
  guimaraes:['Guimarães',41.44,-8.29], coimbra:['Coimbra',40.21,-8.43], santarem:['Santarém',39.24,-8.69],
  faro:['Faro',37.02,-7.93], leiria:['Pinhal de Leiria',39.80,-8.95],
  aljubarrota:['Aljubarrota',39.57,-8.93],
  sagres:['Sagres',37.01,-8.94],
  vilavicosa:['Vila Viçosa',38.78,-7.42],
  mafra:['Mafra',38.94,-9.33], douro:['Alto Douro',41.19,-7.55], covilha:['Covilhã',40.28,-7.50], marinha:['Marinha Grande',39.75,-8.93],
  torres:['Linhas de Torres Vedras',39.09,-9.26], bucaco:['Buçaco',40.34,-8.37],
  porto:['Porto',41.15,-8.61], peniche:['Peniche',39.36,-9.38],
  madeira:['Madeira',0,0], acores:['Açores',0,0]
};

/* Timeline periods. `research` links to a research page when one exists */
PT.periods = [
  {id:'pre-historia', era:'antiga', icon:'hand', y:'≈ 25 000 до н. э.', n:'Первобытные люди', pt:'Pré-história',
   text:'Первые люди жили охотой, рыбалкой и собирательством. Позже, в неолите, появились земледелие, скотоводство и первые поселения. Остались наскальные рисунки и мегалиты — дольмены и менгиры.',
   facts:['<span class="yr">≈ 25 000 до н. э.</span> — гравюры на скалах в долине Côa (ЮНЕСКО, 1998)','Gruta do Escoural — пещера с рисунками на юге','Мегалиты Алентежу: Cromeleque dos Almendres у Эворы'],
   places:['coa','escoural']},
  {id:'castros', era:'antiga', icon:'hut', y:'I тыс. до н. э.', n:'Иберы и лузитаны', pt:'Povos ibéricos e castrejos',
   text:'На холмах строили укреплённые деревни — <b>castros</b> — с круглыми каменными домами. На побережье торговали финикийцы, греки и карфагеняне. Самый известный народ — <b>лузитаны</b>, их вождь <b>Viriato</b> воевал с римлянами.',
   facts:['Citânia de Briteiros — большой кастро на севере','<span class="yr">139 до н. э.</span> — гибель Вириато','Горы Herminios — нынешняя Serra da Estrela, родина лузитан'],
   places:['briteiros','estrela']},
  {id:'romanos', era:'antiga', icon:'column', y:'218 до н. э. – V в.', n:'Римляне', pt:'Romanização',
   text:'Римляне завоевали полуостров и создали провинцию <b>Лузитания</b>. Они принесли латынь (из неё вырос португальский язык), дороги, мосты, города, право и христианство.',
   facts:['Храм в Évora','Руины города Conímbriga','Bracara Augusta — нынешняя Braga, Olisipo — Lisboa'],
   places:['braga','conimbriga','evora','lisboa']},
  {id:'barbaros', era:'media', icon:'crown', y:'V – VIII в.', n:'Свевы и вестготы', pt:'Suevos e Visigodos',
   text:'После падения Рима пришли германские племена. <b>Свевы</b> создали королевство со столицей в Браге, потом его присоединили <b>вестготы</b>. Они приняли христианство и латинский язык.',
   facts:['<span class="yr">411</span> — королевство свевов','<span class="yr">585</span> — вестготы присоединяют свевов'],
   places:['braga']},
  {id:'muculmanos', era:'media', icon:'moon', y:'711 – 1249', n:'Мусульмане', pt:'Muçulmanos',
   text:'В <span class="yr">711</span> году на полуостров пришли мусульмане из Северной Африки. Они принесли новые культуры (апельсины, рис), водяные колёса, математику, арабские слова (azeite, alface, aldeia).',
   facts:['Silves — столица мусульманского Алгарве','Мечеть-церковь в Mértola','Слова на al-: algodão, almofada, armazém'],
   places:['silves','mertola','lisboa']},
  {id:'fundacao', era:'media', icon:'castle', y:'1096 – 1179', n:'Рождение Португалии', pt:'Formação de Portugal',
   text:'Во время <b>Реконкисты</b> (отвоевания земель у мусульман) появилось <b>Condado Portucalense</b>. <b>D. Afonso Henriques</b> победил при São Mamede и стал первым королём Португалии.',
   facts:['<span class="yr">1128</span> — битва при São Mamede у Guimarães, «колыбели Португалии»','<span class="yr">1143</span> — договор в Саморе: Португалия — королевство','<span class="yr">1147</span> — взяты Santarém и Lisboa','<span class="yr">1179</span> — папа признаёт короля'],
   places:['guimaraes','coimbra','santarem','lisboa']},
  {id:'dinis', era:'media', icon:'tree', y:'1249 – 1325', n:'Граница и D. Dinis', pt:'Conquista do Algarve e D. Dinis',
   text:'При D. Afonso III завоёван Алгарве — Португалия получила почти нынешние границы. Король <b>D. Dinis</b> развивал земледелие и торговлю, основал университет и сделал португальский официальным языком.',
   facts:['<span class="yr">1249</span> — взят Faro','<span class="yr">1290</span> — первый университет (позже в Coimbra)','<span class="yr">1297</span> — договор Alcanices: одна из самых старых границ Европы','Посадка Pinhal de Leiria'],
   places:['faro','coimbra','leiria']},
  {id:'crise', era:'media', icon:'sword', y:'1383 – 1385', n:'Кризис и Алжубаррота', pt:'Crise de 1383-1385',
   text:'Король D. Fernando умер без сына, и трон мог перейти к Кастилии. Народ и буржуазия поддержали <b>D. João, магистра Ависа</b>. Победа при Алжубарроте сохранила независимость.',
   facts:['<span class="yr">14 августа 1385</span> — битва при Aljubarrota','Nuno Álvares Pereira и «тактика квадрата»','В честь победы построен монастырь Batalha'],
   places:['aljubarrota','lisboa']},
  {id:'descobrimentos', era:'moderna', icon:'ship', y:'1415 – 1500', n:'Великие открытия', pt:'Descobrimentos',
   text:'Португальцы на <b>каравеллах</b> первыми из европейцев отправились вдоль Африки и открыли морской путь в Индию. Инфант <b>D. Henrique</b> организовывал плавания.',
   facts:['<span class="yr">1415</span> — взятие Сеуты','<span class="yr">1419–1427</span> — Мадейра и Азорские острова','<span class="yr">1488</span> — Бартоломеу Диаш огибает мыс Доброй Надежды','<span class="yr">1498</span> — Васко да Гама в Индии','<span class="yr">1500</span> — Педру Алвареш Кабрал в Бразилии'],
   places:['sagres','lisboa','madeira','acores']},
  {id:'inquisicao', era:'moderna', icon:'flame', y:'1536 – 1821', n:'Инквизиция', pt:'Intolerância religiosa e Inquisição',
   text:'В 1496–1497 годах король <b>D. Manuel I</b> заставил евреев креститься — так появились <b>«новые христиане»</b>. В 1536 году был создан церковный суд — <b>Инквизиция</b>. Почти три века он преследовал тех, кого считал врагами католической веры.',
   facts:['<span class="yr">1497</span> — насильственное крещение евреев','<span class="yr">1536</span> — создана Инквизиция','Аутодафе — публичные приговоры, например на Terreiro do Paço','Трибуналы в Lisboa, Coimbra, Évora и Гоа','<span class="yr">1821</span> — Инквизицию упразднили'],
   places:['lisboa','coimbra','evora'], research:'temas/inquisicao.html'},
  {id:'uniao', era:'moderna', icon:'crowns', y:'1580 – 1640', n:'Иберийская уния', pt:'União Ibérica',
   text:'Король D. Sebastião погиб в Марокко при Алкасер-Кибире (1578), не оставив детей. В 1580 году королём Португалии стал испанский король Филипп II — 60 лет у двух стран был общий король.',
   facts:['<span class="yr">1578</span> — Alcácer Quibir','<span class="yr">1580</span> — Филипп II (Filipe I de Portugal)','Легенда о «себастьянизме» — возвращении короля'],
   places:['lisboa']},
  {id:'restauracao', era:'moderna', icon:'key', y:'1640 – 1668', n:'Восстановление независимости', pt:'Restauração',
   text:'<span class="yr">1 декабря 1640</span> года заговорщики-дворяне в Лиссабоне провозгласили королём <b>D. João IV</b>, герцога Браганса. Затем 28 лет шла война с Испанией.',
   facts:['1 декабря — национальный праздник','Vila Viçosa — дворец герцогов Браганса','<span class="yr">1668</span> — Испания признаёт независимость'],
   places:['lisboa','vilavicosa']},
  {id:'seculo-xviii', era:'moderna', icon:'quake', y:'1706 – 1777', n:'Золото, землетрясение, Помбал', pt:'Portugal no século XVIII',
   text:'Золото Бразилии сделало короля <b>D. João V</b> очень богатым (монастырь-дворец в Мафре). При <b>D. José I</b> Лиссабон разрушило землетрясение 1755 года, а министр <b>маркиз де Помбал</b> провёл большие реформы.',
   facts:['Дворец-монастырь Mafra','<span class="yr">1 ноября 1755</span> — землетрясение в Лиссабоне','<span class="yr">1756</span> — Компания Alto Douro (портвейн)','Мануфактуры: стекло в Marinha Grande, сукно в Covilhã','<span class="yr">1772</span> — реформа Коимбрского университета'],
   places:['mafra','lisboa','douro','coimbra','covilha','marinha'], research:'temas/pombal.html'},
  {id:'invasoes', era:'contemp', icon:'eagle', y:'1807 – 1811', n:'Наполеоновские вторжения', pt:'Invasões francesas',
   text:'Наполеон трижды посылал армии в Португалию. Королевская семья уехала в Бразилию. Португальцы вместе с англичанами победили — помогли укрепления Линии Торреш-Ведраш.',
   facts:['<span class="yr">1807</span> — двор переезжает в Рио-де-Жанейро','<span class="yr">1810</span> — битва при Buçaco','Линии Torres Vedras защищали Лиссабон'],
   places:['torres','bucaco','porto','lisboa']},
  {id:'liberalismo', era:'contemp', icon:'scroll', y:'1820 – 1834', n:'Либеральная революция', pt:'Revolução Liberal',
   text:'В <span class="yr">1820</span> году в Порту началась революция за конституцию: власть короля ограничили законы и парламент (Cortes). В <span class="yr">1822</span> году Бразилия стала независимой.',
   facts:['<span class="yr">1822</span> — первая Конституция','<span class="yr">7 сентября 1822</span> — независимость Бразилии','<span class="yr">1832–1834</span> — гражданская война либералов и абсолютистов'],
   places:['porto','lisboa']},
  {id:'republica', era:'contemp', icon:'flag', y:'5.10.1910', n:'Республика', pt:'Implantação da República',
   text:'<span class="yr">5 октября 1910</span> года в Лиссабоне провозгласили <b>Республику</b>, король D. Manuel II уехал в изгнание. Появились новый флаг и гимн «A Portuguesa».',
   facts:['<span class="yr">1891</span> — первая попытка, восстание в Porto','<span class="yr">1911</span> — республиканская Конституция','Зелёно-красный флаг'],
   places:['lisboa','porto']},
  {id:'estado-novo', era:'contemp', icon:'lock', y:'1933 – 1974', n:'Новое государство', pt:'Estado Novo',
   text:'Диктатура <b>Салазара</b>: цензура, политическая полиция (PIDE), запрет партий. С 1961 года шла колониальная война в Африке.',
   facts:['<span class="yr">1933</span> — Конституция Estado Novo','Тюрьма-крепость Peniche для политзаключённых','<span class="yr">1961–1974</span> — колониальная война'],
   places:['lisboa','peniche']},
  {id:'25-abril', era:'contemp', icon:'flower', y:'25.4.1974', n:'Революция гвоздик', pt:'25 de Abril',
   text:'Военные из «Движения капитанов» свергли диктатуру почти без крови. Люди вставляли в ружья солдат красные гвоздики. Вернулись свобода и демократия, колонии получили независимость.',
   facts:['Капитан Salgueiro Maia привёл войска из Santarém','<span class="yr">1975</span> — первые свободные выборы','<span class="yr">1976</span> — демократическая Конституция'],
   places:['santarem','lisboa']},
  {id:'europa', era:'contemp', icon:'stars', y:'1986', n:'Португалия в Европе', pt:'Adesão à CEE',
   text:'<span class="yr">1 января 1986</span> года Португалия вступила в Европейское экономическое сообщество (сегодня — Евросоюз). С 2002 года в стране евро.',
   facts:['<span class="yr">1998</span> — Expo 98 в Лиссабоне','<span class="yr">2002</span> — евро вместо эскудо'],
   places:['lisboa','porto']}
];

/* Geography cards */
PT.geo = [
  {k:'Где находится', t:'На западе Пиренейского полуострова, на юго-западе Европы. Граничит только с Испанией; запад и юг омывает Атлантический океан.'},
  {k:'Из чего состоит', t:'Материковая часть и два архипелага в Атлантике: Açores и Madeira — автономные регионы.'},
  {k:'Рельеф', t:'Север и центр гористые, юг — равнины. Высшая точка материка — Serra da Estrela (1993 м), всей страны — гора Pico на Азорах (2351 м).'},
  {k:'Реки', t:'Главные реки начинаются в Испании: Minho, Douro, Tejo (самая длинная), Guadiana. Целиком португальская большая река — Mondego.'},
  {k:'Климат', t:'Средиземноморский: жаркое сухое лето, мягкая дождливая зима. На севере и в горах прохладнее и влажнее, на юге — жарче.'},
  {k:'Наследие ЮНЕСКО', t:'Например: гравюры долины Côa, исторический центр Évora, монастыри Batalha и Jerónimos, Alto Douro Vinhateiro.'}
];

/* Research pages: `file` is the page path; empty means the topic is still in progress */
PT.research = [
  {n:'Как правил маркиз де Помбал', d:'Экономика, власть короля, образование и общество в XVIII веке. Ответы на вопросы учебника, словарь, карточки.', file:'temas/pombal.html', icon:'quake', p:'seculo-xviii'},
  {n:'Инквизиция и религиозная нетерпимость', d:'Новые христиане, суд Святой службы, аутодафе и кого преследовали. Тест по вопросам учебника, словарь, карточки.', file:'temas/inquisicao.html', icon:'flame', p:'inquisicao'},
  {n:'Следующая тема', d:'Здесь появится новое изыскание. Добавь страницу в папку temas и запись в PT.research.', file:'', icon:'scroll'}
];

/* Simplified outline of mainland Portugal as [lat, lon], clockwise from Caminha */
PT.outline = [[41.87,-8.87],[42.06,-8.62],[42.13,-8.2],[42.15,-8.08],[41.9,-7.9],[41.86,-7.6],[41.95,-7.2],[41.98,-6.95],[41.95,-6.55],[41.68,-6.27],[41.45,-6.33],[41.2,-6.7],[41.03,-6.92],[40.65,-6.82],[40.3,-6.85],[40.0,-6.9],[39.67,-7.53],[39.45,-7.3],[39.0,-7.0],[38.8,-7.1],[38.45,-7.3],[38.2,-6.95],[37.95,-7.25],[37.55,-7.5],[37.18,-7.41],[37.08,-7.75],[37.0,-7.95],[37.1,-8.25],[37.1,-8.65],[37.02,-8.99],[37.3,-8.85],[37.75,-8.8],[38.1,-8.8],[38.45,-8.85],[38.42,-9.2],[38.7,-9.25],[38.78,-9.5],[39.1,-9.4],[39.37,-9.4],[39.6,-9.07],[40.15,-8.87],[40.65,-8.75],[41.15,-8.67],[41.7,-8.84]];

/* Main rivers as [name, [[lat, lon], ...]] */
PT.rivers = [
  ['Douro',[[41.14,-8.66],[41.1,-8.2],[41.16,-7.8],[41.18,-7.3],[41.05,-6.95],[41.4,-6.45],[41.6,-6.3]]],
  ['Tejo',[[38.7,-9.1],[38.98,-8.95],[39.42,-8.35],[39.47,-7.95],[39.63,-7.6]]],
  ['Guadiana',[[37.2,-7.42],[37.62,-7.66],[38.2,-7.45],[38.75,-7.15]]],
  ['Mondego',[[40.15,-8.85],[40.2,-8.43],[40.4,-7.95],[40.45,-7.55]]],
  ['Minho',[[41.87,-8.87],[42.06,-8.62],[42.13,-8.2]]]
];
