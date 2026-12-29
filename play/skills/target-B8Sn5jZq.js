var s=Object.freeze([]),r=(l,t)=>t.length?{...l,skills:[...t,...l.skills??s]}:l;function e(l){if(!l)return l;let t={...l,skills:l.skills&&s};return delete t.target,t}export{r as a,e as b};
