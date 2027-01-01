function Ce(e,a){let{act:t,since:r}=ye(e,a);return t==="arriving"||t==="resting"?e+Math.max(0,6.2-r):e+48-r+6.2}function ye(e,a){let t=((e-a*24)%48+48)%48,r=(i,n,o)=>({act:i,part:(t-n)/(o-n),since:t,left:o-t});return t<4.2?r("arriving",0,4.2):t<17?r("resting",4.2,17):t<21.3?r("leaving",17,21.3):r("away",21.3,48)}var J=[.1,.18,.4],fe=[.22,.38,.66],ee=[.07,.08,.14],be=[.72,.27,.14],qe=[.97,.9,.78],et=[.55,.47,.44],Z=e=>{let a=Math.sin(e*91.17)*43758.5453;return a-Math.floor(a)},Qe=e=>e*e*(3-2*e),ue=(e,a=0,t=1)=>Math.max(a,Math.min(t,e)),G=(e,a,t)=>[e[0]+(a[0]-e[0])*t,e[1]+(a[1]-e[1])*t,e[2]+(a[2]-e[2])*t],me=class{dabs=[];#e=0;x;y;size;lean;tick;light;constructor(a,t,r,i,n,o){this.x=a,this.y=t,this.size=r,this.lean=i,this.tick=n,this.light=o}dab(a,t,r,i,n,o){let c=++this.#e,f=(Z(c+this.tick*3.7)-.5)*.008,m=.9+.2*Z(c*1.7),d=Math.cos(this.lean),w=Math.sin(this.lean),x=a+f,A=t+f;this.dabs.push([this.x+(x*d-A*w)*this.size,this.y+(x*w+A*d)*this.size,r+this.lean,i*this.size,n*this.size,o[0]*this.light[0]*m,o[1]*this.light[1]*m,o[2]*this.light[2]*m])}line(a,t,r,i,n,o,c=0){let f=t[0]-a[0],m=t[1]-a[1],d=Math.atan2(m,f),w=Math.hypot(f,m);for(let x=0;x<r;x++){let A=(x+.5)/r,L=Math.sin(A*Math.PI)*c;this.dab(a[0]+f*A-m/w*L,a[1]+m*A+f/w*L,d+Math.cos(A*Math.PI)*c*2.4,w/r*.72,i+(n-i)*A,o)}}};function It(e,a,t,r,i){let n=.6-i*.35,o=[Math.cos(n),Math.sin(n)],c=[-o[1],o[0]],f=-.02,m=.225-i*.05,d=(y,E)=>[f+o[0]*y+c[0]*E,m+o[1]*y+c[1]*E];for(let y of[-.01,.055])e.line([y,.1],[y+.012,0],2,.011,.009,ee);for(let y of[-1,1])e.line(d(-.24,.02),d(-.78,.045*y+t),5,.02,.006,G(ee,J,.5),.02*y);for(let y=0;y<9;y++){let E=-.27+y*.062,k=(.135+r)*Math.sqrt(Math.max(.05,1-((E-.02)/.32)**2));for(let _=-3;_<=3;_++){let S=_/3,R=S>.25?G(J,fe,Z(y*7+_)*.55):E>.1&&S<.4?be:G(qe,[.86,.62,.46],ue(E*1.6+.1*Z(y+_))),[z,$]=d(E,S*k);e.dab(z,$,n+(Z(y*3+_)-.5)*.35,.056,.027,S<-.7?G(R,et,.35):R)}}for(let y=0;y<7;y++){let E=y/6;e.line(d(.13-E*.1,.105-E*.085),d(-.34-E*.24+E*E*.02,.085-E*.055),4,.027,.011,y<2?G(J,fe,.75):G(ee,J,1-E*.65),.018)}let[w,x]=d(.285,.035),A=a>=0?1:-1,L=Math.abs(a),g=(y,E,k,_,S,R)=>e.dab(w+y*A,x+E,A===1?k:Math.PI-k,_,S,R);for(let y=0;y<26;y++){let E=.112*Math.sqrt((y+.5)/26),k=y*2.4,_=Math.cos(k)*E,S=Math.sin(k)*E;g(_,S,.4+k*.1,.038,.024,S>_*.35+.004?G(J,fe,Z(y)*.7):be)}g(.075,.045,.3,.03,.016,be),g(.128*(.65+.35*L),.005,-.12,.044,.013,ee),g(.048,.026,0,.02,.018,ee),g(.054,.033,0,.0065,.006,[1.25,1.25,1.2])}function Nt(e,a,t){let r=t?J:G(et,ee,.35),i=t?ee:G(ee,J,.3);for(let n of[-1,1])e.line([.02*n,-.1],[.15*n,-.52+Math.abs(a)*.04],5,.024,.006,i,-.03*n);for(let n of[-1,1]){let o=[.3*n,.13+a*.16],c=[(.8-Math.abs(a)*.16)*n,-.1+a*.52];for(let f=2;f>=0;f--){let m=f*.058;e.line([.04*n,.05-m*1.3],[o[0],o[1]-m*1.25],4,.046,.044,f===0?i:G(r,t?fe:qe,f*.16)),e.line([o[0]-.02*n,o[1]-m*1.25],[c[0]-f*.09*n,c[1]+(f?.02:0)],5,.042,.012,f===0?i:r,.05*n)}}for(let n=0;n<24;n++){let o=Math.sqrt((n+.5)/24),c=n*2.4,f=Math.cos(c)*o*.085,m=Math.sin(c)*o*.165-.02;e.dab(f,m,Math.PI/2+f*2,.045,.024,t?G(J,fe,Z(n)*.8):m>.05?be:qe)}for(let n=0;n<10;n++){let o=n*2.4,c=.05*Math.sqrt((n+.5)/10);e.dab(Math.cos(o)*c,.145+Math.sin(o)*c,o,.032,.022,t?G(J,fe,.4):n%3?be:J)}t||e.dab(0,.135,Math.PI/2,.018,.011,ee)}function Fe(e,a,t,r,i=1){for(let n=-2;n<=2;n++)e.dab(a-Math.sin(r)*n*.022*i,t+Math.cos(r)*n*.022*i,r,.085*i,.016*i,[1.02,1,.94]);e.dab(a,t,r+.5,.05*i,.005*i,[.74,.72,.72]),e.dab(a,t,r-.5,.05*i,.005*i,[.74,.72,.72])}function tt({seconds:e,side:a,opening:[t,r,i,n],light:o,far:c,paper:f,hand:m=1}){let d=ye(e,a),w=Math.floor((e-a*(48/2))/48),x=D=>Z(w*13.1+a*5+D),A=Math.floor(e*9),L=Math.min(.245,t*.66),g=[m===1?-t*(.1+.16*x(1)):t*(.16+.16*x(1)),r-.04],y=[m*t*(-.34+.44*x(2)),n+(i-n)*(.38+.2*x(3))],E=[],k=D=>{E.push(...D.dabs)},_=f!==null&&e<f&&f-e<=6.2;if(f!==null&&e>=f){let D=new me(g[0]+L*.62,r-.05,L,0,A,o);Fe(D,0,.02,.12,1.25),k(D)}if(d.act==="away")return{dabs:E,turn:d,at:[0,0,0]};if(d.act==="resting"){let D=d.since-4.2,ce=5+x(4)*2,j=ue((D-ce)/.32),Y=Math.sin(j*Math.PI)*.16,q=g[0]+Qe(j)*L*.3*(x(5)>.5?1:-1),V=Math.floor((D+x(6))/1.15),Q=_||Z(V*3.3+w)>.36?1:-.9,oe=ue((17-d.since)/.5),ke=Math.exp(-D*5)*Math.cos(D*16),pe=new me(q,g[1]-L*.005,L,0,0,[1,1,1]);for(let re=0;re<6;re++)pe.dab(-.16+re*.065,-.012-.008*(re%2),0,.09,.016,G([o[0]*.34,o[1]*.34,o[2]*.42],c,.05));k(pe);let ne=new me(q,g[1]+(Y+ke*.03)*L,L,ke*.08,A,o);return It(ne,Q,.02*Math.sin(e*2.1)+(Z(V)>.7?.05*Math.sin(D*22)*Math.exp(-(D*.87%1)*4):0),.006*Math.sin(e*5.2),1-oe),_&&Fe(ne,.43,.37,.12,1.25),k(ne),{dabs:E,turn:d,at:[q,g[1]+L*.3,L]}}let S=d.act==="leaving",R=S?d.part:1-d.part,z=S?1+26*R**2.1:1+24*R**1.8,$=[g[0],g[1]+L*.24],W=Math.sin(R*Math.PI*(S?1.5:1.2))*t*(S?.55:-.5)*(1-R*.55),U=Math.sin(Math.min(1,R*1.7)*Math.PI)*(S?.055:.085),P=y[0]+($[0]-y[0])/z**.72+W,X=y[1]+($[1]-y[1])/z**.62+U,s=d.part*(S?21.3-17:4.2),u=S?15:13+9*(1-R),p=R>.3&&R<.52?.25:1,h=Math.sin(s*u)*p+(p<1?.3:0),I=L*1.02/z**.8,te=Math.cos(R*Math.PI*1.5)*(S?-.5:.42)*ue(R*5),F=Qe(ue((R-.35)/.65))*.62,H=new me(P,X,I,te,A,o);Nt(H,h,S),_&&!S&&Fe(H,0,-.25,.08,1.7);let le=ue((1-R)*9);return E.push(...H.dabs.map(([D,ce,j,Y,q,V,Q,oe])=>[D,ce,j,Y*le,Math.max(q,.0011)*le,V+(c[0]-V)*F,Q+(c[1]-Q)*F,oe+(c[2]-oe)*F])),{dabs:E,turn:d,at:[P,X,I]}}var Dt=`
S\xE3o Paulo|BR|-23.55|-46.63|America/Sao_Paulo||4
Rio de Janeiro|BR|-22.91|-43.20|America/Sao_Paulo|w|9
Bel\xE9m|BR|-1.46|-48.50|America/Belem|w|1
Cana\xE3 dos Caraj\xE1s|BR|-6.50|-49.88|America/Belem||7
Parauapebas|BR|-6.07|-49.90|America/Belem||6
Marab\xE1|BR|-5.37|-49.12|America/Belem|w|2
Santar\xE9m (Par\xE1)|BR|-2.44|-54.71|America/Santarem|w|2
Bras\xEDlia|BR|-15.79|-47.88|America/Sao_Paulo|w|1
Salvador|BR|-12.97|-38.50|America/Bahia|w|3
Fortaleza|BR|-3.72|-38.54|America/Fortaleza|w|1
Recife|BR|-8.05|-34.88|America/Recife|w|2
Natal|BR|-5.79|-35.21|America/Fortaleza|w|2
Jo\xE3o Pessoa|BR|-7.12|-34.86|America/Fortaleza|w|1
Macei\xF3|BR|-9.65|-35.71|America/Maceio|w|2
Aracaju|BR|-10.91|-37.07|America/Maceio|w|1
Teresina|BR|-5.09|-42.80|America/Fortaleza|w|1
S\xE3o Lu\xEDs|BR|-2.53|-44.30|America/Fortaleza|w|1
Manaus|BR|-3.12|-60.02|America/Manaus|w|1
Macap\xE1|BR|0.03|-51.07|America/Belem|w|1
Boa Vista|BR|2.82|-60.67|America/Boa_Vista|w|2
Porto Velho|BR|-8.76|-63.90|America/Porto_Velho|w|1
Rio Branco|BR|-9.97|-67.81|America/Rio_Branco|w|1
Palmas|BR|-10.18|-48.33|America/Araguaina|w|5
Goi\xE2nia|BR|-16.69|-49.26|America/Sao_Paulo||2
Cuiab\xE1|BR|-15.60|-56.10|America/Cuiaba||3
Campo Grande|BR|-20.44|-54.65|America/Campo_Grande||1
Belo Horizonte|BR|-19.92|-43.94|America/Sao_Paulo||7
Vit\xF3ria|BR|-20.32|-40.34|America/Sao_Paulo|w|6
Curitiba|BR|-25.43|-49.27|America/Sao_Paulo||4
Florian\xF3polis|BR|-27.60|-48.55|America/Sao_Paulo|w|7
Porto Alegre|BR|-30.03|-51.23|America/Sao_Paulo|w|3
Caxias do Sul|BR|-29.17|-51.18|America/Sao_Paulo||6
Campinas|BR|-22.91|-47.06|America/Sao_Paulo||2
Ribeir\xE3o Preto|BR|-21.18|-47.81|America/Sao_Paulo||2
Santos|BR|-23.96|-46.33|America/Sao_Paulo|w|7
Uberl\xE2ndia|BR|-18.92|-48.28|America/Sao_Paulo||1
Imperatriz|BR|-5.53|-47.48|America/Fortaleza|w|1
Lisboa=Lisbon|PT|38.72|-9.14|Europe/Lisbon|w|4
Porto|PT|41.15|-8.61|Europe/Lisbon|w|4
Braga|PT|41.55|-8.43|Europe/Lisbon||5
Coimbra|PT|40.21|-8.43|Europe/Lisbon|w|4
Faro|PT|37.02|-7.93|Europe/Lisbon|w|2
Set\xFAbal|PT|38.52|-8.89|Europe/Lisbon|w|5
Aveiro|PT|40.64|-8.65|Europe/Lisbon|w|1
Funchal|PT|32.65|-16.91|Atlantic/Madeira|w|9
Ponta Delgada|PT|37.74|-25.67|Atlantic/Azores|w|6
Madri=Madrid|ES|40.42|-3.70|Europe/Madrid||4
Barcelona|ES|41.39|2.17|Europe/Madrid|w|5
Val\xEAncia=Valencia|ES|39.47|-0.38|Europe/Madrid|w|2
Sevilha=Seville|ES|37.39|-5.98|Europe/Madrid|w|1
M\xE1laga|ES|36.72|-4.42|Europe/Madrid|w|7
M\xFArcia=Murcia|ES|37.99|-1.13|Europe/Madrid||5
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
Amsterd\xE3=Amsterdam|NL|52.37|4.90|Europe/Amsterdam|w|0
Bruxelas=Brussels|BE|50.85|4.35|Europe/Brussels||1
Luxemburgo=Luxembourg|LU|49.61|6.13|Europe/Luxembourg||4
Zurique=Zurich|CH|47.37|8.54|Europe/Zurich|w|9
Genebra=Geneva|CH|46.20|6.14|Europe/Zurich|w|9
Viena=Vienna|AT|48.21|16.37|Europe/Vienna|w|3
Roma=Rome|IT|41.90|12.50|Europe/Rome||4
Mil\xE3o=Milan|IT|45.46|9.19|Europe/Rome||6
N\xE1poles=Naples|IT|40.85|14.27|Europe/Rome|w|9
Atenas=Athens|GR|37.98|23.73|Europe/Athens|w|7
Praga=Prague|CZ|50.08|14.44|Europe/Prague|w|3
Vars\xF3via=Warsaw|PL|52.23|21.01|Europe/Warsaw|w|0
Budapeste=Budapest|HU|47.50|19.04|Europe/Budapest|w|4
Bucareste=Bucharest|RO|44.43|26.10|Europe/Bucharest||0
Kiev=Kyiv|UA|50.45|30.52|Europe/Kyiv|w|2
Estocolmo=Stockholm|SE|59.33|18.07|Europe/Stockholm|w|2
Oslo|NO|59.91|10.75|Europe/Oslo|w|7
Copenhague=Copenhagen|DK|55.68|12.57|Europe/Copenhagen|w|0
Helsinque=Helsinki|FI|60.17|24.94|Europe/Helsinki|w|1
Troms\xF8|NO|69.65|18.96|Europe/Oslo|w|9
Reykjav\xEDk|IS|64.15|-21.94|Atlantic/Reykjavik|w|8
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
S\xE3o Francisco=San Francisco|US|37.77|-122.42|America/Los_Angeles|w|6
Seattle|US|47.61|-122.33|America/Los_Angeles|w|7
Honolulu|US|21.31|-157.86|Pacific/Honolulu|w|8
Anchorage|US|61.22|-149.90|America/Anchorage|w|9
Toronto|CA|43.65|-79.38|America/Toronto|w|0
Montreal|CA|45.50|-73.57|America/Toronto|w|3
Vancouver|CA|49.28|-123.12|America/Vancouver|w|9
Cidade do M\xE9xico=Mexico City|MX|19.43|-99.13|America/Mexico_City||8
Havana|CU|23.11|-82.37|America/Havana|w|1
Cidade do Panam\xE1=Panama City|PA|8.98|-79.52|America/Panama|w|4
Bogot\xE1|CO|4.71|-74.07|America/Bogota||9
Medell\xEDn|CO|6.24|-75.58|America/Bogota||9
Caracas|VE|10.48|-66.90|America/Caracas||9
Quito|EC|-0.18|-78.47|America/Guayaquil||9
Lima|PE|-12.05|-77.04|America/Lima|w|4
La Paz|BO|-16.49|-68.12|America/La_Paz||9
Assun\xE7\xE3o=Asunci\xF3n|PY|-25.26|-57.58|America/Asuncion|w|1
Montevid\xE9u=Montevideo|UY|-34.90|-56.16|America/Montevideo|w|1
Buenos Aires|AR|-34.60|-58.38|America/Argentina/Buenos_Aires|w|0
C\xF3rdoba|AR|-31.42|-64.18|America/Argentina/Cordoba||6
Santiago|CL|-33.45|-70.67|America/Santiago||9
Ushuaia|AR|-54.80|-68.30|America/Argentina/Ushuaia|w|9
Praia|CV|14.93|-23.51|Atlantic/Cape_Verde|w|6
Dacar=Dakar|SN|14.72|-17.47|Africa/Dakar|w|1
Bissau|GW|11.86|-15.60|Africa/Bissau|w|0
Casablanca|MA|33.57|-7.59|Africa/Casablanca|w|1
Lagos|NG|6.52|3.38|Africa/Lagos|w|0
Acra=Accra|GH|5.60|-0.19|Africa/Accra|w|1
S\xE3o Tom\xE9|ST|0.34|6.73|Africa/Sao_Tome|w|8
Luanda|AO|-8.84|13.23|Africa/Luanda|w|2
Kinshasa|CD|-4.33|15.31|Africa/Kinshasa|w|2
Maputo|MZ|-25.97|32.57|Africa/Maputo|w|0
Joanesburgo=Johannesburg|ZA|-26.20|28.05|Africa/Johannesburg||2
Cidade do Cabo=Cape Town|ZA|-33.92|18.42|Africa/Johannesburg|w|9
Nair\xF3bi=Nairobi|KE|-1.29|36.82|Africa/Nairobi||4
Adis Abeba=Addis Ababa|ET|9.03|38.74|Africa/Addis_Ababa||7
Cairo|EG|30.04|31.24|Africa/Cairo|w|1
Jerusal\xE9m=Jerusalem|IL|31.77|35.21|Asia/Jerusalem||5
Beirute=Beirut|LB|33.89|35.50|Asia/Beirut|w|8
Dubai|AE|25.20|55.27|Asia/Dubai|w|0
Teer\xE3=Tehran|IR|35.69|51.39|Asia/Tehran||9
Mumbai|IN|19.08|72.88|Asia/Kolkata|w|2
D\xE9lhi=Delhi|IN|28.61|77.21|Asia/Kolkata|w|0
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
T\xF3quio=Tokyo|JP|35.68|139.69|Asia/Tokyo|w|3
Osaka|JP|34.69|135.50|Asia/Tokyo|w|4
Nagoya|JP|35.18|136.91|Asia/Tokyo|w|3
D\xEDli=Dili|TL|-8.56|125.57|Asia/Dili|w|9
Perth|AU|-31.95|115.86|Australia/Perth|w|1
Sydney|AU|-33.87|151.21|Australia/Sydney|w|3
Melbourne|AU|-37.81|144.96|Australia/Melbourne|w|1
Brisbane|AU|-27.47|153.03|Australia/Brisbane|w|3
Auckland|NZ|-36.85|174.76|Pacific/Auckland|w|4`,Te=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ø/g,"o").replace(/Ø/g,"O").toLowerCase(),ie=Dt.trim().split(`
`).map(e=>{let[a,t,r,i,n,o,c]=e.split("|"),[f,m=f]=a.split("=");return{id:Te(m).replace(/[^a-z]+/g,"-").replace(/-$/,""),pt:f,en:m,country:t,lat:+r,lon:+i,zone:n,water:o==="w",hills:+c/9}}),se=e=>ie.find(a=>a.id===e);function at(e,a){let t=Te(e.trim()),r=i=>Math.min(...[i[a],i.pt,i.en].map(n=>{let o=Te(n).indexOf(t);return o===0?0:o>0?/[a-z]/.test(Te(n)[o-1])?2:1:9}));return ie.map(i=>({city:i,rank:r(i)})).filter(({rank:i})=>i<9).sort((i,n)=>i.rank-n.rank||i.city[a].localeCompare(n.city[a],a)).map(({city:i})=>i)}function ot(e,a){let t=r=>{try{return new Date(a).toLocaleString("en",{timeZone:r})}catch{return""}};return ie.find(r=>r.zone===e)??ie.find(r=>t(r.zone)===t(e))??ie[0]}function Ot(e){let a=-1/0,t=1/0;for(let{asked:r,came:i,said:n}of e)a=Math.max(a,n-i),t=Math.min(t,n+1e3-r);return a>t||!Number.isFinite(a)||a<=0&&t>=0?0:Math.round((a+t)/2)}async function nt(e,a=3){let t=[];for(let r=0;r<a;r++){try{let i=Date.now(),{headers:n}=await fetch(`${e}?t=${i}`,{method:"HEAD",cache:"no-store"}),o=Date.now(),c=Date.parse(n.get("date")??"");c&&t.push({asked:i,came:o,said:c})}catch{break}r<a-1&&await new Promise(i=>setTimeout(i,370))}return Ot(t)}var rt=new Map;function ze(e,a){let t=rt.get(a);t||rt.set(a,t=new Intl.DateTimeFormat("en-GB",{timeZone:a,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}));let r=Object.fromEntries(t.formatToParts(e).map(({type:i,value:n})=>[i,+n]));return[Date.UTC(r.year,r.month-1,r.day)/864e5,r.hour*60+r.minute]}var ve=(e,{zone:a})=>ze(e,a)[1],lt=(e,a,t)=>ze(e,t.zone)[0]-ze(e,a.zone)[0],Se=10,Le=1440/Se,_e=(e,a)=>Math.floor(e/6e4)*6e4-ve(e,a)*6e4,it=[480,1320],st=e=>e>=it[0]&&e<it[1];function ct(e,a,t){let r=_e(e,a),i=[];for(let n=0;n<Le;n++){let o=r+n*Se*6e4;if(!st(ve(o,a))||!st(ve(o,t)))continue;let c=i.at(-1);c&&c[1]===n?c[1]=n+1:i.push([n,n+1])}return i}var xe=80,ge=e=>[...e.replace(/[\s\p{Cc}\p{Cf}]+/gu,a=>/^\u200d$/.test(a)?a:" ").trim()].slice(0,xe).join(""),Pe=({here:e,there:a,note:t})=>`#${e.id}/${a.id}${ge(t)?`/${encodeURIComponent(ge(t))}`:""}`;function ut(e){let[a="",t="",...r]=e.replace(/^#/,"").split("/"),i=se(a),n=se(t);if(!i||!n||i===n)return null;let o="";try{o=ge(decodeURIComponent(r.join("/")))}catch{}return{here:i,there:n,note:o}}var we=(e,a)=>e.id<a.id?0:1;var mt=[[10,1,16,0,0],[16,1,28,0,0],[26,1,44,0,0],[18,2,32,0,0],[24,2,43,0,0],[16,4,27,0,0],[18,4,31,0,0],[22,2,38,2,39],[22,3,36,2,37],[26,4,43,1,44]],Ut=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]],Be=new Uint8Array(512),He=new Uint8Array(256);for(let e=0,a=1;e<255;e++)Be[e]=Be[e+255]=a,He[a]=e,a<<=1,a&256&&(a^=285);var ft=(e,a)=>e&&a?Be[He[e]+He[a]]:0;function Ft(e,a){let t=[1];for(let i=0;i<a;i++)t=[...t,0].map((n,o)=>n^ft(t[o-1]??0,Be[i]));let r=[...e,...new Array(a).fill(0)];for(let i=0;i<e.length;i++){let n=r[i];n&&t.forEach((o,c)=>{r[i+c]=r[i+c]^ft(o,n)})}return r.slice(e.length)}var ht=(e,a,t)=>{let r=e<<t;for(let i=31;i>=t;i--)r>>>i&1&&(r^=a<<i-t);return e<<t|r};function dt(e){let a=[...new TextEncoder().encode(e)],t=1+mt.findIndex(([,s,u,p,h],I)=>a.length+(I<9?2:3)<=s*u+p*h);if(t===0)throw new Error("Too long for a QR code");let[r,i,n,o,c]=mt[t-1],f=i*n+o*c,m=[],d=(s,u)=>{for(let p=u-1;p>=0;p--)m.push(s>>p&1)};for(d(4,4),d(a.length,t<10?8:16),a.forEach(s=>d(s,8)),d(0,Math.min(4,f*8-m.length));m.length%8;)m.push(0);let w=Array.from({length:m.length/8},(s,u)=>m.slice(u*8,u*8+8).reduce((p,h)=>p*2+h,0));for(let s=0;w.length<f;s++)w.push(s%2?17:236);let x=[];for(let s=0,u=0;s<i+o;s++){let p=s<i?n:c;x.push(w.slice(u,u+p)),u+=p}let A=x.map(s=>Ft(s,r)),L=[];for(let s=0;s<Math.max(n,c);s++)for(let u of x)s<u.length&&L.push(u[s]);for(let s=0;s<r;s++)for(let u of A)L.push(u[s]);let g=17+t*4,y=Array.from({length:g},()=>new Array(g).fill(!1)),E=Array.from({length:g},()=>new Array(g).fill(!1)),k=(s,u,p)=>{s<0||u<0||s>=g||u>=g||(y[u][s]=p,E[u][s]=!0)};for(let[s,u]of[[3,3],[g-4,3],[3,g-4]])for(let p=-4;p<=4;p++)for(let h=-4;h<=4;h++){let I=Math.max(Math.abs(h),Math.abs(p));k(s+h,u+p,I!==2&&I!==4)}for(let s=8;s<g-8;s++)k(s,6,s%2===0),k(6,s,s%2===0);let _=Ut[t-1],S=_.at(-1);for(let s of _)for(let u of _)if(!(u===6&&s===6||u===6&&s===S||u===S&&s===6))for(let p=-2;p<=2;p++)for(let h=-2;h<=2;h++)k(u+h,s+p,Math.max(Math.abs(h),Math.abs(p))!==1);let R=s=>{let u=ht(s,1335,10)^21522,p=h=>(u>>h&1)===1;for(let h=0;h<6;h++)k(8,h,p(h)),k(h===0?0:h,8,p(14-h));k(8,7,p(6)),k(8,8,p(7)),k(7,8,p(8));for(let h=0;h<8;h++)k(g-1-h,8,p(h));for(let h=8;h<15;h++)k(8,g-15+h,p(h));k(8,g-8,!0)};if(R(0),t>=7){let s=ht(t,7973,12);for(let u=0;u<18;u++){let p=(s>>u&1)===1,h=g-11+u%3,I=Math.floor(u/3);k(h,I,p),k(I,h,p)}}let z=0;for(let s=g-1;s>=1;s-=2){s===6&&(s=5);for(let u=0;u<g;u++)for(let p of[s,s-1]){let h=(s+1&2)===0?g-1-u:u;E[h][p]||(y[h][p]=((L[z>>3]??0)>>7-(z&7)&1)===1,z++)}}let $=[(s,u)=>(s+u)%2===0,(s,u)=>u%2===0,s=>s%3===0,(s,u)=>(s+u)%3===0,(s,u)=>(Math.floor(s/3)+Math.floor(u/2))%2===0,(s,u)=>s*u%2+s*u%3===0,(s,u)=>(s*u%2+s*u%3)%2===0,(s,u)=>((s+u)%2+s*u%3)%2===0],W=s=>{for(let u=0;u<g;u++)for(let p=0;p<g;p++)!E[u][p]&&$[s](p,u)&&(y[u][p]=!y[u][p])},U=()=>{let s=0,u=0;for(let p of[(h,I)=>y[h][I],(h,I)=>y[I][h]])for(let h=0;h<g;h++){let I=0,te="";for(let F=0;F<g;F++){let H=p(h,F);te+=H?1:0,I=F&&H===p(h,F-1)?I+1:1,I===5?s+=3:I>5&&s++}for(let F of["10111010000","00001011101"])for(let H=te.indexOf(F);H>=0;H=te.indexOf(F,H+1))s+=40}for(let p=0;p<g;p++)for(let h=0;h<g;h++)y[p][h]&&u++,h&&p&&y[p][h]===y[p][h-1]&&y[p][h]===y[p-1][h]&&y[p][h]===y[p-1][h-1]&&(s+=3);return s+Math.floor(Math.abs(u/(g*g)*20-10))*10},P=0,X=1/0;for(let s=0;s<8;s++){W(s),R(s);let u=U();u<X&&(X=u,P=s),W(s)}return W(P),R(P),y}var Ie=Math.PI/180,C=e=>Math.sin(e*Ie),N=e=>Math.cos(e*Ie),Ge=(e,a)=>Math.atan2(e,a)/Ie,pt=e=>Math.asin(Math.max(-1,Math.min(1,e)))/Ie,he=e=>(e%360+360)%360,Ve=(e,a)=>he(a-e+180)-180,Ae=e=>e/864e5-10957.5,bt=(e,a,t)=>{let r=23.439-4e-7*t;return{ra:he(Ge(C(e)*N(r)-C(a)/N(a)*C(r),N(e))),dec:pt(C(a)*N(r)+N(a)*C(r)*C(e))}},yt=e=>{let a=280.46+.9856474*e,t=357.528+.9856003*e;return he(a+1.915*C(t)+.02*C(2*t))},qt=e=>{let a=Ae(e);return bt(yt(a),0,a)},$e=e=>{let a=218.316+13.176396*e,t=134.963+13.064993*e,r=93.272+13.22935*e,i=357.528+.9856003*e,n=297.85+12.190749*e,o=a+6.289*C(t)+1.274*C(2*n-t)+.658*C(2*n)+.214*C(2*t)-.186*C(i)-.114*C(2*r)+.059*C(2*n-2*t)+.057*C(2*n-i-t)+.053*C(2*n+t)+.046*C(2*n-i)+.041*C(t-i),c=5.128*C(r)+.281*C(t+r)+.278*C(t-r)+.173*C(2*n-r)+.055*C(2*n+r-t)+.046*C(2*n-r-t);return[he(o),c,.9508+.0518*N(t)]},zt=e=>{let a=Ae(e),[t,r]=$e(a);return bt(t,r,a)};function vt(e){let a=Ae(e),[t,r]=$e(a),i=yt(a);return{lit:(1-N(r)*N(t-i))/2,growing:Ve(i,t)>0}}function Ne({ra:e,dec:a},{lat:t,lon:r},i){let n=280.46062+360.98564737*Ae(i)+r-e;return{alt:pt(C(t)*C(a)+N(t)*N(a)*N(n)),az:he(Ge(-N(a)*C(n),C(a)*N(t)-N(a)*C(t)*N(n)))}}var de=(e,a)=>Ne(qt(a),e,a);function gt(e,a){let{alt:t,az:r}=Ne(zt(a),e,a);return{alt:t-$e(Ae(a))[2]*N(t),az:r}}function xt(e,a){let t=a.lon-e.lon;return he(Ge(C(t)*N(a.lat),N(e.lat)*C(a.lat)-C(e.lat)*N(a.lat)*N(t)))}var wt=(e,a)=>6371*2*Math.asin(Math.min(1,Math.sqrt(C((a.lat-e.lat)/2)**2+N(e.lat)*N(a.lat)*C((a.lon-e.lon)/2)**2)));var Ht=`6.7525 -16.716 -1.46,6.3992 -52.696 -.74,14.6601 -60.835 -.27,14.261 19.182 -.05,18.6156 38.784 .03,5.2782 45.998 .08,5.2423 -8.202 .13,7.655 5.225 .34,1.6286 -57.237 .46,5.9195 7.407 .5,
14.0637 -60.373 .61,19.8464 8.868 .76,12.4433 -63.099 .76,4.5987 16.509 .86,16.4901 -26.432 .96,13.4199 -11.161 .97,7.7553 28.026 1.14,22.9608 -29.622 1.16,20.6905 45.28 1.25,12.7953 -59.689 1.25,
10.1395 11.967 1.4,6.9771 -28.972 1.5,7.5766 31.888 1.58,17.5601 -37.104 1.62,12.5194 -57.113 1.64,5.4189 6.35 1.64,5.4382 28.608 1.65,9.22 -69.717 1.67,5.6036 -1.202 1.69,22.1372 -46.961 1.74,
5.6793 -1.943 1.77,12.9005 55.96 1.77,11.0621 61.751 1.79,3.4054 49.861 1.8,7.1399 -26.393 1.84,18.4029 -34.385 1.85,13.7923 49.313 1.86,8.3752 -59.51 1.86,17.622 -42.998 1.87,5.9921 44.947 1.9,
16.8111 -69.028 1.92,6.6285 16.399 1.92,20.4275 -56.735 1.94,6.3783 -17.956 1.98,9.4598 -8.659 1.98,2.5303 89.264 1.98,2.1196 23.462 2,.7265 -17.987 2.04,13.3988 54.925 2.04,18.9211 -26.297 2.05,
1.1622 35.621 2.05,14.1114 -36.37 2.06,.1398 29.091 2.06,17.5822 12.56 2.07,14.8451 74.156 2.08,10.3329 19.842 2.08,5.7959 -9.67 2.09,3.1361 40.956 2.12,11.8177 14.572 2.13,9.1333 -43.433 2.21,
.6751 56.537 2.23,5.5334 -.299 2.23,20.3705 40.257 2.23,15.5781 26.715 2.23,17.9434 51.489 2.23,8.0597 -40.003 2.25,9.2848 -59.275 2.25,2.065 42.33 2.26,.153 59.15 2.27,16.8361 -34.293 2.29,
16.0056 -22.622 2.32,11.0307 56.382 2.37,14.7498 27.074 2.37,.4381 -42.306 2.38,21.7364 9.875 2.39,17.7081 -39.03 2.41,23.0629 28.083 2.42,11.8972 53.695 2.44,.9451 60.717 2.47,23.0793 15.205 2.49,
15.2834 -9.383 2.61,16.0906 -19.805 2.62,1.4302 60.235 2.68,14.848 -16.042 2.75,12.2524 -58.749 2.8,.2206 15.184 2.83,3.7914 24.105 2.87,19.512 27.96 3.08,12.2571 57.033 3.31`,At=Ht.split(",").map(e=>{let[a,t,r]=e.trim().split(" ").map(Number);return{ra:a*15,dec:t,mag:r}});var Gt=e=>[1,3,5].map(a=>parseInt(e.slice(a,a+2),16)/255),Vt=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,$t=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055,jt=e=>{let[a,t,r]=e.map(Vt),i=Math.cbrt(.4122*a+.5363*t+.0514*r),n=Math.cbrt(.2119*a+.6807*t+.1074*r),o=Math.cbrt(.0883*a+.2817*t+.63*r);return[.2105*i+.7936*n-.0041*o,1.978*i-2.4286*n+.4506*o,.0259*i+.7828*n-.8087*o]},Kt=([e,a,t])=>{let r=(e+.3963*a+.2158*t)**3,i=(e-.1056*a-.0639*t)**3,n=(e-.0895*a-1.2915*t)**3;return[4.0767*r-3.3077*i+.231*n,-1.2685*r+2.6098*i-.3413*n,-.0042*r-.7034*i+1.7076*n].map(o=>$t(Math.max(0,Math.min(1,o))))};var Wt=[[-18,"#0c1840","#15306a","#2b5a86","#2d5c88","#3a5a8e","#1b3468","#31487a","#111f42"],[-12,"#122152","#22448a","#4470a0","#6f6f9e","#45598c","#22366a","#31436c","#131f40"],[-6,"#22387a","#4a68a8","#a98bb0","#ee9a72","#c98ba6","#4f5f98","#5d6391","#27325e"],[-2,"#35569c","#8a93c4","#f2ab93","#ff8c4a","#ff9f83","#7a74a8","#9a7f92","#3c4272"],[1,"#4a78b6","#a9b2cf","#fbc890","#ffad3f","#ffbd85","#9a89ac","#dba06f","#57537c"],[7,"#4b8ccb","#93c0dd","#f6e0b4","#ffdc85","#fff0d2","#adb0c6","#eecb8c","#626a86"],[20,"#3b86cf","#79b8e2","#cfe6ea","#f3eed4","#ffffff","#b5c6db","#f2dfae","#5f7787"],[55,"#2b78c8","#62abe0","#bcdfee","#d8ecef","#ffffff","#b9cde2","#f7edc8","#5d7d88"]],De=Wt.map(([e,...a])=>({height:e,colours:a.map(t=>jt(Gt(t)))}));function je(e){let a=De.findIndex(({height:o})=>o>=e);a===-1&&(a=De.length-1);let t=De[a],r=De[Math.max(0,a-1)],i=t===r?0:Math.max(0,Math.min(1,(e-r.height)/(t.height-r.height))),n=i*i*(3-2*i);return r.colours.map((o,c)=>Kt([0,1,2].map(f=>o[f]+(t.colours[c][f]-o[f])*n)))}var Et={across:74,up:58};function Mt(e,a,t){let r=xt(a,e),i=w=>[Ve(r,w.az)/Et.across,w.alt/Et.up],n=de(a,t),o=gt(a,t),{lit:c,growing:f}=vt(t),m=Math.max(0,Math.min(1,(-4-n.alt)/8)),d=[];if(m>0)for(let w of At){let[x,A]=i(Ne(w,a,t));Math.abs(x)<.55&&A>.02&&A<1.05&&d.push([x,A,m*(1.25-w.mag*.24)])}return{sky:je(n.alt),sunAlt:n.alt,sun:i(n),moon:[...i(o),c,(f?1:-1)*(a.lat>=0?1:-1)],stars:d,roomAlt:de(e,t).alt}}function Ee(e,a,t){let r=e.createProgram();for(let[n,o]of[[e.VERTEX_SHADER,a],[e.FRAGMENT_SHADER,t]]){let c=e.createShader(n);if(e.shaderSource(c,`#version 300 es
precision highp float;precision highp int;
${o}`),e.compileShader(c),e.attachShader(r,c),!e.getShaderParameter(c,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error(e.getShaderInfoLog(c)??"shader")}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)&&!e.isContextLost())throw new Error(e.getProgramInfoLog(r)??"link");let i=new Map;return{id:r,use:()=>e.useProgram(r),at:n=>(i.has(n)||i.set(n,e.getUniformLocation(r,n)),i.get(n))}}function Ke(e,a,t,r){let i=e.createFramebuffer(),n=Array.from({length:r},()=>e.createTexture());return e.bindFramebuffer(e.FRAMEBUFFER,i),n.forEach((o,c)=>{e.bindTexture(e.TEXTURE_2D,o),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,a,t);for(let[f,m]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,f,m);e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+c,e.TEXTURE_2D,o,0)}),e.drawBuffers(n.map((o,c)=>e.COLOR_ATTACHMENT0+c)),{buffer:i,textures:n,width:a,height:t,free(){e.deleteFramebuffer(i),n.forEach(o=>e.deleteTexture(o))}}}var We="out vec2 uv;void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}",kt=`
float hash(float n){return fract(sin(n*127.1)*43758.5453);}
float hash2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*17.);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}`,Rt=`
in vec2 uv;layout(location=0) out vec4 paint;layout(location=1) out vec4 guide;
uniform float aspect,clock,seed,sunAlt,roomAlt,water,hills,awake,hand;/* 1, or -1 with the curtain on the right */uniform vec4 opening;/* half width, bottom, top, horizon */
uniform vec3 sky[8];uniform vec2 sun;uniform vec4 moon;uniform vec3 wall,wood,cloth;
${kt}
vec3 col;float ang,det;
void put(vec3 c,float a,float d,float k){col=mix(col,c,k);if(k>.5){ang=a;det=d;}}
float box(vec2 p,vec2 b){vec2 d=abs(p)-b;return max(d.x,d.y);}
float cover(vec2 p,vec2 drift){vec2 c=vec2(p.x*2.1,pow(max(p.y,0.),.72)*4.6)+drift;float n=fbm(c+vec2(seed,seed*.37));return n;}
vec3 lit(vec3 c,float k){return c*mix(sky[7]*1.15,sky[6]*1.12,k);}

