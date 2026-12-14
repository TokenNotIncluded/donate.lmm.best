import {createCryptoUI} from './crypto.js';
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const svgNamespace = 'http://www.w3.org/2000/svg';
const iconSpriteURL = $('#icon-sprite').href;
function setIcon(element, name) {
  let use = $('use', element);
  if (!use) { use = document.createElementNS(svgNamespace, 'use'); element.append(use); }
  use.setAttribute('href', `${iconSpriteURL}#${name}`);
  element.dataset.icon = name;
}
function createIcon(name, className = 'icon') {
  const element = document.createElementNS(svgNamespace, 'svg');
  element.setAttribute('class', className);
  element.setAttribute('viewBox', '0 0 24 24');
  element.setAttribute('aria-hidden', 'true');
  element.setAttribute('focusable', 'false');
  setIcon(element, name);
  return element;
}
$$('svg[data-icon]').forEach(element => setIcon(element, element.dataset.icon));
const supportedLocales = ['zh-CN', 'zh-TW', 'en'];
const ui = {
  'zh-CN': {
    skip:'跳到捐赠', language:'语言', currency:'币种', amount:'金额', paymentMethod:'支付方式', loading:'正在加载…', leaveNote:'信息（选填）', nameOptional:'称呼', emailOptional:'邮箱', messageOptional:'留言', publicConsent:'公开称呼和留言', donate:'捐赠', donating:'正在准备支付…', terms:'用户协议', privacy:'隐私政策', contact:'联系', checkPayment:'查看状态', checking:'正在查询…', backDonate:'返回', openCheckout:'前往支付', noMethods:'无可用支付方式', chooseMethod:'请选择支付方式。', invalidAmount:'请输入大于 0 的金额，最多两位小数。', invalidJPY:'请输入大于 0 的日元整数金额。', amountTooHigh:'金额过大，请输入较小的金额。', requestFailed:'请求失败，请重试。', loadFailed:'加载失败，请刷新重试。', emailInvalid:'请填写有效的邮箱。', pendingTitle:'等待付款', pendingCopy:'请完成付款。', customPendingCopy:'请使用二维码或链接付款。', paidTitle:'已确认', paidCopy:'', failedTitle:'付款失败', failedCopy:'请返回重试。', refundedTitle:'已退款', refundedCopy:'', cancelledTitle:'已取消', cancelledCopy:'', statusWaiting:'等待支付确认。', customWaiting:'等待管理员确认。', statusUnavailable:'暂时无法查询，请稍后重试。', statusConfirmed:'已确认', anonymous:'匿名', close:'关闭', qrAlt:'支付二维码', unsupportedWaffo:'Waffo 不支持此币种，请切换币种或支付方式。', autoCheckPaused:'点击查看状态继续查询。', waffoAmountRange:'Waffo 金额范围：{min} 至 {max}。', paypalTWD:'PayPal 的台币金额需要是整数。'
  },
  'zh-TW': {
    skip:'跳到捐贈', language:'語言', currency:'幣別', amount:'金額', paymentMethod:'支付方式', loading:'正在載入…', leaveNote:'資訊（選填）', nameOptional:'稱呼', emailOptional:'信箱', messageOptional:'留言', publicConsent:'公開稱呼和留言', donate:'捐贈', donating:'正在準備支付…', terms:'使用者協議', privacy:'隱私權政策', contact:'聯絡', checkPayment:'查看狀態', checking:'正在查詢…', backDonate:'返回', openCheckout:'前往支付', noMethods:'無可用支付方式', chooseMethod:'請選擇支付方式。', invalidAmount:'請輸入大於 0 的金額，最多兩位小數。', invalidJPY:'請輸入大於 0 的日圓整數金額。', amountTooHigh:'金額過大，請輸入較小的金額。', requestFailed:'請求失敗，請重試。', loadFailed:'載入失敗，請重新整理。', emailInvalid:'請填寫有效的信箱。', pendingTitle:'等待付款', pendingCopy:'請完成付款。', customPendingCopy:'請使用 QR code 或連結付款。', paidTitle:'已確認', paidCopy:'', failedTitle:'付款失敗', failedCopy:'請返回重試。', refundedTitle:'已退款', refundedCopy:'', cancelledTitle:'已取消', cancelledCopy:'', statusWaiting:'等待支付確認。', customWaiting:'等待管理員確認。', statusUnavailable:'暫時無法查詢，請稍後重試。', statusConfirmed:'已確認', anonymous:'匿名', close:'關閉', qrAlt:'支付 QR code', unsupportedWaffo:'Waffo 不支援此幣別，請切換幣別或支付方式。', autoCheckPaused:'點擊查看狀態繼續查詢。', waffoAmountRange:'Waffo 金額範圍：{min} 至 {max}。', paypalTWD:'PayPal 的台幣金額需要是整數。'
  },
  en: {
    skip:'Skip to donation', language:'Language', currency:'Currency', amount:'Amount', paymentMethod:'Payment method', loading:'Loading…', leaveNote:'Details (optional)', nameOptional:'Name', emailOptional:'Email', messageOptional:'Note', publicConsent:'Show name and note publicly', donate:'Donate', donating:'Preparing payment…', terms:'Terms', privacy:'Privacy', contact:'Contact', checkPayment:'Check status', checking:'Checking…', backDonate:'Back', openCheckout:'Pay', noMethods:'No payment methods available', chooseMethod:'Choose a payment method.', invalidAmount:'Enter an amount greater than 0, with up to two decimal places.', invalidJPY:'Enter a whole yen amount greater than 0.', amountTooHigh:'The amount is too large. Enter a smaller amount.', requestFailed:'Request failed. Please retry.', loadFailed:'Could not load. Refresh to retry.', emailInvalid:'Enter a valid email address.', pendingTitle:'Pending payment', pendingCopy:'Complete your payment.', customPendingCopy:'Pay using the QR code or link.', paidTitle:'Donation confirmed', paidCopy:'', failedTitle:'Payment failed', failedCopy:'Go back to retry.', refundedTitle:'Refunded', refundedCopy:'', cancelledTitle:'Cancelled', cancelledCopy:'', statusWaiting:'Awaiting payment confirmation.', customWaiting:'Awaiting administrator confirmation.', statusUnavailable:'Status unavailable. Please retry shortly.', statusConfirmed:'Confirmed', anonymous:'Anonymous', close:'Close', qrAlt:'Payment QR code', unsupportedWaffo:'Waffo does not support this currency. Choose another currency or method.', autoCheckPaused:'Check status to resume.', waffoAmountRange:'Waffo amount range: {min} to {max}.', paypalTWD:'PayPal requires a whole-dollar amount for TWD.'
  }
};
const defaultPolicies = {
  'zh-CN': {terms:'本站为开源项目接受自愿捐赠。请确认金额、币种和支付方式后再继续。捐赠不构成商品购买、服务承诺或投资，不保证任何回报。\n\n支付由对应平台处理，适用其规则。退款、支付异常及其他疑问，请通过本站公布的联系方式联系管理员。使用本站即表示你同意合理、合法地使用本服务。', privacy:'我们仅收集完成、记录及通知捐赠所需的信息，包括金额、支付方式、时间，以及你自愿填写的称呼、邮箱和留言。支付账户及银行卡信息由支付平台处理。\n\n只有获得你的同意，称呼和留言才会公开；邮箱不公开。信息可能通过管理员配置的通知服务发送给管理员。我们不会出售你的个人信息。你可联系管理员请求更正或删除，依法须保留的记录除外。'},
  'zh-TW': {terms:'本站為開源專案接受自願捐贈。請確認金額、幣別和支付方式後再繼續。捐贈不構成商品購買、服務承諾或投資，不保證任何回報。\n\n支付由對應平台處理，適用其規則。退款、支付異常及其他疑問，請透過本站公布的聯絡方式聯絡管理員。使用本站即表示你同意合理、合法地使用本服務。', privacy:'我們僅收集完成、記錄及通知捐贈所需的資訊，包括金額、支付方式、時間，以及你自願填寫的稱呼、信箱和留言。支付帳戶及信用卡資訊由支付平台處理。\n\n只有獲得你的同意，稱呼和留言才會公開；信箱不公開。資訊可能透過管理員設定的通知服務發送給管理員。我們不會出售你的個人資訊。你可聯絡管理員請求更正或刪除，依法須保留的記錄除外。'},
  en: {terms:'This site accepts voluntary support for an open-source project. Check your amount, currency, and payment method before continuing. A donation is not a purchase, a service commitment, or an investment, and does not promise a return.\n\nPayments are processed by the selected payment provider under its rules. Contact the administrator using the details on this site for refund requests, payment issues, or other questions. Use this service reasonably and lawfully.', privacy:'We collect only the information needed to process, record, and notify the administrator about a donation: amount, method, time, and any name, email, or note you choose to provide. Payment providers handle card and payment account details.\n\nYour name and note appear publicly only with your consent. Your email is never public. Donation details may be delivered to the administrator through configured notification services. We do not sell your personal information. Contact the administrator to request corrections or deletion, except for records that must legally be retained.'}
};
Object.assign(ui['zh-CN'],{signIn:'登录',account:'账号',createPasskey:'创建 Passkey',addPasskey:'添加 Passkey',signOut:'退出',donationHistory:'捐赠记录',noHistory:'暂无捐赠',previous:'上一页',next:'下一页',authWorking:'等待 Passkey…',passkeyAdded:'Passkey 已添加',signedIn:'已登录',signedOut:'已退出',passkeyUnavailable:'此浏览器无法使用 Passkey。',passkeyCancelled:'Passkey 验证未完成，请重试。',sessionExpired:'登录已过期，请重新登录。',historyPending:'待确认',historyConfirmed:'已确认',historyFailed:'失败',historyRefunded:'已退款',historyCancelled:'已取消'});
Object.assign(ui['zh-TW'],{signIn:'登入',account:'帳號',createPasskey:'建立 Passkey',addPasskey:'新增 Passkey',signOut:'登出',donationHistory:'捐贈紀錄',noHistory:'暫無捐贈',previous:'上一頁',next:'下一頁',authWorking:'等待 Passkey…',passkeyAdded:'Passkey 已新增',signedIn:'已登入',signedOut:'已登出',passkeyUnavailable:'此瀏覽器無法使用 Passkey。',passkeyCancelled:'Passkey 驗證未完成，請重試。',sessionExpired:'登入已過期，請重新登入。',historyPending:'待確認',historyConfirmed:'已確認',historyFailed:'失敗',historyRefunded:'已退款',historyCancelled:'已取消'});
Object.assign(ui.en,{signIn:'Sign in',account:'Account',createPasskey:'Create Passkey',addPasskey:'Add Passkey',signOut:'Sign out',donationHistory:'Donations',noHistory:'No donations yet',previous:'Previous',next:'Next',authWorking:'Waiting for Passkey…',passkeyAdded:'Passkey added',signedIn:'Signed in',signedOut:'Signed out',passkeyUnavailable:'This browser cannot use Passkeys.',passkeyCancelled:'Passkey verification was not completed. Retry.',sessionExpired:'Your session expired. Sign in again.',historyPending:'Pending',historyConfirmed:'Confirmed',historyFailed:'Failed',historyRefunded:'Refunded',historyCancelled:'Cancelled'});
defaultPolicies['zh-CN'].privacy+='\n\n可选账号保存账号标识、Passkey 公钥和关联捐款，设备生物识别数据不上传。用户和后台登录使用必要 Cookie，不使用广告追踪。';
defaultPolicies['zh-TW'].privacy+='\n\n選用帳號保存帳號識別、Passkey 公鑰和關聯捐贈，裝置生物辨識資料不上傳。使用者和後台登入使用必要 Cookie，不使用廣告追蹤。';
defaultPolicies.en.privacy+='\n\nOptional accounts store an account identifier, Passkey public keys, and linked donations. Device biometric data is not uploaded. User and administrator sign-in use necessary cookies, without advertising tracking.';
ui['zh-CN'].sessionChanged='账号已改变，请重试。';
ui['zh-TW'].sessionChanged='帳號已變更，請重試。';
ui.en.sessionChanged='Your account changed. Please retry.';
ui['zh-CN'].randomAmount='随机金额';
ui['zh-TW'].randomAmount='隨機金額';
ui.en.randomAmount='Random amount';
ui['zh-CN'].historyExpired='已过期';
ui['zh-TW'].historyExpired='已過期';
ui.en.historyExpired='Expired';
ui['zh-CN'].verifyingTitle='正在核实';
ui['zh-TW'].verifyingTitle='正在核實';
ui.en.verifyingTitle='Verifying payment';
Object.assign(ui['zh-CN'],{otherRaised:'其他币种已筹（不折算至目标）：',projects:'筹款项目',raised:'已筹',goal:'目标',projectUnavailable:'项目不存在或已停止筹款。',projectLoadFailed:'项目加载失败，请刷新重试。'});
Object.assign(ui['zh-TW'],{otherRaised:'其他幣別已募（不折算至目標）：',projects:'募款專案',raised:'已募',goal:'目標',projectUnavailable:'專案不存在或已停止募款。',projectLoadFailed:'專案載入失敗，請重新整理。'});
Object.assign(ui.en,{otherRaised:'Other currencies raised (excluded from goal):',projects:'Projects',raised:'Raised',goal:'Goal',projectUnavailable:'Project not found or closed.',projectLoadFailed:'Could not load projects. Refresh to retry.'});
Object.assign(ui['zh-CN'],{publicThanks:'允许公开致谢',publicThanksNote:'昵称可用于作者的致谢网页或小游戏',announcementLink:'查看'});
Object.assign(ui['zh-TW'],{publicThanks:'允許公開致謝',publicThanksNote:'暱稱可用於作者的致謝網頁或小遊戲',announcementLink:'查看'});
Object.assign(ui.en,{publicThanks:'Allow public thanks',publicThanksNote:"Nickname may appear on the author's thank-you pages or mini games.",announcementLink:'Open'});
defaultPolicies['zh-CN'].privacy+='\n\n勾选公开致谢后，昵称（未填写则匿名）可用于作者的致谢网页或小游戏，邮箱不会公开。';
defaultPolicies['zh-TW'].privacy+='\n\n勾選公開致謝後，暱稱（未填寫則匿名）可用於作者的致謝網頁或小遊戲，信箱不會公開。';
defaultPolicies.en.privacy+="\n\nIf you allow public thanks, your nickname (or Anonymous) may appear on the author's thank-you pages or mini games; your email stays private.";
Object.assign(ui['zh-CN'],{thankYou:'谢谢你的捐赠。',backToDonation:'返回捐赠页',cancelPayment:'取消支付',cancelling:'正在取消…',expiredTitle:'已过期',expiredCopy:'付款若已提交，请勿重复支付。',cancelledCopy:'付款若已提交，请勿重复支付。'});
Object.assign(ui['zh-TW'],{thankYou:'謝謝你的捐贈。',backToDonation:'返回捐贈頁',cancelPayment:'取消支付',cancelling:'正在取消…',expiredTitle:'已過期',expiredCopy:'若已提交付款，請勿重複支付。',cancelledCopy:'若已提交付款，請勿重複支付。'});
Object.assign(ui.en,{thankYou:'Thank you for your donation.',backToDonation:'Back to Donate',cancelPayment:'Cancel payment',cancelling:'Cancelling…',expiredTitle:'Expired',expiredCopy:'If you already submitted payment, do not pay again.',cancelledCopy:'If you already submitted payment, do not pay again.'});
ui['zh-CN'].requestTimedOut='连接超时，请重试。';
ui['zh-TW'].requestTimedOut='連線逾時，請重試。';
ui.en.requestTimedOut='The connection timed out. Please retry.';
ui['zh-CN'].networkInterrupted='网络连接中断，请稍后重试。';
ui['zh-TW'].networkInterrupted='網路連線中斷，請稍後重試。';
ui.en.networkInterrupted='The connection was interrupted. Please retry.';
const waffoRangesMinor={USD:[100,1000000],EUR:[100,940000],GBP:[100,815000],HKD:[800,7760000],JPY:[100,1600000],CNY:[100,100000]};
let site = null;
let projectId = new URL(location.href).searchParams.get('project') || '';
let activeProject = null;
let projects = [];
let projectError = '';
let locale = 'zh-CN';
let currency = 'CNY';
let submissionBusy = false;
let activeCheckout = null;
let verifiedCheckout = null;
let checkoutSequence = 0;
let cancellationBusy = false;
const receiptStoragePrefix = 'donate-receipt:';
const pendingCheckoutStorageKey = 'donate-pending-checkout';
const returnedReceipt = receiptFromLocation();
const requestedTier = returnedReceipt ? null : new URL(location.href).searchParams.get('tier');
let supportTier = null;
Object.assign(ui['zh-CN'],{subscribe:'订阅人类',oneTime:'一次性支付，不自动续费',confirmTier:'确认一次性支持',humanContact:'邮件联系人类',supported:'谢谢你的支持。'});
Object.assign(ui['zh-TW'],{subscribe:'訂閱人類',oneTime:'一次性付款，不會自動續費',confirmTier:'確認一次性支持',humanContact:'寄信聯絡人類',supported:'謝謝你的支持。'});
Object.assign(ui.en,{subscribe:'Subscribe to a Human',oneTime:'One-time payment. No automatic renewal.',confirmTier:'Confirm one-time support',humanContact:'Email a human',supported:'Thank you for your support.'});
let pollTimer;
let expiryTimer;
let pollCount = 0;
let donationFingerprint = '', donationIdempotency = '';
const t = key => ui[locale][key] ?? ui.en[key] ?? key;
const exponent = value => value === 'JPY' ? 0 : 2;
const storeValue = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const readStored = key => { try { return localStorage.getItem(key); } catch { return null; } };
function clearPendingCheckout() {
  donationFingerprint='';donationIdempotency='';
  try {sessionStorage.removeItem(pendingCheckoutStorageKey);}catch{}
}
async function checkoutIdempotencyKey(fingerprint) {
  if(fingerprint===donationFingerprint && donationIdempotency)return donationIdempotency;
  let digest='';
  try {digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(fingerprint))),byte=>byte.toString(16).padStart(2,'0')).join('');}catch{}
  let pending;
  try {pending=JSON.parse(sessionStorage.getItem(pendingCheckoutStorageKey));}catch{}
  const reusable=digest && pending?.fingerprint===digest && /^[a-zA-Z0-9_-]{20,80}$/.test(pending?.key || '');
  donationFingerprint=fingerprint;
  donationIdempotency=reusable ? pending.key : crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(24)),byte=>byte.toString(16).padStart(2,'0')).join('');
  // Persist only an opaque intent digest and retry key, never donor details.
  if(digest){try {sessionStorage.setItem(pendingCheckoutStorageKey,JSON.stringify({fingerprint:digest,key:donationIdempotency}));}catch{}}
  return donationIdempotency;
}
function lockDonationInputs() {
  const controls=$$('#donation-form input, #donation-form select, #donation-form textarea, #donation-form button, #language').map(element=>({element,disabled:element.disabled}));
  controls.forEach(({element})=>{element.disabled=true;});
  $('#donation-form').setAttribute('aria-busy','true');
  return ()=>{controls.forEach(({element,disabled})=>{if(element.isConnected)element.disabled=disabled;});$('#donation-form').removeAttribute('aria-busy');};
}
const chainUI=createCryptoUI({request,getCheckout:()=>activeCheckout,getLocale:()=>locale,applyStatus:status=>{
  if(!activeCheckout || status.id!==activeCheckout.id)return;
  verifiedCheckout=status;Object.assign(activeCheckout,status,{pollError:false});renderCheckout();
}});

