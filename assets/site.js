document.addEventListener("click",function(ev){var b=ev.target.closest(".copy");if(!b)return;var t=b.parentNode.querySelector("pre").innerText;
function ok(){var o=b.textContent;b.textContent="Copied";setTimeout(function(){b.textContent=o},1400)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){})}else{var r=document.createRange();r.selectNodeContents(b.parentNode.querySelector("pre"));var s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand("copy");ok()}catch(e){}s.removeAllRanges()}});
