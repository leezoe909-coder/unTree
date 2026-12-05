export interface ChallengeBrief {
  id: string
  number: number
  title: string
  titleRu: string
  expert: string
  document: string
  dataPack: string
  event: string
  eventRu: string
  period: string
  pilotArea: string
  pilotAreaRu: string
  crs: string
  summary: string
  summaryRu: string
  metrics: string[]
  metricsRu: string[]
  datasets: string[]
  caveat: string
  caveatRu: string
  tags: string[]
}

export const CHALLENGE_BRIEFS: ChallengeBrief[] = [
  {
    id: 'flood-impact',
    number: 1,
    title: 'Flood Impact Analysis — Flood Extent and Exposed Assets',
    titleRu: 'Анализ последствий наводнения — зона затопления и уязвимые объекты',
    expert: 'Karlis Skuja',
    document: '/documents/flood-impact-analysis-sardoba.pdf',
    dataPack: 'uzspace_ch1_sardoba_flood_pack.zip (~88 MB)',
    event: 'Sardoba Dam Breach, Syrdarya Region, Uzbekistan',
    eventRu: 'Прорыв Сардобинского водохранилища, Сырдарьинская область, Узбекистан',
    period: 'Breach 1 May 2020 · SAR pre 23 Apr 2020 vs post 5 May 2020',
    pilotArea: 'Sardoba northern breach outflow plain, Syrdarya Region',
    pilotAreaRu: 'Северная зона вытекания прорыва Сардобы, Сырдарьинская область',
    crs: 'EPSG:32642 — WGS 84 / UTM Zone 42N',
    summary:
      'Map likely new flooding from a Sentinel-1A pre/post pair, subtract permanent water and reservoir drawdown, then estimate exposure of cropland and roads inside the pilot boundary.',
    summaryRu:
      'Построить карту вероятного нового затопления по паре Sentinel-1A до/после события, исключить постоянную воду и сработку водохранилища, затем оценить площадь уязвимых сельхозземель и дорог внутри пилотной границы.',
    metrics: [
      'Likely newly flooded area, ha',
      'Potentially exposed cropland, ha (ESA WorldCover 2020 class 40)',
      'Potentially exposed drivable roads, km',
      'Potentially exposed all mapped roads, km, with OSM highway-class breakdown',
      '36 validation points in 5 mutually exclusive diagnostic categories',
    ],
    metricsRu: [
      'Вероятная площадь нового затопления, га',
      'Потенциально уязвимые сельхозземли, га (ESA WorldCover 2020, класс 40)',
      'Потенциально уязвимые проезжие дороги, км',
      'Потенциально уязвимые все дороги, км, с разбивкой по классам OSM highway',
      '36 точек валидации в 5 взаимоисключающих диагностических категориях',
    ],
    datasets: [
      'Copernicus Sentinel-1A GRD VV/VH',
      'JRC Global Surface Water',
      'ESA WorldCover 2020',
      'OpenStreetMap roads',
      'Sentinel-2 L2A validation',
      'Copernicus DEM GLO-30 / HAND',
    ],
    caveat:
      'An asset inside the flood footprint is only potentially exposed, not confirmed damaged. Road exposure is indicative because current OSM geometry postdates May 2020.',
    caveatRu:
      'Объект внутри зоны затопления считается только потенциально уязвимым, а не подтверждённо повреждённым. Оценка дорог индикативна: текущая геометрия OSM появилась позже мая 2020 года.',
    tags: ['SAR', 'Flood', 'Exposure', 'Copernicus'],
  },
  {
    id: 'illegal-construction',
    number: 2,
    title: 'Illegal Construction Monitoring — Potentially Unpermitted Construction',
    titleRu: 'Мониторинг незаконного строительства — потенциально несогласованные работы',
    expert: 'Matīss Reinšmits',
    document: '/documents/illegal-construction-monitoring-tashkent.pdf',
    dataPack: 'uzspace_ch2_new_tashkent_pack.zip (~97 MB zip / ~114 MB unpacked)',
    event: 'Eastern Perimeter of Tashkent — “New Tashkent” / Yangi Toshkent',
    eventRu: 'Восточная окраина Ташкента — «Новый Ташкент» / Yangi Toshkent',
    period: 'Same-season Sentinel-2B comparison: 17 Aug 2023 vs 16 Aug 2025',
    pilotArea: 'Eastern Perimeter of Tashkent, approx. 527.0 km²',
    pilotAreaRu: 'Восточная окраина Ташкента, около 527,0 км²',
    crs: 'EPSG:32642 — WGS 84 / UTM Zone 42N',
    summary:
      'Compare two same-season Sentinel-2B periods to detect substantial construction-related physical change, group contiguous pixels, filter by a 1,000 m² minimum mapping unit, and rank sites for officer review.',
    summaryRu:
      'Сравнить два разновременных снимка Sentinel-2B в один сезон, найти существенные строительные изменения, сгруппировать смежные пиксели, отфильтровать участки меньше 1 000 м² и ранжировать их для проверки инспектором.',
    metrics: [
      'Total candidate change site count',
      'Total candidate change area, m² and ha',
      'Per-site area_m2 in the review queue',
      'Site-specific priority_reason for the top 20 ranked sites',
      '26 validation points in 5 mutually exclusive diagnostic categories',
    ],
    metricsRu: [
      'Общее количество участков-кандидатов',
      'Общая площадь изменений, м² и га',
      'Площадь area_m2 каждого участка в очереди проверки',
      'Индивидуальное обоснование priority_reason для топ-20 участков',
      '26 точек валидации в 5 взаимоисключающих диагностических категориях',
    ],
    datasets: [
      'Copernicus Sentinel-2B L2A, 10 m',
      'Sentinel-2 SCL cloud mask',
      'Sentinel-1 RTC (optional co-sensor)',
      'OpenStreetMap roads and buildings',
      'Copernicus GHSL / ESA WSF baselines',
      'Esri World Imagery Wayback',
    ],
    caveat:
      'Every alert must use status = requires_review. A detected change or a missing approval record never establishes that a site is illegal or unpermitted. Do not identify people or owners.',
    caveatRu:
      'Каждый алерт должен иметь статус requires_review. Обнаруженное изменение или отсутствие записи о согласовании не доказывает незаконность или несогласованность. Нельзя идентифицировать людей или владельцев.',
    tags: ['Change detection', 'Sentinel-2', 'Review queue', 'Legal guardrails'],
  },
  {
    id: 'urban-heat-islands',
    number: 3,
    title: 'Urban Heat Islands — An Urban Overheating Map',
    titleRu: 'Городские острова тепла — карта перегрева Ташкента',
    expert: 'Konstantin Kan',
    document: '/documents/urban-heat-islands-tashkent.pdf',
    dataPack: 'No local pack named — use USGS EarthExplorer, Google Earth Engine or CDSE',
    event: 'Tashkent city and administrative districts',
    eventRu: 'Город Ташкент и административные районы',
    period: '2–3 low-cloud summer Landsat scenes; multi-date / multi-year stability check',
    pilotArea: 'Tashkent city and districts',
    pilotAreaRu: 'Ташкент и его районы',
    crs: 'Landsat GeoTIFF + GeoJSON/SHP district boundaries; WGS 84 for web display',
    summary:
      'Map Land Surface Temperature from Landsat 8/9 thermal data, identify persistent hotspot zones, and quantify their relationship with vegetation, built-up density, roads, water and land cover.',
    summaryRu:
      'Построить карту температуры поверхности Земли (LST) по тепловым каналам Landsat 8/9, выделить устойчивые зоны перегрева и количественно связать их с растительностью, плотностью застройки, дорогами, водой и land cover.',
    metrics: [
      'Area and share of territory in elevated overheating zones',
      'Median and high-percentile LST by administrative district',
      'Hotspot anomaly relative to an urban or green reference',
      'Statistical relationship between LST and vegetation / built-up density',
      'Temporal persistence of hotspots across independent summer dates',
    ],
    metricsRu: [
      'Площадь и доля территории в зонах повышенного перегрева',
      'Медианная и высокоперцентильная LST по административным районам',
      'Аномалия горячих зон относительно городского или зелёного эталона',
      'Статистическая связь LST с растительностью и плотностью застройки',
      'Устойчивость горячих зон на нескольких независимых летних датах',
    ],
    datasets: [
      'Landsat 8/9 Collection 2 Level-2 ST_B10',
      'Landsat SR_B4 / SR_B5 / SR_B6 / QA_PIXEL',
      'Sentinel-2 L2A',
      'ESA WorldCover 2021',
      'OpenStreetMap buildings, roads, water, parks',
      'geoBoundaries districts',
    ],
    caveat:
      'This challenge analyses Land Surface Temperature (LST), not air temperature. Required conversion: DN × 0.00341802 + 149.0 − 273.15 = °C.',
    caveatRu:
      'Задача анализирует температуру поверхности Земли (LST), а не температуру воздуха. Обязательная формула: DN × 0.00341802 + 149.0 − 273.15 = °C.',
    tags: ['LST', 'Landsat', 'NDVI', 'Urban climate'],
  },
  {
    id: 'deforestation',
    number: 4,
    title: 'Deforestation Detection — Satellite Monitoring of Forest Loss and Degradation',
    titleRu: 'Обнаружение вырубки лесов — спутниковый мониторинг потерь и деградации',
    expert: 'Abrorbek Saidov',
    document: '/documents/deforestation-detection-uzbekistan.pdf',
    dataPack: 'No local pack named — use Copernicus, USGS, Hansen GFC and NASA FIRMS',
    event: 'Zaamin district (Jizzakh) and Bostanlyk district (Tashkent)',
    eventRu: 'Зааминский район (Джизак) и Бостанлыкский район (Ташкент)',
    period: '2018 vs 2025; mid-summer July–August composites; annual/monthly dating where feasible',
    pilotArea: 'Zaamin National Park / Zaamin district; Chimgan, Beldersay, Charvak basin',
    pilotAreaRu: 'Зааминский национальный парк и район; Чимган, Бельдерсай, бассейн Чарвака',
    crs: 'Sentinel-2 / Landsat native UTM; WGS 84 for web display',
    summary:
      'Detect forest loss at 0.1–0.5 ha scale between 2018 and 2025, date events, and classify probable causes such as logging, fire or natural degradation in mountain forest districts.',
    summaryRu:
      'Обнаруживать потери леса масштаба 0,1–0,5 га за 2018–2025 годы, датировать события и классифицировать вероятные причины — вырубку, пожар или естественную деградацию — в горных лесных районах.',
    metrics: [
      'Forest / non-forest map and 2018 vs 2025 forest-loss map',
      'Loss area by year and administrative / forest unit',
      'Vector loss layer with year, area and presumed_cause',
      'Accuracy vs Hansen GFC and ≥50 manual points: Precision, Recall, F1',
      'Optional near-real-time alerts on new Sentinel-2 acquisitions',
    ],
    metricsRu: [
      'Карта «лес / не лес» и карта потерь леса 2018 → 2025',
      'Площадь потерь по годам и административным / лесным единицам',
      'Векторный слой потерь с year, area и presumed_cause',
      'Точность против Hansen GFC и ≥50 ручных точек: Precision, Recall, F1',
      'Опциональные near-real-time алерты по новым снимкам Sentinel-2',
    ],
    datasets: [
      'Sentinel-2 L2A, 2017–present',
      'Landsat 5/7/8/9 C2 L2, 1984–present',
      'Hansen Global Forest Change',
      'GLAD / RADD alerts, Dynamic World',
      'ESA WorldCover 2020/2021',
      'Sentinel-1 GRD, NASA FIRMS, Copernicus DEM',
    ],
    caveat:
      'Absence of GLAD/RADD alerts does not establish absence of forest loss. Use mid-summer imagery to avoid snow and seasonal grass senescence.',
    caveatRu:
      'Отсутствие алертов GLAD/RADD не доказывает отсутствие потерь леса. Используйте середину лета, чтобы избежать снега и сезонного высыхания трав.',
    tags: ['Forest loss', 'NDVI', 'NBR', 'Time series'],
  },
]

export function challengeText(
  brief: ChallengeBrief,
  field: 'title' | 'event' | 'pilotArea' | 'summary' | 'caveat',
  lang: string,
): string {
  if (lang !== 'ru') return brief[field]
  const ruField = `${field}Ru` as keyof ChallengeBrief
  return (brief[ruField] as string | undefined) ?? brief[field]
}
