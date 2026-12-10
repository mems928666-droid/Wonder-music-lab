importScripts("melody-engine.js?v=1");self.onmessage=e=>{try{self.postMessage({notes:self.WonderMelody.extract(e.data.x,e.data.rate)})}catch(err){self.postMessage({error:err.message})}};
