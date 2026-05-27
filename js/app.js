/* ══════════════════════════════════════════════
   SYNERGY OF KWS 3 — app.js
   ══════════════════════════════════════════════ */

/* ─── DATA ─── */

const FEATURED = [
  { title: 'SYNERGY OF KWS 3 — ดวงดาวแห่งความฝัน', sub: 'งานประกาศวิสัยทัศน์สภานักเรียน KWS ปีการศึกษา 2568', image: './image/KWS7.png', cat: 'กิจกรรม', catClass: 'cat-activity', date: '24 พ.ค. 2568', color: '#8b5cf6' },
  { title: 'กีฬาสีประจำปี 2568 — ยิ่งใหญ่อลังการ!', sub: 'ม.ต้น ปะทะ ม.ปลาย การแข่งขันสุดมันส์ที่ทุกคนรอคอย', image: './image/KWS3.png', cat: 'กีฬา', catClass: 'cat-sport', date: '20 พ.ค. 2568', color: '#f87171' },
  { title: 'ค่ายวิชาการ Science Camp 2568', sub: 'ร่วมค้นพบโลกแห่งวิทยาศาสตร์กับอาจารย์ชั้นนำ', image: './image/KWS8.png', cat: 'วิชาการ', catClass: 'cat-academic', date: '15 พ.ค. 2568', color: '#22d3ee' },
  { title: 'งานนิทรรศการศิลปะ KWS Art XIII', sub: 'ชมผลงานสร้างสรรค์จากนักเรียนกว่า 200 ชิ้น', image: './image/KWS9.png', cat: 'ศิลปะ', catClass: 'cat-art', date: '10 พ.ค. 2568', color: '#fbbf24' },
];

const NEWS = [
  { title: 'โปสเตอร์สภา kws the synergy of kws', desc: '', image: './image/WK1.jpg', cat: 'activity', catLabel: 'กิจกรรม', catClass: 'cat-activity', date: '24 พ.ค. 2568', views: '0' },
  { title: 'โปสเตอร์สภา kws the synergy of kws', desc: '', image: './image/WK3.jpg', cat: 'sport', catLabel: 'กีฬา', catClass: 'cat-sport', date: '20 พ.ค. 2568', views: '0' },
  { title: 'โปสเตอร์สภา kws the synergy of kws', desc: '', image: './image/WK2.jpg', cat: 'academic', catLabel: 'วิชาการ', catClass: 'cat-academic', date: '15 พ.ค. 2568', views: '0' },
  { title: 'โปสเตอร์สภา kws the synergy of kws', desc: '', image: './image/WK4.jpg', cat: 'art', catLabel: 'ศิลปะ', catClass: 'cat-art', date: '10 พ.ค. 2568', views: '0' },
  { title: 'โปสเตอร์สภา kws the synergy of kws', desc: '', image: './image/WK5.jpg', cat: 'activity', catLabel: 'กิจกรรม', catClass: 'cat-activity', date: '28 เม.ย. 2568', views: '0' },
  { title: 'โปสเตอร์สภา kws the synergy of kws', desc: '', image: './image/KWS6.png', cat: 'academic', catLabel: 'วิชาการ', catClass: 'cat-academic', date: '20 เม.ย. 2568', views: '0' },
];

const GALLERY_IMGS = [
  { src: 'https://picsum.photos/seed/gal1/400/400', caption: 'SYNERGY OF KWS 3 Launch' },
  { src: 'https://picsum.photos/seed/gal2/400/400', caption: 'กีฬาสี 2568' },
  { src: 'https://picsum.photos/seed/gal3/400/400', caption: 'Science Camp' },
  { src: 'https://picsum.photos/seed/gal4/400/400', caption: 'Art Exhibition XIII' },
  { src: 'https://picsum.photos/seed/gal5/400/400', caption: 'วันสถาปนาโรงเรียน' },
  { src: 'https://picsum.photos/seed/gal6/400/400', caption: 'English Camp' },
  { src: 'https://picsum.photos/seed/gal7/400/400', caption: 'คอนเสิร์ต KWS Band' },
  { src: 'https://picsum.photos/seed/gal8/400/400', caption: 'ประชุมสภา KWS' },
  { src: 'https://picsum.photos/seed/gal9/400/400', caption: 'วันไหว้ครู 2568' },
  { src: 'https://picsum.photos/seed/gal10/400/400', caption: 'กิจกรรมสิ่งแวดล้อม' },
  { src: 'https://picsum.photos/seed/gal11/400/400', caption: 'พิธีมอบรางวัล KWS' },
  { src: 'https://picsum.photos/seed/gal12/400/400', caption: 'Day Trip 2568' },
];

const POLLS = [
  {
    id: 'poll1', emoji: '🍜',
    question: 'อยากให้โรงอาหาร KWS เพิ่มเมนูประเภทใด?',
    options: [
      { id: 'a', text: 'อาหารไทยจานเดียว', votes: 0 },
      { id: 'b', text: 'อาหารญี่ปุ่น / เกาหลี', votes: 0 },
      { id: 'c', text: 'อาหารอีสาน', votes: 0 },
      { id: 'd', text: 'อาหารสุขภาพ / คลีน', votes: 0 },
    ],
  },
  {
    id: 'poll2', emoji: '🌟',
    question: 'กิจกรรม Synergy ใดที่อยากให้จัดเพิ่ม?',
    options: [
      { id: 'a', text: 'Concert KWS Music Night', votes: 0 },
      { id: 'b', text: 'ค่ายดาวเทียม Overnight', votes: 0 },
      { id: 'c', text: 'KWS E-Sports Tournament', votes: 0 },
      { id: 'd', text: 'KWS Night Market', votes: 0 },
    ],
  },
  {
    id: 'poll3', emoji: '📚',
    question: 'ห้องสมุด KWS ควรเปิดถึงกี่โมง?',
    options: [
      { id: 'a', text: '17:00 น. (เหมือนเดิม)', votes: 0 },
      { id: 'b', text: '18:00 น.', votes: 0 },
      { id: 'c', text: '19:00 น.', votes: 0 },
      { id: 'd', text: 'ไม่มีความคิดเห็น', votes: 0 },
    ],
  },
];

const PORTFOLIOS = [
  {
    id: 1, cat: 'science',
    name: 'ชื่อรุ่นพี่ 1', year: 'ม.6 รุ่น 45', major: 'วิทย์-คณิต',
    title: 'Portfolio TCAS สาขาวิศวกรรมศาสตร์',
    school: 'จุฬาลงกรณ์มหาวิทยาลัย',
    desc: 'Portfolio ที่ใช้สมัคร TCAS รอบ Portfolio สาขาวิศวกรรมคอมพิวเตอร์ พร้อมเทคนิคการเขียนและตกแต่ง',
    tags: ['TCAS', 'วิศวกรรม', 'Portfolio'],
    color: '#7c3aed', icon: 'fa-graduation-cap', link: '#',
  },
  {
    id: 2, cat: 'arts',
    name: 'ชื่อรุ่นพี่ 2', year: 'ม.6 รุ่น 45', major: 'ศิลป์-คำนวณ',
    title: 'Portfolio คณะบริหารธุรกิจ',
    school: 'มหาวิทยาลัยธรรมศาสตร์',
    desc: 'แบ่งปัน Portfolio สำหรับสมัครคณะบัญชีและบริหาร พร้อม Activity ที่ควรมี',
    tags: ['บริหาร', 'บัญชี', 'ธรรมศาสตร์'],
    color: '#0e7490', icon: 'fa-briefcase', link: '#',
  },
  {
    id: 3, cat: 'lang',
    name: 'ชื่อรุ่นพี่ 3', year: 'ม.6 รุ่น 44', major: 'ศิลป์-ภาษา',
    title: 'Portfolio คณะอักษรศาสตร์',
    school: 'จุฬาลงกรณ์มหาวิทยาลัย',
    desc: 'Portfolio ภาษาอังกฤษ-ญี่ปุ่น พร้อมเทคนิคการเขียน Personal Statement ที่โดนใจกรรมการ',
    tags: ['ภาษา', 'อักษรศาสตร์', 'ญี่ปุ่น'],
    color: '#9f1239', icon: 'fa-language', link: '#',
  },
  {
    id: 4, cat: 'science',
    name: 'ชื่อรุ่นพี่ 4', year: 'ม.6 รุ่น 44', major: 'วิทย์-คณิต',
    title: 'Portfolio คณะแพทยศาสตร์',
    school: 'มหาวิทยาลัยมหิดล',
    desc: 'Portfolio สำหรับคณะแพทย์ รอบ Portfolio กิจกรรมจิตอาสาและค่ายวิทยาศาสตร์ที่ต้องมี',
    tags: ['แพทย์', 'TCAS', 'วิทย์'],
    color: '#1e40af', icon: 'fa-stethoscope', link: '#',
  },
  {
    id: 5, cat: 'sport',
    name: 'ชื่อรุ่นพี่ 5', year: 'ม.6 รุ่น 45', major: 'วิทย์-คณิต',
    title: 'Portfolio รอบโควตานักกีฬา',
    school: 'มหาวิทยาลัยเกษตรศาสตร์',
    desc: 'Portfolio สมัครด้วยความสามารถพิเศษด้านกีฬา พร้อมเอกสารที่ต้องเตรียม',
    tags: ['กีฬา', 'โควตา', 'เกษตรศาสตร์'],
    color: '#14532d', icon: 'fa-trophy', link: '#',
  },
  {
    id: 6, cat: 'arts',
    name: 'ชื่อรุ่นพี่ 6', year: 'ม.6 รุ่น 43', major: 'ศิลป์-ศิลปะ',
    title: 'Portfolio คณะสถาปัตยกรรมศาสตร์',
    school: 'สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง',
    desc: 'Portfolio ออกแบบสถาปัตย์ เทคนิคการทำ Drawing และ Model ประกอบ Portfolio',
    tags: ['สถาปัตย์', 'ออกแบบ', 'ศิลปะ'],
    color: '#7c2d12', icon: 'fa-drafting-compass', link: '#',
  },
];

