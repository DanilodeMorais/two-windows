/** Name in Portuguese = name in English (when it changes), country code, latitude, longitude, time zone, w when water belongs in the view, hills from 0 to 9. */
const LIST = `
São Paulo|BR|-23.55|-46.63|America/Sao_Paulo||4
Rio de Janeiro|BR|-22.91|-43.20|America/Sao_Paulo|w|9
Belém|BR|-1.46|-48.50|America/Belem|w|1
Canaã dos Carajás|BR|-6.50|-49.88|America/Belem||7
Parauapebas|BR|-6.07|-49.90|America/Belem||6
Marabá|BR|-5.37|-49.12|America/Belem|w|2
Santarém (Pará)|BR|-2.44|-54.71|America/Santarem|w|2
Brasília|BR|-15.79|-47.88|America/Sao_Paulo|w|1
Salvador|BR|-12.97|-38.50|America/Bahia|w|3
Fortaleza|BR|-3.72|-38.54|America/Fortaleza|w|1
Recife|BR|-8.05|-34.88|America/Recife|w|2
Natal|BR|-5.79|-35.21|America/Fortaleza|w|2
João Pessoa|BR|-7.12|-34.86|America/Fortaleza|w|1
Maceió|BR|-9.65|-35.71|America/Maceio|w|2
Aracaju|BR|-10.91|-37.07|America/Maceio|w|1
Teresina|BR|-5.09|-42.80|America/Fortaleza|w|1
São Luís|BR|-2.53|-44.30|America/Fortaleza|w|1
Manaus|BR|-3.12|-60.02|America/Manaus|w|1
Macapá|BR|0.03|-51.07|America/Belem|w|1
Boa Vista|BR|2.82|-60.67|America/Boa_Vista|w|2
Porto Velho|BR|-8.76|-63.90|America/Porto_Velho|w|1
Rio Branco|BR|-9.97|-67.81|America/Rio_Branco|w|1
Palmas|BR|-10.18|-48.33|America/Araguaina|w|5
Goiânia|BR|-16.69|-49.26|America/Sao_Paulo||2
Cuiabá|BR|-15.60|-56.10|America/Cuiaba||3
Campo Grande|BR|-20.44|-54.65|America/Campo_Grande||1
Belo Horizonte|BR|-19.92|-43.94|America/Sao_Paulo||7
Vitória|BR|-20.32|-40.34|America/Sao_Paulo|w|6
Curitiba|BR|-25.43|-49.27|America/Sao_Paulo||4
Florianópolis|BR|-27.60|-48.55|America/Sao_Paulo|w|7
Porto Alegre|BR|-30.03|-51.23|America/Sao_Paulo|w|3
Caxias do Sul|BR|-29.17|-51.18|America/Sao_Paulo||6
Campinas|BR|-22.91|-47.06|America/Sao_Paulo||2
Ribeirão Preto|BR|-21.18|-47.81|America/Sao_Paulo||2
Santos|BR|-23.96|-46.33|America/Sao_Paulo|w|7
Uberlândia|BR|-18.92|-48.28|America/Sao_Paulo||1
Imperatriz|BR|-5.53|-47.48|America/Fortaleza|w|1
Lisboa=Lisbon|PT|38.72|-9.14|Europe/Lisbon|w|4
Porto|PT|41.15|-8.61|Europe/Lisbon|w|4
Braga|PT|41.55|-8.43|Europe/Lisbon||5
Coimbra|PT|40.21|-8.43|Europe/Lisbon|w|4
Faro|PT|37.02|-7.93|Europe/Lisbon|w|2
Setúbal|PT|38.52|-8.89|Europe/Lisbon|w|5
Aveiro|PT|40.64|-8.65|Europe/Lisbon|w|1
Funchal|PT|32.65|-16.91|Atlantic/Madeira|w|9
Ponta Delgada|PT|37.74|-25.67|Atlantic/Azores|w|6
Madri=Madrid|ES|40.42|-3.70|Europe/Madrid||4
Barcelona|ES|41.39|2.17|Europe/Madrid|w|5
Valência=Valencia|ES|39.47|-0.38|Europe/Madrid|w|2
Sevilha=Seville|ES|37.39|-5.98|Europe/Madrid|w|1
Málaga|ES|36.72|-4.42|Europe/Madrid|w|7
Múrcia=Murcia|ES|37.99|-1.13|Europe/Madrid||5
Bilbao|ES|43.26|-2.93|Europe/Madrid|w|7
Palma de Mallorca=Palma|ES|39.57|2.65|Europe/Madrid|w|6
Paris|FR|48.86|2.35|Europe/Paris|w|1
Lyon|FR|45.76|4.84|Europe/Paris|w|4
Marselha=Marseille|FR|43.30|5.37|Europe/Paris|w|6
Londres=London|GB|51.51|-0.13|Europe/London|w|1
Manchester|GB|53.48|-2.24|Europe/London||2
Edimburgo=Edinburgh|GB|55.95|-3.19|Europe/London|w|6
Dublin|IE|53.35|-6.26|Europe/Dublin|w|3
Berlim=Berlin|DE|52.52|13.40|Europe/Berlin|w|0
Munique=Munich|DE|48.14|11.58|Europe/Berlin||7
Hamburgo=Hamburg|DE|53.55|9.99|Europe/Berlin|w|0
Frankfurt|DE|50.11|8.68|Europe/Berlin|w|3
Amsterdã=Amsterdam|NL|52.37|4.90|Europe/Amsterdam|w|0
Bruxelas=Brussels|BE|50.85|4.35|Europe/Brussels||1
Luxemburgo=Luxembourg|LU|49.61|6.13|Europe/Luxembourg||4
Zurique=Zurich|CH|47.37|8.54|Europe/Zurich|w|9
Genebra=Geneva|CH|46.20|6.14|Europe/Zurich|w|9
Viena=Vienna|AT|48.21|16.37|Europe/Vienna|w|3
Roma=Rome|IT|41.90|12.50|Europe/Rome||4
Milão=Milan|IT|45.46|9.19|Europe/Rome||6
Nápoles=Naples|IT|40.85|14.27|Europe/Rome|w|9
Atenas=Athens|GR|37.98|23.73|Europe/Athens|w|7
Praga=Prague|CZ|50.08|14.44|Europe/Prague|w|3
Varsóvia=Warsaw|PL|52.23|21.01|Europe/Warsaw|w|0
Budapeste=Budapest|HU|47.50|19.04|Europe/Budapest|w|4
Bucareste=Bucharest|RO|44.43|26.10|Europe/Bucharest||0
Kiev=Kyiv|UA|50.45|30.52|Europe/Kyiv|w|2
Estocolmo=Stockholm|SE|59.33|18.07|Europe/Stockholm|w|2
Oslo|NO|59.91|10.75|Europe/Oslo|w|7
Copenhague=Copenhagen|DK|55.68|12.57|Europe/Copenhagen|w|0
Helsinque=Helsinki|FI|60.17|24.94|Europe/Helsinki|w|1
Tromsø|NO|69.65|18.96|Europe/Oslo|w|9
Reykjavík|IS|64.15|-21.94|Atlantic/Reykjavik|w|8
Istambul=Istanbul|TR|41.01|28.98|Europe/Istanbul|w|4
Moscou=Moscow|RU|55.76|37.62|Europe/Moscow|w|1
Nova York=New York|US|40.71|-74.01|America/New_York|w|1
Newark|US|40.74|-74.17|America/New_York|w|1
Boston|US|42.36|-71.06|America/New_York|w|1
Washington|US|38.91|-77.04|America/New_York|w|1
Miami|US|25.76|-80.19|America/New_York|w|0
Orlando|US|28.54|-81.38|America/New_York|w|0
Atlanta|US|33.75|-84.39|America/New_York||2
Chicago|US|41.88|-87.63|America/Chicago|w|0
Austin|US|30.27|-97.74|America/Chicago|w|2
Houston|US|29.76|-95.37|America/Chicago||0
Dallas|US|32.78|-96.80|America/Chicago||0
Denver|US|39.74|-104.99|America/Denver||9
Phoenix|US|33.45|-112.07|America/Phoenix||7
Los Angeles|US|34.05|-118.24|America/Los_Angeles|w|7
São Francisco=San Francisco|US|37.77|-122.42|America/Los_Angeles|w|6
Seattle|US|47.61|-122.33|America/Los_Angeles|w|7
Honolulu|US|21.31|-157.86|Pacific/Honolulu|w|8
Anchorage|US|61.22|-149.90|America/Anchorage|w|9
Toronto|CA|43.65|-79.38|America/Toronto|w|0
Montreal|CA|45.50|-73.57|America/Toronto|w|3
Vancouver|CA|49.28|-123.12|America/Vancouver|w|9
Cidade do México=Mexico City|MX|19.43|-99.13|America/Mexico_City||8
Havana|CU|23.11|-82.37|America/Havana|w|1
Cidade do Panamá=Panama City|PA|8.98|-79.52|America/Panama|w|4
Bogotá|CO|4.71|-74.07|America/Bogota||9
Medellín|CO|6.24|-75.58|America/Bogota||9
Caracas|VE|10.48|-66.90|America/Caracas||9
Quito|EC|-0.18|-78.47|America/Guayaquil||9
Lima|PE|-12.05|-77.04|America/Lima|w|4
La Paz|BO|-16.49|-68.12|America/La_Paz||9
Assunção=Asunción|PY|-25.26|-57.58|America/Asuncion|w|1
Montevidéu=Montevideo|UY|-34.90|-56.16|America/Montevideo|w|1
Buenos Aires|AR|-34.60|-58.38|America/Argentina/Buenos_Aires|w|0
Córdoba|AR|-31.42|-64.18|America/Argentina/Cordoba||6
Santiago|CL|-33.45|-70.67|America/Santiago||9
Ushuaia|AR|-54.80|-68.30|America/Argentina/Ushuaia|w|9
Praia|CV|14.93|-23.51|Atlantic/Cape_Verde|w|6
Dacar=Dakar|SN|14.72|-17.47|Africa/Dakar|w|1
Bissau|GW|11.86|-15.60|Africa/Bissau|w|0
Casablanca|MA|33.57|-7.59|Africa/Casablanca|w|1
Lagos|NG|6.52|3.38|Africa/Lagos|w|0
Acra=Accra|GH|5.60|-0.19|Africa/Accra|w|1
São Tomé|ST|0.34|6.73|Africa/Sao_Tome|w|8
Luanda|AO|-8.84|13.23|Africa/Luanda|w|2
Kinshasa|CD|-4.33|15.31|Africa/Kinshasa|w|2
Maputo|MZ|-25.97|32.57|Africa/Maputo|w|0
Joanesburgo=Johannesburg|ZA|-26.20|28.05|Africa/Johannesburg||2
Cidade do Cabo=Cape Town|ZA|-33.92|18.42|Africa/Johannesburg|w|9
Nairóbi=Nairobi|KE|-1.29|36.82|Africa/Nairobi||4
Adis Abeba=Addis Ababa|ET|9.03|38.74|Africa/Addis_Ababa||7
Cairo|EG|30.04|31.24|Africa/Cairo|w|1
Jerusalém=Jerusalem|IL|31.77|35.21|Asia/Jerusalem||5
Beirute=Beirut|LB|33.89|35.50|Asia/Beirut|w|8
Dubai|AE|25.20|55.27|Asia/Dubai|w|0
Teerã=Tehran|IR|35.69|51.39|Asia/Tehran||9
Mumbai|IN|19.08|72.88|Asia/Kolkata|w|2
Délhi=Delhi|IN|28.61|77.21|Asia/Kolkata|w|0
Bangalore|IN|12.97|77.59|Asia/Kolkata||2
Katmandu=Kathmandu|NP|27.72|85.32|Asia/Kathmandu||9
Bangcoc=Bangkok|TH|13.76|100.50|Asia/Bangkok|w|0
Singapura=Singapore|SG|1.35|103.82|Asia/Singapore|w|1
Jacarta=Jakarta|ID|-6.21|106.85|Asia/Jakarta|w|2
Manila|PH|14.60|120.98|Asia/Manila|w|3
Hong Kong|HK|22.32|114.17|Asia/Hong_Kong|w|8
Macau|MO|22.20|113.54|Asia/Macau|w|3
Xangai=Shanghai|CN|31.23|121.47|Asia/Shanghai|w|0
Pequim=Beijing|CN|39.90|116.41|Asia/Shanghai||6
Seul=Seoul|KR|37.57|126.98|Asia/Seoul|w|7
Tóquio=Tokyo|JP|35.68|139.69|Asia/Tokyo|w|3
Osaka|JP|34.69|135.50|Asia/Tokyo|w|4
Nagoya|JP|35.18|136.91|Asia/Tokyo|w|3
Díli=Dili|TL|-8.56|125.57|Asia/Dili|w|9
Perth|AU|-31.95|115.86|Australia/Perth|w|1
Sydney|AU|-33.87|151.21|Australia/Sydney|w|3
Melbourne|AU|-37.81|144.96|Australia/Melbourne|w|1
Brisbane|AU|-27.47|153.03|Australia/Brisbane|w|3
Auckland|NZ|-36.85|174.76|Pacific/Auckland|w|4`;

