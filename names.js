// ===== ลิสต์รวมชื่อ 38 คน =====
// 1 บรรทัดต่อ 1 คน: ชื่อหลัก / ชื่ออื่น / ชื่ออื่น / ...
// ชื่อแรกคือชื่อหลักที่แสดงในผลโหวต ที่เหลือคือคำที่นับเป็นคนนี้
// อยากรวมคำเพิ่ม พิมพ์ / แล้วตามด้วยคำใหม่ท้ายบรรทัดของคนนั้น ไม่ต้องใส่เครื่องหมายคำพูดหรือลูกน้ำ
// คำนำหน้า พี่ น้อง คุณ P' เจ๊ ไอ่ อิ ระบบเข้าใจเอง ตัวพิมพ์เล็กหรือใหญ่เหมือนกัน
// ห้ามลบเครื่องหมาย ` ที่บรรทัดเปิดและบรรทัดปิดของลิสต์
window.GAME_NAMES_TEXT = `
พี่เบน / พี่เบน ชันปกรณ์ / P'Ben / P'Ben Chaipakorn / คุณชัยปกรณ์ จ.คุโนปกรณ์ / ชัยปกรณ์ / ชันปกรณ์ / Chaipakorn
พี่ทราย / พี่ทรายแน่ๆ / P'Sine
พี่ตาล / P'Tarn
พี่นิว / P'New
พี่นุ่น / P'Noon
จูเนียร์ / พี่จู / P'Junior
ไบรอัน / ไบรอั้น / พี่ไบรอั้น / Brian / พี่อั้น
เจมส์ / ทนายเจมส์ / P'James / เจม / เจมส์จิ / พี่เจมส์ / P'Jame
พลัส / น้องพลัส / ไอ่พลัส / Plus
เจน / พี่เจน / Jane
กิ๊ฟ / พี่กิ๊ฟ / พี่กิฟ / เจ๊กิ๊ฟ / พี่กิ้ฟ / P'Gift / Gift / Napat Chaiyakit / Napat / คุณณภัทร
กอล์ฟ / Golf / พี่กอล์ฟ / จารย์กอล์ฟ / กอฟ / กลอฟ์
เก็ท / Get / น้องเก็ท / เก็ต / อิเก็ท
แอน / An / พี่แอน / P'An
มิลลี่ / Millie / มล / น้องมิลลี่ / ลี่ / ปลาดอล(มิล)ลี่
จูน / June / จนป / น้องจูน / Juniperr / Juniper
อู๋ / Au / P'Au / พี่อู๋ / Mathis Au / Mathis / คุณศุภกิจ
ชีน / ชีล / พี่ชีน / พี่ชีล
หยก / หยกยี่ / พี่หยก / P'Yok / พี่หยกยี่
เล็ก / พี่เล็ก
โบว์ / พี่โบว์ / พี่โบว์คนน่ารัก / P'Bow / เจ๊โบว์
เอ็ม / พี่เอ็ม / P'M / Mmysteak
พี่ดา / พี่ดาล่ะสิ / พี่ดาไม่ชอบแต่งหน้า
นนท์ / นน / Nont / นนทพัทธ์
แนน / Nan / น้องแนน
ซุย / พี่ซุย / Sui / P'Sui Sedtaporn / Sedtaporn
เบญ / เบญจพล / Benjapol / บจพ / พี่เบญจพล / พี่เบญ
นุ / น้องนุ / Nu
ไอซ์ / Ice / พี่ไอซ์ / P'Ice / คุณธัญญาเกศ / Tanyakate / ธญก
แมว / พี่แมว
เก่ง / พี่เก่ง / P'Geng / คุณคนเก่ง หมัดเทวดา
คิว / Kew / พี่คิว / P'Kew / Q
ภู / น้องภู / บ่าวภู / Pool
ไอเดียร์ / พี่เดีย / พี่เดียร์ / ไอเดีย / Idea / P'Dear
พล / พี่พล / P'Pol / พี่พลขนแอนจ้า
กาน / กานต์ / พี่กาน / P'Kan / Karn
นก / P'Nok / Kornchanok / พี่นก / Kornchanok Tuanglaktham / นก HR / Nok HR / กรชนก / พี่นกแอบชอบทิมพิธาหรือเปล่า
ผึ้ง / พี่ผึ้ง
`;

// ----- ตั้งแต่บรรทัดนี้ลงไปไม่ต้องแก้ -----
{
  const clean=s=>String(s||'').toLowerCase().replace(/เเ/g,'แ').replace(/[’‘`]/g,"'").replace(/["“”]/g,'').replace(/\s+/g,' ').trim();
  const flat=s=>s.replace(/\s+/g,'');
  const TITLE=/^(หรือจะเป็น|หรือ|นางสาว|นาย|นาง|คุณ|พี่|พรี่|น้อง|เจ๊|ไอ่|ไอ้|อิ|อี|จารย์|อาจารย์|ทนาย|แม่หมอ|เทพ|บ่าว|khun\b|mr\.?(?![a-z])|k\.|p['.]|p(?= )|p(?=[\u0e00-\u0e7f]))\s*/;
  const alias=[],exact=new Map();
  const strip=s=>{let t=s,p;do{p=t;t=t.replace(TITLE,'')}while(t!==p&&t);return t};
  window.GAME_NAMES=[];
  for(const line of window.GAME_NAMES_TEXT.split('\n')){
    const words=line.split('/').map(w=>w.trim()).filter(Boolean);
    if(!words.length)continue;
    const label=words[0],id=window.GAME_NAMES.push([label])-1;
    for(const w of words)for(const a of new Set([flat(clean(w)),flat(strip(clean(w)))])){
      if(a&&!exact.has(a)){alias.push({a,id,label});exact.set(a,{id,label})}
    }
  }
  alias.sort((x,y)=>y.a.length-x.a.length);
  const THAI=/[\u0e00-\u0e7f]/,MARK=/^[\u0e30-\u0e3a\u0e45-\u0e4e]/;
  // ขึ้นต้นด้วยชื่อใครในลิสต์: ชื่อสั้นหรือภาษาอังกฤษต้องจบคำพอดี กันไปชนกับคำอื่น เช่น พล กับ พลอย
  const starts=s=>{
    const f=flat(s);
    for(const x of alias){
      if(!f.startsWith(x.a))continue;
      const rest=f.slice(x.a.length);
      if(!rest)return{...x,rest};
      if(!THAI.test(x.a)||x.a.length<3){
        let i=0,n=0;while(n<x.a.length){if(s[i]!==' ')n++;i++}
        if(/[a-z0-9\u0e00-\u0e7f]/.test(s[i]||''))continue;
      }else if(MARK.test(rest))continue;
      return{...x,rest};
    }
    return null;
  };
  // คืนชื่อกลางของคำทาย หรือ null ถ้าไม่ตรงกับใคร หรือพิมพ์มาหลายคนในคำทายเดียว
  window.gameName=text=>{
    const s=clean(text);
    if(!s)return null;
    const whole=exact.get(flat(s));if(whole)return whole.label;
    let t=s;
    for(;;){
      const m=starts(t);
      if(m){
        const other=starts(strip(m.rest.replace(/^[&+,/]+|^(และ|กับ|หรือ)/,'')));
        return other&&other.id!==m.id?null:m.label;
      }
      const n=t.replace(TITLE,'');
      if(n===t||!n)return null;
      t=n;
    }
  };
}
