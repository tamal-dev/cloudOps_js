document.getElementById("sendBtn").addEventListener("click",()=>{
  const val=document.getElementById("promptInput").value.trim();
  if(val){
    alert("Prompt submitted: "+val+"\\n(Backend integration pending)");
  }
});
