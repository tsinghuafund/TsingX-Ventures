/* 窄屏导航：读取当前页 .menu 生成可展开面板，链接文字与 href 完全照原样 */
(function(){
  var nav=document.querySelector('.nav'); if(!nav) return;
  var menu=nav.querySelector('.menu'); if(!menu) return;
  var btn=document.createElement('button');
  btn.className='nav-toggle'; btn.type='button'; btn.setAttribute('aria-label','展开菜单'); btn.textContent='菜单';
  var panel=document.createElement('nav'); panel.className='mobile-menu';
  Array.prototype.forEach.call(menu.children,function(li){
    var head=li.querySelector('a'); if(!head) return;
    var g=document.createElement('div'); g.className='mm-group';
    var name=head.textContent.replace(/\s*▼\s*/g,'').trim();
    var sub=li.querySelector('.dropdown');
    if(sub){
      var t=document.createElement('div'); t.className='mm-title';
      t.textContent=name; g.appendChild(t);
      Array.prototype.forEach.call(sub.querySelectorAll('a'),function(a){
        var x=document.createElement('a'); x.href=a.getAttribute('href'); x.textContent=a.textContent; g.appendChild(x);
      });
    }else{
      /* 无子菜单的顶级项（首页）：只放链接，不重复标题 */
      var x=document.createElement('a'); x.href=head.getAttribute('href'); x.textContent=name; g.appendChild(x);
    }
    panel.appendChild(g);
  });
  nav.appendChild(btn);
  document.body.insertBefore(panel,nav.nextSibling);
  function close(){panel.classList.remove('open');btn.classList.remove('open');}
  btn.addEventListener('click',function(){panel.classList.toggle('open');btn.classList.toggle('open');});
  panel.addEventListener('click',function(e){if(e.target.tagName==='A') close();});
  window.addEventListener('scroll',close,{passive:true});
})();
