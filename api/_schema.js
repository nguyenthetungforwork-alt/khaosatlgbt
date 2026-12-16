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
   "Ả Rập Xê-út",
   "Afghanistan",
   "Ai Cập",
   "Albania",
   "Algeria",
   "Andorra",
   "Angola",
   "Anguilla",
   "Antigua và Barbuda",
   "Áo",
   "Argentina",
   "Armenia",
   "Aruba",
   "Azerbaijan",
   "Ấn Độ",
   "Ba Lan",
   "Bahamas",
   "Bahrain",
   "Bangladesh",
   "Barbados",
   "Bắc Macedonia",
   "Belarus",
   "Belize",
   "Benin",
   "Bermuda",
   "Bhutan",
   "Bỉ",
   "Bolivia",
   "Bosnia và Herzegovina",
   "Botswana",
   "Bồ Đào Nha",
   "Brazil",
   "Brunei",
   "Bulgaria",
   "Burkina Faso",
   "Burundi",
   "Ca-ri-bê Hà Lan",
   "Các tiểu đảo xa của Hoa Kỳ",
   "Các Tiểu Vương quốc Ả Rập Thống nhất",
   "Cameroon",
   "Campuchia",
   "Canada",
   "Cape Verde",
   "Chad",
   "Chile",
   "Colombia",
   "Comoros",
   "Congo - Brazzaville",
   "Congo - Kinshasa",
   "Costa Rica",
   "Cộng hòa Dominica",
   "Cộng hòa Trung Phi",
   "Côte d’Ivoire",
   "Croatia",
   "Cuba",
   "Curaçao",
   "Djibouti",
   "Dominica",
   "Đài Loan",
   "Đan Mạch",
   "Đảo Bouvet",
   "Đảo Giáng Sinh",
   "Đảo Man",
   "Đảo Norfolk",
   "Đức",
   "Ecuador",
   "El Salvador",
   "Eritrea",
   "Estonia",
   "Eswatini",
   "Ethiopia",
   "Fiji",
   "Gabon",
   "Gambia",
   "Georgia",
   "Ghana",
   "Gibraltar",
   "Greenland",
   "Grenada",
   "Guadeloupe",
   "Guam",
   "Guatemala",
   "Guernsey",
   "Guiana thuộc Pháp",
   "Guinea",
   "Guinea Xích Đạo",
   "Guinea-Bissau",
   "Guyana",
   "Hà Lan",
   "Haiti",
   "Hàn Quốc",
   "Hoa Kỳ",
   "Honduras",
   "Hồng Kông (Trung Quốc)",
   "Hungary",
   "Hy Lạp",
   "Iceland",
   "Indonesia",
   "Iran",
   "Iraq",
   "Ireland",
   "Israel",
   "Italy",
   "Jamaica",
   "Jersey",
   "Jordan",
   "Kazakhstan",
   "Kenya",
   "Kiribati",
   "Kosovo",
   "Kuwait",
   "Kyrgyzstan",
   "Lãnh thổ Ấn Độ Dương thuộc Anh",
   "Lãnh thổ phía Nam Thuộc Pháp",
   "Lào",
   "Latvia",
   "Lesotho",
   "Li-băng",
   "Liberia",
   "Libya",
   "Liechtenstein",
   "Litva",
   "Luxembourg",
   "Ma Cao (Trung Quốc)",
   "Ma-rốc",
   "Madagascar",
   "Malawi",
   "Malaysia",
   "Maldives",
   "Mali",
   "Malta",
   "Martinique",
   "Mauritania",
   "Mauritius",
   "Mayotte",
   "Mexico",
   "Micronesia",
   "Moldova",
   "Monaco",
   "Montenegro",
   "Montserrat",
   "Mozambique",
   "Mông Cổ",
   "Myanmar (Miến Điện)",
   "Na Uy",
   "Nam Cực",
   "Nam Georgia & Quần đảo Nam Sandwich",
   "Nam Phi",
   "Nam Sudan",
   "Namibia",
   "Nauru",
   "Nepal",
   "New Caledonia",
   "New Zealand",
   "Nga",
   "Nhật Bản",
   "Nicaragua",
   "Niger",
   "Nigeria",
   "Niue",
   "Oman",
   "Pakistan",
   "Palau",
   "Palestine",
   "Panama",
   "Papua New Guinea",
   "Paraguay",
   "Peru",
   "Pháp",
   "Phần Lan",
   "Philippines",
   "Polynesia thuộc Pháp",
   "Puerto Rico",
   "Qatar",
   "Quần đảo Åland",
   "Quần đảo Bắc Mariana",
   "Quần đảo Cayman",
   "Quần đảo Cocos (Keeling)",
   "Quần đảo Cook",
   "Quần đảo Falkland",
   "Quần đảo Faroe",
   "Quần đảo Heard và McDonald",
   "Quần đảo Marshall",
   "Quần đảo Pitcairn",
   "Quần đảo Solomon",
   "Quần đảo Turks và Caicos",
   "Quần đảo Virgin thuộc Anh",
   "Quần đảo Virgin thuộc Hoa Kỳ",
   "Réunion",
   "Romania",
   "Rwanda",
   "Saint Pierre và Miquelon",
   "Samoa",
   "Samoa thuộc Mỹ",
   "San Marino",
   "São Tomé và Príncipe",
   "Séc",
   "Senegal",
   "Serbia",
   "Seychelles",
   "Sierra Leone",
   "Singapore",
   "Sint Maarten",
   "Síp",
   "Slovakia",
   "Slovenia",
   "Somalia",
   "Sri Lanka",
   "St. Barthélemy",
   "St. Helena",
   "St. Kitts và Nevis",
   "St. Lucia",
   "St. Martin",
   "St. Vincent và Grenadines",
   "Sudan",
   "Suriname",
   "Svalbard và Jan Mayen",
   "Syria",
   "Tajikistan",
   "Tanzania",
   "Tây Ban Nha",
   "Tây Sahara",
   "Thái Lan",
   "Thành Vatican",
   "Thổ Nhĩ Kỳ",
   "Thụy Điển",
   "Thụy Sĩ",
   "Timor-Leste",
   "Togo",
   "Tokelau",
   "Tonga",
   "Triều Tiên",
   "Trinidad và Tobago",
   "Trung Quốc",
   "Tunisia",
   "Turkmenistan",
   "Tuvalu",
   "Úc",
   "Uganda",
   "Ukraina",
   "Uruguay",
   "Uzbekistan",
   "Vanuatu",
   "Venezuela",
   "Vương quốc Anh",
   "Wallis và Futuna",
   "Yemen",
   "Zambia",
   "Zimbabwe",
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
