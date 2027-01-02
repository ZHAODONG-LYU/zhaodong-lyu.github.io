// ===== Photography Data =====
// 当前批次照片的 theme（地点），与页面上 Filter by Theme 选项一致。运行 scripts/generate_photography_data.py 时会读取此值。
const PHOTOGRAPHY_DEFAULT_THEME = "Singapore";

// 每张图：id, title, theme, date, year, month, thumb, image。theme 可选值见上方注释或页面的 Filter by Theme。
// 添加新图：1) 把图片放到 assets/images/photography/  2) 运行 python3 scripts/generate_photography_data.py --update（自动生成 WebP 缩略图与高清图）
const photographyData = [
    {
        id: 1,
        title: "DSC01015",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01015.webp",
        image: "assets/images/photography/webp/DSC01015.webp"
    },
    {
        id: 2,
        title: "DSC01016",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01016.webp",
        image: "assets/images/photography/webp/DSC01016.webp"
    },
    {
        id: 3,
        title: "DSC01017",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01017.webp",
        image: "assets/images/photography/webp/DSC01017.webp"
    },
    {
        id: 4,
        title: "DSC01018",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01018.webp",
        image: "assets/images/photography/webp/DSC01018.webp"
    },
    {
        id: 5,
        title: "DSC01019",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01019.webp",
        image: "assets/images/photography/webp/DSC01019.webp"
    },
    {
        id: 6,
        title: "DSC01020",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01020.webp",
        image: "assets/images/photography/webp/DSC01020.webp"
    },
    {
        id: 7,
        title: "DSC01021",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01021.webp",
        image: "assets/images/photography/webp/DSC01021.webp"
    },
    {
        id: 8,
        title: "DSC01022",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01022.webp",
        image: "assets/images/photography/webp/DSC01022.webp"
    },
    {
        id: 9,
        title: "DSC01023",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01023.webp",
        image: "assets/images/photography/webp/DSC01023.webp"
    },
    {
        id: 10,
        title: "DSC01024",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01024.webp",
        image: "assets/images/photography/webp/DSC01024.webp"
    },
    {
        id: 11,
        title: "DSC01025",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01025.webp",
        image: "assets/images/photography/webp/DSC01025.webp"
    },
    {
        id: 12,
        title: "DSC01027",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01027.webp",
        image: "assets/images/photography/webp/DSC01027.webp"
    },
    {
        id: 13,
        title: "DSC01028",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01028.webp",
        image: "assets/images/photography/webp/DSC01028.webp"
    },
    {
        id: 14,
        title: "DSC01029",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01029.webp",
        image: "assets/images/photography/webp/DSC01029.webp"
    },
    {
        id: 15,
        title: "DSC01033",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01033.webp",
        image: "assets/images/photography/webp/DSC01033.webp"
    },
    {
        id: 16,
        title: "DSC01034",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01034.webp",
        image: "assets/images/photography/webp/DSC01034.webp"
    },
    {
        id: 17,
        title: "DSC01035",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01035.webp",
        image: "assets/images/photography/webp/DSC01035.webp"
    },
    {
        id: 18,
        title: "DSC01037",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01037.webp",
        image: "assets/images/photography/webp/DSC01037.webp"
    },
    {
        id: 19,
        title: "DSC01039",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01039.webp",
        image: "assets/images/photography/webp/DSC01039.webp"
    },
    {
        id: 20,
        title: "DSC01040",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01040.webp",
        image: "assets/images/photography/webp/DSC01040.webp"
    },
    {
        id: 21,
        title: "DSC01041",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01041.webp",
        image: "assets/images/photography/webp/DSC01041.webp"
    },
    {
        id: 22,
        title: "DSC01043",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01043.webp",
        image: "assets/images/photography/webp/DSC01043.webp"
    },
    {
        id: 23,
        title: "DSC01044",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01044.webp",
        image: "assets/images/photography/webp/DSC01044.webp"
    },
    {
        id: 24,
        title: "DSC01048",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01048.webp",
        image: "assets/images/photography/webp/DSC01048.webp"
    },
    {
        id: 25,
        title: "DSC01049",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01049.webp",
        image: "assets/images/photography/webp/DSC01049.webp"
    },
    {
        id: 26,
        title: "DSC01050",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01050.webp",
        image: "assets/images/photography/webp/DSC01050.webp"
    },
    {
        id: 27,
        title: "DSC01051",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01051.webp",
        image: "assets/images/photography/webp/DSC01051.webp"
    },
    {
        id: 28,
        title: "DSC01052",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01052.webp",
        image: "assets/images/photography/webp/DSC01052.webp"
    },
    {
        id: 29,
        title: "DSC01053",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01053.webp",
        image: "assets/images/photography/webp/DSC01053.webp"
    },
    {
        id: 30,
        title: "DSC01054",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01054.webp",
        image: "assets/images/photography/webp/DSC01054.webp"
    },
    {
        id: 31,
        title: "DSC01056",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01056.webp",
        image: "assets/images/photography/webp/DSC01056.webp"
    },
    {
        id: 32,
        title: "DSC01058",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01058.webp",
        image: "assets/images/photography/webp/DSC01058.webp"
    },
    {
        id: 33,
        title: "DSC01077",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01077.webp",
        image: "assets/images/photography/webp/DSC01077.webp"
    },
    {
        id: 34,
        title: "DSC01079",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01079.webp",
        image: "assets/images/photography/webp/DSC01079.webp"
    },
    {
        id: 35,
        title: "DSC01114",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01114.webp",
        image: "assets/images/photography/webp/DSC01114.webp"
    },
    {
        id: 36,
        title: "DSC01119",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01119.webp",
        image: "assets/images/photography/webp/DSC01119.webp"
    },
    {
        id: 37,
        title: "DSC01120",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01120.webp",
        image: "assets/images/photography/webp/DSC01120.webp"
    },
    {
        id: 38,
        title: "DSC01121",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01121.webp",
        image: "assets/images/photography/webp/DSC01121.webp"
    },
    {
        id: 39,
        title: "DSC01124",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01124.webp",
        image: "assets/images/photography/webp/DSC01124.webp"
    },
    {
        id: 40,
        title: "DSC01128",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01128.webp",
        image: "assets/images/photography/webp/DSC01128.webp"
    },
    {
        id: 41,
        title: "DSC01131",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01131.webp",
        image: "assets/images/photography/webp/DSC01131.webp"
    },
    {
        id: 42,
        title: "DSC01133",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01133.webp",
        image: "assets/images/photography/webp/DSC01133.webp"
    },
    {
        id: 43,
        title: "DSC01134",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01134.webp",
        image: "assets/images/photography/webp/DSC01134.webp"
    },
    {
        id: 44,
        title: "DSC01140",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01140.webp",
        image: "assets/images/photography/webp/DSC01140.webp"
    },
    {
        id: 45,
        title: "DSC01144",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01144.webp",
        image: "assets/images/photography/webp/DSC01144.webp"
    },
    {
        id: 46,
        title: "DSC01157",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01157.webp",
        image: "assets/images/photography/webp/DSC01157.webp"
    },
    {
        id: 47,
        title: "DSC01158",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01158.webp",
        image: "assets/images/photography/webp/DSC01158.webp"
    },
    {
        id: 48,
        title: "DSC01162",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01162.webp",
        image: "assets/images/photography/webp/DSC01162.webp"
    },
    {
        id: 49,
        title: "DSC01163",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01163.webp",
        image: "assets/images/photography/webp/DSC01163.webp"
    },
    {
        id: 50,
        title: "DSC01166",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01166.webp",
        image: "assets/images/photography/webp/DSC01166.webp"
    },
    {
        id: 51,
        title: "DSC01268",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01268.webp",
        image: "assets/images/photography/webp/DSC01268.webp"
    },
    {
        id: 52,
        title: "IMG_1426",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/IMG_1426.webp",
        image: "assets/images/photography/webp/IMG_1426.webp"
    },
    {
        id: 53,
        title: "DSC01417",
        theme: "Singapore",
        date: "2024-05-20",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01417.webp",
        image: "assets/images/photography/webp/DSC01417.webp"
    },
    {
        id: 54,
        title: "DSC01429",
        theme: "Singapore",
        date: "2024-05-20",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01429.webp",
        image: "assets/images/photography/webp/DSC01429.webp"
    },
    {
        id: 55,
        title: "IMG_2044",
        theme: "Singapore",
        date: "2024-05-23",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/IMG_2044.webp",
        image: "assets/images/photography/webp/IMG_2044.webp"
    },
    {
        id: 56,
        title: "IMG_2049",
        theme: "Singapore",
        date: "2024-05-23",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/IMG_2049.webp",
        image: "assets/images/photography/webp/IMG_2049.webp"
    },
    {
        id: 57,
        title: "59121718034434_.pic_hd",
        theme: "Shanghai",
        date: "2024-06-10",
        year: 2024,
        month: 6,
        thumb: "assets/images/photography/thumbs/59121718034434_.pic_hd.webp",
        image: "assets/images/photography/webp/59121718034434_.pic_hd.webp"
    },
    {
        id: 58,
        title: "DSC01541",
        theme: "Shanghai",
        date: "2024-06-10",
        year: 2024,
        month: 6,
        thumb: "assets/images/photography/thumbs/DSC01541.webp",
        image: "assets/images/photography/webp/DSC01541.webp"
    },
    {
        id: 59,
        title: "DSC01606",
        theme: "Shanghai",
        date: "2024-07-04",
        year: 2024,
        month: 7,
        thumb: "assets/images/photography/thumbs/DSC01606.webp",
        image: "assets/images/photography/webp/DSC01606.webp"
    },
    {
        id: 60,
        title: "DSC01607",
        theme: "Shanghai",
        date: "2024-07-04",
        year: 2024,
        month: 7,
        thumb: "assets/images/photography/thumbs/DSC01607.webp",
        image: "assets/images/photography/webp/DSC01607.webp"
    },
    {
        id: 61,
        title: "DSC02239",
        theme: "Shanghai",
        date: "2024-09-13",
        year: 2024,
        month: 9,
        thumb: "assets/images/photography/thumbs/DSC02239.webp",
        image: "assets/images/photography/webp/DSC02239.webp"
    },
    {
        id: 62,
        title: "DSC02254",
        theme: "Shanghai",
        date: "2024-09-14",
        year: 2024,
        month: 9,
        thumb: "assets/images/photography/thumbs/DSC02254.webp",
        image: "assets/images/photography/webp/DSC02254.webp"
    },
    {
        id: 63,
        title: "DSC02303",
        theme: "Shanghai",
        date: "2024-09-17",
        year: 2024,
        month: 9,
        thumb: "assets/images/photography/thumbs/DSC02303.webp",
        image: "assets/images/photography/webp/DSC02303.webp"
    },
    {
        id: 64,
        title: "DSC02349",
        theme: "Shanghai",
        date: "2024-09-17",
        year: 2024,
        month: 9,
        thumb: "assets/images/photography/thumbs/DSC02349.webp",
        image: "assets/images/photography/webp/DSC02349.webp"
    },
    {
        id: 65,
        title: "DSC02362",
        theme: "Shanghai",
        date: "2024-09-17",
        year: 2024,
        month: 9,
        thumb: "assets/images/photography/thumbs/DSC02362.webp",
        image: "assets/images/photography/webp/DSC02362.webp"
    },
    {
        id: 66,
        title: "DSC02367",
        theme: "Shanghai",
        date: "2024-09-17",
        year: 2024,
        month: 9,
        thumb: "assets/images/photography/thumbs/DSC02367.webp",
        image: "assets/images/photography/webp/DSC02367.webp"
    },
    {
        id: 67,
        title: "IMG_3381",
        theme: "Shanghai",
        date: "2024-10-02",
        year: 2024,
        month: 10,
        thumb: "assets/images/photography/thumbs/IMG_3381.webp",
        image: "assets/images/photography/webp/IMG_3381.webp"
    },
    {
        id: 68,
        title: "DSC02600",
        theme: "Shanghai",
        date: "2024-10-04",
        year: 2024,
        month: 10,
        thumb: "assets/images/photography/thumbs/DSC02600.webp",
        image: "assets/images/photography/webp/DSC02600.webp"
    },
    {
        id: 69,
        title: "DSC02613",
        theme: "Shanghai",
        date: "2024-10-04",
        year: 2024,
        month: 10,
        thumb: "assets/images/photography/thumbs/DSC02613.webp",
        image: "assets/images/photography/webp/DSC02613.webp"
    },
    {
        id: 70,
        title: "DSC02621",
        theme: "Shanghai",
        date: "2024-10-04",
        year: 2024,
        month: 10,
        thumb: "assets/images/photography/thumbs/DSC02621.webp",
        image: "assets/images/photography/webp/DSC02621.webp"
    },
    {
        id: 71,
        title: "DSC02628",
        theme: "Shanghai",
        date: "2024-10-04",
        year: 2024,
        month: 10,
        thumb: "assets/images/photography/thumbs/DSC02628.webp",
        image: "assets/images/photography/webp/DSC02628.webp"
    },
    {
        id: 72,
        title: "DSC02655",
        theme: "Shanghai",
        date: "2024-10-04",
        year: 2024,
        month: 10,
        thumb: "assets/images/photography/thumbs/DSC02655.webp",
        image: "assets/images/photography/webp/DSC02655.webp"
    },
    {
        id: 73,
        title: "IMG_3394",
        theme: "Shanghai",
        date: "2024-10-04",
        year: 2024,
        month: 10,
        thumb: "assets/images/photography/thumbs/IMG_3394.webp",
        image: "assets/images/photography/webp/IMG_3394.webp"
    },
    {
        id: 74,
        title: "IMG_3395",
        theme: "Shanghai",
        date: "2024-10-04",
        year: 2024,
        month: 10,
        thumb: "assets/images/photography/thumbs/IMG_3395.webp",
        image: "assets/images/photography/webp/IMG_3395.webp"
    },
    {
        id: 75,
        title: "IMG_3396",
        theme: "Shanghai",
        date: "2024-10-04",
        year: 2024,
        month: 10,
        thumb: "assets/images/photography/thumbs/IMG_3396.webp",
        image: "assets/images/photography/webp/IMG_3396.webp"
    },
    {
        id: 76,
        title: "IMG_0398",
        theme: "Hainan",
        date: "2024-11-30",
        year: 2024,
        month: 11,
        thumb: "assets/images/photography/thumbs/IMG_0398.webp",
        image: "assets/images/photography/webp/IMG_0398.webp"
    },
    {
        id: 77,
        title: "IMG_0401",
        theme: "Hainan",
        date: "2024-11-30",
        year: 2024,
        month: 11,
        thumb: "assets/images/photography/thumbs/IMG_0401.webp",
        image: "assets/images/photography/webp/IMG_0401.webp"
    },
    {
        id: 78,
        title: "IMG_3848",
        theme: "Hainan",
        date: "2024-11-30",
        year: 2024,
        month: 11,
        thumb: "assets/images/photography/thumbs/IMG_3848.webp",
        image: "assets/images/photography/webp/IMG_3848.webp"
    },
    {
        id: 79,
        title: "IMG_4019",
        theme: "Hainan",
        date: "2024-12-04",
        year: 2024,
        month: 12,
        thumb: "assets/images/photography/thumbs/IMG_4019.webp",
        image: "assets/images/photography/webp/IMG_4019.webp"
    },
    {
        id: 80,
        title: "IMG_4062",
        theme: "Hainan",
        date: "2024-12-04",
        year: 2024,
        month: 12,
        thumb: "assets/images/photography/thumbs/IMG_4062.webp",
        image: "assets/images/photography/webp/IMG_4062.webp"
    },
    {
        id: 81,
        title: "_SDI0186",
        theme: "Jiangsu",
        date: "2024-12-30",
        year: 2024,
        month: 12,
        thumb: "assets/images/photography/thumbs/_SDI0186.webp",
        image: "assets/images/photography/webp/_SDI0186.webp"
    },
    {
        id: 82,
        title: "_SDI0193",
        theme: "Jiangsu",
        date: "2024-12-30",
        year: 2024,
        month: 12,
        thumb: "assets/images/photography/thumbs/_SDI0193.webp",
        image: "assets/images/photography/webp/_SDI0193.webp"
    },
    {
        id: 83,
        title: "_SDI0213",
        theme: "Jiangsu",
        date: "2024-12-30",
        year: 2024,
        month: 12,
        thumb: "assets/images/photography/thumbs/_SDI0213.webp",
        image: "assets/images/photography/webp/_SDI0213.webp"
    },
    {
        id: 84,
        title: "_SDI0336",
        theme: "Shanghai",
        date: "2024-12-31",
        year: 2024,
        month: 12,
        thumb: "assets/images/photography/thumbs/_SDI0336.webp",
        image: "assets/images/photography/webp/_SDI0336.webp"
    },
    {
        id: 85,
        title: "_SDI0620",
        theme: "Jiangsu",
        date: "2025-03-22",
        year: 2025,
        month: 3,
        thumb: "assets/images/photography/thumbs/_SDI0620.webp",
        image: "assets/images/photography/webp/_SDI0620.webp"
    },
    {
        id: 86,
        title: "_SDI0623",
        theme: "Jiangsu",
        date: "2025-03-22",
        year: 2025,
        month: 3,
        thumb: "assets/images/photography/thumbs/_SDI0623.webp",
        image: "assets/images/photography/webp/_SDI0623.webp"
    },
    {
        id: 87,
        title: "_SDI0689",
        theme: "Shanghai",
        date: "2025-06-01",
        year: 2025,
        month: 6,
        thumb: "assets/images/photography/thumbs/_SDI0689.webp",
        image: "assets/images/photography/webp/_SDI0689.webp"
    },
    {
        id: 88,
        title: "IMG_5378",
        theme: "Jiangsu",
        date: "2025-06-26",
        year: 2025,
        month: 6,
        thumb: "assets/images/photography/thumbs/IMG_5378.webp",
        image: "assets/images/photography/webp/IMG_5378.webp"
    },
    {
        id: 89,
        title: "IMG_5498",
        theme: "Jiangsu",
        date: "2025-07-27",
        year: 2025,
        month: 7,
        thumb: "assets/images/photography/thumbs/IMG_5498.webp",
        image: "assets/images/photography/webp/IMG_5498.webp"
    },
    {
        id: 90,
        title: "SDIM0018",
        theme: "Jiangsu",
        date: "2025-11-12",
        year: 2025,
        month: 11,
        thumb: "assets/images/photography/thumbs/SDIM0018.webp",
        image: "assets/images/photography/webp/SDIM0018.webp"
    },
    {
        id: 91,
        title: "FP000166",
        theme: "Jiangsu",
        date: "2025-12-15",
        year: 2025,
        month: 12,
        thumb: "assets/images/photography/thumbs/FP000166.webp",
        image: "assets/images/photography/webp/FP000166.webp"
    },
    {
        id: 92,
        title: "FP000227",
        theme: "Anhui",
        date: "2026-02-08",
        year: 2026,
        month: 2,
        thumb: "assets/images/photography/thumbs/FP000227.webp",
        image: "assets/images/photography/webp/FP000227.webp"
    },
    {
        id: 93,
        title: "FP000236",
        theme: "Anhui",
        date: "2026-02-08",
        year: 2026,
        month: 2,
        thumb: "assets/images/photography/thumbs/FP000236.webp",
        image: "assets/images/photography/webp/FP000236.webp"
    },
    {
        id: 94,
        title: "FP000245",
        theme: "Anhui",
        date: "2026-02-08",
        year: 2026,
        month: 2,
        thumb: "assets/images/photography/thumbs/FP000245.webp",
        image: "assets/images/photography/webp/FP000245.webp"
    },
    {
        id: 95,
        title: "FP000363",
        theme: "Jiangsu",
        date: "2026-03-13",
        year: 2026,
        month: 3,
        thumb: "assets/images/photography/thumbs/FP000363.webp",
        image: "assets/images/photography/webp/FP000363.webp"
    },
    {
        id: 96,
        title: "FP000378",
        theme: "Jiangsu",
        date: "2026-03-13",
        year: 2026,
        month: 3,
        thumb: "assets/images/photography/thumbs/FP000378.webp",
        image: "assets/images/photography/webp/FP000378.webp"
    },
    {
        id: 97,
        title: "F7F4CD89448E1E55783E0A12C9618048",
        theme: "Jiangsu",
        date: "2026-03-28",
        year: 2026,
        month: 3,
        thumb: "assets/images/photography/thumbs/F7F4CD89448E1E55783E0A12C9618048.webp",
        image: "assets/images/photography/webp/F7F4CD89448E1E55783E0A12C9618048.webp"
    },
    {
        id: 98,
        title: "IMG_2255",
        theme: "Henan",
        date: "2026-06-01",
        year: 2026,
        month: 6,
        thumb: "assets/images/photography/thumbs/IMG_2255.webp",
        image: "assets/images/photography/webp/IMG_2255.webp"
    },
    {
        id: 99,
        title: "IMG_2505",
        theme: "Jiangsu",
        date: "2026-07-05",
        year: 2026,
        month: 7,
        thumb: "assets/images/photography/thumbs/IMG_2505.webp",
        image: "assets/images/photography/webp/IMG_2505.webp"
    },
    {
        id: 100,
        title: "IMG_2517",
        theme: "Jiangsu",
        date: "2026-07-05",
        year: 2026,
        month: 7,
        thumb: "assets/images/photography/thumbs/IMG_2517.webp",
        image: "assets/images/photography/webp/IMG_2517.webp"
    },
    {
        id: 101,
        title: "IMG_2518",
        theme: "Jiangsu",
        date: "2026-07-05",
        year: 2026,
        month: 7,
        thumb: "assets/images/photography/thumbs/IMG_2518.webp",
        image: "assets/images/photography/webp/IMG_2518.webp"
    },
    {
        id: 102,
        title: "FP000530",
        theme: "Jiangsu",
        date: "2026-07-24",
        year: 2026,
        month: 7,
        thumb: "assets/images/photography/thumbs/FP000530.webp",
        image: "assets/images/photography/webp/FP000530.webp"
    },
    {
        id: 103,
        title: "FP000540",
        theme: "Hainan",
        date: "2026-07-31",
        year: 2026,
        month: 7,
        thumb: "assets/images/photography/thumbs/FP000540.webp",
        image: "assets/images/photography/webp/FP000540.webp"
    },
    {
        id: 104,
        title: "FP000551",
        theme: "Jiangsu",
        date: "2026-07-31",
        year: 2026,
        month: 7,
        thumb: "assets/images/photography/thumbs/FP000551.webp",
        image: "assets/images/photography/webp/FP000551.webp"
    },
    {
        id: 105,
        title: "FP000577",
        theme: "Jiangsu",
        date: "2026-07-31",
        year: 2026,
        month: 7,
        thumb: "assets/images/photography/thumbs/FP000577.webp",
        image: "assets/images/photography/webp/FP000577.webp"
    },
    {
        id: 106,
        title: "FP000614",
        theme: "Jiangsu",
        date: "2026-07-31",
        year: 2026,
        month: 7,
        thumb: "assets/images/photography/thumbs/FP000614.webp",
        image: "assets/images/photography/webp/FP000614.webp"
    },
    {
        id: 107,
        title: "FP000634",
        theme: "Shandong",
        date: "2026-08-15",
        year: 2026,
        month: 8,
        thumb: "assets/images/photography/thumbs/FP000634.webp",
        image: "assets/images/photography/webp/FP000634.webp"
    },
    {
        id: 108,
        title: "FP000646",
        theme: "Shandong",
        date: "2026-08-15",
        year: 2026,
        month: 8,
        thumb: "assets/images/photography/thumbs/FP000646.webp",
        image: "assets/images/photography/webp/FP000646.webp"
    },
    {
        id: 109,
        title: "FP000655",
        theme: "Shandong",
        date: "2026-08-15",
        year: 2026,
        month: 8,
        thumb: "assets/images/photography/thumbs/FP000655.webp",
        image: "assets/images/photography/webp/FP000655.webp"
    },
    {
        id: 110,
        title: "FP000673",
        theme: "Jiangsu",
        date: "2026-10-07",
        year: 2026,
        month: 10,
        thumb: "assets/images/photography/thumbs/FP000673.webp",
        image: "assets/images/photography/webp/FP000673.webp"
    },
    {
        id: 111,
        title: "FP000714",
        theme: "Jiangsu",
        date: "2026-11-18",
        year: 2026,
        month: 11,
        thumb: "assets/images/photography/thumbs/FP000714.webp",
        image: "assets/images/photography/webp/FP000714.webp"
    },
    {
        id: 112,
        title: "IMG_3641",
        theme: "Jiangsu",
        date: "2026-11-19",
        year: 2026,
        month: 11,
        thumb: "assets/images/photography/thumbs/IMG_3641.webp",
        image: "assets/images/photography/webp/IMG_3641.webp"
    },
    {
        id: 113,
        title: "FP000751",
        theme: "Jiangsu",
        date: "2026-11-21",
        year: 2026,
        month: 11,
        thumb: "assets/images/photography/thumbs/FP000751.webp",
        image: "assets/images/photography/webp/FP000751.webp"
    },
    {
        id: 114,
        title: "FP000794",
        theme: "Jiangsu",
        date: "2026-11-28",
        year: 2026,
        month: 11,
        thumb: "assets/images/photography/thumbs/FP000794.webp",
        image: "assets/images/photography/webp/FP000794.webp"
    },
    {
        id: 115,
        title: "FP000801",
        theme: "Jiangsu",
        date: "2026-11-28",
        year: 2026,
        month: 11,
        thumb: "assets/images/photography/thumbs/FP000801.webp",
        image: "assets/images/photography/webp/FP000801.webp"
    },
    {
        id: 116,
        title: "FP000813",
        theme: "Jiangsu",
        date: "2026-11-28",
        year: 2026,
        month: 11,
        thumb: "assets/images/photography/thumbs/FP000813.webp",
        image: "assets/images/photography/webp/FP000813.webp"
    },
    {
        id: 117,
        title: "IMG_3794",
        theme: "Jiangsu",
        date: "2026-12-01",
        year: 2026,
        month: 12,
        thumb: "assets/images/photography/thumbs/IMG_3794.webp",
        image: "assets/images/photography/webp/IMG_3794.webp"
    },
    {
        id: 118,
        title: "IMG_4135",
        theme: "Jiangsu",
        date: "2027-01-01",
        year: 2027,
        month: 1,
        thumb: "assets/images/photography/thumbs/IMG_4135.webp",
        image: "assets/images/photography/webp/IMG_4135.webp"
    },
    {
        id: 119,
        title: "IMG_4195",
        theme: "Jiangsu",
        date: "2027-01-01",
        year: 2027,
        month: 1,
        thumb: "assets/images/photography/thumbs/IMG_4195.webp",
        image: "assets/images/photography/webp/IMG_4195.webp"
    },
];

