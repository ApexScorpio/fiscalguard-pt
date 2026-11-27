// FiscalGuard: CIRS art. 31.º n.º 1; Circular AT 2/2016; Portaria 1011/2001 consolidada; PIV 23805.
// A classificação é estimativa por natureza de rendimento; não é uma tabela universal CAE -> coeficiente.
(function(root){
    const api=(function buildCategoryB(){
    const rules=Object.freeze({
        sales:{coefficient:.15,label:"Vendas de mercadorias/produtos",article:"a"},
        hospitality:{coefficient:.15,label:"Restauração, bebidas e hotelaria elegível (exclui AL moradia/apartamento)",article:"a"},
        cryptoDisposal:{coefficient:.15,label:"Operações com criptoativos abrangidas pela alínea a)",article:"a"},
        listedProfession:{coefficient:.75,label:"Profissão especificamente prevista no art. 151.º",article:"b"},
        otherServices:{coefficient:.35,label:"Outras prestações de serviços",article:"c"},
        specialIncome:{coefficient:.95,label:"Mineração, propriedade intelectual, capitais e outros rendimentos da alínea d)",article:"d"},
        nonOperatingGrant:{coefficient:.30,label:"Subsídios não destinados à exploração (imputação em cinco exercícios)",article:"e"},
        operatingGrant:{coefficient:.10,label:"Subsídios à exploração / restantes rendimentos da alínea f)",article:"f"},
        eligibleConstruction:{coefficient:.10,label:"Empreitada elegível: condições e título IMPIC confirmados",article:"f"},
        relatedCompany:{coefficient:1,label:"Serviços a sociedades nas condições da alínea g)",article:"g"},
        containmentAL:{coefficient:.50,label:"AL moradia/apartamento em área de contenção",article:"h"}
    });
    const professions=new Set("1000 1001 1002 1003 1004 1005 1006 2010 2011 2012 2013 2014 2015 2016 2017 2019 3010 3019 4010 4011 4012 4013 4014 4015 4016 5010 5012 5013 5014 5015 5016 5019 6010 6011 6012 7010 7011 7012 7013 7014 7015 7016 7017 7018 7019 7020 7021 7022 7023 7024 8010 8011 8012 8013 9010 9011 1010 1011 1110 1210 1310 1311 1312 1313 1314 1315 1316 1317 1318 1319 1320 1321 1322 1323 1324 1325 1326 1327 1328 1329 1330 1331 1332 1333 1334 1335 1336 1337 1410".split(" "));
    const caeRules=Object.freeze({"43210":"otherServices"});
    const unknown=reason=>({coefficient:null,label:reason,article:null,provisional:true});
    const result=(kind,reason,provisional=true)=>({...rules[kind],kind,reason,provisional});
    const code=v=>String(v?.codigo??v??"").trim();
    function resolve(activity,options={}){
        if(!activity || !/simplificado/i.test(String(activity.enquadramento_irs?.regime||"")))return unknown("Regime simplificado não confirmado");
        const cae=code(activity.cae_principal),cirs=code(activity.cirs_secundario||activity.cirs_principal);
        const extra=[activity.cae_secundarios,activity.cirs_secundarios].flatMap(v=>Array.isArray(v)?v:[]).map(code).filter(v=>v&&v!==cae&&v!==cirs);
        if(extra.length)return unknown("Várias atividades: separar rendimentos por natureza");
        // Uma classificação expressa exige verificação da natureza; nunca inferir 10% pelo CAE.
        if(options.kind){
            if(!Object.prototype.hasOwnProperty.call(rules,options.kind))return unknown("Natureza do rendimento desconhecida");
            if(options.kind==="eligibleConstruction"&&options.impicConfirmed!==true)return unknown("Empreitada: título e condições IMPIC por confirmar");
            if(options.kind==="nonOperatingGrant")return unknown("Subsídio não destinado à exploração: requer imputação plurianual");
            return result(options.kind,"Natureza indicada para esta simulação");
        }
        if(cae==="43210"&&(!cirs||cirs==="1519"))return result(caeRules[cae],"CAE 43210 — instalação elétrica; serviços comuns, sem aplicação automática da exceção de empreitada");
        if(!cae&&cirs==="1519")return result("otherServices","CIRS 1519 — serviços não especificamente previstos, a confirmar pela natureza");
        if(!cae&&professions.has(cirs))return result("listedProfession","CIRS "+cirs+" — profissão da tabela do art. 151.º");
        return unknown("CAE/CIRS não mapeado ou atividades potencialmente distintas: confirmar e separar rendimentos");
    }
    return Object.freeze({rules,caeRules,resolve});
})();
    if(typeof module==='object'&&module.exports)module.exports=api;
    else root.FGCategoryB=api;
})(typeof globalThis!=='undefined'?globalThis:this);
