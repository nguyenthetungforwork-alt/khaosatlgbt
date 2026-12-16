// Tự sinh từ danh sách câu hỏi trong src/app.js (node tools/gen-schema.js). Máy chủ dùng để chỉ nhận đáp án hợp lệ.
module.exports = {
 "name": {
  "t": "short",
  "s": "A"
 },
 "q1": {
  "t": "single",
  "s": "A",
  "o": [
   "Người mua",
   "Người bán",
   "Cả hai",
   "Chỉ xem thử"
  ]
 },
 "age": {
  "t": "single",
  "s": "A",
  "o": [
   "Dưới 18",
   "18–24",
   "25–34",
   "35–44",
   "45–54",
   "55 trở lên"
  ]
 },
 "country": {
  "t": "select",
  "s": "A",
  "o": [
   "Việt Nam",
   "Trung Quốc",
   "Đài Loan",
   "Hàn Quốc",
   "Nhật Bản",
   "Thái Lan",
   "Lào",
   "Campuchia",
   "Singapore",
   "Malaysia",
   "Indonesia",
   "Philippines",
   "Ấn Độ",
   "Úc",
   "Hoa Kỳ",
   "Canada",
   "Anh",
   "Pháp",
   "Đức",
   "Nga",
   "Khác"
  ],
  "d": "Khác"
 },
 "born": {
  "t": "select",
  "s": "A",
  "o": [
   "Hà Nội",
   "TP. Hồ Chí Minh",
   "Hải Phòng",
   "Đà Nẵng",
   "Cần Thơ",
   "Huế",
   "An Giang",
   "Bắc Ninh",
   "Cà Mau",
   "Cao Bằng",
   "Đắk Lắk",
   "Điện Biên",
   "Đồng Nai",
   "Đồng Tháp",
   "Gia Lai",
   "Hà Tĩnh",
   "Hưng Yên",
   "Khánh Hòa",
   "Lai Châu",
   "Lâm Đồng",
   "Lạng Sơn",
   "Lào Cai",
   "Nghệ An",
   "Ninh Bình",
   "Phú Thọ",
   "Quảng Ngãi",
   "Quảng Ninh",
   "Quảng Trị",
   "Sơn La",
   "Tây Ninh",
   "Thái Nguyên",
   "Thanh Hóa",
   "Tuyên Quang",
   "Vĩnh Long",
   "Ngoài Việt Nam"
  ],
  "when": [
   [
    [
     "country",
     [
      "Việt Nam"
     ]
    ]
   ]
  ]
 },
 "q2": {
  "t": "multi",
  "s": "A",
  "o": [
   "Điện thoại",
   "Máy tính bảng",
   "Máy tính"
  ]
 },
 "q3": {
  "t": "single",
  "s": "A",
  "o": [
   "Tiếng Việt",
   "English",
   "中文"
  ]
 },
 "q4": {
  "t": "scale",
  "s": "B"
 },
 "q5": {
  "t": "scale",
  "s": "B"
 },
 "q6": {
  "t": "scale",
  "s": "B"
 },
 "q7": {
  "t": "single",
  "s": "B",
  "o": [
   "Có",
   "Không"
  ],
  "d": "Có",
  "when": [
   [
    [
     "q2",
     [
      "Điện thoại",
      "Máy tính bảng"
     ]
    ]
   ]
  ]
 },
 "q8": {
  "t": "scale",
  "s": "C"
 },
 "q9": {
  "t": "scale",
  "s": "C"
 },
 "q10": {
  "t": "short",
  "s": "C",
  "opt": 1
 },
 "q11": {
  "t": "scale",
  "s": "C"
 },
 "q13": {
  "t": "single",
  "s": "D",
  "o": [
   "Thành công",
   "Thử nhưng không được",
   "Chưa thử"
  ]
 },
 "q12": {
  "t": "scale",
  "s": "D",
  "when": [
   [
    [
     "q13",
     [
      "Thành công",
      "Thử nhưng không được"
     ]
    ]
   ]
  ]
 },
 "q14": {
  "t": "single",
  "s": "D",
  "o": [
   "Thêm vào giỏ",
   "Điền địa chỉ",
   "Chọn vận chuyển",
   "Thanh toán",
   "Xác nhận đơn",
   "Khác"
  ],
  "d": "Khác",
  "when": [
   [
    [
     "q13",
     [
      "Thử nhưng không được"
     ]
    ]
   ]
  ]
 },
 "q15": {
  "t": "single",
  "s": "D",
  "o": [
   "Tiền mặt khi nhận hàng",
   "Chuyển khoản VietQR"
  ],
  "note": 1,
  "noteOpt": 1,
  "when": [
   [
    [
     "q13",
     [
      "Thành công"
     ]
    ]
   ],
   [
    [
     "q13",
     [
      "Thử nhưng không được"
     ]
    ],
    [
     "q14",
     [
      "Thanh toán",
      "Xác nhận đơn",
      "Khác"
     ]
    ]
   ]
  ]
 },
 "q16": {
  "t": "single",
  "s": "D",
  "o": [
   "Đúng",
   "Cao hơn",
   "Không rõ"
  ],
  "when": [
   [
    [
     "q13",
     [
      "Thành công"
     ]
    ]
   ],
   [
    [
     "q13",
     [
      "Thử nhưng không được"
     ]
    ],
    [
     "q14",
     [
      "Chọn vận chuyển",
      "Thanh toán",
      "Xác nhận đơn",
      "Khác"
     ]
    ]
   ]
  ]
 },
 "q17": {
  "t": "single",
  "s": "E",
  "o": [
   "Email + mật khẩu",
   "Google",
   "Facebook",
   "Chưa đăng nhập"
  ]
 },
 "q18": {
  "t": "single",
  "s": "E",
  "o": [
   "Có",
   "Không"
  ],
  "d": "Có"
 },
 "q19": {
  "t": "single",
  "s": "E",
  "o": [
   "Được",
   "Không được",
   "Chưa dùng"
  ]
 },
 "q20": {
  "t": "scale",
  "s": "E"
 },
 "ai": {
  "t": "single",
  "s": "F",
  "o": [
   "Đã dùng",
   "Chưa dùng"
  ]
 },
 "q21": {
  "t": "scale",
  "s": "F",
  "when": [
   [
    [
     "ai",
     [
      "Đã dùng"
     ]
    ]
   ]
  ]
 },
 "q22": {
  "t": "scale",
  "s": "F",
  "when": [
   [
    [
     "ai",
     [
      "Đã dùng"
     ]
    ]
   ]
  ]
 },
 "q23": {
  "t": "single",
  "s": "F",
  "o": [
   "Có",
   "Một phần",
   "Không"
  ],
  "when": [
   [
    [
     "ai",
     [
      "Đã dùng"
     ]
    ]
   ]
  ]
 },
 "q24": {
  "t": "single",
  "s": "F",
  "o": [
   "Được",
   "Không được",
   "Chưa thử"
  ]
 },
 "q25": {
  "t": "short",
  "s": "F",
  "opt": 1,
  "when": [
   [
    [
     "ai",
     [
      "Đã dùng"
     ]
    ]
   ]
  ]
 },
 "q26": {
  "t": "scale",
  "s": "G"
 },
 "q27": {
  "t": "scale",
  "s": "G",
  "note": 1,
  "noteOpt": 1
 },
 "q28": {
  "t": "long",
  "s": "H",
  "opt": 1
 },
 "q29": {
  "t": "nps",
  "s": "H"
 },
 "q30": {
  "t": "short",
  "s": "H",
  "opt": 1
 }
};
