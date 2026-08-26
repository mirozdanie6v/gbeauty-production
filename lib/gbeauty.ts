export type Lang = "RU" | "EN" | "VI";
export type Service = {
  id: string;
  name: Record<Lang,string>;
  desc: Record<Lang,string>;
  image: string;
};

export const services: Service[] = [
  {
    id: "hifu",
    name: { RU: "HIFU Ultraformer", EN: "HIFU Ultraformer", VI: "HIFU Ultraformer" },
    desc: {
      RU: "Лифтинг лица и работа с локальными зонами без хирургического вмешательства.",
      EN: "Non-surgical lifting for the face and selected local areas.",
      VI: "Nâng cơ không phẫu thuật cho khuôn mặt và các vùng được lựa chọn."
    },
    image: "https://gbeautynhatrang.com/wp-content/uploads/2025/03/tre-hoa-da-UltraFormer-3-1.jpg"
  },
  {
    id: "ha-collagen",
    name: { RU: "HA Collagen", EN: "HA Collagen", VI: "HA Collagen" },
    desc: {
      RU: "Эстетическая коррекция и программы улучшения качества кожи.",
      EN: "Aesthetic correction and skin-quality improvement programs.",
      VI: "Chương trình cải thiện chất lượng da và điều chỉnh thẩm mỹ."
    },
    image: "https://gbeautynhatrang.com/wp-content/uploads/2022/09/pr-21.jpg"
  },
  {
    id: "bio-cell",
    name: { RU: "Bio Cell", EN: "Bio Cell", VI: "Bio Cell" },
    desc: {
      RU: "Уход за кожей и зоной вокруг глаз, восстановительные программы.",
      EN: "Skin and eye-area care with restorative programs.",
      VI: "Chăm sóc da và vùng mắt với các liệu trình phục hồi."
    },
    image: "https://gbeautynhatrang.com/wp-content/uploads/2025/03/196478290_120239733588027_4910688568164863895_n.jpg"
  },
  {
    id: "wrinkles",
    name: { RU: "Коррекция морщин", EN: "Wrinkle correction", VI: "Cải thiện nếp nhăn" },
    desc: {
      RU: "Индивидуальный подбор программы после консультации специалиста.",
      EN: "A personalized program selected after a specialist consultation.",
      VI: "Liệu trình cá nhân hóa sau khi tư vấn với chuyên gia."
    },
    image: "https://gbeautynhatrang.com/wp-content/uploads/2022/09/pr-22.png"
  }
];

