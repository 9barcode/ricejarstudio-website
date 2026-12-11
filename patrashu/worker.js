export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.hostname==='www.patrashu.fyi'){url.hostname='patrashu.fyi';return Response.redirect(url.href,308);}
  if(url.pathname==='/play'){url.pathname='/play/';return Response.redirect(url.href,308);}
  const response=await env.ASSETS.fetch(request);
  if(url.pathname==='/play/'||url.pathname==='/play/index.html'||url.pathname==='/play/version.json'){
   const result=new Response(response.body,response);result.headers.set('Cache-Control','no-cache');return result;
  }
  return response;
 }
};