async function request(path, {timeoutMs=75000,signal,...options} = {}) {
  const controller=new AbortController();
  const abort=()=>controller.abort(signal?.reason);
  if(signal?.aborted)abort();else signal?.addEventListener('abort',abort,{once:true});
  let timedOut=false;
  const timeout=setTimeout(()=>{timedOut=true;controller.abort();},timeoutMs);
  try {
    const response = await fetch(path, { credentials:'same-origin', ...options, signal:controller.signal, headers:{Accept:'application/json', ...(options.body ? {'Content-Type':'application/json'} : {}), ...options.headers} });
    let result=null;
    if(response.status!==204){try {result=await response.json();}catch{throw new Error(t('requestFailed'));}}
    if(!response.ok){const error=new Error(result?.error || t('requestFailed'));error.status=response.status;error.reason=result?.reason;throw error;}
    return result;
  }catch(error){if(timedOut)throw new Error(t('requestTimedOut'));if(error instanceof TypeError)throw new Error(t('networkInterrupted'));throw error;}
  finally{clearTimeout(timeout);signal?.removeEventListener('abort',abort);}
}
function money(amountMinor, unit) {
  try { return new Intl.NumberFormat(locale, {style:'currency',currency:unit, maximumFractionDigits:exponent(unit)}).format(amountMinor / 10 ** exponent(unit)); }
  catch { return `${unit} ${amountMinor / 10 ** exponent(unit)}`; }
}
function currencySymbol(unit) {
  try { return new Intl.NumberFormat(locale,{style:'currency',currency:unit,currencyDisplay:'narrowSymbol'}).formatToParts(0).find(part=>part.type==='currency')?.value || unit; }
  catch { return unit; }
}
function selectLocale() {
  const available = (site?.languages || supportedLocales).filter(item => supportedLocales.includes(item));
  const stored = readStored('token-language');
  if (available.includes(stored)) return stored;
  for (const language of navigator.languages || [navigator.language]) {
    if (available.includes(language)) return language;
    if (/^zh-(TW|HK|MO|Hant)/i.test(language) && available.includes('zh-TW')) return 'zh-TW';
    if (/^zh/i.test(language) && available.includes('zh-CN')) return 'zh-CN';
    if (/^en/i.test(language) && available.includes('en')) return 'en';
  }
  return available.includes(site?.default_language) ? site.default_language : available[0] || 'en';
}
function setMultiline(element, text) { element.textContent = text; element.style.whiteSpace = 'pre-line'; }
function localText(key, fallback) {
  return site?.translations?.[locale]?.[key] || site?.[key] || fallback;
}
function renderAnnouncement() {
  const text=localText('announcement','');
  let link=null;
  try {const url=new URL(site?.announcement_url);if(url.protocol==='https:' && !url.username && !url.password)link=url.href;}catch{}
  $('#site-announcement').hidden=!text.trim() || !!confirmedReceipt();
  $('#announcement-text').textContent=text;$('#announcement-text').hidden=!!link;
  $('#announcement-link').textContent=text;$('#announcement-link').hidden=!link;
  if(link)$('#announcement-link').href=link;else $('#announcement-link').removeAttribute('href');
}
function validProject(project) {
  return !!project && /^[a-z0-9-]{1,64}$/.test(project.id) && typeof project.name==='string' && !!project.name.trim() && project.active===true && ['USD','EUR','GBP','CNY','TWD','HKD','JPY'].includes(project.currency) && Number.isSafeInteger(project.target_minor) && project.target_minor>0 && Number.isSafeInteger(project.raised_minor) && project.raised_minor>=0 && Number.isFinite(project.progress);
}
function projectBlocked() {return !!projectId && activeProject?.id!==projectId;}
function renderProjects() {
  const thanked=!!confirmedReceipt();
  $('#project-overview').hidden=!activeProject || thanked;
  $('#project-error').hidden=!projectError || thanked;
  $('#project-error-message').textContent=projectError ? t(projectError) : '';
  if(activeProject){
    $('#project-name').textContent=activeProject.name;
    const otherTotals=(activeProject.by_currency || []).filter(total=>total.currency!==activeProject.currency && total.total_minor>0);
    $('#project-other-raised').textContent=otherTotals.length ? `${t('otherRaised')} ${otherTotals.map(total=>`${money(total.total_minor,total.currency)} ${total.currency}`).join(' · ')}` : '';
    $('#project-other-raised').hidden=!otherTotals.length;
    $('#project-raised').textContent=money(activeProject.raised_minor,activeProject.currency);
    $('#project-goal').textContent=money(activeProject.target_minor,activeProject.currency);
    $('#project-progress-value').setAttribute('width',String(Math.min(100,Math.max(0,activeProject.progress))));
    $('#project-progress').setAttribute('aria-label',`${activeProject.name} · ${t('raised')} ${money(activeProject.raised_minor,activeProject.currency)} · ${t('goal')} ${money(activeProject.target_minor,activeProject.currency)}`);
  }
  const nav=$('#project-links');nav.replaceChildren();nav.hidden=!!projectId || thanked || !projects.length;nav.setAttribute('aria-label',t('projects'));
  projects.forEach(project=>{const link=document.createElement('a');link.className='text-link';link.href=`/?project=${encodeURIComponent(project.id)}`;const label=document.createElement('span');label.textContent=project.name;link.append(label,createIcon('arrow-right'));nav.append(link);});
}
async function readProjects() {
  const result=await request('/api/projects',{cache:'no-store'});
  if(!Array.isArray(result.projects))throw new Error(t('projectLoadFailed'));
  return result.projects.filter(validProject);
}
async function readProject(id) {
  const result=await request(`/api/projects/${encodeURIComponent(id)}`,{cache:'no-store'});
  if(!validProject(result) || result.id!==id)throw new Error(t('projectLoadFailed'));
  return result;
}
async function restoreReceiptProject(status,id,sequence) {
  if(typeof status.project_id!=='string')return;
  const nextId=status.project_id;
  if(nextId!==projectId){projectId=nextId;activeProject=null;projectError='';donationFingerprint='';donationIdempotency='';}
  const url=new URL(location.href);if(projectId)url.searchParams.set('project',projectId);else url.searchParams.delete('project');history.replaceState(null,'',url);
  let project=projectId ? projects.find(item=>item.id===projectId) : null;
  let error='';
  if(projectId && !project){try {project=await readProject(projectId);}catch(failure){error=failure.status===404?'projectUnavailable':'projectLoadFailed';}}
  if(activeCheckout?.id!==id || sequence!==checkoutSequence)return;
  activeProject=project || null;projectError=error;renderProjects();setCurrency(currency);
}
function applyLanguage() {
  chainUI.translate();
  document.documentElement.lang = locale;
  $$('[data-i18n]').forEach(element => setMultiline(element,t(element.dataset.i18n)));
  $$('[data-placeholder]').forEach(element => element.placeholder = t(element.dataset.placeholder));
  $('#language').value = locale;
  $('#subscribe-link').href='/subscribe?lang='+encodeURIComponent(locale);
  if(supportTier){
    $('label[for=amount]').textContent=supportTier.name+' · '+t('oneTime');
    $('#donate-button span').textContent=t('confirmTier');
  }
  $('#language').setAttribute('aria-label',t('language'));
  $('#presets').setAttribute('aria-label',t('amount'));
  $('#random-amount').setAttribute('aria-label',t('randomAmount'));
  $('#random-amount').title=t('randomAmount');
  $('#close-policy').setAttribute('aria-label',t('close'));
  if($('#checkout-qr')) $('#checkout-qr').alt = t('qrAlt');
  $('#site-name').textContent = site?.name || 'Donate';
  $('#logo').setAttribute('aria-label',site?.name || 'Donate');
  for(const [key,selector] of [['tagline','#site-tagline'],['description','#site-description'],['footer','#site-footer-text']]) {
    const text = localText(key,'');
    const element = $(selector);
    setMultiline(element,text);
    element.hidden = !text.trim();
  }
  $('#custom-copy').hidden = $('#site-tagline').hidden && $('#site-description').hidden;
  document.title = 'Donate';
  document.querySelector('meta[name=description]').content = localText('description','').replaceAll('\n',' ');
  if(submissionBusy) $('#donate-button span').textContent=t('donating');
  if(activeCheckout) renderCheckout();
  if($('#policy-dialog').open) showPolicy($('#policy-dialog').dataset.policy);
  $('#close-donor').setAttribute('aria-label',t('close'));
  renderAnnouncement();
  renderProjects();
  renderDonorAccount();
}
function setCurrency(value, keepAmount = true) {
  if(supportTier) {
    value=supportTier.currency;
    $('#amount').value=String(supportTier.amount_minor/10**exponent(value));
    keepAmount=true;
  }
  const available = site?.currencies?.length ? site.currencies : ['USD','CNY','TWD','EUR','GBP','HKD','JPY'];
  currency = available.includes(value) ? value : available.includes(site?.currency) ? site.currency : available[0];
  $('#currency').replaceChildren(...available.map(unit=>{const option=document.createElement('option');option.value=unit;option.textContent=unit;return option;}));
  $('#currency').disabled=!!supportTier || projectBlocked();
  $('#currency').value=currency;
  $('#currency-symbol').textContent=currencySymbol(currency);
  if(!keepAmount || !$('#amount').value) $('#amount').value=String(site?.presets?.[1] || site?.presets?.[0] || 15);
  $('#amount-error').hidden=true;
  if(!supportTier)renderPresets();
  renderMethods();
}
function renderPresets() {
  const container=$('#presets');container.replaceChildren();
  const presets=(site?.presets?.length ? site.presets : [5,15,50,100]).slice(0,6);
  presets.forEach(amount => {
    const button=document.createElement('button');button.type='button';button.className='preset';button.textContent=String(amount);button.dataset.amount=String(amount);button.setAttribute('aria-label',`${t('amount')} ${currencySymbol(currency)}${amount}`);
    button.addEventListener('click',()=>{$('#amount').value=String(amount);$('#amount-error').hidden=true;markPreset();});container.append(button);
  });
  markPreset();
}
function markPreset() { $$('.preset').forEach(button=>{const selected=Number(button.dataset.amount)===Number($('#amount').value);button.classList.toggle('active',selected);button.setAttribute('aria-pressed',String(selected));}); }
function randomAmountRange() {
  const presets=(site?.presets?.length ? site.presets : [5,15,50,100]).map(Number).filter(value=>Number.isFinite(value) && value>0);
  const selected=$('input[name=method_id]:checked:not(:disabled)');
  const method=site?.methods?.find(item=>item.id===selected?.value);
  const factor=10 ** exponent(currency);
  const range=method?.type==='waffo' ? waffoRangesMinor[currency] : null;
  const minimum=Math.max(1,range ? Math.ceil(range[0]/factor) : 1);
  const maximum=Math.min(1000000,range ? Math.floor(range[1]/factor) : 1000000);
  const low=Math.max(minimum,Math.ceil(Math.min(...(presets.length ? presets : [minimum]))));
  const high=Math.min(maximum,Math.floor(Math.max(...(presets.length ? presets : [minimum]))));
  return low<=high ? [low,high] : null;
}
function renderRandomAmount() { $('#random-amount').disabled=!randomAmountRange(); }
function randomizeAmount() {
  const range=randomAmountRange();
  if(!range)return;
  const [low,high]=range;
  $('#amount').value=String(low+Math.floor(Math.random()*(high-low+1)));
  $('#amount').dispatchEvent(new Event('input',{bubbles:true}));
}
function renderMethods() {
  const old=$('input[name=method_id]:checked')?.value;
  const container=$('#payment-methods');container.replaceChildren();
  const methods=(site?.methods || []).filter(method=>!supportTier || method.type!=='crypto');
  if(!methods.length) {const note=document.createElement('p');note.className='empty-note';note.textContent=t('noMethods');container.append(note);$('#donate-button').disabled=true;renderRandomAmount();return;}
  methods.forEach((method,index) => {
    const label=document.createElement('label');label.className='method';
    const radio=document.createElement('input');radio.type='radio';radio.name='method_id';radio.value=method.id;radio.required=true;
    radio.addEventListener('change',()=>{if(method.type==='crypto' && currency!=='USD'){setCurrency('USD');return;}renderRandomAmount();chainUI.renderChoice(site,method.type==='crypto');});
    radio.checked=old ? method.id===old : index===0;
    const cryptoUnavailable=method.type==='crypto' && (!site.crypto_options?.length || !(site.currencies || ['USD']).includes('USD'));
    const unavailable=(method.type==='waffo' && currency==='TWD') || cryptoUnavailable;radio.disabled=unavailable;
    const body=document.createElement('span');body.className='method-body';const name=document.createElement('span');name.className='method-title';name.textContent=method.name;body.append(name);
    if(method.description || unavailable) {const description=document.createElement('span');description.className='method-description';description.textContent=cryptoUnavailable ? chainUI.t('price') : unavailable ? t('unsupportedWaffo') : method.description;body.append(description);}
    if(unavailable) {label.style.opacity='.55';radio.checked=false;}
    const iconName=method.type==='custom' ? method.qr_url ? 'qr' : method.checkout_url ? 'link' : 'wallet' : method.type==='stripe' ? 'card' : 'wallet';
    label.append(radio,createIcon(iconName,'icon method-icon'),body);container.append(label);
  });
  if(!$('input[name=method_id]:checked')) {const first=$('input[name=method_id]:not(:disabled)');if(first)first.checked=true;}
  const selected=site.methods.find(m=>m.id===$('input[name=method_id]:checked')?.value);
  if(selected?.type==='crypto' && currency!=='USD'){setCurrency('USD');return;}
  chainUI.renderChoice(site,selected?.type==='crypto');
  renderRandomAmount();
  $('#donate-button').disabled=submissionBusy || donorBusy || projectBlocked() || !$('input[name=method_id]:not(:disabled)');
}
function parseAmount() {
  const value=$('#amount').value.trim();
  const precision=exponent(currency);
  const pattern=precision ? /^\d+(?:\.\d{1,2})?$/ : /^\d+$/;
  if(!pattern.test(value)) throw new Error(t(precision?'invalidAmount':'invalidJPY'));
  const [whole,fraction='']=value.split('.');
  const result=Number(whole)*10**precision + Number(fraction.padEnd(precision,'0'));
  if(!Number.isSafeInteger(result) || result>1000000*10**precision)throw new Error(t('amountTooHigh'));
  if(result<1)throw new Error(t(precision?'invalidAmount':'invalidJPY'));
  return result;
}
function renderRecent() {
  const container=$('#recent-support');container.replaceChildren();
  const recent=Array.isArray(site?.recent) ? site.recent : [];
  $('#support-section').hidden=!!confirmedReceipt() || !recent.length;
  if(!recent.length)return;
  recent.slice(0,8).forEach(donation=>{
    const article=document.createElement('article');article.className='support-entry';const header=document.createElement('header');const name=document.createElement('strong');name.textContent=donation.name || t('anonymous');const amount=document.createElement('span');amount.className='support-money';amount.textContent=money(donation.amount_minor,donation.currency);header.append(name,amount);article.append(header);
    if(donation.message){const note=document.createElement('p');note.textContent=donation.message;article.append(note);}
    if(donation.paid_at){const date=new Date(donation.paid_at);if(!Number.isNaN(date.getTime())) {const time=document.createElement('time');time.dateTime=date.toISOString();time.textContent=new Intl.DateTimeFormat(locale,{month:'short',day:'numeric'}).format(date);article.append(time);}}
    container.append(article);
  });
}
function showPolicy(kind) {
  if(!['terms','privacy'].includes(kind))return;
  const dialog=$('#policy-dialog');dialog.dataset.policy=kind;$('#policy-title').textContent=t(kind);$('#policy-content').textContent=localText(kind,defaultPolicies[locale][kind]);if(!dialog.open)dialog.showModal();
}
function safeCheckoutURL(value) {if(typeof value!=='string' || !value.trim())return null;try {const url=new URL(value,location.origin);return ['https:','http:'].includes(url.protocol) ? url.href : null;}catch{return null;}}
function rememberReceipt(id, token) {try {sessionStorage.setItem(`${receiptStoragePrefix}${id}`,token);}catch{}}
function receiptFromLocation() {
  const url=new URL(location.href);
  const id=url.searchParams.get('donation');
  let token=url.searchParams.get('status_token');
  if(id && token)rememberReceipt(id,token);
  else if(id){try {token=sessionStorage.getItem(`${receiptStoragePrefix}${id}`);}catch{}}
  if(url.searchParams.has('status_token')){url.searchParams.delete('status_token');history.replaceState(null,'',url);}
  return id && token ? {id,status_token:token,status:'pending'} : null;
}
function confirmedReceipt() {
  const receipt=verifiedCheckout;
  return receipt?.id===activeCheckout?.id && ['paid','confirmed','completed','succeeded'].includes(receipt?.status) && Number.isSafeInteger(receipt?.amount_minor) && receipt.amount_minor>0 && ['USD','EUR','GBP','CNY','TWD','HKD','JPY'].includes(receipt?.currency) ? receipt : null;
}
function showCheckout(checkout) {
  chainUI.stop();
  clearTimeout(pollTimer);clearTimeout(expiryTimer);
  activeCheckout=checkout;verifiedCheckout=null;checkoutSequence++;cancellationBusy=false;pollCount=0;$('#donation-form').hidden=true;$('#donation-thanks').hidden=true;$('#checkout-status').hidden=false;$('#checkout-status').focus();
  rememberReceipt(checkout.id,checkout.status_token);
  const url=new URL(location.href);url.searchParams.set('donation',checkout.id);url.searchParams.delete('status_token');history.replaceState(null,'',url);
  renderCheckout();if(!checkout.crypto)schedulePoll(1200);
}
function renderCheckout() {
  if(!activeCheckout)return;
  const receipt=confirmedReceipt();
  const thanks=$('#donation-thanks');const enteringThanks=thanks.hidden && !!receipt;
  thanks.hidden=!receipt;$('#checkout-status').hidden=!!receipt;
  $('#custom-copy').hidden=!!receipt || ($('#site-tagline').hidden && $('#site-description').hidden);
  $('#support-section').hidden=!!receipt || !$('#recent-support').children.length;
  if(receipt){$('#thanks-amount').textContent=money(receipt.amount_minor,receipt.currency);$('#thanks-currency').textContent=receipt.currency;if(enteringThanks && !$('dialog[open]'))thanks.focus();}
  else {$('#thanks-amount').textContent='';$('#thanks-currency').textContent='';}
  const contact=$('#thanks-contact');
  contact.hidden=!(receipt?.tier_id && receipt.contact_url?.startsWith('mailto:'));
  if(contact.hidden)contact.removeAttribute('href');
  else contact.href=receipt.contact_url;
  $('#thanks-title').textContent=t(receipt?.tier_id?'supported':'thankYou');
  $('#thanks-back span').textContent=t(receipt?.tier_id?'backDonate':'backToDonation');
  const receiptProject=receipt?.project_id && typeof receipt.project_name==='string' ? receipt.project_name : '';
  const receiptLabel=receipt?.tier_name || receiptProject;
  $('#thanks-project').textContent=receiptLabel;$('#thanks-project').hidden=!receiptLabel;
  renderAnnouncement();
  renderProjects();
  const needsVerification=['paid','confirmed','completed','succeeded'].includes(activeCheckout.status) && !receipt;
  const state=needsVerification ? 'pending' : activeCheckout.status;
  const finalState=['paid','confirmed','completed','succeeded','refunded','failed','cancelled','canceled','expired'].includes(state);
  const key=['paid','confirmed','completed','succeeded'].includes(state)?'paid':state==='refunded'?'refunded':state==='failed'?'failed':state==='expired'?'expired':['cancelled','canceled'].includes(state)?'cancelled':'pending';
  setIcon($('#checkout-icon'),{pending:'clock',paid:'check',refunded:'refund',failed:'alert',cancelled:'close',expired:'clock'}[key]);
  $('#checkout-status').dataset.state=key;
  $('#checkout-title').textContent=t(needsVerification?'verifyingTitle':`${key}Title`);
  const copy=needsVerification ? '' : t(key==='pending' && activeCheckout.custom ? 'customPendingCopy' : `${key}Copy`);
  $('#checkout-copy').textContent=copy;$('#checkout-copy').hidden=!copy;
  $('#checkout-amount').textContent=activeCheckout.amount_minor ? money(activeCheckout.amount_minor,activeCheckout.currency) : '';
  $('#checkout-amount').hidden=false;
  const qr=safeCheckoutURL(activeCheckout.qr_url);const qrContainer=$('#checkout-qr-container');qrContainer.hidden=!qr || finalState || needsVerification;
  if(qr){let image=$('#checkout-qr');if(!image){image=document.createElement('img');image.id='checkout-qr';image.alt=t('qrAlt');image.src=qr;qrContainer.append(image);}else{image.src=qr;image.alt=t('qrAlt');}}
  const link=safeCheckoutURL(activeCheckout.checkout_url);$('#checkout-link').hidden=!link || finalState || needsVerification;if(link)$('#checkout-link').href=link;
  $('#checkout-instructions').hidden=!activeCheckout.instructions || finalState || needsVerification;$('#checkout-instructions').textContent=activeCheckout.instructions || '';
  $('#status-refresh').hidden=finalState && !['cancelled','expired'].includes(key);
  $('#status-refresh').disabled=cancellationBusy;
  $('#cancel-payment').hidden=finalState || needsVerification || activeCheckout.can_cancel!==true;
  $('#cancel-payment').disabled=cancellationBusy;
  $('#cancel-payment-label').textContent=t(cancellationBusy?'cancelling':'cancelPayment');
  if(!activeCheckout.pollError) $('#status-detail').textContent=needsVerification ? t('checking') : key==='pending' ? t(activeCheckout.custom?'customWaiting':'statusWaiting') : key==='paid' ? `${t('statusConfirmed')}${activeCheckout.paid_at ? ` · ${new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short'}).format(new Date(activeCheckout.paid_at))}`:''}` : '';
  if(finalState)clearTimeout(pollTimer);
  scheduleExpiryCheck();
  chainUI.render(activeCheckout);
}
function schedulePoll(delay=6000) {clearTimeout(pollTimer);if(!activeCheckout || activeCheckout.crypto || document.hidden)return;pollTimer=setTimeout(()=>pollStatus(false),delay);}
function scheduleExpiryCheck() {
  clearTimeout(expiryTimer);
  if(!activeCheckout || activeCheckout.crypto || cancellationBusy || !['pending','created','processing',''].includes(activeCheckout.status || ''))return;
  const delay=Date.parse(activeCheckout.expires_at)-Date.now();
  if(!Number.isFinite(delay) || delay<=0)return;
  const id=activeCheckout.id;
  expiryTimer=setTimeout(()=>{if(activeCheckout?.id===id)pollStatus(true);},Math.min(delay+1000,2147483647));
}
async function pollStatus(manual=false) {
  if(!activeCheckout || cancellationBusy)return;
  if(activeCheckout.crypto){if(manual){try{await chainUI.recheck();}catch(error){$('#status-detail').textContent=error.message || t('statusUnavailable');}}return;}
  if(!manual && pollCount>=150){$('#status-detail').textContent=t('autoCheckPaused');return;}
  clearTimeout(pollTimer);clearTimeout(expiryTimer);
  const button=$('#status-refresh');button.disabled=true;$('#status-refresh-label').textContent=t('checking');const id=activeCheckout.id;const sequence=++checkoutSequence;
  try {
    const status=await request(`/api/donations/${encodeURIComponent(id)}?token=${encodeURIComponent(activeCheckout.status_token)}`,{cache:'no-store'});
    if(activeCheckout?.id!==id || sequence!==checkoutSequence)return;
    if(status.id!==id)throw new Error(t('statusUnavailable'));
    verifiedCheckout=status;
    Object.assign(activeCheckout,status,{pollError:false});renderCheckout();pollCount++;
    await restoreReceiptProject(status,id,sequence);
    if(activeCheckout?.id!==id || sequence!==checkoutSequence)return;
    if(['paid','confirmed','completed','succeeded'].includes(status.status) && !confirmedReceipt())throw new Error(t('statusUnavailable'));
    if(['pending','created','processing',''].includes(status.status || ''))schedulePoll(activeCheckout.custom?12000:6000);
    if(['paid','confirmed','completed','succeeded'].includes(status.status)) {
      const updates=await Promise.allSettled([request('/api/site'),readProjects()]);
      if(updates[0].status==='fulfilled'){site=updates[0].value;renderRecent();}
      if(updates[1].status==='fulfilled'){projects=updates[1].value;activeProject=projects.find(item=>item.id===projectId) || null;projectError=projectId && !activeProject ? 'projectUnavailable' : '';renderProjects();}
    }
  }catch{
    if(activeCheckout?.id!==id || sequence!==checkoutSequence)return;
    activeCheckout.pollError=true;$('#status-detail').textContent=t('statusUnavailable');pollCount++;schedulePoll(15000);scheduleExpiryCheck();
  }finally {if(activeCheckout?.id===id && sequence===checkoutSequence){button.disabled=false;$('#status-refresh-label').textContent=t('checkPayment');}}
}
async function cancelPayment() {
  if(cancellationBusy || !activeCheckout || activeCheckout.can_cancel!==true)return;
  const id=activeCheckout.id;const sequence=++checkoutSequence;
  cancellationBusy=true;clearTimeout(pollTimer);renderCheckout();
  let recheck=false;
  try {
    const result=await request(`/api/donations/${encodeURIComponent(id)}/cancel`,{method:'POST',body:JSON.stringify({status_token:activeCheckout.status_token}),headers:donorSession.authenticated && donorSession.csrf_token ? {'X-CSRF-Token':donorSession.csrf_token} : {}});
    if(activeCheckout?.id!==id || sequence!==checkoutSequence)return;
    if(result.id!==id)throw new Error(t('requestFailed'));
    verifiedCheckout=null;Object.assign(activeCheckout,result,{pollError:false});
    recheck=true;
  }catch(error){
    if(activeCheckout?.id!==id || sequence!==checkoutSequence)return;
    activeCheckout.pollError=true;$('#status-detail').textContent=error.message || t('requestFailed');recheck=error.status===409;
  }finally {
    if(activeCheckout?.id===id && sequence===checkoutSequence){cancellationBusy=false;renderCheckout();if(recheck)pollStatus(true);else if(['pending','created','processing',''].includes(activeCheckout.status || ''))schedulePoll();}
  }
}
$('#donation-form').addEventListener('submit',async event=>{
  event.preventDefault();if(submissionBusy || donorBusy || !site || projectBlocked() || (requestedTier!==null && !supportTier))return;
  $('#form-error').hidden=true;$('#amount-error').hidden=true;
  let amountMinor;
  try {amountMinor=supportTier?.amount_minor ?? parseAmount();}catch(error){$('#amount-error').textContent=error.message;$('#amount-error').hidden=false;$('#amount').focus();return;}
  const selected=$('input[name=method_id]:checked');
  if(!selected || selected.disabled){$('#form-error').textContent=t('chooseMethod');$('#form-error').hidden=false;return;}
  const method=site.methods.find(item=>item.id===selected.value);
  const waffoRange=method?.type==='waffo' && waffoRangesMinor[currency];
  if(waffoRange && (amountMinor<waffoRange[0] || amountMinor>waffoRange[1])) {$('#amount-error').textContent=t('waffoAmountRange').replace('{min}',money(waffoRange[0],currency)).replace('{max}',money(waffoRange[1],currency));$('#amount-error').hidden=false;$('#amount').focus();return;}
  if(method?.type==='paypal' && currency==='TWD' && amountMinor%100!==0) {$('#amount-error').textContent=t('paypalTWD');$('#amount-error').hidden=false;$('#amount').focus();return;}
  if(site.collect_email && !$('#donor-email').checkValidity()){$('#form-error').textContent=t('emailInvalid');$('#form-error').hidden=false;$('.donor-details').open=true;$('#donor-email').focus();return;}
  const intent={...(supportTier ? {tier_id:supportTier.id} : {amount_minor:amountMinor,currency}),method_id:selected.value,...(method?.type==='crypto'?{crypto_network:$('#crypto-network').value,crypto_asset:$('#crypto-asset').value}:{}),project_id:activeProject?.id || '',name:site.collect_name ? $('#donor-name').value.trim() : '',email:site.collect_email ? $('#donor-email').value.trim() : '',message:site.collect_message ? $('#donor-message').value.trim() : '',public:$('#donor-public').checked,public_thanks:$('#donor-public-thanks').checked,accepted_terms:true};
  const body=JSON.stringify(intent);
  const unlockInputs=lockDonationInputs();
  submissionBusy=true;$('#donate-button').disabled=true;$('#donate-button span').textContent=t('donating');renderDonorAccount();
  try {
    const identityBeforeSubmit=donorIdentity();const identityWasKnown=donorSessionKnown;
    try {await refreshDonorSession();}catch{}
    if(identityWasKnown && identityBeforeSubmit!==donorIdentity())throw new Error(t(donorSession.authenticated?'sessionChanged':'sessionExpired'));
    const fingerprint=`${donorIdentity()}\n${body}`;
    const idempotencyKey=await checkoutIdempotencyKey(fingerprint);
    const donation=await request('/api/donations',{method:'POST',body,headers:{'Idempotency-Key':idempotencyKey,...(donorSession.authenticated && donorSession.csrf_token ? {'X-CSRF-Token':donorSession.csrf_token} : {})}});
    if(!donation.id || !donation.status_token)throw new Error(t('requestFailed'));
    showCheckout({amount_minor:intent.amount_minor,currency:intent.currency,...donation,custom:method?.type==='custom'});
    clearPendingCheckout();
    const checkout=safeCheckoutURL(donation.checkout_url);
    if(checkout && method?.type!=='custom')location.assign(checkout);
  }catch(error){$('#form-error').textContent=error.message || t('requestFailed');$('#form-error').hidden=false;}
  finally{unlockInputs();submissionBusy=false;$('#donate-button').disabled=donorBusy || projectBlocked() || !$('input[name=method_id]:not(:disabled)');$('#donate-button span').textContent=t(supportTier?'confirmTier':'donate');renderDonorAccount();}
});
$('#amount').addEventListener('input',()=>{$('#amount-error').hidden=true;markPreset();});
$('#random-amount').addEventListener('click',randomizeAmount);
$('#currency').addEventListener('change',()=>{const selected=$('input[name=method_id]:checked');if($('#currency').value!=='USD' && site.methods.find(m=>m.id===selected?.value)?.type==='crypto'){selected.checked=false;const next=site.methods.find(m=>m.type!=='crypto');if(next)$(`input[name=method_id][value="${CSS.escape(next.id)}"]`).checked=true;}setCurrency($('#currency').value);});
$('#crypto-asset').addEventListener('change',()=>chainUI.renderNetworks(site));
$('#language').addEventListener('change',()=>{locale=$('#language').value;storeValue('token-language',locale);applyLanguage();setCurrency(activeProject ? currency : site?.language_currencies?.[locale] || {'zh-CN':'CNY','zh-TW':'TWD',en:'USD'}[locale]);renderRecent();});
$$('[data-policy]').forEach(button=>button.addEventListener('click',()=>showPolicy(button.dataset.policy)));
$('#close-policy').addEventListener('click',()=>$('#policy-dialog').close());
$('#policy-dialog').addEventListener('click',event=>{if(event.target===$('#policy-dialog')){const box=event.target.getBoundingClientRect();if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom)event.target.close();}});
$('#status-refresh').addEventListener('click',()=>{pollCount=0;pollStatus(true);});
$('#cancel-payment').addEventListener('click',cancelPayment);
function returnToDonation(){
  if(supportTier || verifiedCheckout?.tier_id){location.replace('/subscribe?lang='+encodeURIComponent(locale));return;}
  chainUI.stop();clearTimeout(pollTimer);clearTimeout(expiryTimer);checkoutSequence++;activeCheckout=null;verifiedCheckout=null;cancellationBusy=false;clearPendingCheckout();$('#donor-public-thanks').checked=false;$('#checkout-status').hidden=true;$('#donation-thanks').hidden=true;$('#donation-form').hidden=false;$('#custom-copy').hidden=$('#site-tagline').hidden && $('#site-description').hidden;const url=new URL(location.href);url.searchParams.delete('donation');url.searchParams.delete('status_token');url.searchParams.delete('cancelled');history.replaceState(null,'',url);renderRecent();renderAnnouncement();renderProjects();renderDonorAccount();$('#amount').focus();}
