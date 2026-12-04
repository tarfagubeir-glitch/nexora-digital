(()=>{'use strict';
const ID='G-NN92J6NF68',KEY='nexora.analytics.choice.v1',DISABLE='ga-disable-'+ID;
let choice=null,started=false,banner,status;
try{const v=localStorage.getItem(KEY);if(v==='yes'||v==='no')choice=v}catch(_){}
window[DISABLE]=choice!=='yes';
const denied={analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
function enable(){if(started||choice!=='yes')return;started=true;window[DISABLE]=false;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
gtag('consent','default',denied);gtag('consent','update',{...denied,analytics_storage:'granted'});
gtag('js',new Date());
const canonical=document.querySelector('link[rel="canonical"]');const url=canonical?new URL(canonical.href):new URL(location.origin+location.pathname);url.search='';url.hash='';
let ref='';try{if(document.referrer)ref=new URL(document.referrer).origin+'/'}catch(_){}
gtag('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:url.href,page_referrer:ref,cookie_expires:15552000,cookie_update:false});
gtag('event','page_view',{page_location:url.href,page_referrer:ref,page_title:document.title});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;s.referrerPolicy='no-referrer';document.head.append(s);
}
function deleteCookies(){for(const item of document.cookie.split(';')){const name=item.split('=')[0].trim();if(/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)){for(const domain of ['', '; domain='+location.hostname])document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax; Secure'+domain}}}
function render(){banner.hidden=choice!==null;status.textContent=choice==='yes'?'Analytics: accepted':choice==='no'?'Analytics: declined':'Analytics: not selected'}
function choose(value){const was=started;choice=value;let saved=false;try{localStorage.setItem(KEY,value);saved=true}catch(_){}if(value==='yes'){enable()}else{window[DISABLE]=true;if(started&&window.gtag)gtag('consent','update',denied);deleteCookies();if(was&&saved){location.reload();return}}render()}
function init(){const css=document.createElement('style');css.textContent='#nx-consent[hidden]{display:none!important}#nx-consent{position:fixed;bottom:16px;left:16px;right:16px;max-width:680px;margin:0 auto;z-index:9999;padding:20px;background:#fff;color:#15223b;border:1px solid #c8d3da;border-radius:16px;box-shadow:0 10px 45px #101c3133;font:15px/1.5 system-ui,sans-serif}#nx-consent p{margin:8px 0 12px}#nx-consent .nx-actions{display:flex;gap:10px;flex-wrap:wrap}#nx-consent button{flex:1;background:#126b61;color:white;border:0;border-radius:8px;padding:10px;font:inherit;font-weight:700;cursor:pointer}#nx-consent a{color:#126b61}#nx-settings{display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px}#nx-settings button{background:transparent;color:inherit;border:1px solid currentColor;padding:8px 12px;border-radius:8px;font:inherit;cursor:pointer}';document.head.append(css);
banner=document.createElement('section');banner.id='nx-consent';banner.setAttribute('aria-label','Optional analytics preferences');banner.innerHTML='<strong>Optional analytics</strong><p>We use Google Analytics only with your permission to understand visits and improve Nexora Digital. You can decline and use every tool without analytics. <a href="/#privacy">Privacy notice</a></p><div class="nx-actions"><button type="button" id="nx-decline">Decline analytics</button><button type="button" id="nx-accept">Accept analytics</button></div>';document.body.append(banner);
const settings=document.createElement('div');settings.id='nx-settings';settings.innerHTML='<button type="button">Privacy settings</button><span aria-live="polite"></span>';(document.querySelector('footer .inner')||document.querySelector('footer')||document.body).append(settings);status=settings.querySelector('span');settings.querySelector('button').onclick=()=>{banner.hidden=false;banner.querySelector('button').focus()};banner.querySelector('#nx-decline').onclick=()=>choose('no');banner.querySelector('#nx-accept').onclick=()=>choose('yes');render();if(choice==='yes')enable();if(choice==='no')deleteCookies();
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||!started||choice!=='yes'||window[DISABLE])return;const u=new URL(a.href,location.href);if(u.origin===location.origin&&/^\/downloads\/(?:sales-expense-tracker|inventory-tracker|campaign-tracker)\.csv$/.test(u.pathname))gtag('event','template_download_click',{template_name:u.pathname.split('/').pop()})});
window.addEventListener('storage',e=>{if(e.key===KEY){if(e.newValue==='no'){window[DISABLE]=true;deleteCookies()}location.reload()}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();