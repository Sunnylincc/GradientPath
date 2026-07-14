import fs from 'node:fs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')); const topics=read('data/topics.json'), deps=read('data/dependencies.json'), domains=read('data/domains.json'), paths=read('data/learning-paths.json');
const count=key=>topics.reduce((a,t)=>{a[t[key]]=(a[t[key]]||0)+1;return a},{});
fs.writeFileSync('data/manifest.json',JSON.stringify({version:'0.1.0',generatedAt:new Date().toISOString(),counts:{topics:topics.length,dependencies:deps.length,domains:domains.length,learningPaths:paths.length},topicsByDomain:count('domain'),topicsByDifficulty:count('difficulty')},null,2));console.log('manifest generated');
