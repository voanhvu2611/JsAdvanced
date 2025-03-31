const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");

app.use(cors());
app.use(bodyParser.json());

// Dữ liệu mẫu
const locations = [
    {
        id: 1,
        city: "Hà Nội",
        districts: [
            {
                name: "Quận Hoàn Kiếm",
                wards: ["Phường Hàng Trống", "Phường Hàng Bạc"]
            },
            {
                name: "Quận Đống Đa",
                wards: ["Phường Cát Linh", "Phường Khâm Thiên"]
            }
        ]
    },
    {
        id: 2,
        city: "Hồ Chí Minh",
        districts: [
            {
                name: "Quận 1",
                wards: ["Phường Bến Nghé", "Phường Đa Kao"]
            },
            {
                name: "Quận 3",
                wards: ["Phường Võ Thị Sáu", "Phường Nguyễn Đình Chiểu"]
            }
        ]
    }
];

// Lấy danh sách thành phố
app.get("/cities", (req, res) => {
    const cities = locations.map(location => location.city);
    res.json(cities);
});

// Lấy quận/huyện theo thành phố
app.get("/districts/:city", (req, res) => {
    const city = req.params.city;
    const location = locations.find(location => location.city === city);

    if (!location) {
        return res.status(404).json({ message: "Thành phố không tồn tại" });
    }

    res.json(location.districts);
});

// Lấy phường/xã theo quận
app.get("/wards/:city/:district", (req, res) => {
    const { city, district } = req.params;
    const location = locations.find(location => location.city === city);

    if (!location) {
        return res.status(404).json({ message: "Thành phố không tồn tại" });
    }

    const districtInfo = location.districts.find(d => d.name === district);

    if (!districtInfo) {
        return res.status(404).json({ message: "Quận không tồn tại" });
    }

    res.json(districtInfo.wards);
});

// Khởi chạy server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