void town(vec2 v,float base,float size,float far,float id){
  float x=v.x*aspect/size*.92+id*13.7+seed*3.1;
  for(int k=-1;k<=1;k++){
    float cell=floor(x)+float(k),a=hash(cell+id*91.7),b=hash(cell*1.7+id*31.3),c=hash(cell*2.3+id*71.9),e=hash(cell*3.1+id*7.7);
    bool tower=e>.93&&id<3.5;float w=tower?.34:.78+.62*a,u=(x-cell-.5-(b-.5)*.45)/w;
    float tall=base+size*(tower?1.55:.30+.42*c),rise=size*(tower?.62:.34+.22*b);bool flank=!tower&&a>.55;
    /* A roof seen from the side is a long slope; from the front, a triangle. */
    float span=flank?1.-smoothstep(.30,.56,abs(u)):1.-abs(u)*1.8,roofTop=tall+rise*clamp(span,0.,1.);
    float side=mix(.5,clamp(.5+u*1.1*sign(sun.x+.001)+.3*(a-.5),0.,1.),smoothstep(-6.,6.,sunAlt));
    if(abs(u)<.55&&v.y<roofTop&&v.y>tall-size*.04){
      vec3 tile=mix(vec3(.82,.40,.25),vec3(.60,.29,.25),b);tile=mix(tile,vec3(.50,.50,.53),step(.84,a));tile*=.90+.22*noise(vec2(u*9.,v.y/size*16.)+cell);
      put(mix(lit(tile,.30+.70*side),sky[2],far),flank?.5+.06*u:(u>0.?.36:.64),.66,1.);
    }else if(abs(u)<.5&&v.y<=tall-size*.04){
      vec3 face=mix(vec3(.99,.96,.90),mix(vec3(.96,.80,.55),mix(vec3(.66,.80,.86),vec3(.92,.68,.62),step(.5,a)),step(.3,c)),step(.5,b));
      float down=(tall-v.y)/size;put(mix(lit(face*(1.-.10*down),.12+.88*side),sky[2],far),.5,.60,1.);
      float wide=floor(1.5+w*1.9);vec2 g=vec2((u+.5)*wide,down*2.1-.12),f=fract(g);float room=hash2(floor(g)+cell*3.3+id*11.);
      if(!tower&&f.x>.32&&f.x<.68&&f.y>.30&&f.y<.80&&g.y>0.&&room>.18){
        float on=smoothstep(1.,-5.,sunAlt)*step(hash(room*77.),awake);vec3 shut=mix(vec3(.25,.33,.42),mix(vec3(.24,.46,.44),vec3(.50,.30,.24),step(.5,e)),step(.35,a));
        put(mix(mix(lit(shut,.4),sky[2],far*.8),mix(vec3(1.,.82,.45),vec3(1.,.64,.27),hash(room*9.)),on),.5,1.,1.);
      }
    }
  }
  float s=v.x*aspect/size*.62+id*5.3+seed,cell=floor(s),r=hash(cell+id*17.);
  if(r>.45){bool thin=r>.76;vec2 p=vec2((fract(s)-.5)/.62,(v.y-base-size*(thin?.62:.30))/size);float round=thin?length(p*vec2(4.2,1.05))-.68:length(p*vec2(1.5,1.7))-.60;
    round+=.34*(fbm(p*6.+cell)-.5);
    if(round<0.)put(mix(lit(mix(vec3(.26,.40,.22),vec3(.44,.54,.25),r*noise(p*7.+cell)*1.3),clamp(.40+p.y*.9+p.x*.6*sign(sun.x),0.,1.)),sky[2],far),thin?.5:.5+.5*(noise(p*5.)-.5),.62,1.);}
}

