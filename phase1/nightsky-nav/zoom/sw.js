self.z=f=>chrome.tabs.query({url:'http://127.0.0.1/*'}).then(t=>Promise.all(t.map(x=>chrome.tabs.setZoom(x.id,f)))).then(()=>1)