const COURSES = [
  {
    id: 1, cat: 'math',
    title: 'คณิตศาสตร์ ม.ปลาย — ฟังก์ชันและแคลคูลัส',
    instructor: 'รุ่นพี่ KWS รุ่น 44', duration: '12 บทเรียน · 6 ชั่วโมง',
    level: 'ม.4–6', tag: 'คณิตศาสตร์', tagColor: '#7c3aed',
    desc: 'ครอบคลุมฟังก์ชัน, อนุพันธ์, อินทิกรัล พร้อมโจทย์ PAT1 และแนวข้อสอบ',
    icon: 'fa-calculator', color: '#7c3aed', link: '#', students: 0,
  },
  {
    id: 2, cat: 'science',
    title: 'ฟิสิกส์ — กลศาสตร์และไฟฟ้า',
    instructor: 'รุ่นพี่ KWS รุ่น 45', duration: '10 บทเรียน · 5 ชั่วโมง',
    level: 'ม.4–6', tag: 'ฟิสิกส์', tagColor: '#0e7490',
    desc: 'สรุปเนื้อหากลศาสตร์นิวตัน คลื่น ไฟฟ้าและแม่เหล็ก พร้อม PAT2',
    icon: 'fa-atom', color: '#0e7490', link: '#', students: 0,
  },
  {
    id: 3, cat: 'english',
    title: 'English for TCAS — Reading & Writing',
    instructor: 'รุ่นพี่ KWS รุ่น 43', duration: '8 บทเรียน · 4 ชั่วโมง',
    level: 'ม.5–6', tag: 'ภาษาอังกฤษ', tagColor: '#1e40af',
    desc: 'เทคนิค Reading Comprehension, Essay Writing และ Grammar สำหรับ GAT/PAT',
    icon: 'fa-globe', color: '#1e40af', link: '#', students: 0,
  },
  {
    id: 4, cat: 'thai',
    title: 'ภาษาไทย — เรียงความและการวิเคราะห์วรรณคดี',
    instructor: 'รุ่นพี่ KWS รุ่น 44', duration: '6 บทเรียน · 3 ชั่วโมง',
    level: 'ม.4–6', tag: 'ภาษาไทย', tagColor: '#9f1239',
    desc: 'เขียนเรียงความให้ได้คะแนน วิเคราะห์วรรณคดีและบทร้อยกรองที่ออกสอบบ่อย',
    icon: 'fa-feather-alt', color: '#9f1239', link: '#', students: 0,
  },
  {
    id: 5, cat: 'science',
    title: 'เคมี — ปฏิกิริยาเคมีและเทอร์โมไดนามิกส์',
    instructor: 'รุ่นพี่ KWS รุ่น 45', duration: '9 บทเรียน · 4.5 ชั่วโมง',
    level: 'ม.5–6', tag: 'เคมี', tagColor: '#14532d',
    desc: 'สรุปสมดุลเคมี กรด-เบส ไฟฟ้าเคมี พร้อมโจทย์คำนวณระดับ PAT2',
    icon: 'fa-flask', color: '#14532d', link: '#', students: 0,
  },
  {
    id: 6, cat: 'social',
    title: 'สังคมศึกษา — ประวัติศาสตร์และหน้าที่พลเมือง',
    instructor: 'รุ่นพี่ KWS รุ่น 43', duration: '7 บทเรียน · 3.5 ชั่วโมง',
    level: 'ม.4–6', tag: 'สังคม', tagColor: '#92400e',
    desc: 'สรุปประวัติศาสตร์ไทยและโลก หน้าที่พลเมือง กฎหมาย ศาสนา เน้นข้อสอบ O-NET',
    icon: 'fa-landmark', color: '#92400e', link: '#', students: 0,
  },
];

const EVENTS = [
  { date: '2026-05-25', title: 'วันไหว้ครู KWS', desc: 'พิธีไหว้ครูประจำปีการศึกษา 2568 เพื่อแสดงความกตัญญูต่อคณาจารย์', location: 'หอประชุมใหญ่ KWS', time: '08:00–10:30 น.', icon: '🙏', cat: 'ceremony', catClass: 'cat-activity', holiday: false },
  { date: '2026-05-28', title: 'ประชุมสภา KWS', desc: 'ประชุมสภานักเรียนประจำเดือน พ.ค. รายงานความคืบหน้าโครงการ Synergy', location: 'ห้องประชุม 301', time: '15:30–17:00 น.', icon: '📋', cat: 'meeting', catClass: 'cat-general', holiday: false },
  { date: '2026-06-05', title: 'KWS Green Day', desc: 'กิจกรรมปลูกต้นไม้และทำความสะอาดบริเวณโรงเรียน เพื่อโลกสีเขียว', location: 'บริเวณโรงเรียน KWS', time: '09:00–12:00 น.', icon: '🌍', cat: 'environment', catClass: 'cat-activity', holiday: false },
  { date: '2026-06-10', title: 'Science Camp KWS', desc: 'ค่ายวิชาการสำหรับนักเรียน ม.4-5 ค้นพบโลกวิทยาศาสตร์แบบ Hands-on', location: 'ค่ายลูกเสือ จ.กาญจนบุรี', time: '3 วัน 2 คืน', icon: '🔬', cat: 'academic', catClass: 'cat-academic', holiday: false },
  { date: '2026-06-15', title: 'กีฬาสีประจำปี KWS', desc: 'มหกรรมกีฬาสีสุดยิ่งใหญ่ในธีม Synergy — ทุกสีคือ KWS', location: 'สนามกีฬา KWS', time: '08:00–17:00 น.', icon: '🏆', cat: 'sport', catClass: 'cat-sport', holiday: false },
  { date: '2026-06-20', title: 'KWS Art Exhibition XIII', desc: 'นิทรรศการผลงานศิลปะจากนักเรียนทุกระดับชั้น ในธีม "ดวงดาวแห่งความฝัน"', location: 'หอศิลป์ KWS', time: '10:00–18:00 น.', icon: '🎨', cat: 'art', catClass: 'cat-art', holiday: false },
  { date: '2026-06-26', title: 'ประชุมสภา KWS มิ.ย.', desc: 'ประชุมสภาประจำเดือนมิถุนายน วางแผนกิจกรรม Synergy ครึ่งปีหลัง', location: 'ห้องประชุม 301', time: '15:30–17:00 น.', icon: '📋', cat: 'meeting', catClass: 'cat-general', holiday: false },
  { date: '2026-07-01', title: 'วันสถาปนา KWS', desc: 'ครบรอบวันก่อตั้งโรงเรียน พิธีรำลึกและการแสดงพิเศษ Synergy Showcase', location: 'หอประชุมใหญ่', time: '08:00–12:00 น.', icon: '🏫', cat: 'ceremony', catClass: 'cat-activity', holiday: true },
  { date: '2026-07-14', title: 'KWS English Camp', desc: 'ค่ายเสริมทักษะภาษาอังกฤษกับ Native Speakers', location: 'โรงเรียน KWS', time: '08:00–16:00 น.', icon: '🌐', cat: 'academic', catClass: 'cat-academic', holiday: false },
  { date: '2026-07-28', title: 'วันเฉลิมพระชนมพรรษา ร.10', desc: 'กิจกรรมเฉลิมพระเกียรติ พระบาทสมเด็จพระเจ้าอยู่หัว รัชกาลที่ 10', location: 'หอประชุมใหญ่', time: '08:00–10:00 น.', icon: '👑', cat: 'national', catClass: 'cat-general', holiday: true },
];