// ===== 导航和部分切换 =====
// 注意：事件监听器在 DOMContentLoaded 中绑定

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

function setMobileMenuOpen(isOpen) {
    if (!navMenu) return;
    navMenu.classList.toggle('active', isOpen);
    if (hamburger) hamburger.setAttribute('aria-expanded', String(isOpen));
}

function getSectionIdFromHash() {
    const hash = window.location.hash.replace(/^#/, '').trim();
    if (hash) {
        const target = document.getElementById(hash);
        if (target && target.classList.contains('section')) {
            return hash;
        }
    }
    return 'home';
}

function updateActiveNavLink(sectionId, tabName = null) {
    document.querySelectorAll('.nav-link').forEach(link => {
        const linkSection = link.getAttribute('data-section');
        const linkTab = link.getAttribute('data-tab-target');
        let isActive = false;
        if (sectionId === 'academic' && linkSection === 'academic') {
            const currentTab = tabName || document.querySelector('.tab-content.active')?.id || 'about';
            isActive = linkTab === currentTab;
        } else {
            isActive = linkSection === sectionId && !linkTab;
        }
        link.classList.toggle('active', isActive);
    });
}

function navigateToSection(sectionId, options = {}) {
    const { updateHash = true, scrollTop = true, tabName = null } = options;
    const section = document.getElementById(sectionId);
    if (!section || !section.classList.contains('section')) return false;

    closeLightbox();
    setMobileMenuOpen(false);

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    section.classList.add('active');
    if (sectionId === 'academic' && tabName) {
        activateAcademicTab(tabName);
    }
    updateActiveNavLink(sectionId, tabName);

    if (updateHash) {
        const targetHash = `#${sectionId}`;
        const alreadyDefaultHome = sectionId === 'home' && window.location.hash === '';
        if (!alreadyDefaultHome && window.location.hash !== targetHash) {
            if (window.history && typeof window.history.pushState === 'function') {
                window.history.pushState(null, '', targetHash);
            } else {
                window.location.hash = targetHash;
            }
        }
    }

    if (scrollTop) {
        window.scrollTo({ top: 0, behavior: 'auto' });
    }
    return true;
}

// ===== 汉堡菜单切换 =====
if (hamburger) {
    hamburger.addEventListener('click', () => {
        setMobileMenuOpen(!navMenu?.classList.contains('active'));
    });
    hamburger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setMobileMenuOpen(!navMenu?.classList.contains('active'));
        }
    });
}