$('#new-donation').addEventListener('click',returnToDonation);
$('#thanks-back').addEventListener('click',returnToDonation);
let logoClicks=[];
$('#logo').addEventListener('click',()=>{const now=Date.now();logoClicks=logoClicks.filter(time=>now-time<3000);logoClicks.push(now);if(logoClicks.length>=5)location.assign('/admin');});

let donorSession={authenticated:false,user:null,csrf_token:'',passkey_count:0};
let donorSessionKnown=false;
let donorSessionSequence=0;
let donorSessionRequest=null;
let donorActionSequence=0;
let donorHistorySequence=0;
let donorBusy=false;
let donorHistoryBusy=false;
let donorHistoryReady=false;
let donorHistory={donations:[],total:0,limit:20,offset:0};
let donorAbort=null;
let donorReturnFocus=null;
const donorIdentity=()=>donorSession.authenticated ? donorSession.donor_id || donorSession.user?.id || 'guest' : 'guest';

async function donorRequest(path,options={}) {
  const method=options.method || 'GET';
  const headers=method!=='GET' && donorSession.authenticated && donorSession.csrf_token ? {'X-CSRF-Token':donorSession.csrf_token,...options.headers} : options.headers;
  return request(`/api/donor${path}`,{timeoutMs:15000,...options,headers});
}
function setDonorSession(state,{explicit=false}={}) {
  const before=donorIdentity();
  if(state?.authenticated && !(state.donor_id || state.user?.id))throw new Error(t('requestFailed'));
  donorSession={authenticated:false,user:null,csrf_token:'',passkey_count:0,...state};
  const changed=before!==donorIdentity();
  if(changed && (donorSessionKnown || explicit)) {donationFingerprint='';donationIdempotency='';}
  if(changed || !donorSession.authenticated) {
    donorHistorySequence++;
    donorHistoryReady=false;
    donorHistoryBusy=false;
    donorHistory={donations:[],total:0,limit:20,offset:0};
  }
  donorSessionKnown=true;
  renderDonorAccount();
}
async function refreshDonorSession({forAction=false}={}) {
  if(donorBusy && !forAction)return donorSession;
  if(donorSessionRequest)return donorSessionRequest;
  const sequence=++donorSessionSequence;
  const pending=(async()=>{
    const state=await donorRequest('/session');
    if(sequence===donorSessionSequence)setDonorSession(state);
    return donorSession;
  })();
  donorSessionRequest=pending;
  try {return await pending;}
  finally {if(donorSessionRequest===pending)donorSessionRequest=null;}
}
function accountFeedback(selector,text='') {
  const element=$(selector);element.textContent=text;element.hidden=!text;
}
function clearAccountFeedback() {
  accountFeedback('#donor-error');accountFeedback('#donor-status');
}
function renderDonorAccount() {
  const loggedIn=!!donorSession.authenticated;
  $('#donor-account-label').textContent=t(loggedIn?'account':'signIn');
  $('#donor-account-entry').disabled=submissionBusy;
  $('#donate-button').disabled=submissionBusy || donorBusy || projectBlocked() || !$('input[name=method_id]:not(:disabled)');
  $('#donor-title').textContent=t(loggedIn?'account':'signIn');
  $('#donor-auth-actions').hidden=loggedIn;
  $('#donor-account').hidden=!loggedIn;
  for(const selector of ['#donor-register','#donor-login','#donor-add-passkey','#donor-logout']) $(selector).disabled=donorBusy || submissionBusy;
  const container=$('#donor-history-list');container.replaceChildren();
  if(loggedIn) donorHistory.donations.forEach(donation=>{
    const entry=document.createElement('article');entry.className='account-donation';
    const header=document.createElement('header');
    const amount=document.createElement('span');amount.className='account-donation-amount';amount.textContent=money(donation.amount_minor,donation.currency);
    const status=document.createElement('span');status.className='account-donation-state';
    const statusKey={pending:'historyPending',created:'historyPending',processing:'historyPending',confirmed:'historyConfirmed',paid:'historyConfirmed',completed:'historyConfirmed',succeeded:'historyConfirmed',failed:'historyFailed',refunded:'historyRefunded',cancelled:'historyCancelled',canceled:'historyCancelled',expired:'historyExpired'}[donation.status];
    status.textContent=statusKey ? t(statusKey) : donation.status || '';
    header.append(amount,status);entry.append(header);
    if(donation.method_name) {const method=document.createElement('p');method.textContent=donation.method_name;entry.append(method);}
    const date=new Date(donation.paid_at || donation.created_at);
    if(!Number.isNaN(date.getTime())) {const time=document.createElement('time');time.dateTime=date.toISOString();time.textContent=new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short'}).format(date);entry.append(time);}
    container.append(entry);
  });
  container.setAttribute('aria-busy',String(donorHistoryBusy));
  $('#donor-history-empty').hidden=!loggedIn || !donorHistoryReady || !!donorHistory.donations.length;
  const limit=donorHistory.limit || 20;
  $('#donor-history-pagination').hidden=!loggedIn || !donorHistoryReady || donorHistory.total<=limit;
  $('#donor-history-page').textContent=`${Math.floor(donorHistory.offset/limit)+1} / ${Math.max(1,Math.ceil(donorHistory.total/limit))}`;
  $('#donor-history-prev').disabled=donorBusy || donorHistoryBusy || donorHistory.offset<=0;
  $('#donor-history-next').disabled=donorBusy || donorHistoryBusy || donorHistory.offset+limit>=donorHistory.total;
}
async function loadDonorHistory(offset=0) {
  if(!donorSession.authenticated || donorBusy)return;
  const identity=donorIdentity();
  const sequence=++donorHistorySequence;
  donorHistoryBusy=true;renderDonorAccount();
  if(!donorBusy)accountFeedback('#donor-loading',t('loading'));
  try {
    const result=await donorRequest(`/donations?limit=20&offset=${Math.max(0,offset)}`);
    if(sequence!==donorHistorySequence || identity!==donorIdentity())return;
    donorHistory={donations:Array.isArray(result?.donations) ? result.donations : [],total:Number(result?.total) || 0,limit:Number(result?.limit) || 20,offset:Number(result?.offset) || 0};
    donorHistoryReady=true;
  }catch(error) {
    if(sequence!==donorHistorySequence || identity!==donorIdentity())return;
    if(error.status===401) {donorSessionSequence++;setDonorSession({authenticated:false});accountFeedback('#donor-loading');}
    accountFeedback('#donor-error',error.status===401 ? t('sessionExpired') : error.message || t('requestFailed'));
  }finally {
    if(sequence===donorHistorySequence) {donorHistoryBusy=false;renderDonorAccount();if(!donorBusy)accountFeedback('#donor-loading');}
  }
}
function encodeDonorBuffer(buffer) {
  let binary='';new Uint8Array(buffer).forEach(byte=>{binary+=String.fromCharCode(byte);});
  return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decodeDonorBuffer(value) {
  const normalized=value.replace(/-/g,'+').replace(/_/g,'/');
  const binary=atob(normalized.padEnd(Math.ceil(normalized.length/4)*4,'='));
  return Uint8Array.from(binary,char=>char.charCodeAt(0)).buffer;
}
function donorCredentialOptions(data,registration) {
  const publicKey={...data.publicKey,challenge:decodeDonorBuffer(data.publicKey.challenge)};
  if(registration) {publicKey.user={...publicKey.user,id:decodeDonorBuffer(publicKey.user.id)};publicKey.excludeCredentials=(publicKey.excludeCredentials || []).map(value=>({...value,id:decodeDonorBuffer(value.id)}));}
  else publicKey.allowCredentials=(publicKey.allowCredentials || []).map(value=>({...value,id:decodeDonorBuffer(value.id)}));
  return {publicKey};
}
function serializeDonorCredential(credential) {
  const response={clientDataJSON:encodeDonorBuffer(credential.response.clientDataJSON)};
  for(const key of ['attestationObject','authenticatorData','signature','userHandle']) if(credential.response[key])response[key]=encodeDonorBuffer(credential.response[key]);
  if(credential.response.getTransports)response.transports=credential.response.getTransports();
  return {id:credential.id,rawId:encodeDonorBuffer(credential.rawId),type:credential.type,authenticatorAttachment:credential.authenticatorAttachment,response,clientExtensionResults:credential.getClientExtensionResults()};
}
async function donorAction(kind) {
  if(donorBusy || submissionBusy)return;
  const sequence=++donorActionSequence;
  donorHistorySequence++;donorHistoryBusy=false;
  donorBusy=true;clearAccountFeedback();accountFeedback('#donor-loading',t(kind==='logout'?'loading':'authWorking'));renderDonorAccount();
  donorAbort=new AbortController();
  const signal=donorAbort.signal;
  try {
    await refreshDonorSession({forAction:true});
    if(sequence!==donorActionSequence || signal.aborted)return;
    let state;
    if(kind==='logout') state=await donorRequest('/logout',{method:'POST',body:'{}'});
    else {
      if(!window.PublicKeyCredential || !window.isSecureContext)throw new Error(t('passkeyUnavailable'));
      const registration=kind==='register';
      const options=await donorRequest(`/${kind}/begin`,{method:'POST',body:'{}',signal});
      const credential=await navigator.credentials[registration?'create':'get']({...donorCredentialOptions(options,registration),signal});
      if(!credential)throw new Error(t('passkeyCancelled'));
      state=await donorRequest(`/${kind}/finish`,{method:'POST',body:JSON.stringify(serializeDonorCredential(credential))});
    }
    donorSessionSequence++;
    setDonorSession(state || {authenticated:false},{explicit:true});
    if(sequence!==donorActionSequence || !$('#donor-dialog').open)return;
    accountFeedback('#donor-status',t(kind==='logout'?'signedOut':kind==='register'?'passkeyAdded':'signedIn'));
    donorBusy=false;renderDonorAccount();
    if(donorSession.authenticated)loadDonorHistory();
  }catch(error) {
    if(sequence===donorActionSequence && $('#donor-dialog').open)accountFeedback('#donor-error',['NotAllowedError','AbortError'].includes(error.name) ? t('passkeyCancelled') : error.message || t('requestFailed'));
  }finally {
    donorBusy=false;donorAbort=null;accountFeedback('#donor-loading',donorHistoryBusy ? t('loading') : '');renderDonorAccount();
    if(sequence!==donorActionSequence)refreshDonorSession().then(()=>{
      if($('#donor-dialog').open && !donorBusy && donorSession.authenticated)return loadDonorHistory();
    }).catch(()=>{});
  }
}
$('#donor-account-entry').addEventListener('click',async()=>{
  if(submissionBusy)return;
  donorReturnFocus=document.activeElement;
  clearAccountFeedback();renderDonorAccount();$('#donor-dialog').showModal();
  accountFeedback('#donor-loading',t('loading'));
  if(donorBusy)return;
  try {await refreshDonorSession();if($('#donor-dialog').open && !donorBusy && donorSession.authenticated)await loadDonorHistory();}
  catch(error) {if($('#donor-dialog').open)accountFeedback('#donor-error',error.message || t('requestFailed'));}
  finally {if(!donorBusy)accountFeedback('#donor-loading');}
});
$('#close-donor').addEventListener('click',()=>$('#donor-dialog').close());
$('#donor-dialog').addEventListener('close',()=>{
  donorAbort?.abort();donorActionSequence++;
  accountFeedback('#donor-loading');renderDonorAccount();
  if(donorReturnFocus?.isConnected)donorReturnFocus.focus();
});
$('#donor-register').addEventListener('click',()=>donorAction('register'));
$('#donor-login').addEventListener('click',()=>donorAction('login'));
$('#donor-add-passkey').addEventListener('click',()=>donorAction('register'));
$('#donor-logout').addEventListener('click',()=>donorAction('logout'));
$('#donor-history-prev').addEventListener('click',()=>loadDonorHistory(donorHistory.offset-20));
$('#donor-history-next').addEventListener('click',()=>loadDonorHistory(donorHistory.offset+20));

document.addEventListener('visibilitychange',()=>{
  if(document.hidden)clearTimeout(pollTimer);
  else if(activeCheckout)schedulePoll(800);
});
window.addEventListener('pagehide',()=>{clearTimeout(pollTimer);clearTimeout(expiryTimer);});
window.addEventListener('pageshow',event=>{if(event.persisted && activeCheckout){verifiedCheckout=null;renderCheckout();pollStatus(true);}});

async function start(){
  try {
    const initial=await Promise.allSettled([request('/api/site'),readProjects()]);
    if(initial[0].status==='rejected')throw initial[0].reason;
    site=initial[0].value;locale=selectLocale();
    if(requestedTier!==null){
      const catalog=await request('/api/subscribe?lang='+encodeURIComponent(locale));
      supportTier=catalog.tiers.find(tier=>tier.id===requestedTier && tier.checkout_url);
      if(!supportTier || projectId){location.replace('/subscribe?lang='+encodeURIComponent(locale));return;}
      $('#amount').readOnly=true;
      for(const selector of ['#random-amount','#presets','#public-thanks-label','#public-thanks-note'])$(selector).hidden=true;
    }
    if(initial[1].status==='fulfilled')projects=initial[1].value;else projectError='projectLoadFailed';
    if(projectId){try {activeProject=projects.find(item=>item.id===projectId) || await readProject(projectId);projectError='';}catch(error){projectError=error.status===404?'projectUnavailable':'projectLoadFailed';}}
    const languages=(site.languages || supportedLocales).filter(language=>supportedLocales.includes(language));
    $$('#language option').forEach(option=>{option.hidden=!languages.includes(option.value);option.disabled=option.hidden;});
    $('#name-field').hidden=!site.collect_name;$('#email-field').hidden=!site.collect_email;$('#message-field').hidden=!site.collect_message;
    $('#public-consent-label').hidden=!!supportTier || (!site.collect_name && !site.collect_message);
    $('.donor-details').hidden=!site.collect_name && !site.collect_email && !site.collect_message;
    if(site.contact_email){$('#contact-link').href=`mailto:${site.contact_email}`;$('#contact-link').hidden=false;}
    chainUI.source();applyLanguage();setCurrency(activeProject?.currency || site.language_currencies?.[locale] || {'zh-CN':'CNY','zh-TW':'TWD',en:'USD'}[locale],false);renderRecent();
    if(returnedReceipt){showCheckout(returnedReceipt);await pollStatus(true);}
  }catch(error){
    applyLanguage();$('#payment-methods').replaceChildren();const note=document.createElement('p');note.className='empty-note';note.textContent=t('loadFailed');$('#payment-methods').append(note);$('#donate-button').disabled=true;
  }
}
renderDonorAccount();
refreshDonorSession().catch(()=>{});
start();
