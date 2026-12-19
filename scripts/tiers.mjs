import vm from 'node:vm'
export function makeFree(assets){
 const ctx=vm.createContext({document:{querySelector:()=>({})},localStorage:{getItem:()=>null},window:{},console});
 for(const path of ['/app.js','/plus.js','/bank.js'])vm.runInContext(assets[path].body,ctx);
 const list=vm.runInContext('coding.map(({t,topic,lvl,variant})=>({t,topic,lvl,variant,locked:true}))',ctx);
 const free={};
 function cut(s,from,to,repl=''){let a=s.indexOf(from),b=s.indexOf(to,a+1);if(a<0||b<0)throw new Error(from);return s.slice(0,a)+repl+s.slice(b)}
 let plus=assets['/plus.js'].body;
 plus=cut(plus,'coding.push(\n','const langData=', 'coding.push(...'+JSON.stringify(list.slice(4,28))+');\n');
 plus=cut(plus,'const topicBank=',"let topicPick=",'const topicBank={};');
 plus=cut(plus,'const gdTopics=','const moreInterview=',"const gdTopics=[];function communicationPage(){return ''}\n");
 plus=cut(plus,'const moreInterview=','function jobPage()', '');
 plus=cut(plus,'const reports=',"features.find(x=>x[1]==='DSA library')[2]=coding.length+",'const reports={};coding.push('+JSON.stringify(list[28])+');\n');
 plus=cut(plus,'function examPage()', 'const oldProgress=',"function examPage(){return ''}function timedExam(){return ''}function finishExam(){}\n");
 let bank=cut(assets['/bank.js'].body,'const families=',"features.find(x=>x[1]==='DSA library')",'coding.push(...'+JSON.stringify(list.slice(29))+');\n');
 bank=cut(bank,'function addApt(', 'function choosePracticeQuestions(');
 bank=cut(bank,'startExam=function','Object.assign(icons,', "function stopSpeaking(){}function externalPage(){return ''}function speakingPage(){return ''}\n");
 free['/plus.js']=plus;free['/bank.js']=bank;
 free['/app.js']=cut(assets['/app.js'].body,'function resumePage()', 'function companyPage()', "function resumePage(){return ''}\n");
 free['/paths.js']=cut(assets['/paths.js'].body,'const pathCases =','let pathGroup','const pathCases = {};const pathChallenges = {};\n');
 return free
}