const MEMBERS = [
  {
    name: 'ธนวัฒน์ สุวรรณชัย', role: 'ประธานสภา', cls: 'ม.6/1',
    initial: 'ธ', color: '#7c3aed', roleColor: '#fbbf24',
    quote: '"SYNERGY คือพลังที่เกิดจากทุกคน ไม่ใช่แค่คนเดียว"',
    bio: 'มุ่งมั่นพัฒนา KWS ให้เป็นโรงเรียนที่ทุกคนภาคภูมิใจ เชื่อมั่นในพลังของการร่วมมือ ทำงานด้วยความโปร่งใสและเพื่อประโยชน์ส่วนรวมอย่างแท้จริง',
    projects: ['Synergy of KWS 3', 'ระบบ E-Voice', 'Smart Calendar KWS'],
    stats: [{ label: 'โครงการที่ริเริ่ม', value: 0 }, { label: 'กิจกรรมที่เข้าร่วม', value: 0 }, { label: 'วันทำงาน', value: 0 }],
  },
  {
    name: 'น้ำหวาน <br />Yanutchara Lachompoo<br />ญาณัจฉรา ลาชมภู', role: 'ประธานนักเรียน', cls: 'ม.5/2',
    initial: 'น', color: '#7c3aed', roleColor: '#fbbf24',
    quote: '"SYNERGY คือพลังที่เกิดจากทุกคน ไม่ใช่แค่คนเดียว"',
    bio: 'มุ่งมั่นพัฒนา KWS ให้เป็นโรงเรียนที่ทุกคนภาคภูมิใจ เชื่อมั่นในพลังของการร่วมมือ ทำงานด้วยความโปร่งใสและเพื่อประโยชน์ส่วนรวมอย่างแท้จริง',
    projects: ['Synergy of KWS 3', 'ระบบ E-Voice', 'Smart Calendar KWS'],
    stats: [{ label: 'โครงการที่ริเริ่ม', value: 0 }, { label: 'กิจกรรมที่เข้าร่วม', value: 0 }, { label: 'วันทำงาน', value: 0 }],
  },
  {
    name: 'พิมพ์ชนก รักดี', role: 'รองประธาน', cls: 'ม.6/2',
    initial: 'พ', color: '#0e7490', roleColor: '#22d3ee',
    quote: '"ทุกความฝันเริ่มจากก้าวแรกที่กล้าพอ"',
    bio: 'คอยสนับสนุนและประสานงานทุกฝ่ายในสภานักเรียนให้เดินหน้าได้อย่างราบรื่น ด้วยความละเอียดรอบคอบและใจเย็นที่ทุกคนไว้วางใจ',
    projects: ['KWS Newsletter', 'ประสานฝ่ายกิจกรรม', 'โครงการพี่สอนน้อง'],
    stats: [{ label: 'การประชุม', value: 0 }, { label: 'รายงานที่จัดทำ', value: 0 }, { label: 'ฝ่ายที่ดูแล', value: 0 }],
  },
  {
    name: 'ขิม <br /> Nada Kamsanam<br />ณดา ก่ำสนาม', role: 'รองประธาน', cls: 'ม.5/2',
    initial: 'ข', color: '#0e7490', roleColor: '#22d3ee',
    quote: '"ทุกความฝันเริ่มจากก้าวแรกที่กล้าพอ"',
    bio: 'คอยสนับสนุนและประสานงานทุกฝ่ายในสภานักเรียนให้เดินหน้าได้อย่างราบรื่น ด้วยความละเอียดรอบคอบและใจเย็นที่ทุกคนไว้วางใจ',
    projects: ['KWS Newsletter', 'ประสานฝ่ายกิจกรรม', 'โครงการพี่สอนน้อง'],
    stats: [{ label: 'การประชุม', value: 0 }, { label: 'รายงานที่จัดทำ', value: 0 }, { label: 'ฝ่ายที่ดูแล', value: 0 }],
  },
  {
    name: 'สุดารัตน์ มีสุข', role: 'เลขานุการ', cls: 'ม.5/3',
    initial: 'ส', color: '#92400e', roleColor: '#fde68a',
    quote: '"ความเป็นระเบียบคือรากฐานของความสำเร็จ"',
    bio: 'รับผิดชอบการจดบันทึก ประสานงาน และดูแลเอกสารของสภาทุกชิ้น ด้วยความรอบคอบและตรงต่อเวลา ทุกรายละเอียดสำคัญเสมอ',
    projects: ['ระบบ E-Document KWS', 'บันทึกการประชุม', 'คู่มือสภานักเรียน'],
    stats: [{ label: 'เอกสารที่จัดทำ', value: 0 }, { label: 'การประชุม', value: 0 }, { label: 'ปีที่ร่วมสภา', value: 0 }],
  },
  {
    name: 'ณัฐวุฒิ ใจดี', role: 'เหรัญญิก', cls: 'ม.5/1',
    initial: 'ณ', color: '#9f1239', roleColor: '#f87171',
    quote: '"งบประมาณที่โปร่งใส คือความไว้ใจจากทุกคน"',
    bio: 'บริหารการเงินและงบประมาณสภาฯ ด้วยความซื่อสัตย์และโปร่งใส ทุกบาทถูกใช้อย่างคุ้มค่าและรายงานต่อสาธารณะเสมอ',
    projects: ['รายงานการเงิน KWS', 'ระบบ Budget Online', 'กองทุนกิจกรรม'],
    stats: [{ label: 'รายงานการเงิน', value: 0 }, { label: 'โครงการที่บริหาร', value: 0 }, { label: 'งบที่จัดการ (บาท)', value: 0 }],
  },
  {
    name: 'โฟ <br />Supatchaya Samakkee<br />ศุภัชญา สามัคคี', role: 'เหรัญญิก', cls: 'ม.5/2',
    initial: 'ฟ', color: '#9f1239', roleColor: '#f87171',
    quote: '"งบประมาณที่โปร่งใส คือความไว้ใจจากทุกคน"',
    bio: 'บริหารการเงินและงบประมาณสภาฯ ด้วยความซื่อสัตย์และโปร่งใส ทุกบาทถูกใช้อย่างคุ้มค่าและรายงานต่อสาธารณะเสมอ',
    projects: ['รายงานการเงิน KWS', 'ระบบ Budget Online', 'กองทุนกิจกรรม'],
    stats: [{ label: 'รายงานการเงิน', value: 0 }, { label: 'โครงการที่บริหาร', value: 0 }, { label: 'งบที่จัดการ (บาท)', value: 0 }],
  },
   {
    name: 'สไปรท์ <br />Jesada Thongbanha<br />เจษฎา ทองบรรหา', role: 'เหรัญญิก', cls: 'ม.5/2',
    initial: 'ส', color: '#9f1239', roleColor: '#f87171',
    quote: '"งบประมาณที่โปร่งใส คือความไว้ใจจากทุกคน"',
    bio: 'บริหารการเงินและงบประมาณสภาฯ ด้วยความซื่อสัตย์และโปร่งใส ทุกบาทถูกใช้อย่างคุ้มค่าและรายงานต่อสาธารณะเสมอ',
    projects: ['รายงานการเงิน KWS', 'ระบบ Budget Online', 'กองทุนกิจกรรม'],
    stats: [{ label: 'รายงานการเงิน', value: 0 }, { label: 'โครงการที่บริหาร', value: 0 }, { label: 'งบที่จัดการ (บาท)', value: 0 }],
  },
  {
    name: 'กนกวรรณ แสงทอง', role: 'ประชาสัมพันธ์', cls: 'ม.5/2',
    initial: 'ก', color: '#1e40af', roleColor: '#34d399',
    quote: '"เสียงที่ดังที่สุด คือเสียงที่คนอยากฟัง"',
    bio: 'สื่อสารกิจกรรมของสภาฯ ผ่านทุกช่องทางให้ทุกคนรับรู้ ด้วยความครีเอทีฟที่ทำให้ KWS โดดเด่นและน่าสนใจอยู่เสมอ',
    projects: ['KWS Social Media', 'KWS E-Magazine', 'ระบบแจ้งเตือน LINE'],
    stats: [{ label: 'โพสต์ที่สร้าง', value: 0 }, { label: 'Reach (คน)', value: 0 }, { label: 'ช่องทางสื่อ', value: 0 }],
  },
  {
    name: 'ภูมิพัฒน์ วงศ์ดี', role: 'ฝ่ายกิจกรรม', cls: 'ม.5/4',
    initial: 'ภ', color: '#7c2d12', roleColor: '#fb923c',
    quote: '"กิจกรรมดี เริ่มจากความตั้งใจจริง"',
    bio: 'วางแผนและจัดกิจกรรมสุดปังให้นักเรียนทุกคนมีส่วนร่วม สร้างประสบการณ์ที่น่าจดจำตลอดปีการศึกษา 2568',
    projects: ['กีฬาสี KWS 2568', 'KWS Music Night', 'ค่าย Synergy Overnight'],
    stats: [{ label: 'กิจกรรมที่จัด', value: 0 }, { label: 'ผู้เข้าร่วม (คน)', value: 0 }, { label: 'ชั่วโมงวางแผน', value: 0 }],
  },
  {
    name: 'นภัสสร ตั้งมั่น', role: 'ฝ่ายวิชาการ', cls: 'ม.4/2',
    initial: 'น', color: '#164e63', roleColor: '#38bdf8',
    quote: '"ความรู้คืออาวุธ และเราจะแบ่งปันมันให้ทุกคน"',
    bio: 'ส่งเสริมการเรียนรู้ผ่านโครงการและกิจกรรมวิชาการที่สนุกและมีความหมาย เชื่อว่าทุกคนเก่งได้ถ้าได้รับโอกาสที่ถูกต้อง',
    projects: ['Science Camp 2568', 'KWS Tutoring Program', 'Academic Fair'],
    stats: [{ label: 'โครงการวิชาการ', value: 0 }, { label: 'นักเรียนที่ช่วย', value: 0 }, { label: 'ทุนที่ได้รับ', value: 0 }],
  },
  {
    name: 'อิทธิพล รุ่งเรือง', role: 'ฝ่ายส่งเสริม', cls: 'ม.4/1',
    initial: 'อ', color: '#14532d', roleColor: '#4ade80',
    quote: '"สุขภาพดี จิตใจดี สังคมดี — นี่คือ KWS"',
    bio: 'ดูแลสวัสดิการและคุณภาพชีวิตของนักเรียน KWS ทุกคน ส่งเสริมสุขภาพกาย-ใจ และสร้างสิ่งแวดล้อมที่ดีให้โรงเรียน',
    projects: ['KWS Mental Health', 'Green School KWS', 'Well-being Program'],
    stats: [{ label: 'โครงการส่งเสริม', value: 0 }, { label: 'นักเรียนที่ดูแล', value: 0 }, { label: 'เดือนที่ทำงาน', value: 0 }],
  },
];

