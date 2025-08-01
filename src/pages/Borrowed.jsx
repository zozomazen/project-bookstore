const borrowedBooks = [
  { title: "كتاب تعلم CSS", duration: "7 أيام" },
  { title: "كتاب الشبكات", duration: "14 يوم" },
  { title: "فن اللامبالاة", duration: "10 أيام" },
  { title: "العادات السبع للناس الأكثر فعالية", duration: "12 يوم" },
  { title: "مقدمة في علم الحاسوب", duration: "8 أيام" },
  { title: "الخيميائي", duration: "7 أيام" },
  { title: "البؤساء", duration: "15 يوم" },
  { title: "نظرية الفوضى", duration: "6 أيام" },
  { title: "قواعد العشق الأربعون", duration: "9 أيام" },
  { title: "الذكاء العاطفي", duration: "10 أيام" },
  { title: "تاريخ الفلسفة", duration: "11 يوم" },
  { title: "البرمجة بلغة بايثون", duration: "13 يوم" },
  { title: "الذكاء الاصطناعي للمبتدئين", duration: "10 أيام" },
  { title: "أسرار العقل المليونير", duration: "8 أيام" },
  { title: "علم النفس الحديث", duration: "12 يوم" },
  { title: "قوة الآن", duration: "9 أيام" },
  { title: "كيف تنشئ مشروعك", duration: "11 يوم" },
  { title: "القيادة والإدارة", duration: "10 أيام" },
  { title: "رواية شيفرة دافنشي", duration: "14 يوم" },
  { title: "المخ البشري", duration: "13 يوم" }
];

function Borrowed() {
  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">📗 كتب متاحة للاستعارة</h2>
      <div className="row">
        {borrowedBooks.map((book, index) => (
          <div className="col-sm-6 col-md-4 col-lg-3 mb-3" key={index}>
            <div className="card shadow h-100">
              <div className="card-body d-flex flex-column justify-content-between">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text">مدة الاستعارة: {book.duration}</p>
                <button className="btn btn-success mt-auto">استعارة</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Borrowed;
