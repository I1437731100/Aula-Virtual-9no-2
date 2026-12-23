
(function(){
  "use strict";
  var button=document.getElementById("btnMenu");
  var panel=document.getElementById("panelMenu");
  function closeMenu(){
    if(!button||!panel)return;
    panel.classList.remove("open");
    button.setAttribute("aria-expanded","false");
    panel.setAttribute("aria-hidden","true");
  }
  if(button&&panel){
    button.addEventListener("click",function(event){
      event.stopPropagation();
      var open=!panel.classList.contains("open");
      panel.classList.toggle("open",open);
      button.setAttribute("aria-expanded",String(open));
      panel.setAttribute("aria-hidden",String(!open));
    });
    panel.addEventListener("click",function(event){
      if(event.target.closest("a"))closeMenu();
    });
    document.addEventListener("click",function(event){
      if(panel.classList.contains("open")&&!panel.contains(event.target)&&!button.contains(event.target))closeMenu();
    });
    document.addEventListener("keydown",function(event){
      if(event.key==="Escape"&&panel.classList.contains("open")){closeMenu();button.focus();}
    });
  }
  var share=document.getElementById("btnShare");
  if(share){
    share.addEventListener("click",function(){
      var payload={title:"Aula 9no 2 — Secundaria Básica «Gil Augusto González»",text:"Portada pública del aula virtual: orientaciones, recursos educativos y noticias generales."};
      if(navigator.share){navigator.share(payload).catch(function(){});}
      else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(payload.text+" "+location.href).catch(function(){});}
    });
  }
})();