const DEPARTMENTS = [
  {
    id: 'activity',
    name: 'ฝ่ายกิจกรรม',
    icon: '🎉',
    iconFA: 'fa-calendar-star',
    color: '#f97316',
    glow: 'rgba(249,115,22,0.5)',
    slogan: '"สร้างสรรค์ทุกช่วงเวลา ให้โรงเรียนคือบ้านที่มีชีวิต"',
    desc: 'ฝ่ายกิจกรรมคือหัวใจของสภานักเรียน KWS ทำหน้าที่วางแผน จัดการ และสร้างสรรค์กิจกรรมที่หลากหลายตลอดปีการศึกษา เพื่อให้นักเรียนทุกคนได้มีส่วนร่วมและสร้างความทรงจำที่ดีร่วมกัน',
    policies: [
      'จัดกิจกรรมเพื่อความสามัคคีและสร้างความสัมพันธ์ระหว่างนักเรียนทุกระดับชั้น อย่างน้อยปีละ 4 กิจกรรมใหญ่',
      'เปิดโอกาสให้นักเรียนทุกคนมีส่วนร่วมออกแบบและเสนอกิจกรรมผ่านระบบ E-Voice',
      'จัดทำรายงานสรุปผลกิจกรรมและเผยแพร่ให้นักเรียนรับทราบภายใน 7 วันหลังกิจกรรม',
      'ประสานงานกับฝ่ายอื่นๆ เพื่อให้กิจกรรมครอบคลุมทุกมิติทั้งวิชาการ กีฬา และศิลปะ',
    ],
    members: [
      { name: 'ภูมิพัฒน์ วงศ์ดี', role: 'หัวหน้าฝ่าย', initial: 'ภ', color: '#f97316' },
      { name: 'สมชาย กิจเจริญ', role: 'รองหัวหน้า', initial: 'ส', color: '#fb923c' },
      { name: 'วนิดา แก้วศรี', role: 'กรรมการ', initial: 'ว', color: '#fdba74' },
      { name: 'ปิยะ รุ่งโรจน์', role: 'กรรมการ', initial: 'ป', color: '#f97316' },
      { name: 'ชมพู อิ่มใจ', role: 'กรรมการ', initial: 'ช', color: '#fb923c' },
      { name: 'เซียมซี 5/2<br />Natnaree Jandakul<br />ณัฐนรี จันดากุล', role: 'ประธานฝ่าย', initial: 'ซ', color: '#fdac69' },
      { name: 'มุก 2/1', role: '', initial: 'ม', color: '#f1a668' },
      { name: 'ไอโฟน 2/1', role: '', initial: 'อ', color: '#f7a562' },
      { name: 'เอิร์น 4/1', role: '', initial: 'อ', color: '#f3aa6e' },
    ],
  },
  {
    id: 'sport',
    name: 'ฝ่ายกีฬา',
    icon: '🏆',
    iconFA: 'fa-trophy',
    color: '#ef4444',
    glow: 'rgba(239,68,68,0.5)',
    slogan: '"ร่างกายแข็งแกร่ง จิตใจแน่วแน่ น้ำใจคือชัยชนะที่ยิ่งใหญ่"',
    desc: 'ฝ่ายกีฬาดูแลและส่งเสริมกิจกรรมกีฬาของโรงเรียน ตั้งแต่กีฬาสีประจำปีสุดยิ่งใหญ่ไปจนถึงการแข่งขันกีฬาระหว่างโรงเรียน เชื่อว่าน้ำใจนักกีฬาคือรากฐานที่สำคัญของชีวิต',
    policies: [
      'จัดกีฬาสีประจำปีอย่างยิ่งใหญ่ โดยให้ทุกสีมีส่วนร่วมตั้งแต่การออกแบบเชียร์ไปจนถึงการแข่งขัน',
      'ส่งนักกีฬาตัวแทนโรงเรียนเข้าร่วมการแข่งขันระดับจังหวัดและระดับชาติอย่างต่อเนื่อง',
      'จัดสนามฝึกซ้อมและชมรมกีฬาที่หลากหลาย ครอบคลุมทั้งกีฬาสากลและกีฬาพื้นบ้าน',
      'ให้ทุนสนับสนุนนักกีฬาที่มีความสามารถพิเศษในการพัฒนาทักษะระยะยาว',
    ],
    members: [
      { name: 'ธีรภัทร สมบูรณ์', role: 'หัวหน้าฝ่าย', initial: 'ธ', color: '#ef4444' },
      { name: 'วรัญญา ใจสู้', role: 'รองหัวหน้า', initial: 'ว', color: '#f87171' },
      { name: 'กฤษฎา แข็งแรง', role: 'กรรมการ', initial: 'ก', color: '#fca5a5' },
      { name: 'สุภาพ รักกีฬา', role: 'กรรมการ', initial: 'ส', color: '#ef4444' },
      { name: 'สไปรท์ 5/2<br />Jesada Thongbanha<br />เจษฎา ทองบรรหา', role: 'ประธานฝ่าย', initial: 'ส', color: '#ef4444' },
      { name: 'ญาญ่า 1/5', role: '', initial: 'ญ', color: '#ef4444' },
      { name: 'มะนาว 1/5', role: '', initial: 'ม', color: '#ef4444' },
    ],
  },
  {
    id: 'academic',
    name: 'ฝ่ายวิชาการ',
    icon: '📚',
    iconFA: 'fa-book-open',
    color: '#3b82f6',
    glow: 'rgba(59,130,246,0.5)',
    slogan: '"ความรู้คือแสงสว่าง และเราจะส่องไปพร้อมกัน"',
    desc: 'ฝ่ายวิชาการมุ่งเน้นการส่งเสริมศักยภาพทางการเรียนรู้ของนักเรียนทุกคน จัดโครงการและกิจกรรมวิชาการที่สนุกและมีความหมาย เพื่อสร้างแรงบันดาลใจในการเรียนรู้ตลอดชีวิต',
    policies: [
      'จัดค่ายวิชาการและโครงการ Tutoring Program เพื่อเสริมศักยภาพนักเรียนในทุกสายการเรียน',
      'ส่งเสริมการแข่งขันวิชาการระดับชาติและนานาชาติ พร้อมสนับสนุนอย่างเต็มที่',
      'จัดทำสื่อและแหล่งการเรียนรู้ออนไลน์ให้นักเรียนเข้าถึงได้ตลอดเวลาผ่าน Course Online KWS',
      'ประสานงานกับครูผู้สอนเพื่อพัฒนาระบบการเรียนการสอนให้มีประสิทธิภาพยิ่งขึ้น',
    ],
    members: [
      { name: 'นภัสสร ตั้งมั่น', role: 'หัวหน้าฝ่าย', initial: 'น', color: '#3b82f6' },
      { name: 'พิชญา เรียนดี', role: 'รองหัวหน้า', initial: 'พ', color: '#60a5fa' },
      { name: 'ชนาธิป รู้ลึก', role: 'กรรมการ', initial: 'ช', color: '#93c5fd' },
      { name: 'มณฑิตา ใฝ่รู้', role: 'กรรมการ', initial: 'ม', color: '#3b82f6' },
      { name: 'วีรภัทร ขยัน', role: 'กรรมการ', initial: 'ว', color: '#60a5fa' },
      { name: 'เเตง 5/2<br />Preyalak vudtiphant<br />ปรียาลักษณ์ วุฒิพันธ์', role: 'ประธานฝ่าย', initial: 'ต', color: '#60a5fa' },
      { name: 'ปลา 5/2<br />Sukanda Panchara<br />สุกาญดา ปัญจระ', role: 'ประธานฝ่าย', initial: 'ป', color: '#60a5fa' },
      { name: 'ดาว 4/1<br />Phiranya Junpasoed<br />ภิรัญญา จุลประเสริฐ ', role: 'ประธานฝ่าย', initial: 'ด', color: '#60a5fa' },
    ],
  },
  {
    id: 'pr',
    name: 'ฝ่ายประชาสัมพันธ์',
    icon: '📢',
    iconFA: 'fa-bullhorn',
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,0.5)',
    slogan: '"เสียงของสภา คือเสียงที่ทุกคนอยากได้ยิน"',
    desc: 'ฝ่ายประชาสัมพันธ์ทำหน้าที่สื่อสารและเผยแพร่ข้อมูลข่าวสารของสภานักเรียนไปยังนักเรียน ผู้ปกครอง และชุมชน ด้วยความสร้างสรรค์และทันสมัย',
    policies: [
      'เผยแพร่ข่าวสารกิจกรรมของสภาฯ ผ่านทุกช่องทางทั้งออนไลน์และออฟไลน์ภายใน 24 ชั่วโมง',
      'ผลิตสื่อสร้างสรรค์และน่าสนใจเพื่อดึงดูดนักเรียนให้มีส่วนร่วมในกิจกรรมต่างๆ',
      'จัดทำ KWS E-Magazine รายเดือนรวบรวมข่าวสารและผลงานของนักเรียน',
      'สร้างแบรนด์ภาพลักษณ์ที่ดีให้กับสภานักเรียน KWS ในระดับโรงเรียนและระดับชาติ',
    ],
    members: [
      { name: 'กนกวรรณ แสงทอง', role: 'หัวหน้าฝ่าย', initial: 'ก', color: '#8b5cf6' },
      { name: 'อรณิชา สวยงาม', role: 'รองหัวหน้า', initial: 'อ', color: '#a78bfa' },
      { name: 'ธนพร ครีเอทีฟ', role: 'กรรมการ (กราฟิก)', initial: 'ธ', color: '#c4b5fd' },
      { name: 'ภัทรพล สื่อดี', role: 'กรรมการ (คอนเทนต์)', initial: 'ภ', color: '#8b5cf6' },
      { name: 'เจน 4/3', role: 'ประธานฝ่าย (คอนเทนต์)', initial: 'ภ', color: '#8b5cf6' },
      { name: 'หมิว 1/5', role: '(คอนเทนต์)', initial: 'ภ', color: '#8b5cf6' },
      { name: 'เฮนรี่', role: '(คอนเทนต์)', initial: 'ภ', color: '#8b5cf6' },
    ],
  },
  {
    id: 'welfare',
    name: 'ฝ่ายส่งเสริม',
    icon: '💚',
    iconFA: 'fa-heart',
    color: '#22c55e',
    glow: 'rgba(34,197,94,0.5)',
    slogan: '"ดูแลทุกชีวิต สร้างสิ่งแวดล้อมที่ดีให้ KWS"',
    desc: 'ฝ่ายส่งเสริมดูแลสวัสดิการ สุขภาพกาย-ใจ และคุณภาพชีวิตของนักเรียนทุกคน รวมถึงส่งเสริมสิ่งแวดล้อมที่ดีในโรงเรียน เพราะเราเชื่อว่าชีวิตที่ดีคือรากฐานของการเรียนรู้',
    policies: [
      'จัดระบบให้คำปรึกษาด้านสุขภาพจิต (Mental Health) และเปิดช่องทางรับฟังปัญหาอย่างเป็นความลับ',
      'ส่งเสริมโครงการสิ่งแวดล้อม KWS Green School เพื่อสร้างโรงเรียนที่สะอาดและน่าอยู่',
      'จัดสวัสดิการให้กับนักเรียนที่ต้องการความช่วยเหลือ ด้วยความเสมอภาคและเคารพศักดิ์ศรี',
      'จัดโปรแกรม Well-being ส่งเสริมสุขภาพและความสุขของนักเรียนทุกวัน',
    ],
    members: [
      { name: 'อิทธิพล รุ่งเรือง', role: 'หัวหน้าฝ่าย', initial: 'อ', color: '#22c55e' },
      { name: 'รัตนาภรณ์ ใจดี', role: 'รองหัวหน้า', initial: 'ร', color: '#4ade80' },
      { name: 'ปรียาภรณ์ รักษ์โลก', role: 'กรรมการ', initial: 'ป', color: '#86efac' },
      { name: 'นันทิพัฒน์ สุขใจ', role: 'กรรมการ', initial: 'น', color: '#22c55e' },
    ],
  },
];

