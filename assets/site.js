(function(){
  // Konfiguration: externe Terminbuchung (Cal.com, Calendly o. ä.) hier eintragen, dann erscheint ein zusätzlicher Button.
  var BOOKING_URL = "";
  var CONTACT_EMAIL = "info@werkgruppe-energie.de"; // Postfach muss bei der Domain angelegt sein
  var hd=document.getElementById("hd");
  function onScroll(){hd.classList.toggle("solid",window.scrollY>40)}
  onScroll();window.addEventListener("scroll",onScroll,{passive:true});
  // Wunschtage: nächste 10 Werktage
  var daysEl=document.getElementById("days");
  if(daysEl){
    var d=new Date(),n=0,fmtD=new Intl.DateTimeFormat("de-DE",{weekday:"short"}),fmtM=new Intl.DateTimeFormat("de-DE",{day:"numeric",month:"short"}),fmtV=new Intl.DateTimeFormat("de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
    d.setDate(d.getDate()+1);
    while(n<10){var w=d.getDay();if(w!==0&&w!==6){
      var l=document.createElement("label"),i=document.createElement("input"),s=document.createElement("span");
      i.type="radio";i.name="tag";i.value=fmtV.format(d);if(n===0)i.required=true;
      s.innerHTML="<small>"+fmtD.format(d)+"</small><b>"+d.getDate()+"</b><small>"+fmtM.format(d).replace(/^\d+\.?\s*/,"")+"</small>";
      l.appendChild(i);l.appendChild(s);daysEl.appendChild(l);n++;}
      d.setDate(d.getDate()+1);}
  }
  if(BOOKING_URL){var e=document.getElementById("ext"),a=document.getElementById("extlink");if(e&&a){a.href=BOOKING_URL;e.style.display="block"}}
  var f=document.getElementById("bookForm");
  if(f){f.addEventListener("submit",function(ev){
    ev.preventDefault();
    var ok=document.getElementById("ok"),er=document.getElementById("err");ok.style.display="none";er.style.display="none";
    if(!f.reportValidity())return;
    if(!f.querySelector('input[name="tag"]:checked')){alert("Bitte wählen Sie einen Wunschtag.");return}
    var v=function(n){var x=f.elements[n];return x?x.value.trim():""};
    var body="Guten Tag,\n\nich möchte ein Erstgespräch vereinbaren.\n\nWunschtag: "+f.querySelector('input[name="tag"]:checked').value+"\nZeitfenster: "+(f.querySelector('input[name="slot"]:checked')||{}).value+"\n\nName: "+v("vorname")+" "+v("nachname")+"\nUnternehmen: "+v("firma")+"\nE-Mail: "+v("email")+"\nTelefon: "+(v("telefon")||"-")+"\nVertragsende (Angabe): "+(v("vertragsende")||"-")+"\n\nViele Grüße";
    var url="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent("Terminanfrage Erstgespräch: "+v("firma"))+"&body="+encodeURIComponent(body);
    ok.style.display="block";window.location.href=url;setTimeout(function(){er.style.display="block"},4000);
  });}
})();
