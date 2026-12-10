// Presentation metadata only: no performance or weapon parameters.
export const toolCatalog=Object.freeze([
 ['delta','پهپاد بال‌دلتا','#a0bd83','propeller'],
 ['long-wing','پهپاد بال‌بلند','#9bcde1','propeller'],
 ['twin-boom','پهپاد دوموتوره','#bdc69b','propeller'],
 ['quadcopter','پهپاد چهارملخه','#8fc7c7','rotor'],
 ['flying-wing','پهپاد بال‌پرنده','#a9bd9e','reflection'],
 ['cartoon-rocket','موشک کارتونی','#f0c271','glow'],
 ['space-rocket','موشک فضایی','#a6cfee','glow'],
 ['jet','هواپیمای جت','#9db8d3','reflection'],
 ['iran-flag','پرچم ایران','#d5aa64','flag'],
 ['helicopter','بالگرد','#a3c18e','rotor']
].map(([id,label,color,motion],i)=>Object.freeze({id,label,color,motion,controlId:'tool-'+String(i+1).padStart(2,'0')})));