const TH_MONTHS = ['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];

/* ─── STATE ─── */
let calYear = 2026, calMonth = 4;
let lbIndex = 0;
let pollData = JSON.parse(JSON.stringify(POLLS));
let votedPolls = JSON.parse(localStorage.getItem('kws_voted') || '{}');
let suggestions = JSON.parse(localStorage.getItem('kws_suggestions') || '[]');

/* ─── UTILITIES ─── */
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  t.innerHTML = `${icons[type] || ''} ${msg}`;
  t.className = `toast show ${type}`;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.className = 'toast'; }, 3200);
}

function pad(n) { return String(n).padStart(2, '0'); }
function formatDate(d) { const dt = new Date(d); return `${dt.getDate()} ${TH_MONTHS[dt.getMonth()]} ${dt.getFullYear() + 543}`; }
function thaiMonthShort(m) { return ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'][m]; }
function totalVotes(poll) { return poll.options.reduce((s, o) => s + o.votes, 0); }
function getEventsForDate(dateStr) { return EVENTS.filter(e => e.date === dateStr); }

/* ─── STARFIELD CANVAS ─── */
function initStarfield() {
  const canvas = document.getElementById('starCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = document.documentElement.scrollHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); buildStars(); });

  let stars = [];
  function buildStars() {
    stars = Array.from({ length: 300 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.2,
      alpha: Math.random(),
      speed: Math.random() * 0.008 + 0.003,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.8 ? `rgba(251,191,36,` : Math.random() > 0.6 ? `rgba(167,139,250,` : `rgba(255,255,255,`,
    }));
  }
  buildStars();

  /* Shooting stars */
  const shooters = [];
  function addShooter() {
    if (Math.random() > 0.4) return;
    shooters.push({
      x: Math.random() * canvas.width * 0.8,
      y: Math.random() * canvas.height * 0.4,
      len: Math.random() * 140 + 60,
      speed: Math.random() * 10 + 8,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.4,
      alpha: 1, active: true,
    });
  }
  setInterval(addShooter, 2800);

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    /* Deep space gradient */
    const bg = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    bg.addColorStop(0, '#03030e');
    bg.addColorStop(0.5, '#07071c');
    bg.addColorStop(1, '#03030e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    /* Stars */
    frame++;
    stars.forEach(s => {
      const a = 0.25 + 0.75 * (Math.sin(s.phase + frame * s.speed) * 0.5 + 0.5);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `${s.color}${a})`;
      ctx.fill();
      /* Star cross sparkle for bigger stars */
      if (s.r > 1.2 && a > 0.8) {
        ctx.strokeStyle = `${s.color}${a * 0.4})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(s.x - s.r * 3, s.y);
        ctx.lineTo(s.x + s.r * 3, s.y);
        ctx.moveTo(s.x, s.y - s.r * 3);
        ctx.lineTo(s.x, s.y + s.r * 3);
        ctx.stroke();
      }
    });

    /* Shooting stars */
    for (let i = shooters.length - 1; i >= 0; i--) {
      const ss = shooters[i];
      if (!ss.active) { shooters.splice(i, 1); continue; }
      ctx.save();
      const tail = ctx.createLinearGradient(
        ss.x, ss.y,
        ss.x - Math.cos(ss.angle) * ss.len,
        ss.y - Math.sin(ss.angle) * ss.len
      );
      tail.addColorStop(0, `rgba(255,255,255,${ss.alpha})`);
      tail.addColorStop(0.3, `rgba(251,191,36,${ss.alpha * 0.6})`);
      tail.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = tail;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(ss.x - Math.cos(ss.angle) * ss.len, ss.y - Math.sin(ss.angle) * ss.len);
      ctx.stroke();
      ctx.restore();
      ss.x += Math.cos(ss.angle) * ss.speed;
      ss.y += Math.sin(ss.angle) * ss.speed;
      ss.alpha -= 0.018;
      if (ss.alpha <= 0 || ss.x > canvas.width || ss.y > canvas.height) ss.active = false;
    }

    requestAnimationFrame(draw);
  }
  draw();

  /* Resize canvas on scroll-height change */
  new ResizeObserver(resize).observe(document.body);
}

/* ─── POSTER SPARKLES ─── */
function initPosterSparkles() {
  const container = document.getElementById('posterSparkles');
  if (!container) return;
  const positions = [[10,15],[85,10],[5,80],[90,70],[50,5],[20,90],[75,85],[95,40]];
  positions.forEach((pos, i) => {
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.style.cssText = `left:${pos[0]}%;top:${pos[1]}%;--dur:${2+i*.4}s;--delay:${i*.3}s;`;
    container.appendChild(s);
  });
}

/* ─── AOS ─── */
function initAOS() {
  AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 50 });
}

/* ─── NAVBAR ─── */
function initNavbar() {
  const nb = document.getElementById('navbar');
  const hb = document.getElementById('hamburger');
  const nl = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nb.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
  });

  hb.addEventListener('click', () => {
    hb.classList.toggle('open');
    nl.classList.toggle('open');
  });

  nl.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => { hb.classList.remove('open'); nl.classList.remove('open'); });
  });
}

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 130) current = s.id; });
  links.forEach(l => { l.classList.toggle('active', l.getAttribute('href') === `#${current}`); });
}

/* ─── COUNTER ─── */
function initCounters() {
  const nums = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      let current = 0;
      const step = target / 70;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current).toLocaleString();
      }, 20);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(n => observer.observe(n));
}

/* ─── SWIPER ─── */
function initSwiper() {
  const wrapper = document.getElementById('featuredSlides');
  if (!wrapper) return;
  wrapper.innerHTML = FEATURED.map(f => `
    <div class="swiper-slide">
      <div class="feat-slide">
        <div class="feat-slide-img" style="background-image:url('${f.image}')"></div>
        <div class="feat-slide-overlay"></div>
        <div class="feat-slide-content">
          <span class="feat-slide-cat ${f.catClass}">${f.cat}</span>
          <div class="feat-slide-title">${f.title}</div>
          <div class="feat-slide-date"><i class="fas fa-calendar-alt"></i>${f.date}</div>
        </div>
      </div>
    </div>`).join('');

  new Swiper('.featured-swiper', {
    loop: true,
    autoplay: { delay: 4500, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    effect: 'fade', fadeEffect: { crossFade: true },
  });
}

/* ─── NEWS ─── */
function renderNews(filter = 'all') {
  const grid = document.getElementById('newsGrid');
  if (!grid) return;
  grid.innerHTML = NEWS.map(n => `
    <div class="news-card ${filter !== 'all' && n.cat !== filter ? 'hidden' : ''}" data-cat="${n.cat}">
      <div class="news-card-img" style="background-image:url('${n.image}')">
        <span class="news-card-cat ${n.catClass}">${n.catLabel}</span>
      </div>
      <div class="news-card-body">
        <div class="news-card-date"><i class="fas fa-calendar"></i>${n.date}</div>
        <div class="news-card-title">${n.title}</div>
        <div class="news-card-desc">${n.desc}</div>
        <div class="news-card-footer">
          <span><i class="fas fa-eye"></i> ${n.views}</span>
          <span class="news-card-read">อ่านต่อ <i class="fas fa-arrow-right"></i></span>
        </div>
      </div>
    </div>`).join('');
}

function initFilter() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      document.querySelectorAll('.news-card').forEach(card => {
        card.classList.toggle('hidden', cat !== 'all' && card.dataset.cat !== cat);
      });
    });
  });
}

