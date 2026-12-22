// ده الملف الوحيد اللي محتاج تعدّله عشان تغيّر اللوحات والأسعار.
//
// price:  رقم من غير علامات (مثال: 4200)، أو null = «السعر عند الطلب»
// size:   مثال: "70×50 سم"، أو "" لو مش معروف
// status: "available" متاح | "reserved" محجوز | "sold" تم البيع
// image:  اسم الصورة في فولدر images (محتاجة نسختين: name.jpg و name-thumb.jpg)
// shape:  "portrait" طولية | "landscape" عرضية

const WHATSAPP_NUMBER = "201091812836";

const ARTWORKS = [
  { id: "acrylic-bus",      title: "زحمة المواصلات",   medium: "أكريليك",      size: "", price: null, status: "available", image: "acrylic-bus",      shape: "portrait",  alt: "ركاب واقفين في زحمة أتوبيس وتذاكر متطايرة حواليهم" },
  { id: "acrylic-dinosaur", title: "راعي الديناصور",   medium: "أكريليك",      size: "", price: null, status: "available", image: "acrylic-dinosaur", shape: "portrait",  alt: "راعي بيسحب ديناصور أخضر بين جبال حمرا" },
  { id: "watercolor-thoth", title: "تحوت والميزان",    medium: "ألوان مائية", size: "", price: null, status: "available", image: "watercolor-thoth", shape: "portrait",  alt: "الإله المصري تحوت قدام ميزان وكائن أسطوري" },
  { id: "watercolor-birds", title: "طيور الغروب",      medium: "ألوان مائية", size: "", price: null, status: "available", image: "watercolor-birds", shape: "portrait",  alt: "طيور محلقة قدام قرص الشمس وطيور مائية وسط زهور اللوتس" },
  { id: "gouache-village",  title: "حكاية الريف",      medium: "جواش",         size: "", price: null, status: "available", image: "gouache-village",  shape: "landscape", alt: "فلاح على حمار بعربة في الغيط وبنت بضفيرة ونخل" },
  { id: "pencil-stairs",    title: "سلم البيت القديم", medium: "رصاص",         size: "", price: null, status: "available", image: "pencil-stairs",    shape: "landscape", alt: "سلم حجري وزرع وشجر مرسومين بالرصاص" },
  { id: "oil-tree",         title: "شجرة على البحيرة", medium: "زيت",          size: "", price: null, status: "available", image: "oil-tree",         shape: "landscape", alt: "شجرة كبيرة على ضفة بحيرة وقت الغروب" },
];
