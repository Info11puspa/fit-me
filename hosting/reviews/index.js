import previews from './previews.mjs';

const headers = {'cache-control':'no-store','x-content-type-options':'nosniff'};
const html = (content) => new Response(content,{headers:{...headers,'content-type':'text/html; charset=utf-8'}});
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const user = request.headers.get('oai-authenticated-user-id');
    if (!user) return Response.redirect(new URL('/signin-with-chatgpt', url), 302);
    const key = url.pathname.split('/').at(-1);
    if (url.pathname.startsWith('/preview/') && Object.hasOwn(previews,key)) return html(previews[key]);
    if (request.method === 'POST' && url.pathname.startsWith('/approve/') && Object.hasOwn(previews,key)) {
      if (request.headers.get('origin') !== url.origin) return new Response('Invalid origin',{status:403});
      await env.BUCKET.put('approvals/'+encodeURIComponent(user)+'/'+key, JSON.stringify({exercise:key,approvedAt:new Date().toISOString()}));
      return new Response(null,{status:303,headers:{location:'/#'+key}});
    }
    if (url.pathname !== '/' || request.method !== 'GET') return new Response('Not found',{status:404});
    const approved = await Promise.all(Object.keys(previews).map(exercise=>env.BUCKET.head('approvals/'+encodeURIComponent(user)+'/'+exercise)));
    const cards = Object.keys(previews).map((exercise,index)=>{
      const title = exercise.replaceAll('-',' ');
      return '<details id="'+exercise+'"><summary>'+title+' <span>'+(approved[index]?'Approved':'Pending')+'</span></summary>'+
        '<iframe title="'+title+' preview" loading="lazy" sandbox="allow-scripts" src="/preview/'+exercise+'"></iframe>'+
        (approved[index]?'':'<form method="post" action="/approve/'+exercise+'"><button>Approve '+title+'</button></form>')+'</details>';
    });
    return html('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
      '<title>Fit-Me Reviews</title><style>*{box-sizing:border-box}body{background:#101713;color:#eef6ef;font:16px system-ui;margin:0}main{max-width:720px;margin:auto;padding:24px 16px}h1{margin:0 0 20px}details{border:1px solid #405449;background:#1a2820;border-radius:12px;margin:12px 0;padding:12px}summary{cursor:pointer;font-weight:700}span{display:block;color:#b4d4b9;margin-top:4px}iframe{width:100%;height: min(62vh,560px);border:0;border-radius:8px;margin:12px 0}button{background:#b7e88f;color:#162417;border:0;border-radius:8px;padding:12px;font:inherit;font-weight:700;min-height:44px;width:100%;cursor:pointer}</style>'+
      '<main><h1>Fit-Me Reviews</h1>'+cards.join('')+'</main></html>');
  }
};