document.addEventListener('click', (e) => {
    if (!navMenu?.classList.contains('active')) return;
    const header = document.querySelector('.site-header');
    if (header && !header.contains(e.target)) {
        setMobileMenuOpen(false);
    }
});

// ===== 标签页切换 =====
function activateAcademicTab(tabName) {
    const targetContent = tabName ? document.getElementById(tabName) : null;
    if (!targetContent) return;

    document.querySelectorAll('.tab-btn').forEach(b => {
        const isActive = b.getAttribute('data-tab') === tabName;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.toggle('active', content.id === tabName);
    });
    if (document.getElementById('academic')?.classList.contains('active')) {
        updateActiveNavLink('academic', tabName);
    }
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        activateAcademicTab(btn.getAttribute('data-tab'));
    });
});

// ===== 摄影集过滤和排序 =====
let currentPhotos = [...photographyData];

/** 根据当前页面地址解析图片 URL，兼容 localhost 子路径 与 GitHub Pages 根路径 */
function resolveImageUrl(relativePath) {
    try {
        return new URL(relativePath, window.location.href).href;
    } catch {
        return relativePath;
    }
}

function applyFilters() {
    const themeEl = document.getElementById('theme-filter');
    const yearEl = document.getElementById('year-filter');
    if (!themeEl || !yearEl) return;
    const themeFilter = String(themeEl.value || '').trim();
    const yearFilter = String(yearEl.value || '').trim();

    currentPhotos = photographyData.filter(photo => {
        const themeMatch = !themeFilter || String(photo.theme || '').trim() === themeFilter;
        const yearNum = yearFilter ? parseInt(yearFilter, 10) : NaN;
        const yearMatch = Number.isNaN(yearNum) || Number(photo.year) === yearNum;
        return themeMatch && yearMatch;
    });

    const activeSortBtn = document.querySelector('.sort-btn.active');
    if (activeSortBtn) {
        applySorting(activeSortBtn.getAttribute('data-sort'));
    } else {
        renderGallery(currentPhotos);
    }
}

