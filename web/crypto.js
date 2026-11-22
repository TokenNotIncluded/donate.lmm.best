const copy={
 'zh-CN':{asset:'稳定币',network:'网络',source:'GitHub 源代码',stars:'Star 数量',price:'稳定币按 USD 计价；选择后金额单位为美元。',wallet:'使用钱包支付',walletBusy:'在钱包中确认…',openWallet:'在钱包中打开',manual:'地址 / 二维码',submit:'提交交易 ID',submitting:'正在核验…',tx:'交易 ID',txPlaceholder:'粘贴转账后的交易 ID',recipient:'收款地址',copy:'复制地址',copied:'已复制',copyFailed:'复制失败，请选择地址复制。',expected:'应付',received:'已确认到账',observed:'等待确认的到账',remaining:'还需支付',overpaid:'多付',tolerance:'最低到账 {min} {asset}（少付容差 {pct}%）',fee:'转账手续费由钱包或交易所收取。',transfer:'仅使用 {network} 网络发送 {asset}。',addressQR:'地址二维码',paymentQR:'付款二维码（含金额）',qrHint:'扫码的钱包若不识别付款请求，可切换地址二维码。',result:'交易结果',details:'转账详情',recheck:'重新核验',open:'等待付款',submitted:'正在查找交易',confirming:'等待链上最终确认',partial:'金额不足，可继续补款',paid:'已确认',overpaidTitle:'已确认（多付）',invalid:'交易验证未通过',failed:'交易失败',expired:'订单已过期',liveError:'实时连接中断，正在重连。也可点击重新核验。',wallet_unavailable:'未检测到兼容钱包。可在钱包内打开本站，或使用地址 / 二维码转账。',wallet_rejected:'已取消钱包请求。',insufficient_balance:'钱包的代币余额不足。',wrong_network:'钱包网络不正确，请在钱包中添加并切换到此网络。',rpc_unavailable:'节点暂不可用，交易尚未判定失败，请稍后重新核验。',invalid_tx_id:'交易 ID 格式无效。',txRecovery:'请从钱包或区块浏览器复制完整交易 ID，再提交。',not_found:'链上暂未找到交易；等待广播或稍后重新核验。',execution_failed:'链上交易执行失败，没有完成转账。',wrong_recipient:'转账收款地址与此订单不符。',wrong_token:'转账代币的合约与此订单不符。',wrong_token_or_recipient:'未找到此币种转入收款地址的记录。',wrong_decimals:'代币精度与配置不符，暂停入账。',no_transfer:'收款账户没有增加此代币余额。',transaction_too_old:'此交易早于订单创建，不能用于此订单。',already_used:'此交易已被另一笔订单认领。',underpaid:'到账低于允许的最低金额，可以继续补款。',late_payment:'付款晚于订单有效期，需要维护者核对。',payment_expired:'若已转账，仍可提交交易 ID 核对；请勿重复支付。',confirmation_timeout:'已超过确认期限，请联系维护者核对；请勿重复支付。',block_time_unavailable:'节点未返回交易时间，等待核实。',walletError:'钱包请求失败，请检查余额、手续费和网络后重试。',hashSaved:'转账已广播，交易 ID 已保留。请提交核验，不要重复转账。',confirmedAmount:'应付 {expected} · 实收 {received} {asset}',viewTx:'在区块浏览器查看',walletSelect:'钱包'},
 'zh-TW':{asset:'穩定幣',network:'網路',source:'GitHub 原始碼',stars:'Star 數量',price:'穩定幣按 USD 計價；選擇後金額單位為美元。',wallet:'使用錢包付款',walletBusy:'在錢包中確認…',openWallet:'在錢包中開啟',manual:'地址 / QR code',submit:'提交交易 ID',submitting:'正在驗證…',tx:'交易 ID',txPlaceholder:'貼上轉帳後的交易 ID',recipient:'收款地址',copy:'複製地址',copied:'已複製',copyFailed:'複製失敗，請選取地址複製。',expected:'應付',received:'已確認入帳',observed:'等待確認的入帳',remaining:'還需支付',overpaid:'多付',tolerance:'最低入帳 {min} {asset}（少付容差 {pct}%）',fee:'轉帳手續費由錢包或交易所收取。',transfer:'僅使用 {network} 網路發送 {asset}。',addressQR:'地址 QR code',paymentQR:'付款 QR code（含金額）',qrHint:'若錢包不識別付款請求，可切換地址 QR code。',result:'交易結果',details:'轉帳詳情',recheck:'重新驗證',open:'等待付款',submitted:'正在尋找交易',confirming:'等待鏈上最終確認',partial:'金額不足，可繼續補款',paid:'已確認',overpaidTitle:'已確認（多付）',invalid:'交易驗證未通過',failed:'交易失敗',expired:'訂單已過期',liveError:'即時連線中斷，正在重連。也可點擊重新驗證。',wallet_unavailable:'未偵測到相容錢包。可在錢包內開啟本站，或使用地址 / QR code 轉帳。',wallet_rejected:'已取消錢包請求。',insufficient_balance:'錢包的代幣餘額不足。',wrong_network:'錢包網路不正確，請新增並切換至此網路。',rpc_unavailable:'節點暫不可用，交易尚未判定失敗，請稍後重新驗證。',invalid_tx_id:'交易 ID 格式無效。',txRecovery:'請從錢包或區塊瀏覽器複製完整交易 ID，再提交。',not_found:'鏈上暫未找到交易，請等待廣播或重新驗證。',execution_failed:'鏈上交易執行失敗，未完成轉帳。',wrong_recipient:'轉帳收款地址與此訂單不符。',wrong_token:'代幣合約與此訂單不符。',wrong_token_or_recipient:'未找到此幣種轉入收款地址的紀錄。',wrong_decimals:'代幣精度與設定不符，暫停入帳。',no_transfer:'收款帳戶沒有增加此代幣餘額。',transaction_too_old:'此交易早於訂單建立，不能用於此訂單。',already_used:'此交易已由另一筆訂單認領。',underpaid:'入帳低於最低金額，可繼續補款。',late_payment:'付款晚於訂單有效期，需維護者核對。',payment_expired:'若已轉帳，仍可提交交易 ID 核對，請勿重複支付。',confirmation_timeout:'已超過確認期限，請聯絡維護者核對，請勿重複支付。',block_time_unavailable:'節點未回傳交易時間，等待核實。',walletError:'錢包請求失敗，請檢查餘額、手續費和網路。',hashSaved:'轉帳已廣播，交易 ID 已保留。請提交驗證，勿重複付款。',confirmedAmount:'應付 {expected} · 實收 {received} {asset}',viewTx:'在區塊瀏覽器查看',walletSelect:'錢包'},
 en:{asset:'Stablecoin',network:'Network',source:'GitHub source',stars:'Star count',price:'Stablecoins are priced in USD. The amount is in US dollars.',wallet:'Pay with wallet',walletBusy:'Confirm in your wallet…',openWallet:'Open in wallet',manual:'Address / QR code',submit:'Submit transaction ID',submitting:'Verifying…',tx:'Transaction ID',txPlaceholder:'Paste your transaction ID after transferring',recipient:'Receiving address',copy:'Copy address',copied:'Copied',copyFailed:'Could not copy. Select the address to copy it.',expected:'Expected',received:'Confirmed receipt',observed:'Receipt awaiting confirmation',remaining:'Still to pay',overpaid:'Overpaid',tolerance:'Minimum receipt: {min} {asset} ({pct}% underpayment tolerance)',fee:'Your wallet or exchange charges transfer fees.',transfer:'Send only {asset} on {network}.',addressQR:'Address QR code',paymentQR:'Payment QR code (with amount)',qrHint:'Switch to the address QR code if your wallet cannot read payment requests.',result:'Transaction result',details:'Transfer details',recheck:'Verify again',open:'Awaiting payment',submitted:'Locating transaction',confirming:'Awaiting final chain confirmation',partial:'Underpaid — you can top up',paid:'Confirmed',overpaidTitle:'Confirmed (overpaid)',invalid:'Transaction verification failed',failed:'Transaction failed',expired:'Payment expired',liveError:'Live connection interrupted. Reconnecting; you can also verify again.',wallet_unavailable:'No compatible wallet found. Open this site inside your wallet, or use the address / QR code.',wallet_rejected:'Wallet request cancelled.',insufficient_balance:'Insufficient token balance.',wrong_network:'Wrong wallet network. Add and switch to this network in your wallet.',rpc_unavailable:'The node is unavailable. The transaction has not been marked failed; verify again shortly.',invalid_tx_id:'Invalid transaction ID format.',txRecovery:'Copy the complete transaction ID from your wallet or block explorer, then submit it again.',not_found:'Transaction not found yet. Wait for broadcast or verify again.',execution_failed:'The chain transaction failed; the transfer did not complete.',wrong_recipient:'Receiving address does not match this payment.',wrong_token:'Token contract does not match this payment.',wrong_token_or_recipient:'No transfer of this token to the receiving address was found.',wrong_decimals:'Token precision differs from configuration; settlement is paused.',no_transfer:'The recipient did not receive a net increase in this token.',transaction_too_old:'This transaction predates the payment and cannot be used.',already_used:'Another payment has already claimed this transaction.',underpaid:'Receipt is below the minimum amount. You can top up.',late_payment:'The payment arrived after expiry. Contact the maintainer.',payment_expired:'If you already transferred, submit the transaction ID to verify. Do not pay twice.',confirmation_timeout:'Confirmation deadline exceeded. Contact the maintainer; do not pay twice.',block_time_unavailable:'The node has not supplied a transaction timestamp. Awaiting verification.',walletError:'Wallet request failed. Check your balance, gas and network.',hashSaved:'Transfer broadcast. The transaction ID is saved. Submit it for verification; do not transfer again.',confirmedAmount:'Expected {expected} · Received {received} {asset}',viewTx:'View on block explorer',walletSelect:'Wallet'}
};
const $=s=>document.querySelector(s);
export function createCryptoUI({request,getCheckout,applyStatus,getLocale}){
 let stream=null,streamId='',renderedId='',busy=false;
 const evmProviders=[];
 addEventListener('eip6963:announceProvider',e=>{if(e.detail?.provider && !evmProviders.some(p=>p.info.uuid===e.detail.info.uuid))evmProviders.push(e.detail);});
 dispatchEvent(new Event('eip6963:requestProvider'));
 const t=(key,args={})=>{let text=copy[getLocale()]?.[key]||copy.en[key]||key;for(const [k,v]of Object.entries(args))text=text.replaceAll(`{${k}}`,String(v));return text;};
 function translate(){document.querySelectorAll('[data-crypto]').forEach(e=>e.textContent=t(e.dataset.crypto));}
 function stop(){stream?.close();stream=null;streamId='';}
 function subscribe(checkout){
  if(streamId===checkout.id)return;stop();streamId=checkout.id;
  stream=new EventSource(`/api/donations/${encodeURIComponent(checkout.id)}/events?token=${encodeURIComponent(checkout.status_token)}`);
  const id=checkout.id;
  stream.addEventListener('receipt',event=>{if(getCheckout()?.id!==id)return;try{const receipt=JSON.parse(event.data);if(receipt.id===id)applyStatus(receipt);}catch{}});
  stream.onerror=()=>{if(getCheckout()?.id===id && $('#crypto-live'))$('#crypto-live').textContent=t('liveError');};
 }
 function renderChoice(site,enabled){
  translate();$('#crypto-choice').hidden=!enabled;if(!enabled)return;
  const asset=$('#crypto-asset').value,network=$('#crypto-network').value,options=site.crypto_options||[];
  const assets=[...new Set(options.map(o=>o.asset))];$('#crypto-asset').replaceChildren(...assets.map(a=>new Option(a,a,false,a===asset)));
  renderNetworks(site,network);$('#crypto-price-note').textContent=t('price');
 }
 function renderNetworks(site,selected=$('#crypto-network').value){const options=(site.crypto_options||[]).filter(o=>o.asset===$('#crypto-asset').value);$('#crypto-network').replaceChildren(...options.map(o=>new Option(o.label && o.label!==o.asset?`${o.name} · ${o.label}`:o.name,o.network,false,o.network===selected)));}
 async function submitHash(hash,c=getCheckout()){
  if(!c?.crypto)return;
  const result=await request(`/api/donations/${encodeURIComponent(c.id)}/transactions`,{method:'POST',body:JSON.stringify({status_token:c.status_token,network:c.crypto.network,tx_id:hash})});
  if(getCheckout()?.id===c.id)applyStatus(result);
 }
 function savedHash(id){try{return sessionStorage.getItem(`donate-chain-tx-${id}`)||'';}catch{return '';}}
 function saveHash(id,hash){try{sessionStorage.setItem(`donate-chain-tx-${id}`,hash);}catch{}}
 function feedback(text){const e=$('#crypto-feedback');if(e){e.textContent=text;e.hidden=!text;}}
 function transactionFeedback(text,focus=false){const field=$('#crypto-tx'),error=$('#crypto-tx-error');if(!field||!error)return;error.textContent=text;error.hidden=!text;if(text)field.setAttribute('aria-invalid','true');else field.removeAttribute('aria-invalid');if(focus){field.focus();field.scrollIntoView({block:'center',behavior:'auto'});}}
 function normalizedHash(family,hash){return family==='solana'?hash:String(hash).toLowerCase();}
 function paymentWindowClosed(c){return !c.crypto.accept_late && Date.parse(c.expires_at)<=Date.now();}
 async function pay(){
  if(busy)return;const c=getCheckout();if(!c?.crypto)return;if(paymentWindowClosed(c)){render(c);feedback(t('payment_expired'));return;}const q=c.crypto;busy='wallet';render(c);feedback('');
  try{
   let hash;
   const existing=normalizedHash(q.family,savedHash(c.id));if(existing && !(q.transactions||[]).some(tx=>normalizedHash(q.family,tx.tx_id)===existing)){hash=existing;}
   else if(q.family==='evm'){
    const provider=evmProviders.find(p=>p.info.uuid===$('#crypto-wallet-select')?.value)?.provider || window.ethereum;
    if(!provider)throw new Error('wallet_unavailable');
    const [from]=await provider.request({method:'eth_requestAccounts'});if(!/^0x[0-9a-f]{40}$/i.test(from||''))throw new Error('wallet_unavailable');
    const chainId=`0x${BigInt(q.chain_id).toString(16)}`;
    if((await provider.request({method:'eth_chainId'})).toLowerCase()!==chainId){try{await provider.request({method:'wallet_switchEthereumChain',params:[{chainId}]});}catch(error){if(error.code===4001)throw error;if(error.code===4902 && q.wallet_rpc_url){await provider.request({method:'wallet_addEthereumChain',params:[{chainId,chainName:q.network_name,nativeCurrency:{name:q.native_symbol,symbol:q.native_symbol,decimals:18},rpcUrls:[q.wallet_rpc_url]}]});await provider.request({method:'wallet_switchEthereumChain',params:[{chainId}]});}else throw new Error('wrong_network');}}
    if((await provider.request({method:'eth_chainId'})).toLowerCase()!==chainId)throw new Error('wrong_network');
    const balance=await provider.request({method:'eth_call',params:[{to:q.token_contract,data:`0x70a08231${from.slice(2).padStart(64,'0')}`},'latest']});
    if(BigInt(balance)<BigInt(q.remaining_units))throw new Error('insufficient_balance');
    const data=`0xa9059cbb${q.recipient.slice(2).padStart(64,'0')}${BigInt(q.remaining_units).toString(16).padStart(64,'0')}`;
    hash=await provider.request({method:'eth_sendTransaction',params:[{from,to:q.token_contract,value:'0x0',data}]});
   }else if(q.family==='tron'){
    if(window.tronLink?.request)await window.tronLink.request({method:'tron_requestAccounts'});
    const tron=window.tronWeb;if(!tron?.ready)throw new Error('wallet_unavailable');
    const contract=await tron.contract().at(q.token_contract);
    const balance=await contract.balanceOf(tron.defaultAddress.base58).call();if(BigInt(balance.toString())<BigInt(q.remaining_units))throw new Error('insufficient_balance');
    hash=await contract.transfer(q.recipient,q.remaining_units).send();
   }else{
    const {paySolana}=await import('/wallet-solana.js');
    hash=await paySolana(q,$('#crypto-wallet-select')?.value,account=>request(`/api/donations/${encodeURIComponent(c.id)}/wallet`,{method:'POST',body:JSON.stringify({status_token:c.status_token,account})}));
   }
   hash=normalizedHash(q.family,hash);saveHash(c.id,hash);
   if(getCheckout()?.id===c.id){$('#crypto-tx').value=hash;$('#crypto-manual').open=true;feedback(t('hashSaved'));}
   await submitHash(hash,c);
  }catch(error){if(getCheckout()?.id===c.id){feedback(error.code===4001 || /reject|cancel/i.test(error.message)?t('wallet_rejected'):copy.en[error.message]?t(error.message):error.message && !error.code && /节点/.test(error.message)?t('rpc_unavailable'):t('walletError'));$('#crypto-manual').open=true;}}
  finally{busy=false;if(getCheckout())render(getCheckout());}
 }
 function render(c){
  translate();const q=c?.crypto;$('#crypto-panel').hidden=!q;$('#thanks-crypto-summary').hidden=!q || c.status!=='confirmed';if(!q){stop();return;}
  if(renderedId!==c.id){renderedId=c.id;$('#crypto-panel').innerHTML=`<p id="crypto-network-summary" class="crypto-note"></p><dl class="crypto-amounts"><div><dt data-crypto="expected"></dt><dd id="crypto-expected"></dd></div><div><dt data-crypto="received"></dt><dd id="crypto-received"></dd></div><div id="crypto-observed-row" hidden><dt data-crypto="observed"></dt><dd id="crypto-observed"></dd></div></dl><p id="crypto-result" class="crypto-result" role="status"></p><p id="crypto-reason" class="crypto-note"></p><p id="crypto-tolerance" class="crypto-note"></p><div id="crypto-pay-actions"><label id="crypto-wallet-label" hidden><span data-crypto="walletSelect"></span><select id="crypto-wallet-select"></select></label><button id="crypto-wallet" class="donate-button" type="button"></button><a id="crypto-open-wallet" class="text-link" data-crypto="openWallet"></a></div><p id="crypto-feedback" class="field-error" role="alert" hidden></p><p id="crypto-live" class="crypto-note" role="status"></p><details id="crypto-manual"><summary data-crypto="manual"></summary><p id="crypto-transfer-note" class="crypto-note"></p><label for="crypto-recipient" data-crypto="recipient"></label><input id="crypto-recipient" readonly spellcheck="false"><button id="crypto-copy" class="text-link" type="button" data-crypto="copy"></button><label for="crypto-qr-mode" class="sr-only" data-crypto="manual"></label><select id="crypto-qr-mode"><option value="payment" data-crypto="paymentQR"></option><option value="address" data-crypto="addressQR"></option></select><div class="crypto-qr-frame"><img id="crypto-qr" src="/favicon.svg" width="256" height="256"></div><p class="crypto-note" data-crypto="qrHint"></p><p class="crypto-note" data-crypto="fee"></p></details><form id="crypto-tx-form"><label for="crypto-tx" data-crypto="tx"></label><input id="crypto-tx" maxlength="100" autocomplete="off" spellcheck="false" aria-describedby="crypto-tx-error" required><p id="crypto-tx-error" class="field-error" role="alert" hidden></p><button type="submit" class="crypto-submit" data-crypto="submit"></button></form><div id="crypto-transactions" class="crypto-transactions"></div>`;
   $('#crypto-wallet').addEventListener('click',pay);$('#crypto-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(getCheckout().crypto.recipient);feedback(t('copied'));}catch{feedback(t('copyFailed'));$('#crypto-recipient').select();}});
   $('#crypto-qr-mode').addEventListener('change',()=>render(getCheckout()));
   $('#crypto-tx').value=savedHash(c.id);
   $('#crypto-tx').addEventListener('input',()=>transactionFeedback(''));
   $('#crypto-tx-form').addEventListener('submit',async event=>{event.preventDefault();if(busy)return;const checkout=getCheckout();busy='transaction';render(checkout);transactionFeedback('');try{await submitHash($('#crypto-tx').value.trim(),checkout);}catch(error){if(getCheckout()?.id===checkout?.id)transactionFeedback((error.reason?t(error.reason):error.message)+(error.reason==='invalid_tx_id'?` ${t('txRecovery')}`:''),true);}finally{busy=false;if(getCheckout())render(getCheckout());}});
   if(q.family==='evm' && evmProviders.length>1){$('#crypto-wallet-select').replaceChildren(...evmProviders.map(p=>new Option(p.info.name,p.info.uuid)));$('#crypto-wallet-label').hidden=false;}
   if(q.family==='solana'){import('/wallet-solana.js').then(({solanaWallets})=>{if(getCheckout()?.id!==c.id)return;const wallets=solanaWallets();if(wallets.length>1){$('#crypto-wallet-select').replaceChildren(...wallets.map(w=>new Option(w.name,w.name)));$('#crypto-wallet-label').hidden=false;}}).catch(()=>{});}
  }
  translate();$('#crypto-tx').placeholder=t('txPlaceholder');
  const terminal=['paid','overpaid'].includes(q.state),waiting=['submitted','confirming'].includes(q.state);
  $('#crypto-network-summary').textContent=`${q.network_name} · ${q.token_label||q.asset}`;
  $('#crypto-expected').textContent=`${q.expected} ${q.asset}`;$('#crypto-received').textContent=`${q.received} ${q.asset}`;
  $('#crypto-observed-row').hidden=q.observed===q.received;$('#crypto-observed').textContent=`${q.observed} ${q.asset}`;
  $('#crypto-result').textContent=t(q.state==='overpaid'?'overpaidTitle':q.state);
  $('#crypto-reason').textContent=q.reason?t(q.reason):'';$('#crypto-reason').hidden=!q.reason;
  $('#crypto-tolerance').textContent=t('tolerance',{min:q.minimum,asset:q.asset,pct:q.tolerance_bps/100});
  $('#crypto-pay-actions').hidden=terminal || waiting || paymentWindowClosed(c) || q.reason==='confirmation_timeout';$('#crypto-wallet').disabled=busy;
  $('#crypto-wallet').textContent=busy==='wallet'?t('walletBusy'):q.state==='partial'?`${t('wallet')} · ${q.remaining} ${q.asset}`:t('wallet');
  $('#crypto-transfer-note').textContent=t('transfer',{network:q.network_name,asset:q.token_label||q.asset});$('#crypto-recipient').value=q.recipient;
  $('#crypto-open-wallet').hidden=q.family==='tron';$('#crypto-open-wallet').href=q.payment_uri;
  $('#crypto-manual').hidden=terminal;$('#crypto-tx-form').hidden=terminal || q.reason==='confirmation_timeout';$('#crypto-tx-form button').disabled=busy;$('#crypto-tx-form button').textContent=t(busy==='transaction'?'submitting':'submit');
  $('#crypto-live').textContent='';const addressQR=$('#crypto-qr-mode').value==='address' || q.family==='tron';$('#crypto-qr').src=`/api/donations/${encodeURIComponent(c.id)}/qr?token=${encodeURIComponent(c.status_token)}&v=${q.revision}${addressQR?'&address=1':''}`;$('#crypto-qr').alt=t(addressQR?'addressQR':'paymentQR');
  $('#crypto-transactions').replaceChildren(...(q.transactions||[]).map(tx=>{const row=document.createElement('div'),link=document.createElement('a'),text=document.createElement('p');link.textContent=tx.tx_id;link.href=q.explorer+encodeURIComponent(tx.tx_id);link.target='_blank';link.rel='noopener noreferrer';link.title=t('viewTx');text.textContent=`${t(tx.result.state==='valid'?'paid':tx.result.state)}${tx.result.reason?` · ${t(tx.result.reason)}`:''}`;row.append(link,text);return row;}));
  $('#thanks-crypto-summary').textContent=t('confirmedAmount',{expected:q.expected,received:q.received,asset:q.asset})+(q.overpaid!=='0'?` · ${t('overpaid')} ${q.overpaid}`:'');
  $('#checkout-amount').hidden=true;$('#checkout-title').textContent=t(q.state==='overpaid'?'overpaidTitle':q.state);$('#checkout-copy').hidden=true;$('#checkout-instructions').hidden=true;$('#status-detail').textContent='';$('#cancel-payment').hidden=true;$('#status-refresh-label').textContent=t('recheck');
  if(terminal){stop();}else{subscribe(c);}
 }
 async function recheck(){const c=getCheckout();if(!c?.crypto)return;const data=await request(`/api/donations/${encodeURIComponent(c.id)}/recheck`,{method:'POST',body:JSON.stringify({status_token:c.status_token})});if(getCheckout()?.id===c.id)applyStatus(data);}
 async function source(){try{const data=await request('/api/source');if(Number.isSafeInteger(data.stars) && data.stars>=0){$('#source-stars').hidden=false;$('#star-count').textContent=new Intl.NumberFormat(getLocale()).format(data.stars);$('#source-link').title=`GitHub · ${data.fetched_at}${data.stale?' · cached':''}`;}}catch{}}
 addEventListener('pagehide',stop);
 return {render,renderChoice,renderNetworks,recheck,stop,source,t,translate};
}
