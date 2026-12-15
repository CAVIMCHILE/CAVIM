(function(){
  const KEY='ALGDGADU';
  const gate=document.getElementById('access-gate');
  const shell=document.getElementById('app-shell');
  const form=document.getElementById('access-form');
  const input=document.getElementById('access-key');
  const error=document.getElementById('access-error');
  function unlock(){gate.hidden=true;shell.hidden=false;}
  if(sessionStorage.getItem('cavim_access')==='granted'){unlock();}
  form.addEventListener('submit',function(event){
    event.preventDefault();
    if(input.value.trim().toUpperCase()===KEY){sessionStorage.setItem('cavim_access','granted');unlock();}
    else{error.hidden=false;input.value='';input.focus();}
  });
})();