/* ─── GALLERY + LIGHTBOX ─── */
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = GALLERY_IMGS.map((g, i) => `
    <div class="gallery-item" data-index="${i}">
      <img src="${g.src}" alt="${g.caption}" loading="lazy">
    </div>`).join('');
  grid.querySelectorAll('.gallery-item').forEach(el => {
    el.addEventListener('click', () => openLightbox(+el.dataset.index));
  });
}

function openLightbox(i) {
  lbIndex = i;
  document.getElementById('lbImg').src = GALLERY_IMGS[i].src;
  document.getElementById('lbCaption').textContent = GALLERY_IMGS[i].caption;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function initLightbox() {
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbOverlay').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => {
    lbIndex = (lbIndex - 1 + GALLERY_IMGS.length) % GALLERY_IMGS.length;
    document.getElementById('lbImg').src = GALLERY_IMGS[lbIndex].src;
    document.getElementById('lbCaption').textContent = GALLERY_IMGS[lbIndex].caption;
  });
  document.getElementById('lbNext').addEventListener('click', () => {
    lbIndex = (lbIndex + 1) % GALLERY_IMGS.length;
    document.getElementById('lbImg').src = GALLERY_IMGS[lbIndex].src;
    document.getElementById('lbCaption').textContent = GALLERY_IMGS[lbIndex].caption;
  });
  document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') document.getElementById('lbPrev').click();
    if (e.key === 'ArrowRight') document.getElementById('lbNext').click();
  });
}

/* ─── POLLS ─── */
function renderPolls() {
  const list = document.getElementById('pollsList');
  if (!list) return;
  list.innerHTML = pollData.map(poll => {
    const total = totalVotes(poll);
    const voted = votedPolls[poll.id];
    return `
      <div class="poll-card" id="poll-card-${poll.id}">
        <div class="poll-emoji">${poll.emoji}</div>
        <div class="poll-question">${poll.question}</div>
        <div class="poll-options">
          ${poll.options.map((opt, idx) => {
            const pct = total ? Math.round(opt.votes / total * 100) : 0;
            const isSelected = voted === opt.id;
            return `
              <div class="poll-option ${voted ? 'voted revealed' : ''} ${isSelected ? 'selected' : ''}"
                   data-poll="${poll.id}" data-opt="${opt.id}">
                <div class="poll-option-bar ${idx % 2 ? 'alt' : ''}" style="width:${voted ? pct : 0}%"></div>
                <div class="poll-option-inner">
                  <span>${isSelected ? '★ ' : ''}${opt.text}</span>
                  <span class="poll-option-pct">${pct}%</span>
                </div>
              </div>`;
          }).join('')}
        </div>
        <div class="poll-meta">
          <span><i class="fas fa-users"></i> ${total.toLocaleString()} คะแนน</span>
          ${voted ? '<span class="poll-voted-badge"><i class="fas fa-check-circle"></i> โหวตแล้ว</span>' : ''}
        </div>
      </div>`;
  }).join('');

  list.querySelectorAll('.poll-option:not(.voted)').forEach(opt => {
    opt.addEventListener('click', () => handleVote(opt.dataset.poll, opt.dataset.opt));
  });
}

function handleVote(pollId, optId) {
  const poll = pollData.find(p => p.id === pollId);
  if (!poll || votedPolls[pollId]) { showToast('คุณโหวตโพลนี้ไปแล้ว', 'error'); return; }
  poll.options.find(o => o.id === optId).votes++;
  votedPolls[pollId] = optId;
  localStorage.setItem('kws_voted', JSON.stringify(votedPolls));
  renderPolls();
  setTimeout(() => {
    const total = totalVotes(poll);
    const card = document.getElementById(`poll-card-${pollId}`);
    if (!card) return;
    card.querySelectorAll('.poll-option').forEach((el, i) => {
      const pct = Math.round(poll.options[i].votes / total * 100);
      const bar = el.querySelector('.poll-option-bar');
      if (bar) { bar.style.width = '0%'; requestAnimationFrame(() => { bar.style.width = pct + '%'; }); }
    });
  }, 60);
  showToast('โหวตสำเร็จ! ขอบคุณสำหรับเสียงของคุณ ⭐', 'success');
}

/* ─── SUGGESTIONS ─── */
function initSuggestions() {
  const form = document.getElementById('suggForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('suggTitle').value.trim();
    const detail = document.getElementById('suggDetail').value.trim();
    const cat = document.getElementById('suggCat').value;
    const name = document.getElementById('suggName').value.trim();
    if (!title || !detail) { showToast('กรุณากรอกข้อมูลให้ครบถ้วน', 'error'); return; }
    const catMap = { general:'ทั่วไป', facility:'สิ่งอำนวยฯ', academic:'วิชาการ', activity:'กิจกรรม', safety:'ความปลอดภัย', food:'อาหาร' };
    suggestions.unshift({
      title, detail, cat, catLabel: catMap[cat] || cat,
      name: name || 'ไม่ระบุชื่อ',
      time: new Date().toLocaleString('th-TH', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' }),
    });
    if (suggestions.length > 20) suggestions = suggestions.slice(0, 20);
    localStorage.setItem('kws_suggestions', JSON.stringify(suggestions));
    renderSuggestions();
    form.reset();
    showToast('ส่งข้อเสนอแนะสำเร็จ! สภา KWS รับทราบแล้ว 🌟', 'success');
  });
  renderSuggestions();
}

function renderSuggestions() {
  const el = document.getElementById('recentSugg');
  if (!el) return;
  const show = suggestions.slice(0, 5);
  if (!show.length) { el.innerHTML = '<p style="color:var(--muted);font-size:.82rem;text-align:center;padding:16px">ยังไม่มีข้อเสนอแนะ — เป็นดาวดวงแรกที่ส่ง!</p>'; return; }
  el.innerHTML = show.map(s => `
    <div class="sugg-item">
      <div class="sugg-item-head">
        <span class="sugg-item-title">${s.title}</span>
        <span class="sugg-item-cat">${s.catLabel}</span>
      </div>
      <div class="sugg-item-body">${s.detail}</div>
      <div class="sugg-item-foot">⭐ ${s.name} · ${s.time}</div>
    </div>`).join('');
}

/* ─── CALENDAR ─── */
function renderCalendar(year, month) {
  document.getElementById('calTitle').textContent = `${TH_MONTHS[month]} ${year + 543}`;
  const today = new Date();
  const firstDay = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  let html = '';
  for (let i = 0; i < firstDay; i++) html += '<div class="cal-day empty"></div>';
  for (let d = 1; d <= days; d++) {
    const ds = `${year}-${pad(month + 1)}-${pad(d)}`;
    const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === d;
    const evs = getEventsForDate(ds);
    const hasEv = evs.length > 0;
    const isHol = evs.some(e => e.holiday);
    const dots = hasEv ? `<div class="cal-dots">${evs.map(e => `<span class="cal-dot ${e.holiday ? 'hol' : 'ev'}"></span>`).join('')}</div>` : '';
    const cls = ['cal-day', isToday ? 'today' : '', hasEv && !isToday ? 'has-event' : '', isHol && !isToday ? 'holiday' : ''].filter(Boolean).join(' ');
    html += `<div class="${cls}" ${hasEv ? `data-date="${ds}"` : ''}>${d}${dots}</div>`;
  }
  const grid = document.getElementById('calGrid');
  grid.innerHTML = html;
  grid.querySelectorAll('.cal-day[data-date]').forEach(el => {
    el.addEventListener('click', () => openEventModal(el.dataset.date));
  });
}

