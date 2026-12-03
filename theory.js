export const LETTERS='CDEFGAB',NAT={C:0,D:2,E:4,F:5,G:7,A:9,B:11},ACC={'':0,'♯':1,'♭':-1,'𝄪':2,'𝄫':-2};
export const pc=n=>(NAT[n[0]]+(ACC[n.slice(1)]||0)+12)%12;
export const FORMS={major:[0,2,4,5,7,9,11,12],natural:[0,2,3,5,7,8,10,12],harmonic:[0,2,3,5,7,8,11,12],melodic:[0,2,3,5,7,9,11,12]};
export const KEYS=[['C','A',0],['G','E',1],['D','B',2],['A','F♯',3],['E','C♯',4],['B','G♯',5],['F♯','D♯',6],['C♯','A♯',7],['F','D',-1],['B♭','G',-2],['E♭','C',-3],['A♭','F',-4],['D♭','B♭',-5],['G♭','E♭',-6],['C♭','A♭',-7]].map(([major,minor,count])=>({major,minor,count,acc:[...(count>0?'FCGDAEB':'BEADGCF')].slice(0,Math.abs(count)).map(n=>n+(count>0?'♯':'♭'))}));
export const signature=k=>k.count?Math.abs(k.count)+(k.count>0?'♯':'♭'):'0';
export function natural(d){let oct=Math.floor(d/7),letter=LETTERS[(d%7+7)%7];return {d,midi:12*(oct+1)+NAT[letter],name:letter,label:letter+oct}}
export function scale(tonic,form,down=false){let actual=down&&form==='melodic'?'natural':form,base=tonic==='C♭'?59:60+pc(tonic),start=LETTERS.indexOf(tonic[0]);let notes=FORMS[actual].map((v,i)=>{let l=LETTERS[(start+i)%7],a=((pc(tonic)+v)%12-NAT[l]+18)%12-6,acc=Object.keys(ACC).find(s=>ACC[s]===a),midi=base+v,oct=(midi-NAT[l]-a)/12-1;if(acc===undefined)throw Error('Unsupported accidental');return {name:l+acc,label:l+acc,midi,d:oct*7+LETTERS.indexOf(l),acc,degree:i+1}});return down?notes.reverse():notes}
