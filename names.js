// ===== ลิสต์รวมชื่อ 38 คน =====
// รูปแบบ: ["ชื่อที่แสดงในผลโหวต", "คำที่นับเป็นคนนี้ คั่นด้วยเครื่องหมาย ,"]
// ไม่ต้องใส่คำนำหน้า พี่ น้อง คุณ P' เจ๊ ไอ่ อิ ฯลฯ ระบบตัดให้เอง ตัวพิมพ์เล็กหรือใหญ่เหมือนกัน
// อยากรวมคำเพิ่ม ให้พิมพ์ต่อท้ายในเครื่องหมาย " ของคนนั้น
window.GAME_NAMES = [
  ["พี่เบน", "เบน, Ben, Ben Chaipakorn, Chaipakorn, ชันปกรณ์, ชัยปกรณ์"],
  ["พี่ทราย", "ทราย, P'Sine"],
  ["พี่ตาล", "ตาล, Tarn"],
  ["พี่นิว", "นิว, New"],
  ["พี่นุ่น", "นุ่น, Noon"],
  ["จูเนียร์", "จูเนียร์, จู, Junior"],
  ["ไบรอัน", "ไบรอัน, ไบรอั้น, อั้น, Brian"],
  ["เจมส์", "เจมส์, เจม, เจมส์จิ, James, Jame"],
  ["พลัส", "พลัส, Plus"],
  ["เจน", "เจน, Jane"],
  ["กิ๊ฟ", "กิ๊ฟ, กิฟ, กิ้ฟ, กิ๊ฟท์, Gift, Napat, Napat Chaiyakit, ณภัทร"],
  ["กอล์ฟ", "กอล์ฟ, กอฟ, กลอฟ์, Golf"],
  ["เก็ท", "เก็ท, เก็ต, Get"],
  ["แอน", "แอน, An"],
  ["มิลลี่", "มิลลี่, มล, ลี่, Millie, ปลาดอล(มิล)ลี่"],
  ["จูน", "จูน, จนป, June, Juniperr, Juniper"],
  ["อู๋", "อู๋, Au, Mathis Au, Mathis, ศุภกิจ"],
  ["ชีน", "ชีน, ชีล"],
  ["หยก", "หยก, หยกยี่, Yok"],
  ["เล็ก", "เล็ก, Lek"],
  ["โบว์", "โบว์, Bow"],
  ["เอ็ม", "เอ็ม" "พี่เอ็ม" "P'M" 'Mmysteak"],
  ["พี่ดา", "ดา, ดาล่ะสิ, ดาไม่ชอบแต่งหน้า, Da"],
  ["นนท์", "นนท์, นน, Nont, นนทพัทธ์"],
  ["แนน", "แนน, Nan"],
  ["ซุย", "ซุย, Sui, Sui Sedtaporn, Sedtaporn"],
  ["เบญ", "เบญ, เบญจพล, บจพ, Benjapol"],
  ["นุ", "นุ, Nu"],
  ["ไอซ์", "ไอซ์, Ice, ธัญญาเกศ, Tanyakate, ธญก"],
  ["แมว", "แมว"],
  ["เก่ง", "เก่ง, Geng, คนเก่ง หมัดเทวดา"],
  ["คิว", "คิว, Kew, Q"],
  ["ภู", "ภู, Pool"],
  ["ไอเดียร์", "ไอเดียร์, ไอเดีย, เดียร์, เดีย, Idea, Dear"],
  ["พล", "พล, พลขนแอนจ้า, Pol"],
  ["กาน", "กาน, กานต์, Kan, Karn"],
  ["นก", "นก, นก HR, Nok HR, Nok, Kornchanok, Kornchanok Tuanglaktham, กรชนก, นกแอบชอบทิมพิธาหรือเปล่า"],
  ["ผึ้ง", "ผึ้ง"]
];

// ----- ตั้งแต่บรรทัดนี้ลงไปไม่ต้องแก้ -----
{
  const clean=s=>String(s||'').toLowerCase().replace(/เเ/g,'แ').replace(/[’‘`]/g,"'").replace(/\s+/g,' ').trim();
  const flat=s=>s.replace(/\s+/g,'');
  const TITLE=/^(หรือจะเป็น|หรือ|นางสาว|นาย|นาง|คุณ|พี่|พรี่|น้อง|เจ๊|ไอ่|ไอ้|อิ|อี|จารย์|อาจารย์|ทนาย|แม่หมอ|เทพ|บ่าว|khun\b|mr\.?(?![a-z])|k\.|p['.]|p(?= )|p(?=[\u0e00-\u0e7f]))\s*/;
  const alias=[],exact=new Map();
  window.GAME_NAMES.forEach(([label,list],id)=>{
    for(const w of list.split(',')){const a=flat(clean(w));if(a){alias.push({a,id,label});exact.set(a,{id,label})}}
  });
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
  const strip=s=>{let t=s,p;do{p=t;t=t.replace(TITLE,'')}while(t!==p&&t);return t};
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
