import fs from 'node:fs';
const read=<T>(p:string)=>JSON.parse(fs.readFileSync(p,'utf8')) as T; const topics=read<any[]>('data/topics.json'), deps=read<any[]>('data/dependencies.json'), domains=read<any[]>('data/domains.json'), paths=read<any[]>('data/learning-paths.json');
const count=(key:string)=>topics.reduce((a,t)=>(a[t[key]]=(a[t[key]]||0)+1,a),{} as Record<string,number>);
fs.writeFileSync('data/manifest.json',JSON.stringify({version:'0.1.0',generatedAt:new Date().toISOString(),counts:{topics:topics.length,dependencies:deps.length,domains:domains.length,learningPaths:paths.length},topicsByDomain:count('domain'),topicsByDifficulty:count('difficulty')},null,2));console.log('manifest generated');
