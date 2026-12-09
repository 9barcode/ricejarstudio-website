export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.hostname==='www.patrashu.fyi'){url.hostname='patrashu.fyi';return Response.redirect(url.href,308);}
  return env.ASSETS.fetch(request);
 }
};