function setupPhotographyFilters() {
    const themeEl = document.getElementById('theme-filter');
    const yearEl = document.getElementById('year-filter');
    if (themeEl) themeEl.addEventListener('change', applyFilters);
    if (yearEl) yearEl.addEventListener('change', applyFilters);
}

const sortBtns = document.querySelectorAll('.sort-btn');
sortBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const sortType = btn.getAttribute('data-sort');
        if (sortType) applySorting(sortType);
    });
});

function applySorting(sortType) {
    const sorted = [...currentPhotos];

    switch (sortType) {
        case 'date-desc':
            sorted.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || (a.id - b.id));
            break;
        case 'date-asc':
            sorted.sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')) || (a.id - b.id));
            break;
        case 'theme':
            sorted.sort((a, b) =>
                String(a.theme || '').localeCompare(String(b.theme || '')) ||
                String(b.date || '').localeCompare(String(a.date || '')) ||
                (a.id - b.id)
            );
            break;
    }

    renderGallery(sorted);
}

function renderGallery(photos) {
    const gallery = document.getElementById('gallery-grid');
    if (!gallery) return;
    gallery.innerHTML = '';

    const countEl = document.getElementById('photo-count');
    if (countEl) {
        const total = photos ? photos.length : 0;
        countEl.textContent = currentLang === 'zh'
            ? `共 ${total} 张照片`
            : `${total} ${total === 1 ? 'photo' : 'photos'}`;
    }

    if (!photos || photos.length === 0) {
        const emptyMsg = currentLang === 'zh' ? '没有找到符合条件的照片' : 'No matching photos found';
        gallery.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--ink-muted);">${emptyMsg}</p>`;
        return;
    }

    photos.forEach((photo, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';

        const img = document.createElement('img');
        img.src = resolveImageUrl(photo.thumb || photo.image);
        img.alt = photo.title;
        img.loading = 'lazy';
        img.decoding = 'async';

        const overlay = document.createElement('div');
        overlay.className = 'gallery-overlay';

        const info = document.createElement('div');
        info.className = 'gallery-info';

        const title = document.createElement('div');
        title.className = 'gallery-title';
        title.textContent = photo.title;

        const date = document.createElement('div');
        date.className = 'gallery-date';
        date.textContent = `${photo.theme} · ${formatDate(photo.date)}`;

        info.append(title, date);
        overlay.append(info);
        item.append(img, overlay);
        item.addEventListener('click', () => openLightbox(photos, index));
        gallery.appendChild(item);
    });
}