void outside(vec2 v){/* x from -.5 to .5, y from the horizon up */
  float y=max(v.y,0.);vec2 flat_=vec2(aspect*.9,1.);
  col=mix(mix(sky[2],sky[1],smoothstep(0.,.34,y)),sky[0],smoothstep(.22,1.05,y));
  float way=length((v-vec2(sun.x,max(sun.y,-.03)))*vec2(aspect*.8,1.35)),low=exp(-y*4.2);
  float near=smoothstep(-14.,-2.,sunAlt);
  col=mix(col,sky[3],near*clamp(exp(-way*way*5.)*.95+low*exp(-pow((v.x-sun.x)*1.1,2.)*3.)*.45,0.,1.));
  ang=.5+.5*(-.5)+.10*(noise(vec2(v.x*2.,v.y*3.)+seed)-.5)+.0;ang=fract(ang+.75);det=.12;
  if(sunAlt>-1.2){float r=length((v-sun)*flat_)/.042;put(mix(vec3(1.,.97,.82),sky[3],smoothstep(9.,0.,sunAlt)*.55),.5+r*.1,.7,smoothstep(1.08,.94,r));}
  float night=smoothstep(2.,-10.,sunAlt);
  {vec2 p=(v-moon.xy)*flat_/.040;float r=length(p),edge=(1.-2.*moon.z)*sqrt(max(0.,1.-p.y*p.y));float on=smoothstep(-.12,.12,p.x*moon.w-edge);
    float shine=mix(.35,1.,night);if(moon.y>-.05){col=mix(col,vec3(.72,.78,.92),night*moon.z*.45*exp(-r*.34));put(mix(mix(col,sky[0],.35),vec3(.98,.96,.88),on*shine),.5,.95,smoothstep(1.05,.95,r));}}
  vec2 drift=vec2(clock*.006,0.);float n=cover(v,drift),body=smoothstep(.50,.66,n-.06*smoothstep(.55,1.,y));
  if(v.y>.0){vec2 to=normalize(vec2(sun.x-v.x,max(sun.y,-.1)-v.y)+1e-4);float thick=cover(v+to*.055,drift),bright=clamp(.62+(n-thick)*4.2+.25*(y-.3),0.,1.);
    vec3 c=mix(sky[5],sky[4],bright);c=mix(c,sky[3],near*.35*exp(-way*2.2)*(1.-bright*.3));
    float turnBy=(fbm(v*vec2(3.,5.)+drift+seed)-.5)*.9;put(c,fract(1.+turnBy*.45),.36,body*.94);}
  /* Hills, water and the town. */
  float ridge=fbm(vec2(v.x*1.5-seed,4.)),near2=fbm(vec2(v.x*2.6+seed,seed));
  float farther=.012+hills*.34*max(0.,ridge-.22),far=.006+hills*.26*max(0.,near2-.30);
  if(v.y<farther)put(mix(lit(vec3(.44,.54,.70),.55),mix(sky[2],sky[1],.35),.55),.5+.9*(fbm(vec2(v.x*3.,v.y*9.)+seed)-.5),.34,1.);
  if(v.y<far)put(mix(lit(vec3(.36,.50,.40),.35+.6*noise(vec2(v.x*7.,v.y*12.)+seed)),sky[2],.30),.5+.9*(near2-.5),.34,1.);
  float shore=-.085+.012*sin(v.x*7.+seed);
  if(v.y<.004&&water>.5){float s=clamp(-v.y*9.,0.,1.);vec3 w=mix(mix(sky[2],sky[1],.25),mix(sky[1],sky[0],.6)*.92,s);float ripple=noise(vec2(v.x*11.,v.y*130.-clock*.22));
    w=mix(w,sky[3]*1.04,near*exp(-pow((v.x-sun.x)*aspect*(8.-5.*s),2.))*(.25+.85*ripple));w=mix(w,vec3(.84,.88,.95),night*moon.z*step(0.,moon.y)*exp(-pow((v.x-moon.x)*aspect*(9.-4.*s),2.))*ripple);
    put(w*(.90+.18*ripple),.0,.46,1.);}
  if(v.y<(water>.5?shore:.002))put(mix(lit(vec3(.40,.52,.34),.5),sky[2],.22),.0,.4,1.);
  float push=water>.5?-.092:-.012;
  town(v,push,.040,.34,1.);town(v,push-.050,.062,.20,2.);town(v,push-.120,.098,.08,3.);town(v,-.335,.150,.0,4.);
}

