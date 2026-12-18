/* Tabla de puntos de los juegos de Docentes360 (se guarda en este dispositivo) */
(function(){
 const K='d360-puntos';
 const leer=()=>{try{return JSON.parse(localStorage.getItem(K)||'[]')}catch(e){return[]}};
 const escribir=a=>{try{localStorage.setItem(K,JSON.stringify(a.slice(-500)))}catch(e){}};
 function toast(t){try{const d=document.createElement('a');d.href='/puntos';d.textContent=t;
  d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:80;background:#1F332B;color:#F2EFE6;border:2px solid #E8B94A;border-radius:14px;padding:10px 16px;font:700 15px "Public Sans",system-ui,sans-serif;box-shadow:0 10px 24px rgba(0,0,0,.4);text-decoration:none;max-width:92vw;text-align:center';
  document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}catch(e){}}
 window.D360P={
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