// ===== 灯箱功能 =====
let currentLightboxPhotos = [];
let currentLightboxIndex = 0;

function openLightbox(photos, index) {
    if (!photos || photos.length === 0) return;
    currentLightboxPhotos = photos;
    currentLightboxIndex = Math.max(0, Math.min(index, photos.length - 1));
    updateLightbox();
    document.getElementById('lightbox')?.classList.add('active');
    document.body.classList.add('lightbox-open');
}

function closeLightbox() {
    document.getElementById('lightbox')?.classList.remove('active');
    document.body.classList.remove('lightbox-open');
}

function preloadLightboxNeighbors() {
    const total = currentLightboxPhotos.length;
    if (total <= 1) return;
    const neighborIndices = [
        (currentLightboxIndex + 1) % total,
        (currentLightboxIndex - 1 + total) % total,
    ];
    neighborIndices.forEach(idx => {
        const neighbor = currentLightboxPhotos[idx];
        if (!neighbor) return;
        const preload = new Image();
        preload.src = resolveImageUrl(neighbor.image);
    });
}

function updateLightbox() {
    if (currentLightboxPhotos.length === 0) return;
    const photo = currentLightboxPhotos[currentLightboxIndex];
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || !photo) return;
    const img = lightbox.querySelector('.lightbox-image');
    if (img) {
        img.src = resolveImageUrl(photo.image);
        img.alt = photo.title;
    }
    lightbox.querySelector('.lightbox-title').textContent = photo.title;
    lightbox.querySelector('.lightbox-meta').textContent = `${photo.theme} · ${formatDate(photo.date)}`;
    preloadLightboxNeighbors();
}

function nextImage() {
    if (currentLightboxPhotos.length === 0) return;
    currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxPhotos.length;
    updateLightbox();
}

function previousImage() {
    if (currentLightboxPhotos.length === 0) return;
    currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxPhotos.length) % currentLightboxPhotos.length;
    updateLightbox();
}

document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
document.querySelector('.lightbox-prev')?.addEventListener('click', previousImage);
document.querySelector('.lightbox-next')?.addEventListener('click', nextImage);

document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        closeLightbox();
    }
});

// 键盘导航
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox?.classList.contains('active')) {
        if (e.key === 'ArrowLeft') previousImage();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'Escape') closeLightbox();
        return;
    }

    if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
        setMobileMenuOpen(false);
    }
});

// ===== 工具函数 =====
function formatDate(dateString) {
    const trimmed = String(dateString || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
        return trimmed;
    }
    const date = new Date(trimmed);
    if (Number.isNaN(date.getTime())) return trimmed;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// ===== 页面加载初始化 =====
document.addEventListener('DOMContentLoaded', () => {
    // 年份下拉保留 HTML 中的完整列表（2019–2026），之后有新照片年份可直接用
    setupPhotographyFilters();
    applyFilters();

    // 按当前 URL Hash 初始化板块（支持直达链接与刷新保持）
    navigateToSection(getSectionIdFromHash(), { updateHash: false, scrollTop: false });

    const syncFromLocation = () => {
        navigateToSection(getSectionIdFromHash(), { updateHash: false, scrollTop: true });
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);

    // 处理导航栏链接
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            const tabTarget = link.getAttribute('data-tab-target');
            navigateToSection(sectionId, { tabName: tabTarget });
        });
    });

    // 处理所有其他锚点链接（包括品牌标题与首页按钮）
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        if (anchor.classList.contains('nav-link')) return;

        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;

            const sectionId = href.substring(1);
            const section = document.getElementById(sectionId);

            if (section && section.classList.contains('section')) {
                e.preventDefault();
                const tabTarget = this.getAttribute('data-tab-target');
                if (sectionId === 'academic' && tabTarget) {
                    activateAcademicTab(tabTarget);
                }
                navigateToSection(sectionId);
            }
        });
    });
});

