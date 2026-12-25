chrome.action.onClicked.addListener(async()=>{
  const u=chrome.runtime.getURL("pencere.html");
  const c=(await chrome.runtime.getContexts({contextTypes:["TAB"]})).find(x=>x.documentUrl&&x.documentUrl.startsWith(u));
  if(c){await chrome.windows.update(c.windowId,{focused:true,state:"normal"});return}
  chrome.windows.create({url:u,type:"popup",width:420,height:560});
});
