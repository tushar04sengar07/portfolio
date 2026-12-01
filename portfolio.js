// Fill these in to show contact buttons. Empty values stay hidden.
var PROFILE = { email: "", linkedin: "", github: "", resume: "" };
(function () {
 var box = document.getElementById("contactLinks");
 var items = [["email", "Email me", "mailto:"], ["linkedin", "LinkedIn", ""], ["github",
 "GitHub", ""], ["resume", "Download Resume", ""]];
 var added = 0;
 items.forEach(function (it, i) {
 var v = PROFILE[it[0]];
 if (!v) return;
 var a = document.createElement("a");
 a.href = it[2] + v;
 a.className = "btn" + (added === 0 ? " primary" : "");
 a.textContent = it[1];
 if (it[0] !== "email") { a.target = "_blank"; a.rel = "noopener"; }
 box.appendChild(a);
 added++;
 });
 if (!added) {
 var p = document.createElement("p");
 p.className = "badge";
 p.textContent = "Contact details available on request";
 box.appendChild(p);
 }
})();
