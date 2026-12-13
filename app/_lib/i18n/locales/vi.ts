import type { Dictionary } from "@/app/_lib/i18n/dictionary";

export const vi: Dictionary = {
  meta: {
    siteTitle: "{name} — {role}",
    siteDescription:
      "Portfolio của {name}, lập trình viên full-stack xây dựng các sản phẩm web nhanh và dễ tiếp cận.",
    aboutDescription: "Chúng tôi là ai, chúng tôi coi trọng điều gì và cách chúng tôi làm việc.",
    contactDescription: "Liên hệ với {name}.",
    profileDescription: "{name} — {role}. Kỹ năng, kinh nghiệm và học vấn.",
    projectsDescription: "Một số ứng dụng web, website và hệ thống backend tiêu biểu.",
  },
  nav: {
    home: "Trang chủ",
    about: "Về chúng tôi",
    profile: "Hồ sơ",
    projects: "Dự án",
    contact: "Liên hệ",
    hireMe: "Thuê tôi",
    mainLabel: "Điều hướng chính",
    footerLabel: "Chân trang",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    toggleTheme: "Chuyển giao diện sáng và tối",
    toggleThemeTitle: "Đổi giao diện",
    language: "Ngôn ngữ",
  },
  owner: {
    role: "Lập trình viên Full-stack",
    location: "TP. Hồ Chí Minh, Việt Nam",
    availability: "Sẵn sàng nhận dự án freelance và công việc toàn thời gian",
    tagline:
      "Tôi thiết kế và xây dựng các sản phẩm web nhanh, dễ tiếp cận — từ cơ sở dữ liệu đến từng điểm ảnh.",
  },
  social: { email: "Email" },
  home: {
    greeting: "Xin chào, tôi là {name}.",
    headline: "Tôi xây dựng cho web.",
    seeWork: "Xem sản phẩm",
    viewProfile: "Xem hồ sơ",
    highlightsLabel: "Điểm nổi bật",
    stats: [
      "năm phát triển web",
      "dự án đã đưa vào vận hành",
      "khách hàng gắn bó lâu dài",
    ],
    featuredEyebrow: "Dự án tiêu biểu",
    featuredTitle: "Một vài dự án tôi tự hào.",
    allProjects: "Tất cả dự án",
  },
  showcase: {
    label: "Tìm hiểu về tôi",
    previous: "Trước",
    next: "Tiếp",
    chooseSlide: "Chọn trang trình bày",
    show: "Hiển thị {name}",
    pause: "Tạm dừng tự động xoay",
    play: "Bật tự động xoay",
    status: "Đang hiển thị {n} trên {count}: {name}",
    slideLabel: "{n} trên {count}: {name}",
    profile: {
      eyebrow: "Về tôi",
      copy: "{role} tại {location}.",
      cta: "Xem hồ sơ",
      imageAlt: "Ảnh chân dung của {name}",
    },
    projects: {
      eyebrow: "Sản phẩm của tôi",
      title: "Dự án",
      copy: "Ứng dụng web, dashboard, API và design system tôi đã xây dựng và triển khai.",
      cta: "Xem dự án",
      imageAlt: "Ảnh ghép các màn hình từ những dự án của tôi",
    },
  },
  projects: {
    eyebrow: "Dự án",
    title: "Những gì tôi đã thiết kế, xây dựng và triển khai.",
    copy: "Gồm dự án cho khách hàng, công cụ nội bộ và mã nguồn mở — mỗi dự án giải quyết một vấn đề thực tế cho những người dùng thực tế.",
    listLabel: "Danh sách dự án",
    viewProject: "Xem dự án",
    items: {
      "learning-platform": {
        title: "Nền tảng học theo nhóm",
        category: "Ứng dụng web",
        summary:
          "Sàn khóa học với các lớp học trực tiếp, bảng điều khiển cho học viên và quy trình đánh giá của người hướng dẫn. Tối ưu tốc độ và khả năng tiếp cận ngay từ đầu.",
      },
      "inventory-dashboard": {
        title: "Dashboard quản lý tồn kho",
        category: "Công cụ nội bộ",
        summary:
          "Theo dõi tồn kho theo thời gian thực tại bốn kho hàng, thay thế mớ bảng tính rối rắm bằng một góc nhìn duy nhất, đáng tin cậy.",
      },
      "booking-app": {
        title: "Ứng dụng đặt lịch studio",
        category: "Web di động",
        summary:
          "Quy trình đặt lịch ưu tiên di động cho một chuỗi studio sáng tạo, giảm tình trạng khách không đến nhờ nhắc lịch và đổi lịch dễ dàng.",
      },
      "api-gateway": {
        title: "Cổng API thanh toán",
        category: "Backend",
        summary:
          "Cổng REST có kiểu dữ liệu chặt chẽ, hợp nhất ba nhà cung cấp thanh toán sau một giao diện duy nhất với nhật ký kiểm tra đầy đủ.",
      },
      "brand-site": {
        title: "Website thương hiệu rang xay cà phê",
        category: "Website marketing",
        summary:
          "Cửa hàng trực tuyến mang phong cách tạp chí với headless CMS để đội ngũ đăng vùng trồng mới mà không cần chạm vào mã.",
      },
      "design-system": {
        title: "Hệ thống thiết kế component",
        category: "Mã nguồn mở",
        summary:
          "Thư viện component React tùy biến giao diện, có token, tài liệu và kiểm thử hồi quy hình ảnh, được dùng trong năm sản phẩm.",
      },
    },
  },
  about: {
    eyebrow: "Về chúng tôi",
    title: "Một studio nhỏ chăm chút từng chi tiết.",
    copy: "Chúng tôi là một nhóm nhỏ gồm lập trình viên và nhà thiết kế, đồng hành cùng nhà sáng lập và các công ty đang phát triển để biến ý tưởng thành phần mềm đáng tin cậy. Không có chuyện bàn giao rồi bỏ đó — người bạn trao đổi cũng chính là người xây dựng.",
    valuesEyebrow: "Điều chúng tôi coi trọng",
    valuesTitle: "Cách chúng tôi thích làm việc.",
    flipHint: "Chạm vào thẻ để lật.",
    flip: "lật",
    values: [
      {
        title: "Rõ ràng trước tiên",
        description:
          "Chúng tôi viết rõ vấn đề trước khi viết mã, để mọi người thống nhất thế nào là “hoàn thành”.",
      },
      {
        title: "Ra mắt từng bước nhỏ",
        description:
          "Demo hằng tuần và vòng phản hồi ngắn giúp dự án minh bạch và hạn chế bất ngờ.",
      },
      {
        title: "Bền vững lâu dài",
        description:
          "Dễ tiếp cận, có kiểm thử, có tài liệu. Chúng tôi để lại mã nguồn tốt hơn lúc nhận.",
      },
    ],
    servicesEyebrow: "Dịch vụ",
    servicesTitle: "Chúng tôi có thể giúp gì.",
    services: [
      {
        title: "Ứng dụng web",
        description:
          "Dashboard, cổng thông tin và sản phẩm SaaS với kiến trúc gọn gàng và giao diện nhanh.",
      },
      {
        title: "Website marketing",
        description:
          "Website hướng nội dung, tải tức thì và dễ dàng để đội ngũ của bạn cập nhật.",
      },
      {
        title: "API & backend",
        description:
          "Dịch vụ, tích hợp và mô hình dữ liệu đáng tin cậy, sẵn sàng mở rộng cùng bạn.",
      },
      {
        title: "Tư vấn sản phẩm",
        description:
          "Đánh giá kỹ thuật, lộ trình phát triển và hỗ trợ trực tiếp để gỡ rối dự án đang bế tắc.",
      },
    ],
    teamEyebrow: "Đội ngũ",
    teamTitle: "Những người đứng sau sản phẩm.",
    teamRoles: ["Nhà sáng lập · Lập trình viên Full-stack", "Nhà thiết kế sản phẩm", "Kỹ sư Backend"],
    seeProjects: "Xem dự án của chúng tôi",
    workWithUs: "Hợp tác với chúng tôi",
  },
  contact: {
    eyebrow: "Liên hệ",
    title: "Cùng nhau xây dựng điều gì đó.",
    copy: "Hãy kể cho tôi đôi chút về dự án, tiến độ và ngân sách của bạn. Tôi thường phản hồi trong vòng hai ngày làm việc.",
    availabilityNote:
      "{availability}. Hiện ở {location} và sẵn sàng làm việc từ xa với mọi múi giờ.",
    elsewhere: "Kênh khác",
  },
  profile: {
    eyebrow: "Hồ sơ",
    bio: [
      "Tôi là lập trình viên full-stack, yêu thích toàn bộ hành trình của một sản phẩm — phác thảo mô hình dữ liệu, định hình API và trau chuốt giao diện cho đến khi mọi thứ thật mượt mà.",
      "Gần đây tôi tập trung vào React Server Components, backend an toàn kiểu dữ liệu và triển khai bằng container, giúp việc phát hành trở nên nhẹ nhàng theo cách tốt nhất.",
    ],
    locationLabel: "địa điểm",
    emailLabel: "email",
    skillsEyebrow: "Kỹ năng",
    skillsTitle: "Công cụ tôi thường dùng.",
    skillGroups: ["Frontend", "Backend", "Công cụ"],
    skillTerms: { accessibility: "Khả năng tiếp cận", testing: "Kiểm thử" },
    globeHint: "kéo quả cầu ↻",
    experienceEyebrow: "Kinh nghiệm",
    experienceTitle: "Nơi tôi đã làm việc.",
    experience: [
      {
        period: "2024 — Nay",
        title: "Nhà sáng lập & Trưởng nhóm phát triển",
        place: "Studio độc lập",
        description:
          "Dẫn dắt việc triển khai ứng dụng web cho khách hàng từ đầu đến cuối, từ buổi khảo sát yêu cầu đến khi đưa vào vận hành.",
      },
      {
        period: "2022 — 2024",
        title: "Lập trình viên Full-stack",
        place: "Công ty sản phẩm",
        description:
          "Xây dựng tính năng cho khách hàng và công cụ nội bộ; giới thiệu hệ thống thiết kế dùng chung giữa các nhóm.",
      },
      {
        period: "2020 — 2022",
        title: "Lập trình viên Frontend",
        place: "Agency kỹ thuật số",
        description:
          "Phát hành website marketing và cửa hàng thương mại điện tử cho các thương hiệu bán lẻ và nhà hàng – khách sạn.",
      },
    ],
    educationEyebrow: "Học vấn",
    educationTitle: "Nơi tôi đã học.",
    education: [
      {
        period: "2016 — 2020",
        title: "Cử nhân Khoa học Máy tính",
        place: "Đại học",
        description:
          "Tập trung vào kỹ thuật phần mềm, cơ sở dữ liệu và tương tác người – máy.",
      },
    ],
    cta: "Hãy cùng hợp tác",
  },
};
