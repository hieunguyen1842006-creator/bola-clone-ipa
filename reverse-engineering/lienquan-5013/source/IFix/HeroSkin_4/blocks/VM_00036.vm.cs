// C#-like VM view; analysis helper calls, not compilable original source.
// Opcode names reconstructed from upstream shuffle seed 990, checked against 63 prior anchors.
// Every source instruction is retained, including unresolved opcodes.
// Exception handlers: [[0, 14, 1, 94, 94, 97]]
void VM_00036(VmState vm) {
  L00000: vm.StackSpace(0x92, 393221);
  L00001: vm.CallExtern(0x7A, 99); // argc=0; method[99] = Assets.LuaAdapter.LuaRoot::get_LuaEnv()
  L00002: vm.Stloc(0x24, 0);
  L00003: vm.Ldloc(0x48, 0);
  L00004: vm.Ldnull(0x75, 0);
  L00005: vm.Ceq(0xA6, 0);
  L00006: vm.Ldc_I4(0x8F, 0);
  L00007: vm.Ceq(0xA6, 0);
  L00008: vm.Stloc(0x24, 4);
  L00009: vm.Ldloc(0x48, 4);
  L00010: vm.Brtrue(0x7F, 3); // branch target PC=13; relative
  L00011: vm.Br(0x5D, 86); // branch target PC=97; relative
  L00012: vm.Nop(0x67, 0);
  L00013: vm.Ldarg(0xA4, 0);
  L00014: vm.Call(0x2D, 65570); // argc=1; VM_00034
  L00015: vm.Stloc(0x24, 1);
  L00016: vm.Ldarg(0xA4, 1);
  L00017: vm.Call(0x2D, 65570); // argc=1; VM_00034
  L00018: vm.Stloc(0x24, 2);
  L00019: vm.Ldc_I4(0x8F, 10);
  L00020: vm.Newarr(0x59, 6); // type[6] = System.String, mscorlib, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089
  L00021: vm.Stloc(0x24, 5);
  L00022: vm.Ldloc(0x48, 5);
  L00023: vm.Ldc_I4(0x8F, 0);
  L00024: vm.Ldstr(0x27, 122); // string[122] = "local function _kr_open_gui() local okG,errG=pcall(function() local CS=_G.CS; if not CS then error('no CS') end; local ue=CS.UnityEngine; local ui=ue and ue.UI; local uic=CS.Assets and CS.Assets.Scripts and CS.Assets.Scripts.UI; local gs=CS.Assets and CS.Assets.Scripts and CS.Assets.Scripts.GameSystem; if not ue or not ui then error('no UI') end; local GO=ue.GameObject; local Obj=ue.Object; local V2=ue.Vector2; local Col=ue.Color; local tRect=typeof(ue.RectTransform); local tImg=typeof(ui.Image); local tTxt=typeof(ui.Text); local tCan=typeof(ue.Canvas); local tFont=typeof(ue.Font); local tBtn=nil; pcall(function() if ui.Button then tBtn=typeof(ui.Button) end end); local tSh=nil; pcall(function() if ui.Shadow then tSh=typeof(ui.Shadow) end end); local tIn=nil; pcall(function() if ui.InputField then tIn=typeof(ui.InputField) end end); local tRay=nil; pcall(function() if ui.GraphicRaycaster then tRay=typeof(ui.GraphicRaycaster) end end); if tRay==nil then pcall(function() tRay=CS.System.Type.GetType('UnityEngine.UI.GraphicRaycaster, UnityEngine.UI') end) end; if tRay==nil then pcall(function() local cs=Obj.FindObjectsOfType(tCan); if cs then for i=0,cs.Length-1 do local comps=cs[i].gameObject:GetComponents(typeof(ue.Component)); for j=0,comps.Length-1 do local tp=comps[j]:GetType(); if tp and tp.Name=='GraphicRaycaster' then tRay=tp; break end end; if tRay then break end end end end) end; local tEv=nil; pcall(function() if uic and uic.OLDSYS_CUIEventScript then tEv=typeof(uic.OLDSYS_CUIEventScript) end end); local old=GO.Find('키인증인터페이스루트'); if old~=nil then pcall(function() Obj.Destroy(old) end) end; local font=nil; pcall(function() local fs=ue.Resources.FindObjectsOfTypeAll(tFont); if fs and fs.Length>0 then font=fs[0]; end end); if font==nil then pcall(function() font=ue.Resources.GetBuiltinResource(tFont,'Arial.ttf') end) end; local umInst=nil; pcall(function() local n=rawget(_G,'N'); if n and n.OLDSYS_CUIManager then umInst=n.OLDSYS_CUIManager.instance or (n.OLDSYS_CUIManager.GetInstance and n.OLDSYS_CUIManager.GetInstance()); end end); if umInst==nil then pcall(function() local um=uic and uic.OLDSYS_CUIManager; if um then umInst=um.instance or (um.GetInstance and um.GetInstance()); end end); end; local root=GO('키인증인터페이스루트'); pcall(function() Obj.DontDestroyOnLoad(root) end); local cv=root:AddComponent(tCan); pcall(function() cv.renderMode=ue.RenderMode.ScreenSpaceOverlay; cv.sortingOrder=32760; end); if tRay then pcall(function() root:AddComponent(tRay) end) end; local rootRt=root:GetComponent(tRect) or root.transform; local function mkR(p,nm,x1,y1,x2,y2) local g=GO(nm); local r=g:AddComponent(tRect); r:SetParent(p,false); r.anchorMin=V2(x1,y1); r.anchorMax=V2(x2,y2); r.offsetMin=V2(0,0); r.offsetMax=V2(0,0); return g,r end; local function mkT(p,nm,s,sz,c,al,bd) local g,r=mkR(p,nm,0.03,0.06,0.97,0.94); local t=g:AddComponent(tTxt); t.raycastTarget=false; if font then t.font=font end; t.fontSize=sz; t.resizeTextForBestFit=true; t.resizeTextMinSize=14; t.resizeTextMaxSize=sz; t.color=c; t.alignment=al; t.fontStyle=bd and ue.FontStyle.Bold or ue.FontStyle.Normal; t.text=s or ''; if tSh then pcall(function() local sh=g:AddComponent(tSh); sh.effectColor=Col(0,0,0,0.75); sh.effectDistance=V2(1.5,-1.5); end) end; return t,g,r end; local function deferCall(ms,fn) local okT=false; pcall(function() local n=rawget(_G,'N'); local cs=_G.CS; local tm=(n and n.OLDSYS_CTimerManager and (n.OLDSYS_CTimerManager.instance or (n.OLDSYS_CTimerManager.GetInstance and n.OLDSYS_CTimerManager.GetInstance()))) or (cs and cs.OLDSYS_CTimerManager and (cs.OLDSYS_CTimerManager.instance or (cs.OLDSYS_CTimerManager.GetInstance and cs.OLDSYS_CTimerManager.GetInstance()))); if tm and tm.AddTimer then tm:AddTimer(ms,1,function() pcall(fn) end); okT=true; end end); if not okT then pcall(fn) end end; local function bindB(g,img,fn) local last=0; local w=function() local now=tonumber(ue.Time.unscaledTime) or 0; if now-last<0.35 then return end; last=now; pcall(fn); end; local bound=false; if tBtn then bound=pcall(function() local b=g:AddComponent(tBtn); b.targetGraphic=img; b.onClick:AddListener(w); end); end; if (not bound) and tEv then pcall(function() local ev=g:AddComponent(tEv); ev.m_canClick=true; local ok1=pcall(function() ev.onClick=w end); if not ok1 then pcall(function() ev.onClickLua=w end) end; end); end end; local bg,bgR=mkR(rootRt,'Bg',0,0,1,1); local bgI=bg:AddComponent(tImg); bgI.color=Col(0.015,0.025,0.05,0.78); bgI.raycastTarget=true; local glow,gR=mkR(bgR,'Glow',0.205,0.145,0.795,0.855); glow:AddComponent(tImg).color=Col(0.08,0.68,0.95,0.22); local cBd,cBdR=mkR(gR,'CardBd',0.008,0.010,0.992,0.990); cBd:AddComponent(tImg).color=Col(0.18,0.76,0.98,0.85); local card,cR=mkR(cBdR,'Card',0.003,0.005,0.997,0.995); local cI=card:AddComponent(tImg); cI.color=Col(0.055,0.075,0.125,0.98); cI.raycastTarget=true; local hBar,hBR=mkR(cR,'HdrBar',0,0.83,1,1); hBar:AddComponent(tImg).color=Col(0.08,0.115,0.19,1.0); local hAcc=mkR(hBR,'Acc',0.035,0.22,0.044,0.78); hAcc:AddComponent(tImg).color=Col(0.12,0.84,1.0,1.0); local hLine=mkR(cR,'Line',0,0.826,1,0.83); hLine:AddComponent(tImg).color=Col(0.18,0.76,0.98,0.35); local hdr,hR=mkR(hBR,'Hdr',0.055,0.14,0.71,0.86); mkT(hR,'Title','BẢN QUYỀN & KÍCH HOẠT',52,Col(0.95,0.98,1.0,1),ue.TextAnchor.MiddleLeft,true); local bdg,bdgR=mkR(hBR,'Badge',0.715,0.26,0.855,0.74); local bdgImg=bdg:AddComponent(tImg); bdgImg.color=Col(0.06,0.28,0.42,0.9); local bdgT=mkT(bdgR,'BdgT','VIP ACCESS',24,Col(0.32,0.90,1.0,1),ue.TextAnchor.MiddleCenter,true); local cls,clR=mkR(hBR,'Close',0.885,0.18,0.965,0.82); local clI=cls:AddComponent(tImg); clI.color=Col(0.28,0.12,0.16,0.95); clI.raycastTarget=true; mkT(clR,'X','X',36,Col(1.0,0.58,0.62,1),ue.TextAnchor.MiddleCenter,true); local infoBox,infoR=mkR(cR,'InfoBox',0.04,0.645,0.96,0.805); local infoBg=infoBox:AddComponent(tImg); infoBg.color=Col(0.08,0.12,0.20,0.88); local infoBar=mkR(infoR,'InfoBar',0,0,0.008,1); local infoBarI=infoBar:AddComponent(tImg); infoBarI.color=Col(0.32,0.90,1.0,1); local iL1,iL1R=mkR(infoR,'IL1',0.025,0.50,0.98,0.95); local infoT1=mkT(iL1R,'IT1','',32,Col(0.95,0.99,1,1),ue.TextAnchor.MiddleLeft,true); local iL2,iL2R=mkR(infoR,'IL2',0.025,0.06,0.98,0.50); local infoT2=mkT(iL2R,'IT2','',26,Col(0.76,0.86,0.95,1),ue.TextAnchor.MiddleLeft,false); local sub,sR=mkR(cR,'Sub',0.04,0.56,0.96,0.635); local subT=mkT(sR,'SubT','Nhập hoặc dán mã bản quyền mới để kích hoạt trên thiết bị này:',28,Col(0.74,0.82,0.92,1),ue.TextAnchor.MiddleLeft,false); local inBd,inBdR=mkR(cR,'InBd',0.04,0.40,0.74,0.55); inBd:AddComponent(tImg).color=Col(0.20,0.68,0.92,0.85); local inBg,inR=mkR(inBdR,'InBox',0.005,0.03,0.995,0.97); local inI=inBg:AddComponent(tImg); inI.color=Col(0.025,0.04,0.075,1.0); inI.raycastTarget=true; local curKey='"
  L00025: vm.Stelem_Ref(0xAF, 0);
  L00026: vm.Ldloc(0x48, 5);
  L00027: vm.Ldc_I4(0x8F, 1);
  L00028: vm.Ldloc(0x48, 2);
  L00029: vm.Stelem_Ref(0xAF, 0);
  L00030: vm.Ldloc(0x48, 5);
  L00031: vm.Ldc_I4(0x8F, 2);
  L00032: vm.Ldstr(0x27, 123); // string[123] = "'; local busy=false; local phT=mkT(inR,'PH',curKey=='' and 'Nhập mã mới (VD: AOV-XXXX-XXXX-XXXX)' or '',30,Col(0.42,0.50,0.62,0.9),ue.TextAnchor.MiddleLeft,false); phT.supportRichText=false; local txT=mkT(inR,'TX',curKey,36,Col(0.96,0.99,1,1),ue.TextAnchor.MiddleLeft,true); txT.supportRichText=false; local inp=nil; if tIn then pcall(function() inp=inBg:AddComponent(tIn); inp.targetGraphic=inI; inp.textComponent=txT; inp.placeholder=phT; inp.characterLimit=64; inp.text=curKey; end) end; local pBtn,pR=mkR(cR,'Paste',0.76,0.40,0.96,0.55); local pI=pBtn:AddComponent(tImg); pI.color=Col(0.08,0.44,0.78,1.0); pI.raycastTarget=true; local pHi=mkR(pR,'PHi',0,0.90,1,1); pHi:AddComponent(tImg).color=Col(1,1,1,0.16); mkT(pR,'PT','DÁN MÃ',34,Col(1,1,1,1),ue.TextAnchor.MiddleCenter,true); local stBox,stR=mkR(cR,'Status',0.04,0.265,0.96,0.38); local stBg=stBox:AddComponent(tImg); stBg.color="
  L00033: vm.Stelem_Ref(0xAF, 0);
  L00034: vm.Ldloc(0x48, 5);
  L00035: vm.Ldc_I4(0x8F, 3);
  L00036: vm.Ldarg(0xA4, 0);
  L00037: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00038: vm.Brtrue(0x7F, 3); // branch target PC=41; relative
  L00039: vm.Ldstr(0x27, 124); // string[124] = "Col(0.30,0.09,0.12,0.78)"
  L00040: vm.Br(0x5D, 2); // branch target PC=42; relative
  L00041: vm.Ldstr(0x27, 125); // string[125] = "Col(0.08,0.12,0.19,0.75)"
  L00042: vm.Stelem_Ref(0xAF, 0);
  L00043: vm.Ldloc(0x48, 5);
  L00044: vm.Ldc_I4(0x8F, 4);
  L00045: vm.Ldstr(0x27, 126); // string[126] = "; local stT=mkT(stR,'StT','"
  L00046: vm.Stelem_Ref(0xAF, 0);
  L00047: vm.Ldloc(0x48, 5);
  L00048: vm.Ldc_I4(0x8F, 5);
  L00049: vm.Ldloc(0x48, 1);
  L00050: vm.Stelem_Ref(0xAF, 0);
  L00051: vm.Ldloc(0x48, 5);
  L00052: vm.Ldc_I4(0x8F, 6);
  L00053: vm.Ldstr(0x27, 127); // string[127] = "',26,"
  L00054: vm.Stelem_Ref(0xAF, 0);
  L00055: vm.Ldloc(0x48, 5);
  L00056: vm.Ldc_I4(0x8F, 7);
  L00057: vm.Ldarg(0xA4, 0);
  L00058: vm.CallExtern(0x7A, 65545); // argc=1; method[9] = System.String::IsNullOrEmpty(System.String)
  L00059: vm.Brtrue(0x7F, 3); // branch target PC=62; relative
  L00060: vm.Ldstr(0x27, 128); // string[128] = "Col(1.0,0.52,0.55,1)"
  L00061: vm.Br(0x5D, 2); // branch target PC=63; relative
  L00062: vm.Ldstr(0x27, 129); // string[129] = "Col(0.68,0.80,0.92,1)"
  L00063: vm.Stelem_Ref(0xAF, 0);
  L00064: vm.Ldloc(0x48, 5);
  L00065: vm.Ldc_I4(0x8F, 8);
  L00066: vm.Ldstr(0x27, 130); // string[130] = ",ue.TextAnchor.MiddleLeft,false); if stT.text=='' then stT.text='Tự động ghi nhớ thiết bị cho những lần đăng nhập tiếp theo.'; end; local okBtn,oR=mkR(cR,'Act',0.04,0.10,0.56,0.245); local oI=okBtn:AddComponent(tImg); oI.color=Col(0.05,0.66,0.42,1.0); oI.raycastTarget=true; local oHi=mkR(oR,'OHi',0,0.90,1,1); oHi:AddComponent(tImg).color=Col(1,1,1,0.18); local okTxt=mkT(oR,'OT','XÁC NHẬN KÍCH HOẠT',36,Col(1,1,1,1),ue.TextAnchor.MiddleCenter,true); local clrBtn,clrR=mkR(cR,'Clr',0.58,0.10,0.76,0.245); local clrI=clrBtn:AddComponent(tImg); clrI.color=Col(0.17,0.22,0.31,1.0); clrI.raycastTarget=true; mkT(clrR,'CT','XÓA Ô',32,Col(0.86,0.90,0.96,1),ue.TextAnchor.MiddleCenter,true); local outBtn,outR=mkR(cR,'Out',0.78,0.10,0.96,0.245); local outI=outBtn:AddComponent(tImg); outI.color=Col(0.46,0.13,0.18,0.96); outI.raycastTarget=true; mkT(outR,'OutT','ĐĂNG XUẤT',30,Col(1.0,0.78,0.80,1),ue.TextAnchor.MiddleCenter,true); local ft,fR=mkR(cR,'Foot',0.04,0.015,0.96,0.085); mkT(fR,'FT','Mở bảng này bất cứ lúc nào: gõ /key hoặc /status trong Chat, hoặc bấm Bản Quyền trên Menu.',22,Col(0.50,0.60,0.72,0.95),ue.TextAnchor.MiddleCenter,false); local function refreshLicenseCard()   local pp=ue.PlayerPrefs; local devM=''; pcall(function() devM=ue.SystemInfo.deviceModel or '' end);   local mCode=''; local expStr='0'; local plan=''; local fcnt='';   pcall(function() if pp then mCode=pp.GetString('라이선스상태저장소.표시코드','') or ''; expStr=pp.GetString('라이선스상태저장소.만료시각','0') or '0'; plan=pp.GetString('라이선스상태저장소.패키지명','') or ''; fcnt=pp.GetString('라이선스상태저장소.활성기능수','') or ''; end end);   local isAct=(mCode~='');   if isAct then     local exp=tonumber(expStr) or 0; local remTxt='Vĩnh viễn';     if exp>0 then local diff=exp-os.time(); if diff<=0 then remTxt='Đã hết hạn'; else local d=math.floor(diff/86400); local h=math.floor((diff%86400)/3600); local m=math.floor((diff%3600)/60); if d>0 then remTxt='Còn '..d..' ngày '..h..' giờ'; elseif h>0 then remTxt='Còn '..h..' giờ '..m..' phút'; else remTxt='Còn '..math.max(1,m)..' phút'; end end end;     infoBg.color=Col(0.05,0.22,0.16,0.85); infoBarI.color=Col(0.22,0.94,0.58,1);     bdgImg.color=Col(0.06,0.34,0.22,0.95); bdgT.color=Col(0.32,0.98,0.65,1); bdgT.text='ĐANG CHẠY';     infoT1.color=Col(0.42,0.98,0.68,1); infoT1.text='● ĐANG HOẠT ĐỘNG  •  Mã: '..mCode..(plan~='' and ('  •  Gói: '..plan) or '');     infoT2.text='Hạn dùng: '..remTxt..(fcnt~='' and ('  •  '..fcnt) or '')..(devM~='' and ('  •  Máy: '..devM) or '');     subT.text='Muốn đổi sang mã khác? Dán mã mới bên dưới rồi bấm ĐỔI SANG MÃ NÀY:';     okTxt.text='ĐỔI SANG MÃ NÀY';     pcall(function() outBtn:SetActive(true) end);   else     infoBg.color=Col(0.18,0.12,0.08,0.82); infoBarI.color=Col(1.0,0.68,0.24,1);     bdgImg.color=Col(0.32,0.18,0.08,0.95); bdgT.color=Col(1.0,0.78,0.36,1); bdgT.text='CHƯA KÍCH';     infoT1.color=Col(1.0,0.80,0.38,1); infoT1.text='○ CHƯA KÍCH HOẠT BẢN QUYỀN';     infoT2.text='Thiết bị: '..(devM~='' and devM or 'Chưa xác định')..'  •  Nhập hoặc bấm DÁN MÃ bên dưới để kích hoạt.';     subT.text='Nhập hoặc dán mã bản quyền để mở khóa tính năng trên thiết bị này:';     okTxt.text='XÁC NHẬN KÍCH HOẠT';     pcall(function() outBtn:SetActive(false) end);   end end; refreshLicenseCard(); local function setStatus(msg,mode) stT.text=msg; if mode=='err' then stT.color=Col(1.0,0.52,0.55,1); stBg.color=Col(0.30,0.09,0.12,0.82); elseif mode=='ok' then stT.color=Col(0.32,0.96,0.62,1); stBg.color=Col(0.06,0.26,0.18,0.82); elseif mode=='info' then stT.color=Col(0.32,0.90,1.0,1); stBg.color=Col(0.06,0.20,0.30,0.82); elseif mode=='warn' then stT.color=Col(1.0,0.82,0.36,1); stBg.color=Col(0.28,0.21,0.07,0.82); else stT.color=Col(0.68,0.80,0.92,1); stBg.color=Col(0.08,0.12,0.19,0.75); end end; local function setVal(v) curKey=v or ''; txT.text=curKey; phT.text=(curKey=='' and 'Nhập mã mới (VD: AOV-XXXX-XXXX-XXXX)' or ''); if inp then pcall(function() inp.text=curKey end) end end; local function getVal() local v=curKey; if inp then pcall(function() if inp.text and inp.text~='' then v=inp.text end end) end; return v or '' end; local function closeGui() busy=false; rawset(_G,'__kr_key_gui_wait',nil); local target=root; root=nil; if target~=nil then pcall(function() target:SetActive(false) end); deferCall(150,function() pcall(function() Obj.Destroy(target) end) end); end end; bindB(cls,clI,closeGui); bindB(clrBtn,clrI,function() busy=false; setVal(''); setStatus('Đã xóa ô nhập. Hãy sao chép mã mới rồi bấm DÁN MÃ.','idle'); end); bindB(outBtn,outI,function()   if busy then return end;   deferCall(40,function()     local cc=gs and gs.CChatController and (gs.CChatController.instance or (gs.CChatController.GetInstance and gs.CChatController.GetInstance()));     if cc and cc.CChatNetUT_Send_Lobby_Chat then pcall(function() cc:CChatNetUT_Send_Lobby_Chat('/key off') end); end   end); end); bindB(pBtn,pI,function()   local clip=''; pcall(function() local cm=uic and uic.ClipboardManager; if cm and cm.GetTextFromClipboard then clip=cm.GetTextFromClipboard() or ''; end end);   clip=string.gsub(clip,'^%s+',''); clip=string.gsub(clip,'%s+$','');   clip=string.gsub(clip,'^[!/][Kk][Ee][Yy]%s+','');   if clip=='' then setStatus('Chưa có mã trong bộ nhớ tạm. Hãy sao chép mã rồi bấm DÁN MÃ.','warn'); else setVal(clip); setStatus('Đã dán mã — bấm XÁC NHẬN KÍCH HOẠT để hoàn tất.','info'); end end); bindB(okBtn,oI,function()   if busy then return end;   local v=getVal(); v=string.gsub(v,'^%s+',''); v=string.gsub(v,'%s+$','');   v=string.gsub(v,'^[!/][Kk][Ee][Yy]%s+','');   if v=='' then setStatus('Vui lòng nhập hoặc bấm DÁN MÃ trước khi xác nhận.','err'); return end;   busy=true; setStatus('Đang kết nối máy chủ xác thực, vui lòng chờ...','info');   deferCall(60,function()     local cc=gs and gs.CChatController and (gs.CChatController.instance or (gs.CChatController.GetInstance and gs.CChatController.GetInstance()));     if not (cc and cc.CChatNetUT_Send_Lobby_Chat) then busy=false; setStatus('Kết nối Sảnh chưa sẵn sàng, vui lòng thử lại sau 2 giây.','err'); return end;     rawset(_G,'__kr_key_gui_wait',true); rawset(_G,'__kr_key_gui_ok',nil); rawset(_G,'__kr_key_gui_msg',''); rawset(_G,'__kr_key_gui_ttl','');     local okCall=pcall(function() cc:CChatNetUT_Send_Lobby_Chat('/key '..v) end);     rawset(_G,'__kr_key_gui_wait',nil);     local resOk=rawget(_G,'__kr_key_gui_ok'); local resMsg=rawget(_G,'__kr_key_gui_msg') or ''; local resTtl=rawget(_G,'__kr_key_gui_ttl') or 'XÁC THỰC BẢN QUYỀN';     busy=false;     if okCall and resOk==true then       pcall(function() local cm=uic and uic.ClipboardManager; if cm and cm.CopyToClipboard then cm.CopyToClipboard('') end end);       closeGui();       deferCall(200,function() pcall(function() if umInst and umInst.OpenMessageBoxWithTitle then umInst:OpenMessageBoxWithTitle(resMsg,resTtl,false) elseif umInst and umInst.OpenTips then umInst:OpenTips(resMsg,false,5.0) end end) end);     else       setStatus(resMsg~='' and resMsg or 'Xác thực không thành công, vui lòng thử lại.','err');     end   end); end); end); if not okG then pcall(function() local cs=_G.CS; local u=cs and cs.Assets and cs.Assets.Scripts and cs.Assets.Scripts.UI and cs.Assets.Scripts.UI.OLDSYS_CUIManager; local inst=u and (u.instance or (u.GetInstance and u.GetInstance())); if inst and inst.OpenMessageBoxWithTitle then inst:OpenMessageBoxWithTitle('Không thể hiển thị bảng nhập mã ('..tostring(errG)..')\\nBạn có thể gõ /key MÃ_BẢN_QUYỀN trong khung chat để kích hoạt.','XÁC THỰC BẢN QUYỀN',false) end end) end; end; "
  L00067: vm.Stelem_Ref(0xAF, 0);
  L00068: vm.Ldloc(0x48, 5);
  L00069: vm.Ldc_I4(0x8F, 9);
  L00070: vm.Ldarg(0xA4, 2);
  L00071: vm.Ldc_I4(0x8F, 0);
  L00072: vm.Bgt(0x0B, 3); // branch target PC=75; relative
  L00073: vm.Ldstr(0x27, 131); // string[131] = "_kr_open_gui()"
  L00074: vm.Br(0x5D, 6); // branch target PC=80; relative
  L00075: vm.Ldstr(0x27, 132); // string[132] = "local _sched=false; pcall(function() local n=rawget(_G,'N'); local cs=_G.CS; local tm=(n and n.OLDSYS_CTimerManager and (n.OLDSYS_CTimerManager.instance or (n.OLDSYS_CTimerManager.GetInstance and n.OLDSYS_CTimerManager.GetInstance()))) or (cs and cs.OLDSYS_CTimerManager and (cs.OLDSYS_CTimerManager.instance or (cs.OLDSYS_CTimerManager.GetInstance and cs.OLDSYS_CTimerManager.GetInstance()))); if tm and tm.AddTimer then tm:AddTimer("
  L00076: vm.Ldarga(0x08, 2);
  L00077: vm.CallExtern(0x7A, 65579); // argc=1; method[43] = System.Int32::ToString()
  L00078: vm.Ldstr(0x27, 133); // string[133] = ",1,function() _kr_open_gui() end); _sched=true; end end); if not _sched then _kr_open_gui() end"
  L00079: vm.CallExtern(0x7A, 196653); // argc=3; method[45] = System.String::Concat(System.String, System.String, System.String)
  L00080: vm.Stelem_Ref(0xAF, 0);
  L00081: vm.Ldloc(0x48, 5);
  L00082: vm.CallExtern(0x7A, 65582); // argc=1; method[46] = System.String::Concat(System.String[])
  L00083: vm.Stloc(0x24, 3);
  L00084: vm.Ldloc(0x48, 0);
  L00085: vm.CallExtern(0x7A, 12); // argc=0; method[12] = System.Text.Encoding::get_UTF8()
  L00086: vm.Ldloc(0x48, 3);
  L00087: vm.CallExtern(0x7A, 131096); // argc=2; method[24] = System.Text.Encoding::GetBytes(System.String)
  L00088: vm.Ldstr(0x27, 134); // string[134] = "@ui_gui"
  L00089: vm.Ldnull(0x75, 0);
  L00090: vm.CallExtern(0x7A, 262245); // argc=4; method[101] = XLua.LuaEnv::DoString(System.Byte[], System.String, XLua.LuaTable)
  L00091: vm.Pop(0x80, 0);
  L00092: vm.Br(0x5D, 5); // branch target PC=97; relative
  L00093: vm.Nop(0x67, 0);
  L00094: vm.Pop(0x80, 0);
  L00095: vm.Br(0x5D, 2); // branch target PC=97; relative
  L00096: vm.Nop(0x67, 0);
  L00097: vm.Ret(0xAD, 0);
}