void main(){
  vec2 q=vec2((uv.x-.5)*aspect,uv.y);float hw=opening.x,yb=opening.y,yt=opening.z,yh=opening.w;
  float day=smoothstep(-7.,9.,roomAlt),gold=exp(-pow((roomAlt-2.)/6.,2.)),night=1.-day,theirs=smoothstep(-8.,10.,sunAlt);
  vec3 air=mix(vec3(.20,.24,.42),vec3(1.02,1.,.97),day);air=mix(air,vec3(1.10,.86,.64),gold*.6);
  vec2 v=vec2(q.x/(2.*hw),(q.y-yh)/(yt-yh));
  float in_=box(q-vec2(0.,(yb+yt)*.5),vec2(hw,(yt-yb)*.5));
  if(in_<0.)outside(v);
  else{
    /* The wall, lit by the hour here and by a lamp at night. */
    float lamp=night*exp(-length((vec2(q.x*hand,q.y)-vec2(-.5*aspect-.02,.36))*vec2(1.25,.95))*1.5);
    float patchy=fbm(q*5.+seed);
    vec3 c=wall*air*(.90+.2*patchy)*mix(1.,.80+.28*uv.y,day);c+=wall*vec3(1.05,.66,.30)*lamp*1.05;
    c=mix(c,sky[2],.10*theirs*exp(-max(in_,0.)*9.));
    col=c;ang=.5+.42*(noise(q*6.+seed)-.5)+.12;det=.0;
    /* The thickness of the wall around the opening. */
    float deep=.042;vec2 o=q-vec2(0.,(yb+yt)*.5);vec2 h=vec2(hw,(yt-yb)*.5);
    if(box(o,h+deep)<0.&&q.y>yb-.002){
      float right=step(0.,o.x),top=step(h.y,o.y-max(0.,abs(o.x)-h.x));
      float face=clamp(.55+(right*2.-1.)*-.9*clamp(sun.x*1.6,-.5,.5),.15,1.);
      vec3 j=mix(wall,vec3(1.),.35)*mix(air*.8,mix(sky[2],sky[3],.3+.4*near_(0.))*1.05,.30+.45*theirs*face);
      j=mix(j,j*.72,top);put(j,top>.5?.0:.5,.55,1.);
      float rim=max(-in_,in_);if(in_<.013)put(lit(wood,.35+.5*face)*mix(.62,1.05,theirs)+wood*lamp*.5,top>.5?.0:.5,.92,1.);
    }
    /* The sill. */
    float wide=hw+.062;
    if(abs(q.x)<wide&&q.y<=yb&&q.y>yb-.072){float s=(yb-q.y)/.072;
      vec3 w=mix(wood,vec3(1.),.25)*mix(air*.92,mix(sky[2],sky[1],.3)*1.1,.45*(1.-s)*(.3+.7*theirs));w+=wood*vec3(1.,.62,.3)*night*(.18+.9*exp(-(q.x*hand+hw+.05)*2.6));
      float beam=theirs*smoothstep(.10,.0,abs(q.x+sun.x*.55-s*sun.x*.25))*step(0.,sun.y)*step(abs(sun.x),.6);w=mix(w,sky[3]*1.1,beam*.45);
      put(s<.74?w:w*.62,.0,.62,1.);}
    if(abs(q.x)<wide-.008&&q.y<=yb-.072&&q.y>yb-.10)put(col*.66,.0,.4,1.-smoothstep(yb-.072,yb-.10,q.y));
  }
  /* A jar with a branch on the sill. */
  vec2 b=(vec2(q.x*hand,q.y)-vec2(hw*.60,yb-.038))/.158;
  {float inside=sdJar(b);vec3 glass=mix(col,mix(sky[1],vec3(.85,.95,.92),.5)*mix(.45,1.,max(theirs,day)),.42);
    for(int i=0;i<9;i++){float f=float(i),a=hash(f+3.),lean=(a-.5)*1.25;vec2 tip=vec2(lean*.85,1.25+.75*hash(f*2.7)),foot=vec2(lean*-.12,.1);
      vec2 d=tip-foot;float k=clamp(dot(b-foot,d)/dot(d,d),0.,1.);vec2 c=foot+d*k+vec2(sin(k*3.14)*lean*.18,0.);float r=length(b-c);
      vec3 leaf=lit2(mix(vec3(.24,.40,.22),vec3(.45,.56,.28),hash(f*5.1)),day,theirs,night);
      if(r<.022)put(leaf*.8,.5,.9,1.);
      for(int j=0;j<5;j++){float g=.42+.14*float(j);vec2 at=foot+d*g+vec2(sin(g*3.14)*lean*.18,0.);float s=hash(f*7.+float(j))-.5;vec2 p=b-at-vec2(s*.24,.05);float tilt=s*2.4;p=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p;
        bool bloom=float(j)>1.5&&hash(f*3.+float(j)*1.9)>.34;float e=length(p*(bloom?vec2(9.5,9.5):vec2(14.,6.5)))-1.;
        if(e<0.)put(bloom?lit2(mix(cloth,vec3(1.,.93,.86),hash(f+float(j)*4.4)*.55),day,theirs,night):leaf,fract(.5+tilt/3.14),.95,1.);}}
    if(inside<0.){put(mix(col,glass,b.y<.42?.72:.40),.5,.9,1.);if(inside>-.045)put(mix(glass,vec3(1.),.35*max(theirs,day)),.5,1.,1.);}
  }
  /* A light curtain that breathes with the wind of over there. */
  {q.x*=hand;float h=clamp((yt+.05-q.y)/(yt+.05-yb+.12),0.,1.),blow=.5+.5*sin(clock*.55+h*2.2);float edge=-hw-.03+hw*(.20+.34*h*h*(.55+.75*blow)*(1.-.45*smoothstep(.75,1.,h)));
    float fold=sin((q.x-edge)*(95.-30.*h)+h*3.+sin(clock*.5+h*4.)*.9);
    if(q.x<edge&&q.x>-hw-.085&&q.y<yt+.055&&q.y>yb-.14-.012*fold){float thin=box(q-vec2(0.,(yb+yt)*.5),vec2(hw,(yt-yb)*.5))<0.?1.:0.;
      vec3 c=mix(vec3(.97,.95,.92),cloth,.10)*mix(air,sky[2]*1.06,.55*thin*theirs);c+=vec3(.9,.55,.25)*night*.16;c*=.86+.15*fold;
      put(mix(c,col,.34*thin*(1.-.4*fold)),.5+.05*fold+.06*(blow-.5)*h,.58,1.);}
  }
  paint=vec4(clamp(col,0.,1.),1.);guide=vec4(fract(ang),det,0.,1.);
}`.replace("void town(",`float near_(float a){return smoothstep(-14.,-2.,sunAlt)*a;}
float sdJar(vec2 p){p.y-=.36;vec2 d=abs(p)-vec2(.20+.03*smoothstep(.3,-.3,p.y)-.05*smoothstep(.22,.30,p.y),.34);return length(max(d,0.))+min(max(d.x,d.y),0.)-.02;}
vec3 lit2(vec3 c,float day,float theirs,float night){return c*mix(vec3(.34,.36,.56),vec3(1.12,1.08,1.),max(day,theirs*.75))+c*vec3(.55,.30,.10)*night;}
void town(`),Ct=`
uniform sampler2D paint,guide;uniform float aspect,reveal,layerSeed,least,clock;uniform ivec2 grid;uniform vec2 size;uniform vec3 dabs[48];uniform int dabCount;uniform vec4 opening;
out vec2 st;flat out vec3 tint;flat out vec2 look;
float h(float n){return fract(sin(n*91.17+layerSeed*7.3)*43758.5453);}
void main(){
  int count=grid.x*grid.y,i=gl_InstanceID,cell=int((uint(i)*7919u+uint(layerSeed*131.))%uint(count));
  float f=float(cell),a=h(f),b=h(f+.31),c=h(f+.67),d=h(f+.83);
  vec2 corner=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;st=corner;look=vec2(a*17.+b,c);
  vec2 at,half_;float angle;
  if(dabCount>0){vec3 s=dabs[i];at=vec2(s.x*2.*opening.x/aspect+.5,opening.w+s.y*(opening.z-opening.w));half_=vec2(.0042,.0042)*(.45+s.z*.75);angle=a*6.3;tint=mix(vec3(.80,.87,1.),vec3(1.,.96,.86),c);
    vec2 g=texture(guide,at).xy;if(i>=dabCount||g.y>.3||reveal<1.)half_=vec2(0.);}
  else{
    at=(vec2(float(cell%grid.x),float(cell/grid.x))+.5+(vec2(a,b)-.5)*1.5)/vec2(grid);
    vec4 g=texture(guide,clamp(at,.002,.998));vec3 here=texture(paint,clamp(at,.002,.998)).rgb;
    angle=g.x*3.14159+(c-.5)*mix(.75,.16,g.y);vec2 way=vec2(cos(angle)/aspect,sin(angle));
    /* Loose strokes, from the top down. */
    float drawn=step(.62*fract(d*7.31+a*3.17)+.38*(1.-clamp(at.y,0.,1.)),reveal),keep=step(least,g.y+.06*(d-.5));
    float plus=1.,minus=1.;
    if(least>-1.5)for(int k=3;k>=1;k--){float t=float(k)/3.;if(distance(texture(paint,at+way*size.x*t).rgb,here)>.13)plus=t-.3;if(distance(texture(paint,at-way*size.x*t).rgb,here)>.13)minus=t-.3;}
    vec2 along=way*size.x*(plus-minus)*.5;at+=along;half_=size*mix(1.55,1.,smoothstep(.1,.5,g.y))*vec2(max((plus+minus)*.5,.26)*(.75+.5*d),.72+.56*b)*keep*step(.001,drawn);
    float mood=(c-.5)*mix(.085,.05,g.y);tint=here*(1.+mood)+vec3(.028,.0,-.03)*(a-.5)*1.6;
  }
  vec2 p=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*(corner*half_);
  gl_Position=vec4((at+vec2(p.x/aspect,p.y))*2.-1.,0.,1.);
}`,Tt=`
in vec2 st;flat in vec3 tint;flat in vec2 look;layout(location=0) out vec4 paint;layout(location=1) out vec4 relief;
uniform sampler2D bristle;uniform int dabCount;
void main(){
  float hair=texture(bristle,vec2(st.x*.10+look.x,st.y*.24+look.y)).r,fine=texture(bristle,vec2(st.x*.22+look.y,st.y*.7+look.x)).r;
  float side=1.-abs(st.y),end=1.-abs(st.x);
  float a=smoothstep(.0,.22,side-.22*fine)*smoothstep(.0,.16,end-.34*hair*hair);
  if(dabCount>0)a=smoothstep(1.,.55,length(st)+.15*fine);
  if(a<.02)discard;
  float thick=(.30+.70*hair)*(1.-.45*st.y*st.y)*smoothstep(.0,.5,end+.15);
  paint=vec4(tint*(.93+.13*hair),a);relief=vec4(vec3(thick),a);
}`,St=`
in vec2 uv;out vec4 colour;uniform sampler2D paint,relief;uniform vec2 step_;uniform float gloss,bare;uniform vec3 canvas_;
${kt}
void main(){
  vec3 c=texture(paint,uv).rgb;float bareness=1.-texture(paint,uv).a;
  float l=texture(relief,uv-vec2(step_.x,0.)).r,r=texture(relief,uv+vec2(step_.x,0.)).r,u=texture(relief,uv+vec2(0.,step_.y)).r,d=texture(relief,uv-vec2(0.,step_.y)).r;
  vec2 g=vec2(l-r,d-u)*gloss;vec3 n=normalize(vec3(g,1.));
  float light=dot(n,normalize(vec3(-.45,.60,.66)))/.66,shine=pow(max(dot(n,normalize(vec3(-.30,.42,.86))),0.),42.);
  c=c*(.60+.40*light)+(shine-.20)*.075*smoothstep(.0,.5,dot(c,vec3(.33)));
  colour=vec4(clamp(c,0.,1.),1.);
}`,Lt=`
layout(location=0) in vec4 where;layout(location=1) in vec4 rest;uniform float aspect;out vec2 st;flat out vec3 tint;flat out vec2 look;
void main(){st=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;float n=float(gl_InstanceID);tint=rest.yzw;look=fract(vec2(n*.377,n*.713));
  vec2 p=mat2(cos(where.z),sin(where.z),-sin(where.z),cos(where.z))*(st*vec2(where.w,rest.x));gl_Position=vec4((where.x+p.x)/aspect*2.,(where.y+p.y)*2.-1.,0.,1.);}`,_t=`
in vec2 st;flat in vec3 tint;flat in vec2 look;out vec4 colour;uniform sampler2D bristle;
void main(){float hair=texture(bristle,vec2(st.x*.10+look.x,st.y*.24+look.y)).r,d=length(vec2(pow(abs(st.x),2.2),st.y)),a=1.-smoothstep(.72,1.,d+.16*(hair-.5));if(a<.01)discard;
  colour=vec4(tint*(.84+.24*hair+.10*st.y),a);}`;function Xt(e){let a=Math.min(e/2-Math.max(.055,e*.09),.46+Math.max(0,e-1.1)*.3),t=.235+.065*Math.max(0,Math.min(1,(e-.95)/.25)),r=.915;return[a,t,r,t+(r-t)*.27]}var Yt=[{size:[.06,.02],count:1700,least:-2,from:0,to:.36},{size:[.033,.01],count:4200,least:-1,from:.24,to:.62},{size:[.0165,.0046],count:13e3,least:.27,from:.5,to:.86},{size:[.0075,.0022],count:42e3,least:.6,from:.74,to:1}],Me=class{gl;canvas;opening=[0,0,0,0];aspect=1;#e;#l;#a;#o;#t;#r;#s;#n;#i;#c;constructor(a){this.canvas=a;let t=a.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"default"});if(!t)throw new Error("no WebGL 2");this.gl=t,this.#e=Ee(t,We,Rt),this.#l=Ee(t,Ct,Tt),this.#a=Ee(t,We,St),this.#o=Ee(t,Lt,_t),this.#t=t.createVertexArray(),this.#r=t.createVertexArray(),this.#s=t.createBuffer(),t.bindVertexArray(this.#r),t.bindBuffer(t.ARRAY_BUFFER,this.#s);for(let r of[0,1])t.enableVertexAttribArray(r),t.vertexAttribPointer(r,4,t.FLOAT,!1,32,r*16),t.vertexAttribDivisor(r,1);t.bindVertexArray(this.#t),this.#c=Jt(t)}resize(a,t){let{gl:r,canvas:i}=this;if(i.width===a&&i.height===t&&this.#i)return;i.width=a,i.height=t,this.aspect=a/t,this.opening=Xt(this.aspect),this.#n?.free(),this.#i?.free();let n=Math.min(640,t);this.#n=Ke(r,Math.round(n*this.aspect),n,2),this.#i=Ke(r,a,t,2)}paint(a,{light:t,clock:r,reveal:i,awake:n}){let{gl:o}=this,c=this.#n,f=this.#i,m=this.#e,d=this.#l;o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,c.buffer),o.viewport(0,0,c.width,c.height),m.use();let w=(x,A)=>o.uniform1f(m.at(x),A);if(w("aspect",this.aspect),w("clock",r),w("seed",a.seed),w("sunAlt",t.sunAlt),w("roomAlt",t.roomAlt),w("water",a.water?1:0),w("hills",a.hills),w("awake",n),w("hand",a.hand),o.uniform4f(m.at("opening"),...this.opening),o.uniform3fv(m.at("sky"),t.sky.flat()),o.uniform2f(m.at("sun"),...t.sun),o.uniform4f(m.at("moon"),...t.moon),o.uniform3f(m.at("wall"),...a.wall),o.uniform3f(m.at("wood"),...a.wood),o.uniform3f(m.at("cloth"),...a.cloth),o.drawArrays(o.TRIANGLES,0,3),o.bindFramebuffer(o.FRAMEBUFFER,f.buffer),o.viewport(0,0,f.width,f.height),o.clearBufferfv(o.COLOR,0,[.9,.88,.84,1]),o.clearBufferfv(o.COLOR,1,[.3,.3,.3,1]),o.enable(o.BLEND),o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA),d.use(),[c.textures[0],c.textures[1],this.#c].forEach((x,A)=>{o.activeTexture(o.TEXTURE0+A),o.bindTexture(o.TEXTURE_2D,x)}),o.uniform1i(d.at("paint"),0),o.uniform1i(d.at("guide"),1),o.uniform1i(d.at("bristle"),2),o.uniform1f(d.at("aspect"),this.aspect),o.uniform4f(d.at("opening"),...this.opening),o.uniform1i(d.at("dabCount"),0),Yt.forEach(({size:x,count:A,least:L,from:g,to:y},E)=>{let k=Math.max(0,Math.min(1,(i-g)/(y-g)));if(k===0)return;let _=A*this.aspect,S=Math.max(2,Math.round(Math.sqrt(_*this.aspect*x[1]/x[0]*1.6))),R=Math.max(2,Math.round(_/S));o.uniform1f(d.at("layerSeed"),E+1),o.uniform1f(d.at("least"),L),o.uniform1f(d.at("reveal"),k),o.uniform2i(d.at("grid"),S,R),o.uniform2f(d.at("size"),x[0],x[1]),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,S*R)}),t.stars.length&&i===1){let x=t.stars.slice(0,48),A=new Float32Array(144);x.forEach((L,g)=>A.set(L,g*3)),o.uniform1i(d.at("dabCount"),x.length),o.uniform3fv(d.at("dabs"),A),o.uniform2i(d.at("grid"),8,8),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,x.length)}o.disable(o.BLEND)}wall(){let{gl:a}=this,t=this.#n,r=Math.max(1,Math.round(t.width*.3)),i=Math.max(1,Math.round(t.height*.07)),n=new Uint8Array(r*i*4);a.bindFramebuffer(a.FRAMEBUFFER,t.buffer),a.readBuffer(a.COLOR_ATTACHMENT0);let o=c=>{a.readPixels(c,2,r,i,a.RGBA,a.UNSIGNED_BYTE,n);let f=0;for(let m=0;m<n.length;m+=4)f+=.2126*(n[m]/255)**2.2+.7152*(n[m+1]/255)**2.2+.0722*(n[m+2]/255)**2.2;return f/(r*i)};return[o(Math.round(t.width*.03)),o(Math.round(t.width*.67))]}show(a=[]){let{gl:t}=this,r=this.#i,i=this.#a;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,r.width,r.height),i.use(),r.textures.forEach((n,o)=>{t.activeTexture(t.TEXTURE0+o),t.bindTexture(t.TEXTURE_2D,n)}),t.uniform1i(i.at("paint"),0),t.uniform1i(i.at("relief"),1),t.uniform2f(i.at("step_"),1/r.width,1/r.height),t.uniform1f(i.at("gloss"),.85),t.drawArrays(t.TRIANGLES,0,3),a.length&&(t.enable(t.BLEND),t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA),this.#o.use(),t.uniform1f(this.#o.at("aspect"),this.aspect),t.uniform1i(this.#o.at("bristle"),0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.#c),t.bindVertexArray(this.#r),t.bindBuffer(t.ARRAY_BUFFER,this.#s),t.bufferData(t.ARRAY_BUFFER,new Float32Array(a.flat()),t.DYNAMIC_DRAW),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,a.length),t.bindVertexArray(this.#t),t.disable(t.BLEND))}};function Jt(e){let t=new Uint8Array(65536),r=7,i=()=>(r=(r*1103515245+12345)%2147483648,r/2147483648);for(let o=0;o<256;o++){let c=i(),f=Array.from({length:17},()=>i());f[16]=f[0];for(let m=0;m<256;m++){let d=m/16,w=Math.floor(d),x=d-w,A=x*x*(3-2*x);t[o*256+m]=255*(c*.6+(f[w]+(f[w+1]-f[w])*A)*.4)}}let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,e.R8,256,256,0,e.RED,e.UNSIGNED_BYTE,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),n}var Oe=[[[.86,.7,.52],[.3,.5,.62],[.86,.28,.42]],[[.55,.68,.66],[.93,.9,.84],[.95,.62,.2]],[[.84,.55,.47],[.24,.42,.36],[.98,.84,.4]],[[.62,.7,.82],[.6,.34,.22],[.92,.42,.3]],[[.88,.8,.58],[.58,.24,.2],[.52,.42,.8]],[[.66,.72,.5],[.9,.86,.76],[.88,.34,.5]]],Xe=e=>[...e].reduce((a,t)=>(a*31+t.charCodeAt(0))%100003,7);function Pt(e,a,t=1){let r=Xe(e.id)%Oe.length,i=Xe(a.id)%Oe.length===r&&e.id>a.id,[n,o,c]=Oe[(r+(i?1:0))%Oe.length];return{seed:1+Xe(a.id)%97/7,water:a.water,hills:a.hills,wall:n,wood:o,cloth:c,hand:t}}var Zt=[{ratio:2,every:130},{ratio:1.5,every:220},{ratio:1.25,every:450},{ratio:1,every:1500}],Qt=2600,Ye=e=>Math.max(0,Math.min(1,e)),Ue=class{canvas;here;there;paper=null;level=0;still=!1;#e;#l;#a;#o=NaN;#t=-1/0;#r=NaN;#s=0;#n=0;#i=!1;hand;constructor(a,t){this.canvas=a,this.hand=t,this.#e=new Me(a),a.addEventListener("webglcontextlost",r=>r.preventDefault()),a.addEventListener("webglcontextrestored",()=>{this.#e=new Me(a),this.#t=-1/0}),new ResizeObserver(([r])=>{this.#s=r.contentRect.width,this.#n=r.contentRect.height,this.#t=-1/0}).observe(a)}set(a,t){this.here===a&&this.there===t||(this.here=a,this.there=t,this.#l=Pt(a,t,this.hand),this.#o=NaN,this.#t=-1/0)}begin(){this.#r=NaN}get light(){return this.#a}wall=[1,1];draw(a,t,r){if(!this.#s||!this.#n||this.#e.gl.isContextLost())return null;let i=Math.floor(r/2e4),{ratio:n,every:o}=Zt[this.level],c=Math.min(n,devicePixelRatio,1200/this.#n),f=i!==this.#o;f&&(this.#a=Mt(this.here,this.there,r),this.#o=i),Number.isNaN(this.#r)&&(this.#r=this.still?-1/0:a);let m=Ye((a-this.#r)/Qt),d=m<1?30:this.still?1/0:o,w=f&&a-this.#t>50||a-this.#t>=d;if(w){this.#e.resize(Math.round(this.#s*c),Math.round(this.#n*c));let k=this.still?10:t%86400,_=((r/36e5+this.there.lon/15)%24+24)%24;this.#e.paint(this.#l,{light:this.#a,clock:k,reveal:m,awake:_>17?.72-Math.max(0,_-21)*.17:_<5?.16-_*.012:.42}),this.#t=a,f&&(this.wall=this.#e.wall())}else f&&(this.#o=NaN);let x=Ye((this.#a.roomAlt+7)/16),A=Ye((this.#a.sunAlt+8)/18),L=Math.max(x,A*.9),g=tt({seconds:t,side:we(this.here,this.there),opening:this.#e.opening,aspect:this.#e.aspect,light:[.62+.45*L,.52+.53*L,.52+.5*L],far:this.#a.sky[2],paper:this.paper,hand:this.hand}),y=this.still&&g.turn.act!=="resting"?[]:m<.8?[]:g.dabs,E=y.length>0;return(w||E||this.#i)&&this.#e.show(y),this.#i=E,g}};var v=(e,a=document)=>a.querySelector(e),Bt="two-windows";function Ia(e){let{lang:a}=e,t=l=>l[a],r=matchMedia("(prefers-reduced-motion: reduce)"),i=0,n,o,c="",f=!1,m=!1,d=null,w=!1,x=0,A=()=>Date.now()+i,L=()=>d===null?A():_e(A(),n)+d*6e4,g=new Map,y=(l,{zone:b})=>{let M=g.get(b);return M||g.set(b,M=new Intl.DateTimeFormat(e.locale,{hour:"numeric",minute:"2-digit",timeZone:b})),M.format(l)},E=l=>["lisbon","tokyo","paris","new-york","rio-de-janeiro","cape-town","sydney","istanbul","mumbai","los-angeles","honolulu","buenos-aires","singapore","cairo","reykjavik","auckland","mexico-city","santiago","dubai","belem"].map(b=>se(b)).filter(b=>wt(l,b)>1500).map(b=>({city:b,off:Math.abs(de(b,A()).alt-3)})).sort((b,M)=>b.off-M.off)[0].city;function k(){let l=ut(location.hash);if(f=l!==null,m=w=!1,d=null,x=A()/1e3,l)return void({here:n,there:o,note:c}=l);c="";let b=[];try{b=(localStorage.getItem(Bt)??"").split("/")}catch{}n=se(b[0]??"")??ot(Intl.DateTimeFormat().resolvedOptions().timeZone,A()),o=se(b[1]??"")??E(n),n===o&&(o=E(n))}let _=()=>{try{localStorage.setItem(Bt,`${n.id}/${o.id}`)}catch{}},S=v("#home"),R=[...document.querySelectorAll(".pane")],z=v(".day input"),$=v(".bird"),W=v(".read"),U=[];try{U=R.map((l,b)=>new Ue(v("canvas",l),b===0?1:-1))}catch{S.classList.add("no-paint"),v(".flat").hidden=!1}let P=(l,b)=>{l.textContent!==b&&(l.textContent=b)},X=l=>l===0?[n,o]:[o,n];function s(){if(S.classList.toggle("alone",f),S.classList.toggle("coded",m),R[1].hidden=f||m,v(".code").hidden=!m,U[0]&&(U[0].paper=c&&!w?Ce(x,we(n,o)):null),P(v(".phone"),matchMedia("(pointer: coarse)").matches?e.device:e.phone),P(v(".send"),f?e.reply:e.send),U.forEach((l,b)=>{let[M,T]=X(b);l.set(M,T),l.still=r.matches}),document.querySelectorAll(".day .names span").forEach((l,b)=>P(l,t(X(b)[0]))),m){let l=dt(location.href.split("#")[0]+Pe({here:o,there:n,note:""})),b=l.length+6;v(".qr").innerHTML=`<svg viewBox="-3 -3 ${b} ${b}" shape-rendering="crispEdges"><path d="${l.map((M,T)=>M.map((B,O)=>B?`M${O} ${T}h1v1h-1z`:"").join("")).join("")}" fill="#161d36"/></svg>`,P(v(".code p"),e.code.text(e.of(o)))}u(!U.length&&c!==""&&!w),p(),h()}function u(l){W.hidden!==l&&v(".send").hidden===(c!==""&&!w)||(W.hidden=!l,v(".send").hidden=c!==""&&!w,S.classList.toggle("has-note",l))}function p(){let l=_e(A(),n);document.querySelectorAll(".lanes i").forEach((T,B)=>{let O=Array.from({length:49},(K,ae)=>je(de(X(B)[0],l+ae*18e5).alt)[1].map(Re=>Math.round(Re*255)).join(" "));T.style.background=`linear-gradient(90deg,${O.map(K=>`rgb(${K})`).join()})`});let b=ct(A(),n,o),M=(T,B)=>y(l+T*Se*6e4,B);v(".good").replaceChildren(...b.map(([T,B])=>{let O=document.createElement("b");return O.style.left=`${T/Le*100}%`,O.style.width=`${(B-T)/Le*100}%`,O})),P(v(".call"),e.day.good(b.map(([T,B])=>`${e.day.range(M(T,n),M(B,n))} ${e.at(n)}`).join(e.day.and)))}function h(){let l=L();R.forEach((M,T)=>{let[B,O]=X(T),K=T===0?0:lt(l,n,o),ae=v(".city",M);P(v("b",ae),t(B)),ae.setAttribute("aria-label",e.change(t(B))),P(v("time",M),y(l,B)+(K?` ${K>0?e.tomorrow:e.yesterday}`:"")),P(v(".sky",M),e.sky(e.of(O))+(f||m?` ${y(l,O)}`:"")),v("canvas",M).setAttribute("aria-label",e.windowLabel(e.at(B),e.of(O),y(l,B),y(l,O)))});let b=d??ve(A(),n);z.value=String(b),z.setAttribute("aria-valuetext",e.day.value(`${t(n)} ${y(l,n)}`,`${t(o)} ${y(l,o)}`)),v(".lanes u").style.left=`${b/1440*100}%`,v(".now").hidden=d===null,v(".phone").hidden=f||m||d!==null,v(".both").hidden=!f||d!==null}function I(l){let b=we(n,o),M=ye(l,b),T=ye(l,b===0?1:0),B=(O,K,ae)=>O==="resting"?e.bird.resting(e.at(K)):O==="leaving"?e.bird.leaving(e.of(K),e.to(ae)):e.bird.arriving(e.at(K));if(c&&!w){let O=Math.ceil(Ce(x,b)-6.2-l);return P($,M.act==="resting"||l>Ce(x,b)?e.bird.note:O>0?e.bird.awayNote(e.of(o),O):B("arriving",n,o))}M.act!=="away"?P($,B(M.act,n,o)):T.act!=="away"?P($,B(T.act,o,n)):P($,e.bird.between(e.to(M.left<T.left?n:o)))}let te=0,F=0,H=0,le=0,D=new Set(R);new IntersectionObserver(l=>l.forEach(({target:b,isIntersecting:M})=>M?D.add(b):D.delete(b))).observe(R[0]);function ce(l){requestAnimationFrame(ce);let b=l-te,M=A()/1e3;if(te=l,b<400&&M-x>4&&D.size&&(le++,b>25&&H++,le===120)){if(H>45)for(let T of U)T.level=Math.min(3,T.level+1);le=H=0}U.forEach((T,B)=>{R[B].hidden||!D.has(R[0])||!T.draw(l+B*65,M,L())||(T.wall.forEach((K,ae)=>{let Re=ae?"dark-right":"dark-left",Ze=K<.19;R[B].classList.contains(Re)!==Ze&&R[B].classList.toggle(Re,Ze)}),B===0&&u(T.paper!==null&&M>=T.paper))}),Math.floor(M)!==F&&(F=Math.floor(M),I(M),F%5===0&&h(),F%600===0&&p())}let j=v("#pick"),Y=v("#find"),q=v("#letter"),V=v("#note"),Q=v("#paper"),oe=0,ke=l=>{let[b,M]=[n,o];oe===0?(n=l,l===M&&(o=b)):(o=l,l===b&&(n=M)),d=null,_(),f&&history.replaceState(null,"",Pe({here:n,there:o,note:c})),j.close(),s(),U.forEach(T=>T.begin())},pe=()=>{let l=Y.value.trim()?at(Y.value,a).slice(0,8):[n,o,...ie.filter(b=>b!==n&&b!==o)].slice(0,8);v(".none",j).hidden=l.length>0,v("ul",j).replaceChildren(...l.map(b=>{let M=document.createElement("li"),T=document.createElement("button"),B=document.createElement("span");return T.type="button",B.textContent=y(A(),b),T.append(t(b),B),T.addEventListener("click",()=>ke(b)),M.append(T),M}))};R.forEach((l,b)=>v(".city",l).addEventListener("click",()=>{oe=b,Y.value="",pe(),j.showModal(),Y.focus()})),Y.addEventListener("input",pe),Y.addEventListener("keydown",l=>{l.key==="Enter"&&(l.preventDefault(),v("ul button",j)?.click())});let ne=()=>location.href.split("#")[0]+Pe({here:o,there:n,note:V.value}),re=()=>{let l=[...V.value].length;l>xe&&(V.value=[...V.value].slice(0,xe).join("")),P(v("#left"),e.letter.left(Math.max(0,xe-l))),P(v(".link",q),ne()),P(v(".done",q),"")};v(".send").addEventListener("click",()=>{P(v("#letter-title"),e.letter.title(e.at(o))),V.value="",v(".share",q).hidden=!("share"in navigator),v(".copy",q).classList.toggle("plain","share"in navigator),re(),q.showModal()}),V.addEventListener("input",re),v(".share",q).addEventListener("click",()=>{navigator.share({title:e.title,text:e.letter.message(e.of(n)),url:ne()}).catch(()=>{})}),v(".copy",q).addEventListener("click",()=>{navigator.clipboard.writeText(ne()).then(()=>P(v(".done",q),e.letter.copied),()=>P(v(".done",q),e.letter.failed))});for(let l of document.querySelectorAll("dialog form"))l.addEventListener("submit",b=>b.preventDefault());for(let l of[j,q,Q])v(".close",l).addEventListener("click",()=>l.close()),l.addEventListener("click",b=>{b.target===l&&l.close()});let Je=()=>{P(v(".text",Q),ge(c)),P(v("#paper-from"),e.paper.from(e.of(o))),w=!0,U[0]&&(U[0].paper=null),u(!1),Q.showModal()};W.addEventListener("click",Je),v("canvas",R[0]).addEventListener("click",()=>{W.hidden||Je()}),Q.addEventListener("close",()=>v(".send").focus()),v(".phone").addEventListener("click",()=>{m=!0,s(),v(".back").focus()}),v(".back").addEventListener("click",()=>{m=!1,s(),U[1]?.begin(),v(".phone").focus()}),v(".both").addEventListener("click",()=>{_(),history.pushState(null,"",location.pathname),f=!1,c="",s(),U[1]?.begin(),v(".send").focus()}),z.addEventListener("input",()=>{d=+z.value,h()}),v(".now").addEventListener("click",()=>{d=null,h(),z.focus()}),addEventListener("hashchange",()=>{location.hash!=="#how"&&(k(),s(),U.forEach(l=>l.begin()))}),addEventListener("popstate",()=>{location.hash!=="#how"&&(k(),s())}),r.addEventListener("change",()=>s()),k(),s(),I(A()/1e3),requestAnimationFrame(ce),nt(location.pathname).then(l=>{i=l,x+=l/1e3,l&&s();let b=Math.abs(l)<9e4?`${Math.round(Math.abs(l)/1e3)} s`:`${Math.round(Math.abs(l)/6e4)} min`;P(v(".clock"),l?e.clock.wrong(b):e.clock.right),h()})}export{Ia as a};
