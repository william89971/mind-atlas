// Run tests with a clean global model registry when their fixtures change course shapes.
import {execFileSync} from 'node:child_process';
const run=(file,...args)=>execFileSync(process.execPath,['agents/'+file+'.mjs',...args],{stdio:'inherit'});
if(process.argv[2]==='browser'){
  for(const engine of ['chromium','firefox','webkit']){
    for(const suite of ['exam-browser','diagnostic-browser','university-browser','cue-browser'])run(suite,engine);
  }
  run('rehearsals');
  run('written-journey');
}else{
  for(const suite of ['exam-history','diagnostic-regression','diagnostic-reference','university-check','subjects','psychophysics']){
    await import('./'+suite+'.mjs');
  }
  run('model-a');
  run('cue-study');
  for(const part of 'abcd'){
    run('seminars-'+part);
    run('advanced-'+part);
    if(part!=='a')run('bridges-'+part);
  }
}
