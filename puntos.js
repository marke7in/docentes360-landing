/* Tabla de puntos de los juegos de Docentes360 (se guarda en este dispositivo) */
(function(){
 const K='d360-puntos';
 const leer=()=>{try{return JSON.parse(localStorage.getItem(K)||'[]')}catch(e){return[]}};
 const escribir=a=>{try{localStorage.setItem(K,JSON.stringify(a.slice(-500)))}catch(e){}};
 function toast(t){try{const d=document.createElement('a');d.href='/puntos';d.textContent=t;
  d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:80;background:#1F332B;color:#F2EFE6;border:2px solid #E8B94A;border-radius:14px;padding:10px 16px;font:700 15px "Public Sans",system-ui,sans-serif;box-shadow:0 10px 24px rgba(0,0,0,.4);text-decoration:none;max-width:92vw;text-align:center';
  document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}catch(e){}}
 function aviso(t){try{const d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:80;background:#1F332B;color:#F2EFE6;border:2px solid #E8B94A;border-radius:14px;padding:10px 16px;font:700 15px "Public Sans",system-ui,sans-serif;box-shadow:0 10px 24px rgba(0,0,0,.4);max-width:92vw;text-align:center';document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}catch(e){}}
 // ¿se puede usar el "compartir" del celu? Dentro de la app (marco) a veces no está permitido.
 function puedeCompartir(){if(!navigator.share)return false;try{const fp=document.permissionsPolicy||document.featurePolicy;if(fp&&fp.allowsFeature&&!fp.allowsFeature('web-share'))return false}catch(e){}return true}
 async function copiar(t){try{await navigator.clipboard.writeText(t);return true}catch(e){try{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.appendChild(x);x.select();const ok=document.execCommand('copy');x.remove();return ok}catch(e2){return false}}}
 window.D360P={
  // Compartir un texto: menú del celu si se puede; si no, WhatsApp; y siempre queda copiado.
  async compartir(t){
   if(puedeCompartir()){try{await navigator.share({text:t});return}catch(e){if(e&&e.name==='AbortError')return}}
   const copiado=await copiar(t);let w=null;
   try{w=window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank')}catch(e){}
   if(!w)aviso(copiado?'📋 Copiado. Pegalo en WhatsApp o donde quieras.':'No se pudo compartir desde acá 😕');
   else if(copiado)aviso('📋 También quedó copiado');
  },
  // rec: {juego, modo, jugadores:[{n, pts}], detalle?}
  guardar(rec,silencio){if(!rec||!rec.jugadores||!rec.jugadores.length)return;const a=leer();
   const clave=rec.clave||'';if(clave&&a.some(x=>x.clave===clave))return;
   const js=rec.jugadores.map(j=>({n:String(j.n||'?').slice(0,24),pts:Math.round(+j.pts||0)}));
   const max=Math.max(...js.map(j=>j.pts));const gan=js.filter(j=>j.pts===max);
   a.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),fecha:new Date().toISOString(),juego:rec.juego,modo:rec.modo||'',jugadores:js,
    ganador:rec.ganador!=null?rec.ganador:(max>0&&gan.length===1?gan[0].n:''),detalle:rec.detalle||'',clave});
   escribir(a);if(!silencio)toast('💾 Guardado en la tabla de puntos · ver →')},
  todos:leer,
  borrar(id){escribir(leer().filter(x=>x.id!==id))},
  limpiar(){escribir([])}
 };
})();
