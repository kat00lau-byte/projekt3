document.addEventListener("DOMContentLoaded", function() {

  // Første modal - produkt
  const modal = document.getElementById("produktmodal");
  const btn = document.getElementById("produkt");
  const span = modal.querySelector(".close");

  // Anden modal - video
  const modal2 = document.getElementById("videomodal");
  const btn2 = document.getElementById("lukop");
  const span2 = modal2.querySelector(".luk");

     // tredje modal - video
   const modal3 = document.getElementById("uxmodal");
  const btn3 = document.getElementById("aaben");
  const span3 = modal3.querySelector(".lukke");

     // fjere modal - video
   const modal4 = document.getElementById("ilamodal");
  const btn4 = document.getElementById("ila");
  const span4 = modal4.querySelector(".lukkes");

     // femte modal - video
   const modal5 = document.getElementById("emojimodal");
  const btn5 = document.getElementById("emo");
  const span5 = modal5.querySelector(".emojiluk");

       // sjæte modal - video
   const modal6 = document.getElementById("webmodal");
  const btn6 = document.getElementById("webreklame");
  const span6 = modal6.querySelector(".webluk");

 

  // Åbn første modal
  btn.onclick = function() {
    modal.style.display = "block";
 }
   
  // Luk første modal
  span.onclick = function() {
    modal.style.display = "none";
    
  }

  // Åbn anden modal
  btn2.onclick = function() {
    modal2.style.display = "block";
   
  }

  // Luk anden modal
  span2.onclick = function() {
    modal2.style.display = "none";
    
  }

   // Åbn tredje modal
  btn3.onclick = function() {
    modal3.style.display = "block";
    
  }

   // Luk tredje modal
  span3.onclick = function() {
    modal3.style.display = "none";
    
  }

   // Åbn fjerde modal
  btn4.onclick = function() {
    modal4.style.display = "block";
    
  }

   // Luk fjerde modal
  span4.onclick = function() {
    modal4.style.display = "none";
    
  }

   // Åbn fem modal
  btn5.onclick = function() {
    modal5.style.display = "block";
    
  }

   // Luk fem modal
  span5.onclick = function() {
    modal5.style.display = "none";
    
  }

  // Åbn sjæte modal
  btn6.onclick = function() {
    modal6.style.display = "block";

      }

 // Luk sjæte modal
  span6.onclick = function() {
    modal6.style.display = "none";
    
  }

  // Luk ved klik udenfor
  window.onclick = function(event) {

    if (event.target == modal) {
      modal.style.display = "none";
      
    }

    if (event.target == modal2) {
      modal2.style.display = "none";
     
    }

    if (event.target == modal3) {
      modal3.style.display = "none";
     
    }

     if (event.target == modal4) {
      modal4.style.display = "none";
     
    }

     if (event.target == modal5) {
      modal5.style.display = "none";
     
    }

     if (event.target == modal6) {
      modal6.style.display = "none";
     
    }



  }

});