function openEventModal(dateStr) {
  const evs = getEventsForDate(dateStr);
  if (!evs.length) return;
  document.getElementById('modalBody').innerHTML = evs.map(ev => `
    <div>
      <div class="modal-event-icon">${ev.icon}</div>
      <span class="modal-event-tag ${ev.catClass}">${ev.cat}</span>
      <div class="modal-event-title">${ev.title}</div>
      <div class="modal-event-date"><i class="fas fa-calendar-alt"></i>${formatDate(ev.date)}</div>
      <div class="modal-event-desc">${ev.desc}</div>
      <div class="modal-event-details">
        <div class="modal-detail"><i class="fas fa-clock"></i><span>${ev.time}</span></div>
        <div class="modal-detail"><i class="fas fa-map-marker-alt"></i><span>${ev.location}</span></div>
      </div>
    </div>`).join('<hr style="border-color:var(--border);margin:20px 0">');
  document.getElementById('eventModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeEventModal() {
  document.getElementById('eventModal').classList.remove('open');
  document.body.style.overflow = '';
}

function initCalendar() {
  renderCalendar(calYear, calMonth);
  document.getElementById('calPrev').addEventListener('click', () => {
    if (calMonth === 0) { calMonth = 11; calYear--; } else calMonth--;
    renderCalendar(calYear, calMonth);
  });
  document.getElementById('calNext').addEventListener('click', () => {
    if (calMonth === 11) { calMonth = 0; calYear++; } else calMonth++;
    renderCalendar(calYear, calMonth);
  });
  document.getElementById('modalClose').addEventListener('click', closeEventModal);
  document.getElementById('modalBg').addEventListener('click', closeEventModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeEventModal(); });
}

function renderUpcomingEvents() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const upcoming = EVENTS.filter(e => new Date(e.date) >= today).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 6);
  const el = document.getElementById('upcomingEvents');
  if (!el) return;
  el.innerHTML = upcoming.map(e => {
    const d = new Date(e.date);
    return `
      <div class="event-item" data-date="${e.date}">
        <div class="event-date-box">
          <div class="event-date-d">${d.getDate()}</div>
          <div class="event-date-m">${thaiMonthShort(d.getMonth())}</div>
        </div>
        <div class="event-info">
          <div class="event-title">${e.icon} ${e.title}</div>
          <div class="event-sub"><span><i class="fas fa-clock"></i>${e.time}</span><span class="event-tag ${e.catClass}">${e.cat}</span></div>
        </div>
      </div>`;
  }).join('');
  el.querySelectorAll('.event-item').forEach(ev => {
    ev.addEventListener('click', () => openEventModal(ev.dataset.date));
  });
}

/* ─── PORTFOLIO FROM SENIOR ─── */
function renderPortfolios(cat = 'all') {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;
  const list = cat === 'all' ? PORTFOLIOS : PORTFOLIOS.filter(p => p.cat === cat);
  grid.innerHTML = list.map(p => `
    <div class="pf-card scroll-reveal-scale" data-pf-cat="${p.cat}">
      <div class="pf-icon-wrap" style="background:${p.color}22;border-color:${p.color}44">
        <i class="fas ${p.icon}" style="color:${p.color}"></i>
      </div>
      <div class="pf-major-tag" style="background:${p.color}18;color:${p.color};border-color:${p.color}33">${p.major}</div>
      <div class="pf-title">${p.title}</div>
      <div class="pf-school"><i class="fas fa-university"></i> ${p.school}</div>
      <div class="pf-desc">${p.desc}</div>
      <div class="pf-tags">${p.tags.map(t => `<span class="pf-tag">${t}</span>`).join('')}</div>
      <div class="pf-footer">
        <div class="pf-author"><i class="fas fa-user-graduate"></i> ${p.name} · ${p.year}</div>
        <a href="${p.link}" class="pf-btn" style="background:${p.color}22;color:${p.color};border-color:${p.color}44">
          <i class="fas fa-eye"></i> ดู Portfolio
        </a>
      </div>
    </div>`).join('');
}

function initPortfolioFilter() {
  document.querySelectorAll('[data-pf]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pf]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPortfolios(btn.dataset.pf);
    });
  });
  renderPortfolios();
}

/* ─── COURSE ONLINE ─── */
function renderCourses() {
  const grid = document.getElementById('courseGrid');
  if (!grid) return;
  grid.innerHTML = COURSES.map(c => `
    <div class="course-card scroll-reveal">
      <div class="course-icon-wrap" style="background:${c.color}18">
        <i class="fas ${c.icon}" style="color:${c.color}"></i>
      </div>
      <div class="course-body">
        <span class="course-tag" style="background:${c.tagColor}18;color:${c.tagColor};border-color:${c.tagColor}33">${c.tag}</span>
        <div class="course-title">${c.title}</div>
        <div class="course-instructor"><i class="fas fa-chalkboard-teacher"></i> ${c.instructor}</div>
        <div class="course-desc">${c.desc}</div>
        <div class="course-meta">
          <span><i class="fas fa-book-open"></i> ${c.duration}</span>
          <span><i class="fas fa-signal"></i> ${c.level}</span>
          <span><i class="fas fa-users"></i> ${c.students.toLocaleString()} คน</span>
        </div>
        <a href="${c.link}" class="course-btn" style="border-color:${c.color}55;color:${c.color}">
          <i class="fas fa-play-circle"></i> เริ่มเรียน
        </a>
      </div>
    </div>`).join('');
}