export const ui = {
  RU: {
    navServices:"Услуги", navAbout:"О клинике", navSpecialist:"Специалист", navContacts:"Контакты", book:"Записаться",
    eyebrow:"ЭСТЕТИЧЕСКАЯ КЛИНИКА · NHA TRANG", hero1:"Красота, которая выглядит", hero2:"естественно",
    heroText:"Современные эстетические технологии G‑Beauty в Viễn Triều: персональная консультация, понятный план и сопровождение до и после процедуры.",
    choose:"Подобрать процедуру", openMini:"Открыть Mini App", popular:"Популярные услуги", directions:"НАПРАВЛЕНИЯ",
    aboutTitle:"Персональный подход и современные технологии", aboutText:"G‑Beauty развивает эстетическое направление в Нячанге и строит сервис вокруг консультации, выбора технологии и сопровождения клиента.",
    how:"КАК ЭТО РАБОТАЕТ", flow:"От запроса до результата", specialist:"СПЕЦИАЛИСТ", booking:"ЗАПИСЬ", bookingTitle:"Подберём удобное время",
    bookingText:"Оставьте контакт — администратор уточнит процедуру и подтвердит запись.", service:"Услуга", name:"Имя", contact:"Телефон / Telegram",
    send:"Отправить заявку", sent:"Демо-заявка создана. Она появилась в demo-admin на этом устройстве.", miniHello:"Здравствуйте", miniSub:"Что хотите сделать сегодня?",
    consultant:"Консультант", admin:"Demo admin", back:"Назад", chooseService:"Выбрать", time:"Время", confirm:"Подтвердить запись", confirmed:"Демо-запись создана",
    disclaimer:"Демо-консультант не ставит диагноз и не заменяет очную консультацию специалиста.", askPlaceholder:"Например: что подойдёт для лифтинга?", ask:"Спросить",
    adminTitle:"G‑Beauty · Demo Admin", requests:"Заявки", noRequests:"Пока нет локальных демо-заявок.", clear:"Очистить демо-данные", broadcast:"Рассылка", broadcastHint:"Демо интерфейс — отправка сообщений не выполняется.",
  },
  EN: {
    navServices:"Services", navAbout:"About", navSpecialist:"Specialist", navContacts:"Contacts", book:"Book",
    eyebrow:"AESTHETIC CLINIC · NHA TRANG", hero1:"Beauty that looks", hero2:"natural",
    heroText:"Modern G‑Beauty aesthetic technologies in Viễn Triều: personal consultation, a clear plan and support before and after treatment.",
    choose:"Choose a treatment", openMini:"Open Mini App", popular:"Popular services", directions:"SERVICES",
    aboutTitle:"Personal approach and modern technologies", aboutText:"G‑Beauty develops aesthetic care in Nha Trang around consultation, technology selection and ongoing client support.",
    how:"HOW IT WORKS", flow:"From request to result", specialist:"SPECIALIST", booking:"BOOKING", bookingTitle:"Choose a convenient time",
    bookingText:"Leave your contact details and the administrator will confirm the service and appointment.", service:"Service", name:"Name", contact:"Phone / Telegram",
    send:"Send request", sent:"Demo request created. It is now visible in demo-admin on this device.", miniHello:"Hello", miniSub:"What would you like to do today?",
    consultant:"Consultant", admin:"Demo admin", back:"Back", chooseService:"Choose", time:"Time", confirm:"Confirm booking", confirmed:"Demo booking created",
    disclaimer:"The demo consultant does not diagnose and does not replace an in-person specialist consultation.", askPlaceholder:"For example: what can help with lifting?", ask:"Ask",
    adminTitle:"G‑Beauty · Demo Admin", requests:"Requests", noRequests:"No local demo requests yet.", clear:"Clear demo data", broadcast:"Broadcast", broadcastHint:"Demo interface — no messages are actually sent.",
  },
  VI: {
    navServices:"Dịch vụ", navAbout:"Về G‑Beauty", navSpecialist:"Chuyên gia", navContacts:"Liên hệ", book:"Đặt lịch",
    eyebrow:"THẨM MỸ · NHA TRANG", hero1:"Vẻ đẹp trông thật", hero2:"tự nhiên",
    heroText:"Công nghệ thẩm mỹ hiện đại của G‑Beauty tại Viễn Triều: tư vấn cá nhân, kế hoạch rõ ràng và đồng hành trước và sau liệu trình.",
    choose:"Chọn liệu trình", openMini:"Mở Mini App", popular:"Dịch vụ nổi bật", directions:"DỊCH VỤ",
    aboutTitle:"Cá nhân hóa và công nghệ hiện đại", aboutText:"G‑Beauty phát triển dịch vụ thẩm mỹ tại Nha Trang dựa trên tư vấn, lựa chọn công nghệ phù hợp và đồng hành cùng khách hàng.",
    how:"QUY TRÌNH", flow:"Từ nhu cầu đến kết quả", specialist:"CHUYÊN GIA", booking:"ĐẶT LỊCH", bookingTitle:"Chọn thời gian thuận tiện",
    bookingText:"Để lại thông tin liên hệ — quản trị viên sẽ xác nhận dịch vụ và lịch hẹn.", service:"Dịch vụ", name:"Tên", contact:"Điện thoại / Telegram",
    send:"Gửi yêu cầu", sent:"Yêu cầu demo đã được tạo và hiển thị trong demo-admin trên thiết bị này.", miniHello:"Xin chào", miniSub:"Bạn muốn làm gì hôm nay?",
    consultant:"Tư vấn", admin:"Demo admin", back:"Quay lại", chooseService:"Chọn", time:"Thời gian", confirm:"Xác nhận đặt lịch", confirmed:"Đã tạo lịch hẹn demo",
    disclaimer:"Tư vấn demo không chẩn đoán và không thay thế tư vấn trực tiếp với chuyên gia.", askPlaceholder:"Ví dụ: liệu trình nào phù hợp để nâng cơ?", ask:"Hỏi",
    adminTitle:"G‑Beauty · Demo Admin", requests:"Yêu cầu", noRequests:"Chưa có yêu cầu demo cục bộ.", clear:"Xóa dữ liệu demo", broadcast:"Tin nhắn", broadcastHint:"Giao diện demo — không có tin nhắn nào được gửi thực tế.",
  }
} as const;

export const steps = {
  RU:[["01","Консультация","Специалист уточняет запрос и ожидаемый результат."],["02","План","Подбирается технология и последовательность процедур."],["03","Процедура","Работа проводится по согласованному плану."],["04","Сопровождение","После визита клиент получает рекомендации."]],
  EN:[["01","Consultation","The specialist clarifies your goals and expected result."],["02","Plan","A suitable technology and sequence are selected."],["03","Treatment","The procedure follows the agreed plan."],["04","Follow-up","You receive aftercare recommendations."]],
  VI:[["01","Tư vấn","Chuyên gia làm rõ nhu cầu và kết quả mong muốn."],["02","Kế hoạch","Lựa chọn công nghệ và trình tự phù hợp."],["03","Liệu trình","Thực hiện theo kế hoạch đã thống nhất."],["04","Theo dõi","Khách hàng nhận hướng dẫn chăm sóc sau liệu trình."]]
} as const;

export function browserLang(language?: string): Lang {
  const value = (language ?? "").toLowerCase();
  if (value.startsWith("vi")) return "VI";
  if (value.startsWith("en")) return "EN";
  return "RU";
}

export type Booking = { id:string; createdAt:string; service:string; name:string; contact:string; time?:string };
const KEY = "gbeauty-demo-bookings-v1";
export function readBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try { const data = JSON.parse(localStorage.getItem(KEY) ?? "[]") as Booking[]; return Array.isArray(data) ? data : []; } catch { return []; }
}
export function saveBooking(input: Omit<Booking,"id"|"createdAt">): Booking {
  const booking: Booking = { ...input, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  localStorage.setItem(KEY, JSON.stringify([booking, ...readBookings()].slice(0,100)));
  window.dispatchEvent(new Event("gbeauty:bookings"));
  return booking;
}
export function clearBookings(){ if(typeof window!=="undefined"){ localStorage.removeItem(KEY); window.dispatchEvent(new Event("gbeauty:bookings")); } }
