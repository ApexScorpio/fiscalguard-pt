'use strict';
const {spawnSync,spawn}=require('node:child_process');
const fs=require('node:fs');
const path=require('node:path');
const createUpdater=function updaterFactory({spawnSync,spawn,fs,path,root,exe,platform,pid,env}){
    const remotePattern=/^https:\/\/github\.com\/ApexScorpio\/fiscalguard-pt(?:\.git)?$/i;
    const allowed=p=>/^(?:public\/[A-Za-z0-9_./-]+\.(?:js|html|css|svg|png|jpg|webp|ico|json)|(?:server|rules|assistant|db|notifier|sync|sync-relay|updater)\.js|README\.md|start\.bat|tests\/[A-Za-z0-9_./-]+\.js)$/.test(p)&&!p.split('/').some(x=>!x||x==='.'||x==='..'||x.startsWith('.'));
    function git(args,opts={}){
        const r=spawnSync('git',['-c','safe.directory='+root.replace(/\\/g,'/'),'-C',root,...args],{encoding:'utf8',timeout:opts.timeout||30000,maxBuffer:16*1024*1024,windowsHide:true,env:{...env,GIT_TERMINAL_PROMPT:'0'},...opts});
        if(r.error||r.status!==0)throw Error('Git recusou a operação: '+args[0]+(r.error?' ('+r.error.code+')':' (código '+r.status+')'));
        return r.stdout||'';
    }
    const names=s=>s.split('\0').filter(Boolean);
    const head=()=>git(['rev-parse','HEAD']).trim();
    function localRequest(req){
        const addr=req.socket?.remoteAddress||'';
        if(!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(addr))return false;
        const host=req.headers.host||'';
        if(!/^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(host))return false;
        if(req.headers['x-fiscalguard-update']!=='1')return false;
        return !req.headers.origin||req.headers.origin==='http://'+host;
    }
    function plan(){
        const before=head();
        if(git(['branch','--show-current']).trim()!=='main')throw Error('A branch local não é main.');
        if(!remotePattern.test(git(['remote','get-url','origin']).trim()))throw Error('O origin não é o repositório oficial do FiscalGuard.');
        git(['fetch','--no-tags','origin','main'],{timeout:60000});
        const target=git(['rev-parse','FETCH_HEAD']).trim();
        if(before===target)return {before,target,files:[]};
        git(['merge-base','--is-ancestor',before,target]);
        const files=names(git(['diff','--name-only','--no-renames','-z',before,target]));
        if(files.some(p=>!allowed(p)))throw Error('Atualização inclui ficheiros protegidos, dependências ou caminhos não autorizados. Requer atualização manual.');
        const dirty=[...names(git(['diff','--name-only','-z'])),...names(git(['diff','--cached','--name-only','-z']))];
        if(dirty.some(p=>!p.startsWith('data/'))||dirty.some(p=>files.includes(p)))throw Error('Existem alterações locais de código ou ficheiros em conflito. Nada foi substituído.');
        for(const p of files){
            const entry=git(['ls-tree',target,'--',p]).trim();
            if(entry&&!/^100(?:644|755) blob /.test(entry))throw Error('Tipo de ficheiro não permitido na atualização.');
            if(entry&&p.endsWith('.js')){
                const content=git(['show',target+':'+p]);
                const check=spawnSync(exe,['--check'],{input:content,encoding:'utf8',timeout:15000,windowsHide:true});
                if(check.error||check.status!==0)throw Error('Validação de sintaxe falhou: '+p);
            }
        }
        // Os ficheiros essenciais têm de permanecer presentes.
        for(const p of ['server.js','public/index.html','public/app.js','updater.js'])git(['cat-file','-e',target+':'+p]);
        return {before,target,files};
    }
    function apply(p){
        if(head()!==p.before)throw Error('A versão local mudou durante a verificação. Tenta novamente.');
        if(p.before===p.target)return false;
        git(['merge','--ff-only','--no-overwrite-ignore',p.target],{timeout:60000});
        if(head()!==p.target)throw Error('Não foi possível confirmar o commit instalado.');
        return true;
    }
    // O processo auxiliar aguarda o encerramento do PID exato antes de iniciar apenas server.js.
    function prepareRestart(){
        const log=fs.openSync(path.join(root,'.git','fiscalguard-update.log'),'a');
        const bootstrap="const p=Number(process.argv[1]);const t=Date.now();function wait(){try{process.kill(p,0)}catch(e){if(e.code==='ESRCH'){require('./server.js');return;}console.error('FiscalGuard: falha a verificar PID',e.code);process.exit(1)}if(Date.now()-t>60000){console.error('FiscalGuard: processo anterior continua ativo');process.exit(1)}setTimeout(wait,250)}wait();";
        let child;
        try{child=spawn(exe,['-e',bootstrap,String(pid)],{cwd:root,env,detached:true,windowsHide:true,stdio:['ignore',log,log]});}
        finally{fs.closeSync(log);}
        return new Promise((resolve,reject)=>{child.once('error',reject);child.once('spawn',()=>{child.unref();resolve(child.pid);});});
    }
    return {head,plan,apply,localRequest,prepareRestart,allowed};
};
module.exports=createUpdater({spawnSync,spawn,fs,path,root:__dirname,exe:process.execPath,platform:process.platform,pid:process.pid,env:process.env});
module.exports.createUpdater=createUpdater;