// ===== 中英文双语切换（EN / 中文）=====
const I18N = {
    en: {
        'page.title': 'Zhaodong Lyu | Personal Website',
        'brand.name': 'Zhaodong Lyu',
        'brand.affil': 'Southeast University<br>Monash University',
        'util.cv': 'CV',
        'lang.button': '中文',
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.research': 'Research',
        'nav.publications': 'Publications',
        'nav.projects': 'Projects',
        'projects.empty': 'Coming soon.',
        'nav.photography': 'Photography',
        'nav.contact': 'Contact',
        'academic.title': 'Academic',
        'academic.subtitle': 'Background, research interests, selected publications, and experience.',
        'academic.downloadCv': 'Download CV ↓',
        'tab.about': 'About',
        'tab.research': 'Research',
        'tab.publications': 'Publications',
        'tab.experience': 'Experience',
        'about.name': 'Zhaodong Lyu',
        'about.p1': 'I am a dual-degree PhD student at Southeast University and Monash University.',
        'about.p2': 'Previously, I received my M.S. in Electrical Engineering from ShanghaiTech University in 2024 and my B.S. in Communication Engineering from Hunan University in 2021.',
        'about.profile': 'Profile',
        'spec.name': 'Name',
        'spec.nameVal': 'Zhaodong Lyu (Jordon)',
        'spec.affil': 'Affiliation',
        'spec.affilVal': 'Southeast University / Monash University',
        'spec.loc': 'Location',
        'spec.locVal': 'Nanjing, China / Melbourne, Australia',
        'spec.interests': 'Interests',
        'spec.interestsVal': 'Intelligent transportation, computer engineering, system optimization',
        'spec.email': 'Email',
        'res.1.title': 'Efficient Computing for Transportation Systems',
        'res.1.desc': 'Improving the speed, responsiveness, and energy efficiency of software and computing systems used in modern transportation.',
        'res.1.t1': 'Transportation Systems',
        'res.1.t2': 'Algorithm Optimization',
        'res.1.t3': 'Energy Efficiency',
        'res.2.title': 'Low-Power Digital System Design',
        'res.2.desc': 'Building clean, modular digital architectures and automated design workflows to make computing systems smaller and more energy-efficient.',
        'res.2.t1': 'Digital Design',
        'res.2.t2': 'Design Automation',
        'res.2.t3': 'Low-Power Systems',
        'exp.1.title': 'Research Assistant, Southeast University',
        'exp.1.term': 'Spring 2025 – Fall 2025',
        'exp.1.desc': 'Performance optimization and evaluation for intelligent transportation algorithms.',
        'exp.2.title': 'Research Assistant, ShanghaiTech University',
        'exp.2.term': 'Fall 2024 – Spring 2025',
        'exp.2.desc': 'Computer vision defect inspection and modular digital system prototyping.',
        'photo.title': 'Photography',
        'photo.subtitle': 'Photos from my travels and everyday life.',
        'photo.location': 'Location',
        'photo.allLocations': 'All locations',
        'photo.year': 'Year',
        'photo.allYears': 'All years',
        'photo.newest': 'Newest',
        'photo.oldest': 'Oldest',
        'photo.byLocation': 'Location',
        'contact.title': 'Contact',
        'contact.subtitle': 'Reach out by email or find me on GitHub.',
        'contact.email': 'Email',
        'contact.linkedin': 'LinkedIn',
        'footer.copy': '© 2026 Zhaodong Lyu'
    },
    zh: {
        'page.title': '吕钊东 | 个人主页',
        'brand.name': '吕钊东',
        'brand.affil': '东南大学<br>莫纳什大学',
        'util.cv': '简历',
        'lang.button': 'EN',
        'nav.home': '首页',
        'nav.about': '关于',
        'nav.research': '研究',
        'nav.publications': '论文',
        'nav.projects': '项目',
        'projects.empty': '整理中，敬请期待。',
        'nav.photography': '摄影',
        'nav.contact': '联系',
        'academic.title': '学术',
        'academic.subtitle': '教育背景、研究方向、论文发表与科研经历。',
        'academic.downloadCv': '下载简历 ↓',
        'tab.about': '关于',
        'tab.research': '研究',
        'tab.publications': '论文',
        'tab.experience': '经历',
        'about.name': '吕钊东',
        'about.p1': '东南大学与莫纳什大学联合培养博士研究生。',
        'about.p2': '此前于 2024 年获上海科技大学电子工程硕士学位，于 2021 年获湖南大学通信工程学士学位。',
        'about.profile': '基本信息',
        'spec.name': '姓名',
        'spec.nameVal': '吕钊东 (Jordon)',
        'spec.affil': '院校',
        'spec.affilVal': '东南大学 / 莫纳什大学',
        'spec.loc': '地点',
        'spec.locVal': '中国南京 / 澳大利亚墨尔本',
        'spec.interests': '方向',
        'spec.interestsVal': '智能交通、计算机工程、系统优化',
        'spec.email': '邮箱',
        'res.1.title': '面向交通系统的高效计算',
        'res.1.desc': '聚焦现代交通场景下软件与计算系统的运行效率、响应速度与能耗优化。',
        'res.1.t1': '智能交通系统',
        'res.1.t2': '算法优化',
        'res.1.t3': '能效提升',
        'res.2.title': '低功耗数字系统设计',
        'res.2.desc': '探索模块化数字架构与自动化设计流程，构建更紧凑、低功耗的计算平台。',
        'res.2.t1': '数字系统设计',
        'res.2.t2': '设计自动化',
        'res.2.t3': '低功耗计算',
        'exp.1.title': '研究助理，东南大学',
        'exp.1.term': '2025 春季 – 2025 秋季',
        'exp.1.desc': '从事智能交通算法的性能优化与系统评测。',
        'exp.2.title': '研究助理，上海科技大学',
        'exp.2.term': '2024 秋季 – 2025 春季',
        'exp.2.desc': '从事计算机视觉缺陷检测与模块化数字系统原型开发。',
        'photo.title': '摄影',
        'photo.subtitle': '旅途与日常的光影记录。',
        'photo.location': '地点',
        'photo.allLocations': '全部地点',
        'photo.year': '年份',
        'photo.allYears': '全部年份',
        'photo.newest': '最新',
        'photo.oldest': '最早',
        'photo.byLocation': '按地点',
        'contact.title': '联系',
        'contact.subtitle': '欢迎通过邮件联系，或在 GitHub 找到我。',
        'contact.email': '邮箱',
        'contact.linkedin': '领英',
        'footer.copy': '© 2026 吕钊东'
    }
};

let currentLang = 'en';
try {
    const savedLang = window.localStorage.getItem('site-lang');
    if (savedLang === 'zh' || savedLang === 'en') currentLang = savedLang;
} catch {}

let refreshHeroCaption = () => {};

function applyLanguage(lang) {
    currentLang = lang === 'zh' ? 'zh' : 'en';
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict['page.title'];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
            el.textContent = dict[key];
        }
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
            el.innerHTML = dict[key];
        }
    });

    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
        toggleBtn.textContent = dict['lang.button'];
        toggleBtn.setAttribute('aria-label', currentLang === 'zh' ? 'Switch to English' : '切换为中文');
    }

    refreshHeroCaption();
    applyFilters();

    try {
        window.localStorage.setItem('site-lang', currentLang);
    } catch {}
}

document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'zh' : 'en');
});

