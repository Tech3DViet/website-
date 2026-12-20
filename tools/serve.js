const http=require('http'),fs=require('fs'),path=require('path');const root=process.argv[2];
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.xml':'application/xml','.txt':'text/plain'};
http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(root,u);
 if(fs.existsSync(f)&&fs.statSync(f).isDirectory()){if(!u.endsWith('/')){r.writeHead(301,{Location:u+'/'});return r.end();}f=path.join(f,'index.html');}
 if(!fs.existsSync(f)){r.writeHead(404,{'content-type':types['.html']});return r.end(fs.readFileSync(path.join(root,'404.html')));}
 r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);}).listen(8765,()=>console.log('http://localhost:8765'));