/* ─── ICS DOWNLOAD ─── */
function initDownloadCal() {
  document.getElementById('downloadCal').addEventListener('click', () => {
    const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//KWS StudentCouncil//TH','CALSCALE:GREGORIAN','X-WR-CALNAME:สภานักเรียน KWS 2568'];
    EVENTS.forEach(e => {
      const ds = e.date.replace(/-/g, '');
      const d = new Date(e.date); d.setDate(d.getDate() + 1);
      const de = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
      lines.push('BEGIN:VEVENT', `DTSTART;VALUE=DATE:${ds}`, `DTEND;VALUE=DATE:${de}`, `SUMMARY:${e.icon} ${e.title}`, `DESCRIPTION:${e.desc}`, `LOCATION:${e.location}`, 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'KWS_Calendar_2568.ics'; a.click();
    URL.revokeObjectURL(url);
    showToast('ดาวน์โหลดปฏิทิน KWS สำเร็จ! 📅', 'success');
  });
}

/* ─── MEMBERS ─── */
function renderMembers() {
  const grid = document.getElementById('membersGrid');
  if (!grid) return;
  grid.innerHTML = MEMBERS.map((m, i) => `
    <div class="member-card scroll-reveal-scale" data-index="${i}" style="cursor:pointer;--delay-i:${i}">
      <div class="member-avatar" style="background:${m.color}">
        ${m.initial}
        <div class="member-avatar-ring"></div>
      </div>
      <div class="member-role" style="background:${m.roleColor}22;color:${m.roleColor};border:1px solid ${m.roleColor}33">${m.role}</div>
      <div class="member-name">${m.name}</div>
      <div class="member-class">${m.cls}</div>
      <div class="member-cta">ดูโปรไฟล์ <i class="fas fa-arrow-right"></i></div>
    </div>`).join('');

  grid.querySelectorAll('.member-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 80}ms`;
    card.addEventListener('click', () => openMemberDetail(+card.dataset.index));
  });
}

/* ─── MEMBER DETAIL ─── */
function openMemberDetail(index) {
  const m = MEMBERS[index];
  const overlay = document.getElementById('memberDetail');

  overlay.querySelector('.md-neb-1').style.background =
    `radial-gradient(circle, ${m.color}, transparent)`;
  overlay.style.setProperty('--md-color', `${m.color}80`);

  const avatar = document.getElementById('mdAvatar');
  avatar.textContent = m.initial;
  avatar.style.background = `linear-gradient(135deg, ${m.color}, ${m.color}88)`;
  avatar.style.setProperty('--md-color', `${m.color}80`);

  const roleEl = document.getElementById('mdRole');
  roleEl.textContent = m.role;
  roleEl.style.cssText = `background:${m.roleColor}22;color:${m.roleColor};border:1px solid ${m.roleColor}44`;

  document.getElementById('mdName').textContent = m.name;
  document.getElementById('mdClass').textContent = `📍 ${m.cls}  ·  KWS Student Council`;
  document.getElementById('mdQuote').textContent = m.quote;
  document.getElementById('mdBio').textContent = m.bio;

  document.getElementById('mdStats').innerHTML = m.stats.map(s => `
    <div class="md-stat-box">
      <div class="md-stat-value">${s.value.toLocaleString()}</div>
      <div class="md-stat-label">${s.label}</div>
    </div>`).join('');

  document.getElementById('mdTags').innerHTML = m.projects.map(p =>
    `<span class="md-tag">✦ ${p}</span>`).join('');

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function initMemberDetail() {
  document.getElementById('mdBack').addEventListener('click', () => {
    const overlay = document.getElementById('memberDetail');
    overlay.classList.remove('open');
    setTimeout(() => { document.body.style.overflow = ''; }, 700);
  });
}

/* ─── SPACESHIP TRANSITION — FIRE FOLLOWS ENGINE ─── */
let shipBusy = false;

function runSpaceship(callback) {
  if (shipBusy) { callback(); return; }
  shipBusy = true;

  const overlay    = document.getElementById('sptOverlay');
  const ship       = document.getElementById('sptShip');
  const fireCover  = document.getElementById('sptFireCover');

  /* Reset fire */
  fireCover.style.transition = '';
  fireCover.style.opacity    = '0';
  fireCover.style.clipPath   = 'circle(0% at 20% 50%)';

  /* Phase 1: ship enters + speed lines */
  overlay.classList.add('spt-active');

  /* Phase 2: start growing fire from engine, tracking in real-time */
  const FIRE_DURATION = 620; /* ms fire takes to fill the screen */
  let fireStart = null;
  let raf;
  let contentSwitched = false;

  function growFire(now) {
    if (!fireStart) fireStart = now;
    const elapsed  = now - fireStart;
    const progress = Math.min(elapsed / FIRE_DURATION, 1);

    /* Ease-in-out cubic */
    const t = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    /* Get engine position (left edge of ship element = engine) */
    const rect = ship.getBoundingClientRect();
    const engX = Math.max(rect.left, 0);                  /* px from left of viewport */
    const engY = rect.top + rect.height * 0.52;           /* vertically centered on engine */
    const xPct = ((engX / window.innerWidth)  * 100).toFixed(2);
    const yPct = ((engY / window.innerHeight) * 100).toFixed(2);

    /* Radius: 0 → 170% of viewport (enough to cover corners) */
    const radius = (t * 170).toFixed(2);

    /* Dynamic fire gradient — centered on engine, colors follow */
    fireCover.style.background = `radial-gradient(ellipse at ${xPct}% ${yPct}%,
      #ffffff      0%,
      #fef9c3      ${(t*8).toFixed(1)}%,
      #fde047      ${(t*18).toFixed(1)}%,
      #fb923c      ${(t*34).toFixed(1)}%,
      #ef4444      ${(t*50).toFixed(1)}%,
      #b91c1c      ${(t*62).toFixed(1)}%,
      #7c3aed      ${(t*76).toFixed(1)}%,
      #4c1d95      ${(t*88).toFixed(1)}%,
      #07071c      100%
    )`;
    fireCover.style.clipPath = `circle(${radius}% at ${xPct}% ${yPct}%)`;
    fireCover.style.opacity  = '1';

    /* Switch content when fire passes ~88% coverage */
    if (!contentSwitched && progress >= 0.88) {
      contentSwitched = true;
      callback();
    }

    if (progress < 1) {
      raf = requestAnimationFrame(growFire);
    } else {
      /* Fire fully covers screen — fade out */
      overlay.classList.remove('spt-firing');
      fireCover.style.transition = 'opacity 0.52s ease-out';
      fireCover.style.opacity    = '0';

      setTimeout(() => {
        fireCover.style.transition = '';
        fireCover.style.clipPath   = 'circle(0% at 20% 50%)';
        overlay.classList.remove('spt-active');
        shipBusy = false;
      }, 580);
    }
  }

  /* Start fire tracking when ship slows (~38% into 1.5s anim = 570ms) */
  setTimeout(() => {
    overlay.classList.add('spt-firing'); /* engine pulse glow */
    raf = requestAnimationFrame(growFire);
  }, 520);
}

function initSpaceship() {
  const linesEl = document.getElementById('sptLines');
  if (linesEl) linesEl.innerHTML = Array.from({length:15},()=>'<div class="spt-line"></div>').join('');

  document.querySelectorAll('.nav-link, .hero-btns a, .hero-scroll-hint').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      runSpaceship(() => {
        if (target) window.scrollTo({ top: target.offsetTop - 80, behavior: 'instant' });
        document.getElementById('navLinks').classList.remove('open');
        document.getElementById('hamburger').classList.remove('open');
      });
    });
  });
}


/* ─── FILTER WITH ANIMATION ─── */
function initFilter() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      const cards = [...document.querySelectorAll('.news-card')];

      /* Animate out */
      cards.forEach(c => c.classList.add('filter-out'));

      setTimeout(() => {
        let delay = 0;
        cards.forEach(c => {
          const show = cat === 'all' || c.dataset.cat === cat;
          c.classList.toggle('hidden', !show);
          c.classList.remove('filter-out');
          if (show) {
            c.style.transitionDelay = `${delay}ms`;
            delay += 75;
          } else {
            c.style.transitionDelay = '0ms';
          }
        });
        setTimeout(() => cards.forEach(c => { c.style.transitionDelay = ''; }), 600);
      }, 320);
    });
  });
}

/* ─── APPLE-STYLE SCROLL REVEAL ─── */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, ' +
    '.mvv-card, .member-card, .news-card, .poll-card, .event-item, ' +
    '.section-hd, .feat-slide, .cal-widget, .events-panel, ' +
    '.synergy-banner, .hero-stats .stat'
  );

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('revealed');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach((el, i) => {
    /* Add base class if none */
    if (!el.classList.contains('scroll-reveal') &&
        !el.classList.contains('scroll-reveal-left') &&
        !el.classList.contains('scroll-reveal-right') &&
        !el.classList.contains('scroll-reveal-scale')) {
      el.classList.add('scroll-reveal');
    }
    /* Stagger siblings */
    if (el.parentElement) {
      const siblings = [...el.parentElement.children].filter(
        c => c.classList.contains(el.className.split(' ')[0])
      );
      const sibIndex = siblings.indexOf(el);
      if (sibIndex > 0) el.style.transitionDelay = `${sibIndex * 100}ms`;
    }
    obs.observe(el);
  });
}

/* ─── INIT ─── */
/* ─── DEPARTMENTS ─── */
function renderDepartments() {
  const grid = document.getElementById('deptGrid');
  if (!grid) return;
  grid.innerHTML = DEPARTMENTS.map((d, i) => `
    <div class="dept-card scroll-reveal" data-index="${i}"
         style="--dept-color:${d.color};--dept-glow:${d.glow};--delay-i:${i}">
      <div class="dept-icon-wrap" style="background:${d.color};box-shadow:0 0 24px ${d.glow}">
        ${d.icon}
      </div>
      <div class="dept-name">${d.name}</div>
      <div class="dept-slogan-preview">${d.slogan}</div>
      <div class="dept-member-count" style="color:${d.color};border-color:${d.color}44;background:${d.color}15">
        <i class="fas fa-users" style="margin-right:6px"></i>${d.members.length} สมาชิก
      </div>
      <div class="dept-arrow"><i class="fas fa-chevron-right"></i></div>
    </div>`).join('');

  grid.querySelectorAll('.dept-card').forEach((card, i) => {
    card.addEventListener('click', () => openDeptDetail(i));
  });
}

function openDeptDetail(index) {
  const d = DEPARTMENTS[index];
  const overlay = document.getElementById('deptDetail');

  overlay.style.setProperty('--dd-color1', d.color);
  overlay.style.setProperty('--dd-color2', d.color);
  overlay.style.setProperty('--dd-accent', d.color);

  document.getElementById('ddIconWrap').style.cssText =
    `background:linear-gradient(135deg,${d.color},${d.color}bb);box-shadow:0 0 40px ${d.glow}`;
  document.getElementById('ddIcon').className = `fas ${d.iconFA}`;

  document.getElementById('ddTag').textContent = 'ฝ่าย · KWS Student Council';
  document.getElementById('ddTag').style.color = d.color;
  document.getElementById('ddName').textContent = d.name;
  document.getElementById('ddSlogan').textContent = d.slogan;
  document.getElementById('ddSlogan').style.borderLeftColor = d.color;
  document.getElementById('ddSlogan').style.color = d.color;
  document.getElementById('ddDesc').textContent = d.desc;

  document.getElementById('ddPolicies').innerHTML = d.policies.map((p, i) => `
    <div class="dd-policy-item" style="border-left-color:${d.color}">
      <div class="dd-policy-num" style="color:${d.color}">0${i + 1}</div>
      <div class="dd-policy-text">${p}</div>
    </div>`).join('');

  document.getElementById('ddMembers').innerHTML = d.members.map(m => `
    <div class="dd-member-card" style="--dd-accent:${d.color}">
      <div class="dd-member-avatar" style="background:linear-gradient(135deg,${m.color},${m.color}88)">
        ${m.initial}
      </div>
      <div class="dd-member-name">${m.name}</div>
      <div class="dd-member-role">${m.role}</div>
    </div>`).join('');

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function initDeptDetail() {
  document.getElementById('ddBack').addEventListener('click', () => {
    document.getElementById('deptDetail').classList.remove('open');
    document.body.style.overflow = '';
  });
}

function init() {
  initStarfield();
  initAOS();
  initNavbar();
  initCounters();
  initPosterSparkles();
  initSwiper();
  renderNews();
  initFilter();
  renderGallery();
  initLightbox();
  renderPolls();
  initSuggestions();
  initCalendar();
  renderUpcomingEvents();
  initDownloadCal();
  initPortfolioFilter();
  renderCourses();
  renderMembers();
  initMemberDetail();
  renderDepartments();
  initDeptDetail();
  initSpaceship();
  setTimeout(initScrollReveal, 200);
}
document.addEventListener('DOMContentLoaded', init);