// ===== HSBI 风格首页双联画廊切换 =====
const featuredHeroPairs = [
    {
        caption: {
            en: 'Light & Sky, Singapore · 2024',
            zh: '光影与晴空，新加坡 · 2024'
        },
        left: {
            title: 'DSC01021',
            alt: 'Light and shadow on white architecture in Singapore',
            theme: 'Singapore',
            date: '2024-05-19',
            image: 'assets/images/photography/webp/DSC01021.webp'
        },
        right: {
            title: 'DSC01056',
            alt: 'Minimalist cable car against clear blue sky in Singapore',
            theme: 'Singapore',
            date: '2024-05-19',
            image: 'assets/images/photography/webp/DSC01056.webp'
        }
    },
    {
        caption: {
            en: 'Greenery & Road, Singapore · 2024',
            zh: '草木与林荫道，新加坡 · 2024'
        },
        left: {
            title: 'DSC01079',
            alt: 'White spider lily against deep green foliage in Singapore',
            theme: 'Singapore',
            date: '2024-05-19',
            image: 'assets/images/photography/webp/DSC01079.webp'
        },
        right: {
            title: 'DSC01016',
            alt: 'Sunlit tree-lined curving road in Singapore',
            theme: 'Singapore',
            date: '2024-05-19',
            image: 'assets/images/photography/webp/DSC01016.webp'
        }
    },
    {
        caption: {
            en: 'Architecture & Structure, Singapore · 2024',
            zh: '建筑与结构，新加坡 · 2024'
        },
        left: {
            title: 'DSC01043',
            alt: 'Architectural canopy and curving towers in Singapore',
            theme: 'Singapore',
            date: '2024-05-19',
            image: 'assets/images/photography/webp/DSC01043.webp'
        },
        right: {
            title: 'DSC01048',
            alt: 'Wooden pergola and blue awning in Singapore',
            theme: 'Singapore',
            date: '2024-05-19',
            image: 'assets/images/photography/webp/DSC01048.webp'
        }
    },
    {
        caption: {
            en: 'Sentosa Coast, Singapore · 2024',
            zh: '圣淘沙海岸，新加坡 · 2024'
        },
        left: {
            title: 'DSC01134',
            alt: 'Twin palm trees on Sentosa beach in Singapore',
            theme: 'Singapore',
            date: '2024-05-19',
            image: 'assets/images/photography/webp/DSC01134.webp'
        },
        right: {
            title: 'DSC01157',
            alt: 'Pier and horizon at Sentosa coast in Singapore',
            theme: 'Singapore',
            date: '2024-05-19',
            image: 'assets/images/photography/webp/DSC01157.webp'
        }
    }
];

function initHeroShowcase() {
    const paneLeft = document.getElementById('hero-pane-left');
    const paneRight = document.getElementById('hero-pane-right');
    const imgLeft = document.getElementById('hero-photo-left');
    const imgRight = document.getElementById('hero-photo-right');
    const caption = document.getElementById('hero-photo-caption');
    const count = document.getElementById('hero-count');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    if (!imgLeft || !imgRight || featuredHeroPairs.length === 0) return;

    const allFeaturedPhotos = featuredHeroPairs.flatMap(pair => [pair.left, pair.right]);
    const retainedImages = [];
    const decodePromises = new Map();
    const readyUrls = new Set();
    let pairIndex = 0;
    let switchSeq = 0;
    let switchTimer = 0;

    function ensureDecoded(relativePath) {
        const url = resolveImageUrl(relativePath);
        if (decodePromises.has(url)) return decodePromises.get(url);

        const img = new Image();
        img.decoding = 'async';
        img.src = url;
        retainedImages.push(img);

        const ready = (typeof img.decode === 'function'
            ? img.decode()
            : new Promise((resolve) => {
                if (img.complete) {
                    resolve();
                    return;
                }
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
            })
        ).catch(() => {}).then(() => {
            readyUrls.add(url);
        });

        decodePromises.set(url, ready);
        return ready;
    }

    function warmAllHeroPairs() {
        const total = featuredHeroPairs.length;
        const order = [];
        const addIndex = (i) => {
            const idx = (i + total) % total;
            if (!order.includes(idx)) order.push(idx);
        };
        addIndex(pairIndex + 1);
        addIndex(pairIndex - 1);
        for (let i = 0; i < total; i++) addIndex(i);

        order.forEach((idx) => {
            const pair = featuredHeroPairs[idx];
            if (!pair) return;
            ensureDecoded(pair.left.image);
            ensureDecoded(pair.right.image);
        });
    }

    function updateCaptionOnly() {
        const pair = featuredHeroPairs[pairIndex];
        if (caption && pair) {
            caption.textContent = pair.caption[currentLang] || pair.caption.en;
        }
    }
    refreshHeroCaption = updateCaptionOnly;

    function renderHeroPair(animate = true) {
        const pair = featuredHeroPairs[pairIndex];
        if (!pair) return;
        const seq = ++switchSeq;
        window.clearTimeout(switchTimer);

        // Update caption and counter immediately for crisp 0ms feedback
        updateCaptionOnly();
        if (count) count.textContent = `${pairIndex + 1} / ${featuredHeroPairs.length}`;

        const leftUrl = resolveImageUrl(pair.left.image);
        const rightUrl = resolveImageUrl(pair.right.image);

        if (!animate) {
            imgLeft.src = leftUrl;
            imgLeft.alt = pair.left.alt;
            imgRight.src = rightUrl;
            imgRight.alt = pair.right.alt;
            imgLeft.classList.remove('is-switching');
            imgRight.classList.remove('is-switching');
            return;
        }

        const commitImages = () => {
            if (seq !== switchSeq) return;
            imgLeft.src = leftUrl;
            imgLeft.alt = pair.left.alt;
            imgRight.src = rightUrl;
            imgRight.alt = pair.right.alt;
            window.requestAnimationFrame(() => {
                if (seq !== switchSeq) return;
                imgLeft.classList.remove('is-switching');
                imgRight.classList.remove('is-switching');
            });
        };

        imgLeft.classList.add('is-switching');
        imgRight.classList.add('is-switching');

        if (readyUrls.has(leftUrl) && readyUrls.has(rightUrl)) {
            switchTimer = window.setTimeout(commitImages, 55);
            return;
        }

        const minFade = new Promise((resolve) => {
            switchTimer = window.setTimeout(resolve, 55);
        });
        const decoded = Promise.race([
            Promise.all([ensureDecoded(pair.left.image), ensureDecoded(pair.right.image)]),
            new Promise((resolve) => window.setTimeout(resolve, 1500))
        ]);
        Promise.all([minFade, decoded]).then(commitImages);
    }

    function stepHero(delta, event) {
        if (event) event.stopPropagation();
        pairIndex = (pairIndex + delta + featuredHeroPairs.length) % featuredHeroPairs.length;
        renderHeroPair(true);
    }

    prevBtn?.addEventListener('click', (e) => stepHero(-1, e));
    nextBtn?.addEventListener('click', (e) => stepHero(1, e));

    paneLeft?.addEventListener('click', () => {
        openLightbox(allFeaturedPhotos, pairIndex * 2);
    });
    paneRight?.addEventListener('click', () => {
        openLightbox(allFeaturedPhotos, pairIndex * 2 + 1);
    });

    renderHeroPair(false);

    // Pre-decode current pair right away, then warm all remaining pairs when idle
    ensureDecoded(featuredHeroPairs[0].left.image);
    ensureDecoded(featuredHeroPairs[0].right.image);
    if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(warmAllHeroPairs, { timeout: 300 });
    } else {
        window.setTimeout(warmAllHeroPairs, 120);
    }
}

initHeroShowcase();
applyLanguage(currentLang);