export interface City { readonly id: string; readonly pt: string; readonly en: string; readonly country: string; readonly lat: number; readonly lon: number; readonly zone: string; readonly water: boolean; readonly hills: number }
export const plain = (text: string): string => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ø/g, 'o').replace(/Ø/g, 'O').toLowerCase();
export const CITIES: readonly City[] = LIST.trim().split('\n').map((line) => {
  const [names, country, lat, lon, zone, water, hills] = line.split('|') as [string, string, string, string, string, string, string], [pt, en = pt] = names.split('=') as [string, string?];
  return { id: plain(en).replace(/[^a-z]+/g, '-').replace(/-$/, ''), pt, en, country, lat: +lat, lon: +lon, zone, water: water === 'w', hills: +hills / 9 };
});
export const cityOf = (id: string): City | undefined => CITIES.find((city) => city.id === id);
export const nameOf = (city: City, lang: 'pt' | 'en'): string => city[lang];

/** Names that start with the text first, then names that contain it, in either language. */
export function find(text: string, lang: 'pt' | 'en'): readonly City[] {
  const wanted = plain(text.trim());
  const rank = (city: City): number => Math.min(...[city[lang], city.pt, city.en].map((name) => { const at = plain(name).indexOf(wanted); return at === 0 ? 0 : at > 0 ? (/[a-z]/.test(plain(name)[at - 1]!) ? 2 : 1) : 9; }));
  return CITIES.map((city) => ({ city, rank: rank(city) })).filter(({ rank }) => rank < 9).sort((a, b) => a.rank - b.rank || a.city[lang].localeCompare(b.city[lang], lang)).map(({ city }) => city);
}
/** The first city of the device's time zone, then any with the same hour. Nobody is asked where they are. */
export function guess(zone: string, time: number): City {
  const hour = (each: string): string => { try { return new Date(time).toLocaleString('en', { timeZone: each }); } catch { return ''; } };
  return CITIES.find((city) => city.zone === zone) ?? CITIES.find((city) => hour(city.zone) === hour(zone)) ?? CITIES[0]!;
}
