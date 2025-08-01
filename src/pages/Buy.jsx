const buyBooks = [
  { title: "تعلم React", price: "120 جنيه" ,image: "../images/download (1).png"},
  { title: "إتقان JavaScript", price: "100 جنيه" , image:"../images/download.png"},
  { title: "مقدمة في بايثون", price: "90 جنيه" },
  { title: "فن التصميم", price: "85 جنيه" },
  { title: "البرمجة بلغة Java", price: "110 جنيه" },
  { title: "الخوارزميات وهياكل البيانات", price: "130 جنيه" },
  { title: "بناء تطبيقات الويب", price: "115 جنيه" },
  { title: "الذكاء الاصطناعي", price: "140 جنيه" },
  { title: "أساسيات قواعد البيانات", price: "95 جنيه" },
  { title: "أسرار CSS", price: "80 جنيه" },
  { title: "Node.js للمبتدئين", price: "105 جنيه" },
  { title: "تطوير واجهات المستخدم", price: "120 جنيه" },
  { title: "برمجة الشبكات", price: "110 جنيه" },
  { title: "أنظمة التشغيل", price: "100 جنيه" },
  { title: "Machine Learning", price: "150 جنيه" },
  { title: "UI/UX Design", price: "95 جنيه" },
  { title: "أمن المعلومات", price: "125 جنيه" },
  { title: "Git و GitHub", price: "85 جنيه" },
  { title: "أساسيات الحوسبة", price: "75 جنيه" },
  { title: "البرمجة الكائنية", price: "115 جنيه" }
];

function Buy({ addToCart }) {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">📘 كتب للبيع</h2>
      <div className="row">
        {buyBooks.map((book, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card shadow">
              <img src={book.image} className="card-img-top" alt={book.title} />
              <div className="card-body">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text">السعر: {book.price}</p>
                <button
                  className="btn btn-primary"
                  onClick={() => addToCart(book)}
                >
                  شراء
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Buy;
