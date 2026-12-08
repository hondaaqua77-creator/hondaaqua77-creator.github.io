
(function(){
var toggle = document.getElementById('navToggle');
var nav = document.getElementById('mainNav');
toggle.addEventListener('click', function(){
var open = nav.classList.toggle('open');
toggle.setAttribute('aria-expanded', open? 'true': 'false');
var lb=toggle.querySelector('.label'); if (lb) lb.textContent = open ? 'Close' : 'Menu';
});
nav.addEventListener('click', function(e){
if (e.target.tagName === 'A') {
nav.classList.remove('open');
toggle.setAttribute('aria-expanded', 'false');
var lb2=toggle.querySelector('.label'); if (lb2) lb2.textContent='Menu';
}
});

var y=document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

var form = document.getElementById('consultForm');
if (!form) return;
var status = document.getElementById('sendStatus');
form.addEventListener('submit', function(e){
e.preventDefault();
var type = document.getElementById('fType').value;
var subject = '【AQUA HOMES お問い合わせ】' + type;
var lines = [
'ご相談の種類：' + type,
'お名前：' + document.getElementById('fName').value,
'ご連絡先：' + document.getElementById('fContact').value,
'',
'ご希望・ご相談内容：',
document.getElementById('fBody').value
];
var href = 'mailto:akihabara@aqua-homes.jp'
+ '?subject=' + encodeURIComponent(subject)
+ '&body=' + encodeURIComponent(lines.join('\n'));
if (window.gtag) gtag('event', 'generate_lead', { form_type: type, method: 'mail_form' });
status.textContent = 'メールアプリを開きます。内容をご確認のうえ、そのまま送信してください。開かない場合は akihabara@aqua-homes.jp へ直接メール、またはお電話（03-5821-7277）でご相談ください。';
window.location.href = href;
});
})();
