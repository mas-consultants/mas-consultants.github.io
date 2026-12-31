// MAS Customer service worker — installability + push notifications
var API='https://script.google.com/macros/s/AKfycbzh5rHX8dwzipitH7v2IKnhu7hHksfDtOypemGT_iqTdCiIHAMAaaYm5x__OCFD6uld/exec';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){});
self.addEventListener('push',function(e){
  e.waitUntil(self.registration.pushManager.getSubscription().then(function(sub){
    return fetch(API,{method:'POST',body:JSON.stringify({action:'pushMsg',p:{endpoint:sub?sub.endpoint:''}})}).then(function(r){return r.json();}).catch(function(){return {};});
  }).then(function(r){
    var m=(r&&r.msg)||{};
    return self.registration.showNotification(m.title||'MAS Customer',{body:m.body||'في تحديث جديد — افتح التطبيق',icon:'icon-192.png',badge:'icon-192.png',dir:'rtl',lang:'ar',tag:'mas-'+(m.at||Date.now()),data:{tab:m.tab||''}});
  }));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  var tab=(e.notification.data||{}).tab, url=self.registration.scope+(tab?'#tab='+tab:'');
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    for(var i=0;i<cs.length;i++){ if(cs[i].url.indexOf(self.registration.scope)===0){ cs[i].postMessage({masTab:tab}); return cs[i].focus(); } }
    return self.clients.openWindow(url);
  }));
});
