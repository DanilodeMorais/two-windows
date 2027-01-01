/** A triangle that covers everything. */
export const COVER = `out vec2 uv;void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`;

const NOISE = `
float hash(float n){return fract(sin(n*127.1)*43758.5453);}
float hash2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*17.);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}`;

/**
 * The model the painter looks at: flat colours and simple shapes. Nobody sees it, only the strokes read it.
 * Second output: direction of the brush (0 to 1 is half a turn), how much detail the place asks for, and how wet or smooth it is.
 */
export const SCENE = `
in vec2 uv;layout(location=0) out vec4 paint;layout(location=1) out vec4 guide;
uniform float aspect,clock,seed,sunAlt,roomAlt,water,hills,awake,hand;/* 1, or -1 with the curtain on the right */uniform vec4 opening;/* half width, bottom, top, horizon */
uniform vec3 sky[8];uniform vec2 sun;uniform vec4 moon;uniform vec3 wall,wood,cloth;
${NOISE}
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
}`
  .replace('void town(', `float near_(float a){return smoothstep(-14.,-2.,sunAlt)*a;}
float sdJar(vec2 p){p.y-=.36;vec2 d=abs(p)-vec2(.20+.03*smoothstep(.3,-.3,p.y)-.05*smoothstep(.22,.30,p.y),.34);return length(max(d,0.))+min(max(d.x,d.y),0.)-.02;}
vec3 lit2(vec3 c,float day,float theirs,float night){return c*mix(vec3(.34,.36,.56),vec3(1.12,1.08,1.),max(day,theirs*.75))+c*vec3(.55,.30,.10)*night;}
void town(`);

/** One stroke of the brush for each instance. It reads its colour where it stands and stops where the colour changes. */
export const STROKE = `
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
}`;
export const BRISTLES = `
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
}`;

/** The light of a room on thick paint. */
export const FINISH = `
in vec2 uv;out vec4 colour;uniform sampler2D paint,relief;uniform vec2 step_;uniform float gloss,bare;uniform vec3 canvas_;
${NOISE}
void main(){
  vec3 c=texture(paint,uv).rgb;float bareness=1.-texture(paint,uv).a;
  float l=texture(relief,uv-vec2(step_.x,0.)).r,r=texture(relief,uv+vec2(step_.x,0.)).r,u=texture(relief,uv+vec2(0.,step_.y)).r,d=texture(relief,uv-vec2(0.,step_.y)).r;
  vec2 g=vec2(l-r,d-u)*gloss;vec3 n=normalize(vec3(g,1.));
  float light=dot(n,normalize(vec3(-.45,.60,.66)))/.66,shine=pow(max(dot(n,normalize(vec3(-.30,.42,.86))),0.),42.);
  c=c*(.60+.40*light)+(shine-.20)*.075*smoothstep(.0,.5,dot(c,vec3(.33)));
  colour=vec4(clamp(c,0.,1.),1.);
}`;

/** Strokes that move: the swallow and the paper. Each one comes with its own place and colour. */
export const DAB = `
layout(location=0) in vec4 where;layout(location=1) in vec4 rest;uniform float aspect;out vec2 st;flat out vec3 tint;flat out vec2 look;
void main(){st=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;float n=float(gl_InstanceID);tint=rest.yzw;look=fract(vec2(n*.377,n*.713));
  vec2 p=mat2(cos(where.z),sin(where.z),-sin(where.z),cos(where.z))*(st*vec2(where.w,rest.x));gl_Position=vec4((where.x+p.x)/aspect*2.,(where.y+p.y)*2.-1.,0.,1.);}`;
export const WET = `
in vec2 st;flat in vec3 tint;flat in vec2 look;out vec4 colour;uniform sampler2D bristle;
void main(){float hair=texture(bristle,vec2(st.x*.10+look.x,st.y*.24+look.y)).r,d=length(vec2(pow(abs(st.x),2.2),st.y)),a=1.-smoothstep(.72,1.,d+.16*(hair-.5));if(a<.01)discard;
  colour=vec4(tint*(.84+.24*hair+.10*st.y),a);}`;