// ===== Full-Page Antigravity Pixel Force-Field Background =====
function initPixelForceField() {
    const canvas = document.getElementById('pixel-field-bg');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const baseCanvas = document.createElement('canvas');
    const baseCtx = baseCanvas.getContext('2d');
    if (!baseCtx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const RADIUS = 136;
    const REST_COLOR = '#e2e5ec';

    let width = 0;
    let height = 0;
    let dpr = 1;
    let step = 16;
    let offsetX = 0;
    let offsetY = 0;
    let cols = 0;
    let rows = 0;
    let count = 0;

    let bx = new Float32Array(0);
    let by = new Float32Array(0);
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let angle = new Float32Array(0);
    let energy = new Float32Array(0);
    let activeFlag = new Uint8Array(0);
    let activeList = [];

    let hasPointer = false;
    let lastPX = 0;
    let lastPY = 0;
    let rafId = 0;
    let lastFrameTime = 0;
    let resizeTimer = 0;

    function buildGrid() {
        width = Math.max(1, window.innerWidth);
        height = Math.max(1, window.innerHeight);
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        step = width < 720 ? 18 : 16;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.imageSmoothingEnabled = false;

        baseCanvas.width = canvas.width;
        baseCanvas.height = canvas.height;
        baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        baseCtx.imageSmoothingEnabled = false;
        baseCtx.clearRect(0, 0, width, height);

        offsetX = (width % step) * 0.5 + step * 0.5;
        offsetY = (height % step) * 0.5 + step * 0.5;
        cols = Math.max(1, Math.ceil((width - offsetX) / step));
        rows = Math.max(1, Math.ceil((height - offsetY) / step));
        count = cols * rows;

        bx = new Float32Array(count);
        by = new Float32Array(count);
        px = new Float32Array(count);
        py = new Float32Array(count);
        vx = new Float32Array(count);
        vy = new Float32Array(count);
        angle = new Float32Array(count);
        energy = new Float32Array(count);
        activeFlag = new Uint8Array(count);
        activeList = [];

        baseCtx.fillStyle = REST_COLOR;
        let idx = 0;
        for (let r = 0; r < rows; r++) {
            const y = offsetY + r * step;
            const ry = Math.round(y - 1);
            for (let c = 0; c < cols; c++) {
                const x = offsetX + c * step;
                bx[idx] = x;
                by[idx] = y;
                px[idx] = x;
                py[idx] = y;
                baseCtx.fillRect(Math.round(x - 1), ry, 2, 2);
                idx++;
            }
        }

        drawStatic();
    }

    function drawStatic() {
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(baseCanvas, 0, 0, width, height);
    }

    function scheduleFrame() {
        if (rafId || document.hidden || reducedMotion.matches) return;
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
    }

    function tick(now) {
        rafId = 0;
        if (document.hidden || reducedMotion.matches) {
            drawStatic();
            return;
        }

        const rawDt = now - lastFrameTime;
        lastFrameTime = now;
        const dtScale = Math.max(0.5, Math.min(2, rawDt / 16.667));
        const damp = Math.pow(0.84, dtScale);
        const eDecay = Math.pow(0.92, dtScale);
        const spring = 0.08 * dtScale;

        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(baseCanvas, 0, 0, width, height);

        for (let k = activeList.length - 1; k >= 0; k--) {
            const i = activeList[k];
            const homeX = bx[i];
            const homeY = by[i];

            // Clear the static resting dot under this energized particle
            ctx.clearRect(Math.round(homeX - 1), Math.round(homeY - 1), 2, 2);

            vx[i] += (homeX - px[i]) * spring;
            vy[i] += (homeY - py[i]) * spring;
            vx[i] *= damp;
            vy[i] *= damp;
            px[i] += vx[i] * dtScale;
            py[i] += vy[i] * dtScale;
            energy[i] *= eDecay;

            const speed = Math.hypot(vx[i], vy[i]);
            if (speed > 0.12) {
                angle[i] = Math.atan2(vy[i], vx[i]);
            }

            const e = energy[i];
            if (
                e < 0.035 &&
                Math.abs(px[i] - homeX) < 0.35 &&
                Math.abs(py[i] - homeY) < 0.35 &&
                speed < 0.08
            ) {
                px[i] = homeX;
                py[i] = homeY;
                vx[i] = 0;
                vy[i] = 0;
                energy[i] = 0;
                activeFlag[i] = 0;
                const lastIdx = activeList.length - 1;
                activeList[k] = activeList[lastIdx];
                activeList.pop();
                ctx.globalAlpha = 1;
                ctx.fillStyle = REST_COLOR;
                ctx.fillRect(Math.round(homeX - 1), Math.round(homeY - 1), 2, 2);
                continue;
            }

            let color = '#94a3b8';
            if (e > 0.68) color = (i % 3 === 0) ? '#0891b2' : '#2563eb';
            else if (e > 0.45) color = '#1e293b';
            else if (e > 0.24) color = '#475569';

            ctx.globalAlpha = 0.88;
            ctx.fillStyle = color;

            const subCount = e > 0.52 ? 3 : 2;
            const subSize = e > 0.62 ? 3 : 2;
            const stepDist = e > 0.52 ? 3.2 : 2.6;
            const cosA = Math.cos(angle[i]);
            const sinA = Math.sin(angle[i]);
            const half = (subCount - 1) * 0.5;
            const cx = px[i];
            const cy = py[i];

            for (let s = 0; s < subCount; s++) {
                const t = (s - half) * stepDist;
                const sx = Math.round((cx + cosA * t) / 2) * 2 - 1;
                const sy = Math.round((cy + sinA * t) / 2) * 2 - 1;
                ctx.fillRect(sx, sy, subSize, subSize);
            }
        }

        ctx.globalAlpha = 1;
        if (activeList.length > 0) {
            rafId = window.requestAnimationFrame(tick);
        }
    }

    function applyImpulse(e) {
        if (reducedMotion.matches || document.body.classList.contains('lightbox-open')) {
            hasPointer = false;
            return;
        }
        const mx = e.clientX;
        const my = e.clientY;
        let mvx = 0;
        let mvy = 0;
        if (hasPointer) {
            mvx = mx - lastPX;
            mvy = my - lastPY;
        }
        hasPointer = true;
        lastPX = mx;
        lastPY = my;

        const rawSpeed = Math.hypot(mvx, mvy);
        if (rawSpeed > 30) {
            const s = 30 / rawSpeed;
            mvx *= s;
            mvy *= s;
        }
        const speed = Math.min(rawSpeed, 30);
        const dirX = speed > 0.2 ? mvx / speed : 1;
        const dirY = speed > 0.2 ? mvy / speed : 0;

        const minCol = Math.max(0, Math.floor((mx - RADIUS - offsetX) / step));
        const maxCol = Math.min(cols - 1, Math.ceil((mx + RADIUS - offsetX) / step));
        const minRow = Math.max(0, Math.floor((my - RADIUS - offsetY) / step));
        const maxRow = Math.min(rows - 1, Math.ceil((my + RADIUS - offsetY) / step));

        let woke = false;
        for (let r = minRow; r <= maxRow; r++) {
            const rowOff = r * cols;
            for (let c = minCol; c <= maxCol; c++) {
                const i = rowOff + c;
                const dx = px[i] - mx;
                const dy = py[i] - my;
                const dist = Math.hypot(dx, dy);
                if (dist >= RADIUS || dist < 0.01) continue;

                const f = 1 - dist / RADIUS;
                const ff = f * f;
                const rep = ff * 2.9;
                const align = ff * Math.min(speed, 24) * 0.24;
                vx[i] += (dx / dist) * rep + dirX * align;
                vy[i] += (dy / dist) * rep + dirY * align;
                const boost = ff * Math.min(1, 0.38 + speed * 0.045);
                if (boost > energy[i]) energy[i] = boost;

                if (!activeFlag[i]) {
                    activeFlag[i] = 1;
                    activeList.push(i);
                }
                woke = true;
            }
        }

        if (woke) scheduleFrame();
    }

    window.addEventListener('pointermove', applyImpulse, { passive: true });
    window.addEventListener('pointerdown', applyImpulse, { passive: true });
    window.addEventListener('pointerleave', () => { hasPointer = false; }, { passive: true });

    window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
            if (rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = 0;
            }
            buildGrid();
        }, 120);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
        } else if (!document.hidden && activeList.length > 0) {
            scheduleFrame();
        }
    });

    if (typeof reducedMotion.addEventListener === 'function') {
        reducedMotion.addEventListener('change', () => {
            if (reducedMotion.matches && rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = 0;
            }
            activeList = [];
            activeFlag.fill(0);
            vx.fill(0);
            vy.fill(0);
            energy.fill(0);
            px.set(bx);
            py.set(by);
            drawStatic();
        });
    }

    buildGrid();
}

initPixelForceField();
