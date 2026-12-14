LỜI MỞ ĐẦU
Trong quá trình học tập ở cả bậc phổ thông lẫn đại học, việc chủ động ghi nhận điểm số, theo dõi điểm trung bình môn, điểm trung bình học kỳ (GPA) và tính toán mức điểm mục tiêu đóng vai trò thiết yếu giúp người học kiểm soát tiến độ học tập. Tuy nhiên, thực tế cho thấy học sinh và sinh viên thường gặp nhiều bất tiện khi tự quản lý điểm: việc tính nhẩm dễ sai sót do quy tắc làm tròn và hệ số phức tạp giữa Thông tư 22/2021/TT-BGDĐT với học chế tín chỉ; các phần mềm bảng tính truyền thống như Excel lại khó thao tác nhanh trên điện thoại; trong khi nhiều ứng dụng trực tuyến yêu cầu đăng ký tài khoản và gửi dữ liệu cá nhân lên máy chủ bên thứ ba. Đối với sinh viên năm thứ nhất ngành Công nghệ thông tin (CNTT), việc xây dựng một ứng dụng web giải quyết bài toán thực tiễn này không chỉ giúp vận dụng kiến thức nền tảng của môn Nhập môn Tin học mà còn rèn luyện tư duy phân tích, thiết kế giao diện và lập trình thuật toán. Xuất phát từ nhu cầu đó, Nhóm 2 lựa chọn thực hiện đề tài “Nghiên cứu xây dựng website tính điểm trung bình môn và đồng thời xếp hạng cho học sinh và sinh viên”.
Thông qua đề tài, nhóm hướng tới xây dựng một website cá nhân gọn nhẹ, chạy trực tiếp trên trình duyệt mà không cần cài đặt hay đăng ký tài khoản, đồng thời lưu trữ dữ liệu cục bộ trên thiết bị (localStorage) để bảo vệ quyền riêng tư. Website tự động hóa chính xác công thức tính điểm trung bình môn, điểm học kỳ, điểm cả năm cho học sinh theo Thông tư 22/2021/TT-BGDĐT cũng như tính GPA học kỳ, GPA tích lũy, tín chỉ đạt và xử lý học lại, cải thiện cho sinh viên hệ tín chỉ, đi kèm chức năng xếp hạng so sánh các môn học và dự báo điểm mục tiêu. Bên cạnh đó, sản phẩm tối ưu trải nghiệm trên cả điện thoại lẫn máy tính với giao diện vở ô ly, chế độ Sáng/Tối và tính năng nhập/xuất dữ liệu Excel (.xlsx), giúp các thành viên rèn luyện kỹ năng làm việc nhóm và quy trình phát triển phần mềm cơ bản trong 4 tuần.
Để phù hợp với quỹ thời gian môn học và trình độ sinh viên năm thứ nhất ngành CNTT, đề tài giới hạn đối tượng phục vụ chính là học sinh phổ thông và sinh viên đại học, cao đẳng hệ tín chỉ, đồng thời hỗ trợ phụ huynh và giáo viên tham khảo nhanh kết quả học tập. Về mặt kỹ thuật, phạm vi nghiên cứu tập trung phát triển ứng dụng web phía máy khách (Client-Side) thuần túy bằng HTML5, CSS3 và JavaScript (ES6+) trong kiến trúc đơn tệp không phụ thuộc thư viện phức tạp bên ngoài. Hệ thống lưu trữ dữ liệu cục bộ trên trình duyệt từng thiết bị, chưa xây dựng máy chủ cơ sở dữ liệu tập trung (Backend), chưa hỗ trợ đăng nhập hay đồng bộ đa thiết bị, không kết nối API với cổng đào tạo nhà trường và các kết quả xếp loại chỉ mang tính chất tham khảo cá nhân.
 

Chương 1: TỔNG QUAN VỀ WEBSITE
Người phụ trách: Trần Đức Hữu — MSV: 26ATT105
1.1.Lý do hình thành website sổ điểm
Tại Việt Nam, hệ thống đánh giá kết quả học tập hiện tại có sự phân hóa rõ rệt giữa hai bậc đào tạo phổ biến nhất. Ở bậc trung học cơ sở và trung học phổ thông, học sinh chịu sự điều chỉnh của Thông tư 22/2021/TT/BGDĐT, trong đó điểm trung bình môn được tính theo: điểm thường xuyên (hệ số 1), điểm giữa kỳ (hệ số 2), điểm cuối kì (hệ số 3); còn điểm trung bình cả năm được tính theo công thức Học kỳ 1 hệ số 1 và Học kỳ 2 hệ số 2.
Ở bậc đại học và cao đẳng theo học chế tín chỉ, sinh viên lại phải đối mặt với một bài toán tính toán phức tạp hơn nhiều: mỗi học phần có số tín chỉ khác nhau, một số học phần bắt buộc (như Giáo dục thể chất, Giáo dục quốc phòng) không tính vào điểm trung bình chung, điểm hệ 10 phải được làm tròn một chữ số thập phân trước khi quy đổi sang điểm chữ (A, B+, B, C+,C, D+, D, F) và thang điểm 4, đồng thời các học phần học lại hoặc cải thiện phải được ghép trùng tên để chọn lần có điểm cao nhất hoặc lần học sau cùng tùy theo quy chế nhà trường.
Thực tế khảo sát cho thấy người học thường gặp bốn rào cản lớn khi tự theo dõi điểm số:
- Khó tính nhẩm và dễ nhầm công thức: Khi chưa có đủ tất cả các điểm ( ví dụ mới có 2 bài thường xuyên và bài giữa kỳ), việc tự tính xem bài cuối kỳ cần đạt tối thiểu bao nhiêu điểm để giữ danh hiệu Giỏi hoặc đạt mức GPA mục tiêu tốn nhiều thời gian và dễ sai sót do quy tắc làm tròn.
- Bất tiện khi dùng bảng tính trên điện thoại: Các phần mềm  bảng tính truyền thống được thiết kế cho màn hình lớn và chuột. Khi học sinh hoặc sinh viên vừa nhận bài kiểm tra tại lớp và muốn ghi nhanh điểm vào điện thoại, việc phải sử dụng Excel gây rất nhiều phiền toái.
- Lo ngại về quyến riêng tư và rào cản đăng nhập: Nhiều trang web hoặc ứng dụng di động yêu cầu đăng ký tài khoản bằng email, số điện thoại và lưu bảng điểm lên máy chủ bên cung cấp dịch vụ. Điều này vừa tạo thêm thao tác rườm rà, vừa khiến người dùng e ngại về việc lộ thông tin học tập cá nhân.
- Thiếu công cụ hợp nhất và linh hoạt theo quy chế nhà trường: Mỗi trường học có thể có bảng quy đổi thang điểm 4 hơi khác nhau (chẳng hạn mức A bắt đầu từ 8.5 hoặc 9.0, có thêm mức A+ hay không) hoặc cách xét học lại khác nhau. Các công cụ cố định công thức cứng thường không đáp ứng được sự đa dạng này.
Website Sổ điểm được xây dựng để giải quyết trực diện toàn bộ bốn rào cản trên: truy cập tức thì qua trình duyệt không cần đăng nhập, giao diện lấy cảm hứng từ trang vở ô ly quen thuộc tối ưu cho cả điện thoại lẫn máy tính, hỗ trợ tùy biến sâu quy chế tính điểm và bảo mật tuyệt đối quyền riêng tư nhờ lưu trữ cục bộ trên thiệt bị.
1.2.Mục tiêu xây dựng và giá trị cốt lõi
Dựa trên bản yêu cầu chức năng và định hướng thiết kế của Nhóm 2 (do nhóm trưởng Bạch Gia Hưng tổng hợp ngay từ Tuần 1), website Sổ điểm hướng đến năm mục tiêu cốt lõi sau:
1.Tức thời và không rào cản: Người dùng chỉ cần mở đường link  https://bachgiahung12022008-prog.github.io/bao_cao/ / là có thể sử dụng ngay. Hệ thống cung cấp sẵn dữ liệu mẫu trực quan để người mới có thể hình dung cách hoạt động chỉ trong vài giây và xóa sạch dữ liệu mẫu chỉ bằng một nút bấm.
2.Chính xác và linh hoạt theo quy chế: Tự động hóa hoàn toàn phép tính điểm trung bình môn, điểm trung bình học kỳ, điểm cả năm, điểm GPA học kỳ, GPA tích lũy, tín chỉ đạt và xếp loại học lực; đồng thời cho phép người dùng tự sửa hệ số, ngưỡng xếp loại, bảng quy đổi điểm chữ và chính sách học lại.
3.Hỗ trợ ra quyết định học tập: Không chỉ dừng ở việc cộng điểm quá khứ, ứng dụng tính hợp công cụ dự báo mục tiêu cho cả Học sinh (tính điểm cần đạt cho bài giữa kỳ/cuối kỳ còn thiếu) và Sinh viên (tính GPA trung bình và điểm chữ tối thiểu cho số tín chỉ còn lại).
4.Bảo vệ quyền riêng tư tuyệt đối: Toàn bộ điểm số được lưu ngay trong bộ nhớ localStorage của trình duyệt trên thiết bị người dùng, không truyền bất kỳ dữ liệu điểm nào tới máy chủ bên ngoài.
5.Dễ dàng trao đổi và sao lưu dữ liệu: Hỗ trợ nhập nhanh các môn học bằng cách dán trực tiếp từ Excel, Google Sheets hoặc tải tệp CSV/TSV; đồng thời hỗ trợ xuất bảng điểm sang tệp Excel (.xlsx) thực thụ hoặc sao chép dạng bảng TSV.
1.3.Đối tượng sử dụng mục tiêu
Website được phân tách rõ ràng thành hai không gian nghiệp vụ thông qua thanh chuyển đổi đối tượng ngay đầu trang, phục vụ ba nhóm người chính:
- Học sinh trung học cơ sở và trung học phổ thông (Chế độ học sinh): Cần theo dõi nhiều cột điểm thường xuyên, giữa kỳ, cuối kỳ cho các môn học trong Học kỳ 1, Học kỳ 2 và tổng kết Cả năm; muốn biết môn nào đang học tốt, môn nào cần cố gắng thêm ở kỳ thi cuối kỳ để đạt mục tiêu điểm trung bình.
- Sinh viên đại học, cao đẳng hệ tín chỉ (Chế độ sinh viên): Cần quản lý nhiều học kỳ liên tiếp, nhập hỗn hợp điểm 10 và điểm chữ, loại trừ các môn không tín GPA, theo dõi các môn học lại/cần cản thiện, quan sát xu hướng GPA qua biểu đồ và lên kế hoạch tín chỉ để đạt bằng Khá, Giỏi hoặc Xuất sắc.
- Phục huynh và giáo viên chủ nhiệm (Người dùng phụ trợ): Có thể tận dụng tính năng nhập nhanh từ bảng tính và xuất tệp Excel để ước lượng nhanh kết quả học tập, kiểm tra đối chiếu xếp loại tạm tính cho con em hoặc nhóm học sinh.
1.4.Phạm vi chức năng và giới hạn hệ thống
Việc xác định rõ phạm vi giúp đánh giá đúng giá trị của sản phẩm mà không đặt kỳ vọng sai lệch về bản chất công cụ:
- Trong phạm vi hệ thống: Toàn bộ nghiệp vụ quản lý điểm cá nhân phía máy khách (Client-Side), bao gồm nhập/sửa/xóa môn học và học kỳ, tính điểm trung bình và GPA, xếp hạng so sánh môn học, vẽ biểu đồ xu hướng GPA, dự bảo điểm mục tiêu, tùy chỉnh quy chế, chuyển giao diện sáng/tối, nhập nhanh từ bảng tính và xuất bảng điểm Excel/TSV.
- Ngoài phạm vi hệ thống: Website không có hệ thống tài khoản đăng nhập, không lưu trữ cơ sở dữ liệu tập trung trên đám mây, không tự động đồng bộ thời gian thực giữa điện thoại và máy tính nếu người dùng không tự xuất/nhập dữ liệu, và không kết nối API trực tiếp với cổng đào tạo trường.
- Giới hạn về tính pháp lý học vụ: Chân trang của ứng dụng hiện rõ nguyên tắc: “Điểm được lưu ngay trên thiết bị này và không gửi đi đâu. Kết quả chỉ để tham khảo, hãy đối chiếu với quy chế của trường bạn.”.Cụ thể, phần xếp loại học lực ở chế độ Học sinh hiện xét theo điểm trung bình chung, chưa xét tự động theo các điều kiện khống chế từng môn (như Toán, Văn, Ngoại ngữ tối thiểu phải đạt ngưỡng nhất hoặc không có môn nào dưới 3.5/5.0).
1.5.Khảo sát và so sánh với các công cụ quản lý điểm hiện nay
    Để thấy rõ vị thế và ưu thế thiết kế của website Sổ điểm, Bảng 1.1 đối chiếu sản phẩm với ba nhóm công cụ phổ biến mà học sinh, sinh viên thường sử dụng hiện nay.
Bảng 1.1: So sánh website Sổ điểm với các giải pháp quản lý điểm phổ biến
Tiêu chí đánh giá	Website Sổ điểm	Excel/Google Sheets	Ứng dụng quản điểm đám mây
Yêu cầu tài khoản / Cài đặt 
	Không cần tài khoản, mở trực tiếp qua trình duyệt. 
	Cần ứng dụng hoặc tài khoản Google/Microsoft. 
	Thường yêu cầu đăng ký tài khoản và cài đặt app. 

Quyền riêng tư dữ liệu 
	Rất cao — 100% lưu cục bộ trên thiết bị, không gửi ra ngoài. 
	Trung bình đến cao (tùy lưu máy hay đám mây). 
	Thấp hơn — dữ liệu lưu trên máy chủ bên thứ ba. 

Hỗ trợ hai bậc Học sinh & Sinh viên 
	Tích hợp sẵn cả hai chế độ với quy chế tùy biến sâu. 
	Người dùng phải tự viết lại toàn bộ công thức. 
	Thường chỉ làm riêng cho sinh viên hoặc học sinh. 

Dự báo điểm mục tiêu (What-If) 
	Có sẵn cho từng môn, cả học kỳ và GPA tích lũy. 
	Phải tự thiết lập công thức giải ngược phức tạp. 
	Một số ứng dụng có nhưng thường giới hạn ở bản trả phí. 

Trải nghiệm nhập liệu trên điện thoại 
	Tối ưu hoàn toàn cho cảm ứng, nút lớn, tự chuyển ô khi nhấn Enter. 
	Khó thao tác, dễ chạm nhầm ô và hỏng công thức. 
	Tốt trên ứng dụng gốc nhưng nặng bộ nhớ máy. 

Nhập / Xuất bảng tính 
	Dán trực tiếp từ Excel/CSV và xuất tệp .xlsx chuẩn. 
	Gốc bảng tính nhưng khó chia sẻ nhanh giao diện đẹp. 
	Ít ứng dụng cho xuất Excel miễn phí. 


1.6.Tổng quan lộ trình triển khai 4 tuần của nhóm 2
Quá trình hiện thực hóa và hoàn thiện sản phẩm cùng báo cáo được tổ chức chặt chẽ theo 4 mốc tuần liên hoàn. Trong Tuần 1, nhóm trưởng Bạch Gia Hưng xác định mục tiêu, liệt kê đầy đủ yêu cầu chức năng và lập bảng theo dõi tiến độ; đồng thời Trần Đức Hữu bắt đầu phác thảo bố cục giao diện giấy vở ô ly và khung HTML/CSS nền tảng. Sang Tuần 2, Trần Đức Hữu hoàn thiện giao diện đáp ứng cho máy tính và điện thoại, bàn giao khung nhập điểm để Nguyễn Đình Hiếu triển khai các nghiệp vụ nhập liệu, thêm/sửa/xóa môn học và bộ công thức tính điểm trung bình. Trong Tuần 3, Nguyễn Đình Hiếu hoàn tất kiểm thử các tình huống nhập sai hoặc thiếu dữ liệu, còn Đường Xuân Hội xây dựng phân hệ xếp hạng, sắp xếp kết quả theo điểm, hiển thị thứ hạng thanh so sánh và xử lý các tình huống bằng điểm hoặc bảng trống. Cuối cùng, ở Tuần 4, Trần Văn Phát tiến hành tích hợp toàn bộ các phần của website, chạy kiểm thử tổng thể, ghi nhận và xác minh lỗi sau khi sửa, chụp ảnh minh họa và phối hợp cùng Bạch Gia Hưng tổng hợp toàn văn báo cáo và thiết kế slide thuyết trình.
Chương 2: CẤU TRÚC VÀ GIAO DIỆN
Người phụ trách: Trần Đức Hữu — MSV: 26ATT105
2.1. Ngôn ngữ thiết kế thị giác “Vở ô ly & Bút giáo viên chấm điểm”
Thay vì sử dụng phong cách giao diện quản trị khô khan thường thấy ở các phần mềm giáo dục, website Sổ điểm lựa chọn một ngôn ngữ thiết kế giàu tính biểu tượng và gần gũi với ký ức học đường: trang vở kẻ ô ly và nét bút giáo viên chấm điểm. Toàn bộ phần nền <body> được tạo lưới ô vuông kích thước 24px × 24px bằng hai lớp <linear-grdient> vuông góc nhau, kết hợp với một đường kẻ lề màu đỏ thẳng đứng cố định ở mép trái ( <body::before> rộng 2px , đặt tại vị trí lexf: max9px,calc (50vw - 394px)) ).
Ở khu vực hiển thị điểm tổng kết ( .hero), con số điểm trung bình được thể hiện bằng cỡ chữ lớn 84px theo nét chữ viết tay ( Patrick hand ), bao quanh bởi một vòng khoanh tay không hoàn toàn đối xứng vẽ bằng đường cong Bézier SVG kèm hiệu ứng hoạt họa nét bút chạy vòng
( @keyframes kéo dài 0,95s ). Bên cạnh con số điểm là dòng nhận xét xếp loại (như Giỏi, Khá, Xuất sắc) được xoay nghiêng nhẹ một góc -4deg như lời phê viết tay của thầy cô ở góc bài kiểm tra. Chính sự kết hợp tinh tế giữa cảm giác giấy vở thân quen và cấu trúc thẻ hiện đại giúp giao diện vừa ấm áp, vừa cực kỳ rõ ràng khi đọc số liệu.
2.2. Hệ thống màu sắc, biến CSS và hai chế độ Sáng / Tối
Toàn bộ bảng màu của website được quản lý tập trung thông qua hệ thống biến tùy chỉnh CSS (Custom Properties) khai báo tại :root . Thiết kế hỗ trợ đồng thời hai chủ đề giao diện hoàn chỉnh: Chế độ Sáng (Light) mô phỏng giấy trắng hơi ánh xanh nhạt với mực xanh tím than ( #17 2048 ), và Chế độ Tối (Dark) mô phỏng bảng xanh lớp học ( #121c18 ) kết hợp màu phấn trắng kem ( #f0eee3 ) giúp dịu mắt tối đa khi học sinh, sinh viên xem điểm vào buổi tối.
Cơ chế kích hoạt chế độ tối hoạt động thông minh theo hai tầng ưu tiên: tự động tôn trọng thiết lập hệ điều hành qua truy vấn @media (prefers-color-scheme: dark) miễn là người dùng chưa chủ động ép sang sáng ( :root:not([data-theme=”light”]) ), đồng thời cho phép người dùng chuyển đổi thủ công bất cứ lúc nào bằng nút trên thanh tiêu đề (gắn thuộc tính data-theme="dark" hoặc data-theme="light" và lưu vào localStorage ).

Bảng 2.1: Hệ thống biến màu sắc giao diện Sáng và Tối trong mã nguồn index.html
Biến CSS	Chế độ Sáng (Giấy vở)	Chế độ Tối (Bảng xanh)	Vai trò thị giác
--paper	 #fafbfd	 #121c18	Màu nền trang vở / bảng học tổng thể.
--card	 #ffffff	 #1b2924	Màu nền các thẻ môn học, bảng tổng hợp và hộp thoại.
--field	 #f2f4fa	 #243630	Màu nền ô nhập điểm, ô chọn và thanh nền biểu đồ.
--ink / --ink2	 #172048 /
#56608a	 #f0eee3 /
#aebbb1	Màu chữ chính và chữ phụ, đảm bảo độ tương phản cao.
--blue	 #2447c5	 #9ccaff	Màu nhấn tương tác: nút chính, viền focus, hệ số nhân.
--t-top	 #7a3fe0 (Tím)	 #c8aefd	Màu xếp loại Xuất sắc (thang GPA sinh viên).
--t-great	 #12805c (Xanh
lục)	 #7fdcae	Màu xếp loại Giỏi / Tốt và trạng thái đã đạt mục tiêu.
--t-good	 #2447c5 (Xanh dương)	 #9ccaff	Màu xếp loại Khá.
--t-mid	 #a56300 (Vàng hổ phách)	 #f5cd6e	Màu xếp loại Trung bình / Đạt.
--t-weak	 #cf4a0e (Cam đậm)	 #ffa77f	Màu xếp loại Yếu.
--t-bad	 #c81e3a (Đỏ son)	 #ff909e	Màu xếp loại Kém / Chưa đạt, cảnh báo lỗi nhập và nút xóa.
Một kỹ thuật CSS tinh gọn đáng chú ý là lớp tiện ích .tint sử dụng phần tử giả ::before với độ mờ opacity: 0.14 và thuộc tính isolation: isolate . Nhờ đó, chỉ cần gán duy nhất một biến cục bộ --tone (ví dụ --tone: var(--t-great) ) lên thẻ điểm trung bình ( .avg ), ô điểm chữ ( .grade ) hoặc chỉ báo thu gọn ( .mini ), hệ thống tự động tạo được nền nhạt hài hòa với màu chữ ở cả hai chế độ sáng và tối mà không cần định nghĩa hàng chục lớp màu riêng lẻ.
2.3. Hệ thống phông chữ và phân cấp kiểu chữ
Ứng dụng tải hai họ phông chữ từ Google Fonts có hỗ trợ đầy đủ dấu tiếng Việt:
 Be Vietnam Pro ( --f-ui , các độ đậm 400, 500, 600, 700): Được thiết kế chuyên biệt cho ngôn ngữ tiếng Việt, hiển thị sắc nét các dấu thanh kể cả ở cỡ chữ nhỏ 11px-13px trong bảng, nhãn và chú thích. Mọi giá trị số học ( .mini b , .stat b , .avg , .sc , .ytbl .v ,.trow .c , .brow b ) đều áp dụng thuộc tính font-variant-numeric: tabular-nums giúp các chữ số có bề rộng bằng nhau, thẳng hàng theo cột dọc khi so sánh.
 Patrick Hand ( --f-hand ): Phông chữ viết tay tự nhiên chỉ dùng có chọn lọc ở hai vị trí mang tính điểm nhấn cảm xúc cao nhất là con số điểm tổng kết lớn ( .score cỡ 84px ) và lời phê xếp loại ( .remark .word cỡ 42px ). Kèm theo danh sách phông dự phòng an toàn
( system-ui , Segoe UI , Roboto , cursive ) để giao diện không bị vỡ khi sử dụng ngoại tuyến.
2.4. Bố cục tổng thể và các phân vùng giao diện:
Khung chứa chính .shell giới hạn độ rộng tối đa ở mức max-width: 800px , căn giữa màn hình với khoảng đệm hai bên 18px và khoảng trống cuối trang 56px . Kích thước 800px là chiều rộng lý tưởng để vừa tạo cảm giác một trang vở gọn gàng trên màn hình máy tính, vừa cho phép hiển thị tối đa 2 thẻ môn học song song nhau ở độ rộng từ 780px trở lên mà không gây loãng thông tin.
Bảng 2.2: Cấu trúc phân vùng giao diện tổng thể của website Sổ điểm
Phân vùng / Bộ	Thành phần con	Chức năng bố cục và hành vi hiển thị
chọn	chính
Thanh tiêu đề
( header.bar#bar )	.brand ,
.mini#mini , .barbtns (3 nút biểu tượng)	Ghim cố định phía trên ( position: sticky ) với hiệu ứng kính mờ ( backdrop-filter: blur(10px) ). Chứa logo sổ điểm, chỉ báo điểm thu gọn khi cuộn trang, nút mở Nhập/Xuất, nút mở Cài đặt và nút đổi Sáng/Tối.
Bộ chọn đối tượng
( div.seg#modeSe g )	2 nút Học sinh và
Sinh viên	Bố cục lưới 2 cột đều nhau ( 1fr 1fr ), chiều cao tối thiểu 42px , nút đang kích hoạt nổi lên bằng nền -card và thuộc tính aria-pressed="true" .
Thanh thẻ học kỳ
( nav.tabs#tabs )	Các nút .tab dạng viên thuốc ( borderradius: 99px )	Hỗ trợ cuộn ngang mượt khi có nhiều học kỳ đại học (ẩn thanh cuộn mặc định) và tự động căn giữa thẻ đang chọn bằng el.scrollLeft . Chế độ Học sinh có 3 thẻ cố định; chế độ Sinh viên có thẻ Tích lũy, danh sách kỳ và nút + Học kỳ viền nét đứt.
Khu vực điểm tổng kết
( section.hero#he ro )	.h-eye , .ring , .remark , .ruler ,
.stats , .goal	Tâm điểm thị giác của trang: hiển thị điểm trung bình hoặc GPA, xếp loại viết tay, thước đo trực quan, 3 chỉ số thống kê phụ và khung mục tiêu điểm (đối với học kỳ của học sinh).
Danh sách thẻ môn
( div.list#list )	Các thẻ article.sub (HS)
hoặc
article.course
(SV)	Lưới 1 cột trên điện thoại và tự chuyển sang lưới 2 cột
( grid-template-columns: 1fr 1fr ) trên màn hình rộng từ 780px trở lên; đi kèm nút lớn .add viền nét đứt để thêm môn mới.
Khối tổng hợp & Biểu đồ
( section.panel )	#yearTbl , #bars ,
#chart , #termTbl ,
#planOut	Các khối thẻ bo tròn 14px chứa bảng điểm cả năm, biểu đồ thanh so sánh xếp hạng môn, biểu đồ đường GPA theo học kỳ, bảng tổng hợp học kỳ và bộ tính kế hoạch GPA.
Phân vùng / Bộ chọn	Thành phần con chính	Chức năng bố cục và hành vi hiển thị
Hai hộp thoại
( dialog#dlgCfg , #dlgData )	.dlg-head và
.dlg-body cuộn độc lập	Hiển thị dạng Bottom Sheet trượt từ đáy màn hình trên điện thoại ( < 640px ) và tự động chuyển thành cửa sổ giữa màn hình bo tròn 4 góc trên máy tính (≥640px).
Chân trang & Toast
( p.foot , div.toast )	Thông báo lưu trữ cục bộ; thanh thông báo nổi có nút Hoàn tác	Chân trang giới hạn độ rộng 60ch dễ đọc; thanh
.toast ghim nổi ở đáy màn hình ( z-index: 100 ) có khả năng tự gắn vào bên trong hộp thoại đang mở để không bị lớp nền mờ che khuất.
2.5. Phân tích chi tiết khu vực điểm tổng kết (.hero) và thước đo (.ruler)
Khu vực .hero là thành phần dùng chung linh hoạt cho cả 5 góc nhìn khác nhau của ứng dụng (HK1, HK2, Cả năm của Học sinh; GPA học kỳ và GPA tích lũy của Sinh viên) thông qua hàm cấu trúc heroShell() và hàm cập nhật dữ liệu setHero(d) . Cấu trúc bên trong gồm 4 tầng thông tin liên kết chặt chẽ:
 Tầng định danh ( .h-eye ): Ghi rõ ngữ cảnh con số đang hiển thị, ví dụ “Điểm trung bình học kỳ 1”, “Điểm trung bình cả năm”, “GPA học kỳ""hoặc “GPA tích lũy”.
 Tầng điểm số và nhận xét (.hmain ): Vòng khoanh tay SVG có tỷ lệ co giãn preserveAspectRatio=”none” tự ôm khít quanh con số điểm (với hậu tố / 4 ở chế độ Sinh viên). Nếu môn học chưa nhập đủ cột điểm, dòng phụ "tạm tính, còn thiếu điểm" sẽ xuất hiện ngay dưới lời phê xếp loại để tránh gây hiểu nhầm.
 Tầng thước đo phân đoạn ( .ruler ): Gồm ba lớp xếp chồng: dải màu các mức xếp loại ( .ruler-bands ) tính theo tỷ lệ phần trăm của từng ngưỡng (ví dụ 0–3.5, 3.5–5.0, 5.0–6.5, 6.5–8.0, 8.0–10), hệ vạch chia đều ( .ruler-ticks cách nhau mỗi 1.0 điểm ở thang 10 và mỗi 0.5 điểm ở thang 4), và kim đánh dấu ( .pin ) trượt mượt đến đúng vị trí điểm hiện tại bằng chuyển động cubic-bezier(.2,.8,.2,1) .
 Tầng thống kê nhanh ( .stats ): Lưới 3 cột phân cách bằng đường nét đứt phía trên, hiển thị các chỉ số bổ trợ quan trọng nhất (như số môn đã có điểm, môn cao nhất, môn thấp nhất ở chế độ Học sinh; hoặc GPA tích lũy, tín chỉ học kỳ/đạt, điểm hệ 10 ở chế độ Sinh viên).
2.6. Thiết kế thẻ môn học cho Học sinh và Sinh viên
Mỗi môn học được đóng gói thành một thẻ độc lập ( .card ) giúp người dùng dễ dàng quét mắt và thao tác từng môn mà không bị rối mắt như bảng nhiều cột chật hẹp:
 Thẻ môn Học sinh ( article.sub ): Phần đầu gồm ô nhập tên môn có đường gạch chân nét đứt và ô điểm trung bình môn ( .avg ) nổi bật ở góc phải; nếu môn chưa đủ 3 nhóm cột (thường xuyên, giữa kỳ, cuối kỳ), ô điểm tự động hiện viền nét đứt ( .avg.prov ) báo hiệu tạm tính. Phần thân bố trí hàng điểm thường xuyên co giãn linh hoạt kèm nút + /  để thêm/bớt ô, phía dưới là 2 cột song song cho Giữa kỳ và Cuối kỳ có ghi rõ hệ số nhân (ví dụ ×1 , ×2 , ×3 ). Phần chân thẻ đặt ô điều chỉnh hệ số môn (mặc định 1, nhập 0 để không tính vào trung bình chung) và nút thùng rác xóa môn.
 Thẻ học phần Sinh viên ( article.course ): Phần đầu gồm tên môn học và nút xóa. Phần thân là lưới 3 cột 76px | 1fr | 96px lần lượt cho Tín chỉ, ô nhập Điểm hệ 10 hoặc điểm chữ, và ô hiển thị kết quả quy đổi tức thì gồm điểm chữ in đậm cùng điểm thang 4 ( .grade ). Phần chân thẻ có hai hộp kiểm (checkbox) kích thước lớn 20px × 20px : “Tính vào GPA”và”Học lại hoặc cải thiện”, đi kèm dòng ghi chú trạng thái/cảnh báo ( .note ) ở đáy thẻ.
2.7. Thiết kế giao diện đáp ứng giữa máy tính và điện thoại
Ứng dụng áp dụng triết lý thiết kế ưu tiên di động (Mobile-First), bắt đầu từ bố cục 1 cột tối ưu cho màn hình hẹp và mở rộng dần bằng 4 điểm ngắt (breakpoints) chính xác trong CSS:
Bảng 2.3: Các điểm ngắt đáp ứng (Responsive Breakpoints) trong giao diện Sổ điểm
Truy vấn phương tiện	Thiết bị mục tiêu	Điều chỉnh bố cục được áp dụng
@media (maxwidth: 380px)	Điện thoại màn hình rất nhỏ (iPhone SE, Android cỡ nhỏ)	Thu gọn cỡ chữ điểm tổng kết từ 84px xuống
68px và lời phê từ 42px xuống 34px để không bị tràn hoặc rớt dòng xấu.
@media (minwidth: 430px)	Điện thoại màn hình lớn và máy tính bảng	Hiển thị thêm nhãn chữ ( #miniLab , ví dụ “ĐTB HK1” ) bên cạnh con số điểm trên chỉ báo thu gọn .mini ở thanh tiêu đề.
@media (minwidth: 640px)	Máy tính bảng và máy tính để bàn	Chuyển hộp thoại <dialog> từ dạng bảng trượt đáy (Bottom Sheet) sang hộp thoại căn giữa màn hình với 4 góc bo tròn 20px và chiều cao tối đa
86vh .
@media (minwidth: 780px)	Máy tính xách tay và màn hình rộng	Chuyển danh sách thẻ môn học ( .list ) từ 1 cột sang lưới 2 cột song song ( grid-templatecolumns: 1fr 1fr ) giúp quan sát được nhiều môn hơn trên một khung hình.
Ngoài ra, thẻ <meta name=”viewport’ content=”width=device-width, initial-scale=1, viewport-fit=cover”> kết hợp hàm CSS env(safe-area-inset-top) và env(safe-area-insetbottom) đảm bảo thanh tiêu đề ghim, nội dung hộp thoại và thông báo Toast không bao giờ bị che khuất bởi tai thỏ (notch) hoặc thanh điều hướng cử chỉ trên các dòng điện thoại iOS và Android hiện đại.
Chương 3:PHÂN TÍCH CHỨC NĂNG CHÍNH
Người phụ trách: Trần Đức Hữu — MSV: 26ATT105
3.1. Tổng quan kiến trúc nghiệp vụ hai chế độ
Toàn bộ năng lực xử lý của website Sổ điểm được xây dựng xung quanh hai chế độ nghiệp vụ độc lập nhưng dùng chung triết lý tính toán thời gian thực (real-time calculation): người dùng gõ đến đâu, hệ thống kiểm tra hợp lệ, tính lại điểm thành phần, cập nhật xếp loại, cập nhật biểu đồ và lưu vào bộ nhớ cục bộ ngay đến đó mà không cần nhấn nút “Tính toán” hay “Lưu”.
Cả hai chế độ cùng sử dụng chung bộ hàm chuẩn hóa đầu vào cơ sở trong mô-đun logic L : hàm L.parse(s) tự động cắt khoảng trắng, chuyển đổi dấu phẩy ( , ) thành dấu chấm ( . ) và kiểm tra biểu thức chính quy /^(\d+\.?\d*|\.\d+)$/ để loại bỏ ngay chuỗi sai định dạng; hàm L.score(s) bổ sung giới hạn biên trên n > 10 trả về NaN ; và hàm L.round(x, d) cộng thêm sai số dương cực nhỏ 1e-9 trước khi nhân 10d và gọi Match.round() nhằm khắc phục triệt để hiện tượng làm tròn sai của số thực dấu phẩy động IEEE 754 (ví dụ tránh trường hợp8.25 bị biểu diễn thành 8.249999999999998 và làm tròn xuống 8.2 ).
3.2. Nhóm chức năng dành cho Học sinh (Chế độ hs)
3.2.1. Quản lý môn học và hệ thống đầu điểm linh hoạt
Trong chế độ Học sinh, danh sách môn học ( S.hs.subjects ) được dùng chung cho cả Học kỳ 1, Học kỳ 2 và tổng kết Cả năm để đảm bảo tính đồng bộ tên môn khi tính trung bình cả năm. Mỗi môn học chứa tên môn ( name ), hệ số môn ( w , mặc định là 1 ; nếu nhập 0 thì môn vẫn hiển thị nhưng không tham gia vào phép tính điểm trung bình chung các môn — hữu ích cho các môn đánh giá bằng nhận xét hoặc môn phụ), và hai bản ghi điểm riêng biệt cho Học kỳ 1 ( t[1] ) và Học kỳ 2 ( t[2] ).
Ở mỗi học kỳ, mỗi môn hỗ trợ mảng điểm Thường xuyên ( tx ) mặc định gồm 3 ô nhập, nhưng người dùng có thể nhấn nút + để mở rộng tối đa lên 8 ô điểm thường xuyên hoặc nhấn nút  để thu gọn xuống tối thiểu 1 ô (hàm txChange ). Hai cột điểm còn lại là Giữa kỳ ( gk ) và Cuối kỳ ( ck ). Người dùng có thể thêm môn mới bất kỳ lúc nào ( addSub ) hoặc xóa môn kèm khả năng hoàn tác ( delSub ).
3.2.2. Công thức tính điểm trung bình môn, học kỳ và cả năm
Hàm L.HsTerm(sub,term,cfg) tính điểm trung bình môn trong một học kỳ dựa trên tất cả các đầu điểm hợp lệ đã nhập. Nếu một ô điểm bị để trống, hệ thống tự động bỏ qua ô đó ở cả tử số lẫn mẫu số để tính ra điểm trung bình tạm tính chính xác. Công thức toán học được cài đặt như sau:
Điểm trung bình môn học kỳ (ĐTBmhk):
ĐTBmhk = round( (∑ dtx,i × wtx + dgk × wgk + dck × wck) ÷ (ntx × wtx + Igk × wgk + Ick × wck), dec)
Trong đó: mặc định theo Thông tư 22/2021/TT-BGDĐT là wtx = 1 , wgk = 2 , wck = 3 , dec = 1 ; ntx là số đầu điểm thường xuyên hợp lệ đã nhập; Igk, Ick ∈ {0, 1} là biến chỉ báo đã nhập điểm giữa kỳ và cuối kỳ hay chưa. Một môn chỉ được đánh dấu hoàn thiện ( complete = true ) khi thỏa mãn đồng thời ntx > 0 , có điểm giữa kỳ và có điểm cuối kỳ; nếu thiếu bất kỳ thành phần nào, thẻ điểm trung bình hiện viền nét đứt ( pvor ) và phần tổng kết hiện dòng phụ “tạm tính, còn thiếu điểm”.
Từ điểm trung bình đã làm tròn của từng môn, hàm L.hsYear(sub, cfg) tính điểm trung bình cả năm của từng môn với trọng số mặc định wY1 = 1 và wY2 = 2 :
Điểm trung bình môn cả năm (ĐTBmcn):
ĐTBmcn = round( (ĐTBHK1 × wY1 + ĐTBHK2 × wY2) ÷ (wY1 + wY2), dec )
Nếu mới chỉ có điểm của một trong hai học kỳ, hệ thống lấy tạm điểm của học kỳ đã có làm kết quả tạm tính. Sau đó, hàm L.hsOverall(items,dec) tổng hợp điểm trung bình chung các môn theo hệ số từng môn wk > 0 :
Điểm trung bình chung các môn (ĐTBchung):
ĐTBchung = round( (∑ ĐTBm,k × wk) ÷ (∑ wk), dec )
3.2.3. Hệ thống xếp loại học lực linh hoạt
Hàm L.hsBands(cfg) và L.classify(v, bands) hỗ trợ hai thang xếp loại chuẩn song song mà người dùng có thể chuyển đổi trong Cài đặt:
 Thang truyền thống ( style: 'old' ): 5 mức gồm Giỏi (≥ 8.0), Khá (≥ 6.5), Trung bình (≥ 5.0), Yếu (≥ 3.5) và Kém (< 3.5).
 Thang Thông tư 22 ( style: 'tt22' ): 4 mức gồm Tốt (≥ 8.0), Khá (≥ 6.5), Đạt (≥ 5.0) và Chưa đạt (< 5.0).
Mọi ngưỡng điểm cắt (cuts) đều có thể sửa đổi trực tiếp, và hệ thống lập tức vẽ lại toàn bộ dải màu trên thước đo .ruler cũng như cập nhật màu sắc tương ứng của từng thẻ môn.
3.2.4. Dự báo điểm cần đạt theo từng môn và toàn học kỳ
Đây là một trong những tính năng mang lại giá trị thực tiễn cao nhất của website. Thay vì chỉ giải phương trình bằng đúng giá trị mục tiêu T , thuật toán trong L.hsNeed và L.hsPlanAll tính đến cả quy tắc làm tròn điểm bằng cách xác định ngưỡng hiệu dụng eff = T − 0.5 × 10−dec + 10−9 (ví dụ để điểm làm tròn 1 chữ số đạt 8.0 , điểm trung bình thực tế chỉ cần đạt từ 7.95 trở lên).
 Dự báo từng môn ( L.hsNeed ): Với mỗi môn đã nhập ít nhất một đầu điểm nhưng còn thiếu bài giữa kỳ hoặc cuối kỳ (tổng trọng số còn thiếu là wm ), mức điểm cần đạt trung bình x ở bài còn thiếu được tính bởi x = (eff × (w + wm) − sum) ÷ wm . Sau đó, hàm hintHS đưa ra 3 kịch bản phản hồi trực quan ngay trên thẻ môn: (1) Nếu x ≤ 0 : báo nền xanh “Đã chắc chắn đạt [mục tiêu] cho môn này”; (2) Nếu x > 10 : báo nền đỏ nhạt “Khó đạt[mục tiêu]: dù được 10 điểm ở [bài thiếu], môn này tối đa [max]”; (3) Nếu 0 < x ≤10 : làm tròn lên 1 chữ số thập phân ( L.up1(x) ) để đảm bảo an toàn và hướng dẫn chính xác cần từ bao nhiêu điểm trở lên.
 Dự báo toàn học kỳ ( L.hsPlanAll ): Khung “Mục tiêu điểm trung bình” trong phần đầu trang giải bài toán tuyến tính tổng hợp trên tất cả các môn đang còn bài thi chưa có điểm, phân tách thành phần đóng góp cố định A từ điểm đã có và hệ số đóng góp khả biến B từ các bài thi còn lại để tính mức điểm trung bình tối thiểu x=(eff x w − A)/B cần đạt trên mọi bài thi còn lại.
3.2.5. Tổng hợp Cả năm và Bảng so sánh xếp hạng môn học
Ở thẻ Cả năm, giao diện chuyển sang bảng lưới 4 cột .ytbl đối chiếu trực diện Môn — HK1 — HK2 — Cả năm với màu chữ tự động đổi theo xếp loại và in nghiêng đối với điểm tạm tính. Ở tất cả các thẻ của chế độ Học sinh (HK1, HK2, Cả năm), phần cuối trang luôn hiển thị khối “So sánh giữa các môn” (barsHTML ), tự động sắp xếp các môn đã có điểm theo thứ tự giảm dần từ cao xuống thấp, vẽ thanh độ dài tương ứng thang 10 và kẻ một vạch đứng biểu diễn mức mục tiêu ( --t ) giúp học sinh nhìn ra ngay môn nào đang vượt mục tiêu và môn nào đang kéo điểm trung bình xuống.
3.3. Nhóm chức năng dành cho Sinh viên (Chế độ uni)
3.3.1. Quản lý học kỳ và nhập điểm linh hoạt hai định dạng
Chế độ Sinh viên tổ chức dữ liệu theo cấu trúc danh sách học kỳ động ( S.uni.terms ). Sinh viên có thể tạo không giới hạn số học kỳ bằng nút + Học kỳ , đổi tên trực tiếp ngay trên thanh tiêu đề kỳ (ví dụ “HK1 2025–26”, “Học kỳ hè 2026”) hoặc xóa học kỳ kèm nút Hoàn tác. Trong mỗi học kỳ, mỗi học phần gồm tên môn, số tín chỉ (hợp lệ trong khoảng 0 < cr ≤ 30 ) và điểm học phần.
Điểm nổi bật của hàm L.grade(raw, scale) là khả năng chấp nhận cả hai kiểu nhập liệu trong cùng một ô: nếu người dùng nhập số từ 0 đến 10 (như 8.5 hoặc 7,2 ), hệ thống làm tròn đến 1 chữ số thập phân rồi tra cứu trong bảng quy đổi để lấy điểm chữ và điểm hệ 4 tương ứng; nếu người dùng nhập trực tiếp điểm chữ (như A , B+ , b+ — không phân biệt hoa thường và bỏ qua khoảng trắng thừa), hệ thống tra cứu thẳng điểm hệ 4 mà không cần điểm hệ 10. Điều này đặc biệt thuận tiện với các sinh viên chỉ nhớ điểm chữ trên bảng điểm tổng kết.
3.3.2. Bảng quy đổi thang điểm 10 sang điểm chữ và thang điểm 4
Hệ thống cài đặt sẵn bảng quy đổi phổ biến tại các trường đại học Việt Nam trong hằng số DEF_SCALE (Bảng 3.1), đồng thời cho phép sinh viên tùy chỉnh từng dòng, thêm dòng mới (ví dụ thêm mức A+ ) hoặc xóa bớt dòng ngay trong hộp thoại Cài đặt.
Bảng 3.1: Bảng quy đổi điểm mặc định (DEF_SCALE) trong chế độ Sinh viên
STT	Điểm chữ	Ngưỡng điểm hệ 10 (từ)	Điểm quy đổi thang 4
1	A	8.5 – 10.0	4.0
2	B+	8.0 – 8.4	3.5
3	B	7.0 – 7.9	3.0
4	C+	6.5 – 6.9	2.5
5	C	5.5 – 6.4	2.0
6	D+	5.0 – 5.4	1.5
7	D	4.0 – 4.9	1.0
8	F	0.0 – 3.9	0.0
3.3.3. Xử lý học phần không tính GPA và cơ chế học lại / cải thiện
Trong thực tế đào tạo đại học, hai bài toán hay gây sai lệch kết quả nhất khi tính thủ công là học phần điều kiện và học phần học lại. Website xử lý triệt để cả hai bài toán này:
 Loại trừ học phần không tính GPA: Mỗi thẻ học phần có hộp kiểm “Tính vào GPA”( C.on, mặc định chọn). Khi bỏ chọn (như môn mẫu Giáo dục thể chất 1), học phần vẫn lưu trong bảng điểm nhưng bị loại khỏi L.termList nên không ảnh hưởng đến GPA học kỳ, GPA tích lũy và tổng tín chỉ tích lũy.
 Xử lý học lại / cải thiện ( L.cumList ): Hệ thống gom nhóm tất cả các học phần qua mọi học kỳ có cùng tên đã chuẩn hóa ( L.norm(c.name) : chữ thường, gộp khoảng trắng). Nếu một nhóm có từ 2 lần học trở lên và ít nhất một lần được đánh dấu “Học lại hoặc cải thiện” ( rt: true ), hệ thống áp dụng chính sách do sinh viên cấu hình:
 Chính sách best (mặc định): Giữ lại lần học có điểm hệ 4 ( gp ) cao nhất; nếu hai lần bằng điểm nhau thì giữ lần học sau cùng ( x.i > keep.i ).
 Chính sách last: Luôn giữ lần học mới nhất theo thứ tự học kỳ, kể cả khi điểm thấp hơn lần đầu.
Lần học bị loại ( dropped ) vẫn được tính vào GPA riêng của học kỳ đó, nhưng không tính vào GPA tích lũy; đồng thời thẻ môn tương ứng hiển thị rõ thông báo: “Không tính vào GPA tích lũy vì môn này đã có lần học với điểm cao hơn”
3.3.4. Công thức tính GPA, tín chỉ đạt và xếp loại tốt nghiệp
3.3.4. Công thức tính GPA, tín chỉ đạt và xếp loại tốt nghiệp
Hàm L.agg(list) thực hiện tổng hợp đồng thời 4 chỉ số cốt lõi cho cả từng học kỳ lẫn toàn khóa tích lũy:
GPA thang 4: GPA = round( (∑ cri × gpi) ÷ (∑ cri), 2 )
Điểm trung bình hệ 10: ĐTB10 = round( (∑ crj × s10j) ÷ (∑ crj), 2 ) (chỉ tính trên các môn có nhập điểm hệ 10)
Tín chỉ đạt (earned): TCđạt = ∑ cri với điều kiện gpi > 0 (loại các môn điểm F).
Nếu có bất kỳ môn nào nhập bằng điểm chữ (không có s10), hệ thống gắn dấu hoa thị ( * ) vào chỉ số điểm hệ 10 và hiện chú thích minh bạch phía dưới: “* Chưa gồm các môn nhập bằng điểm chữ.” Thang xếp loại mặc định theo GPA gồm 6 bậc ( L.uniBands ): Xuất sắc (≥ 3.60), Giỏi (≥ 3.20), Khá (≥ 2.50), Trung bình (≥ 2.00), Yếu (≥ 1.00) và Kém (< 1.00).
3.3.5. Biểu đồ tiến độ GPA và công cụ lập kế hoạch GPA mục tiêu
Tại thẻ Tích lũy, ứng dụng cung cấp ba khối phân tích trực quan hỗ trợ sinh viên nhìn toàn cảnh quá trình học đại học:
quá trình học đại học:
 Biểu đồ đường kép SVG ( drawChart ): Vẽ song song hai đường xu hướng qua từng kỳ — đường nét đứt màu xanh dương biểu diễn GPA từng học kỳ và đường nét liền màu mực đậm biểu diễn GPA tích lũy đến hết kỳ đó. Khi số kỳ từ 6 trở xuống, hệ thống hiển thị đầy đủ nhãn giá trị tại mọi điểm nút; khi nhiều hơn 6 kỳ, chỉ hiển thị nhãn kỳ cuối để tránh chồng chữ.
 Bảng tổng hợp các học kỳ ( #termTbl ): Liệt kê tên học kỳ, tổng tín chỉ, GPA kỳ và GPA tích lũy. Đặc biệt, mỗi hàng trong bảng là một nút bấm ( data-act="uniTab" ) cho phép sinh viên nhấp thẳng vào để mở chi tiết học kỳ tương ứng.
 Công cụ tính “Cần bao nhiêu điểm?” ( L.uniNeed ): Sinh viên nhập GPA mục tiêu (hoặc bấm nhanh 3 nút chip Khá 2.5, Giỏi 3.2, Xuất sắc 3.6) cùng Số tín chỉ còn lại. Hệ thống tính toán biên độ GPA tốt nghiệp khả dĩ từ xấu nhất ( worst = pts ÷ (C + remain) ) đến tốt nhất ( best = (pts + maxGp x remain) / (C + remain) ), và mức GPA trung bình tối thiểu cần đạt cho các tín chỉ còn lại (làm tròn lên 2 chữ số L.up2(need) ), đồng thời quy đổi ngược sang điểm chữ và mức điểm hệ 10 tương ứng (ví dụ: “tương đương điểm B+ (từ 8 điểm hệ 10) ở mỗi môn” ).
3.4. Chức năng cấu hình trong hộp thoại Cài đặt
Hộp thoại Cài đặt ( #dlgCfg ) tự động thay đổi nội dung theo ngữ cảnh đối tượng đang chọn (“Cài đặt cho học sinh” hoặc “Cài đặt cho sinh viên”). Mọi thay đổi được lưu tự động và cập nhật giao diện theo thời gian thực thông qua hàm trì hoãn rerender (180ms), đồng thời có nút “Khôi phục cài đặt mặc định” ở cuối hộp thoại.
 Trong chế độ Học sinh: Tùy chỉnh hệ số Thường xuyên / Giữa kỳ / Cuối kỳ; tùy chỉnh hệ số Học kỳ 1 / Học kỳ 2 khi tính cả năm; chọn số chữ số làm tròn (1 hoặc 2 chữ số thập phân); chọn hệ thống xếp loại (truyền thống hoặc Thông tư 22) và chỉnh từng ngưỡng điểm xếp loại.
 Trong chế độ Sinh viên: Chỉnh sửa trực tiếp, thêm hoặc xóa dòng trong bảng quy đổi điểm; khôi phục bảng quy đổi mặc định; chỉnh các ngưỡng xếp loại GPA; chọn quy tắc xử lý môn học lại/cải thiện (lấy điểm cao nhất hay lấy lần cuối); và chọn loại bàn phím di động khi nhập điểm (Chữ và số hoặc Chỉ số).
3.5. Chức năng Nhập nhanh và Xuất bảng điểm
Hộp thoại Nhập và xuất điểm ( #dlgData ) giải quyết bài toán nhập liệu số lượng lớn và lưu trữ lâu dài ngoài trình duyệt:
 Nhập nhanh từ bảng tính ( L.parseHS , L.parseUni ): Người dùng có thể sao chép thẳng các hàng từ Excel, Google Sheets hoặc chọn tệp .CSV, .TSV , .TXT từ máy. Bộ phân tích tự động nhận diện dấu phân cách theo thứ tự ưu tiên: ký tự Tab ( \t), dấu chấm phẩy ( ; ), dấu phẩy ( ,), thậm chí hỗ trợ tách khoảng trắng giữa tên môn và chuỗi điểm ở chế độ Học sinh. Đối với Học sinh, nếu tên môn đã tồn tại trong sổ điểm (so khớp không phân biệt hoa thường), hệ thống tự động cập nhật điểm mới vào môn đó thay vì tạo trùng lặp.
 Xuất tệp Excel ( .xlsx ) và Sao chép bảng (TSV): Chức năng exportTable() tổng hợp toàn bộ bảng điểm hiện tại kèm dòng tổng kết (ĐTB học kỳ / ĐTB cả năm hoặc GPA tích lũy / Tín chỉ đạt). Người dùng có thể sao chép dạng bảng TSV để dán ngay vào Excel/Google Sheets với tùy chọn dấu thập phân là dấu phẩy (8,5) cho Excel tiếng Việt hoặc dấu chấm (8.5); hoặc tải trực tiếp tệp .xlsx với các ô điểm lưu đúng kiểu dữ liệu số học thực thụ.
3.6. Quản lý dữ liệu mẫu và đặt lại hệ thống
Khi người dùng truy cập lần đầu và chưa có dữ liệu trong localStorage , hàm fresh() nạp sẵn bộ dữ liệu mẫu thực tế gồm 8 môn học sinh (Toán, Ngữ văn, Tiếng Anh, Vật lí, Hóa học, Sinh học, Lịch sử, Địa lí — với dữ liệu đầy đủ ở HK1 và dữ liệu đang học dở ở HK2 để minh họa ngay tính năng dự báo điểm) cùng 2 học kỳ sinh viên ( HK1 2025–26 và HK2 2025–26 có sẵn môn không tính GPA, môn nhập điểm chữ B+ và môn học cải thiện Vật lý đại cương 1). Một thanh thông báo nét đứt ở đầu trang kèm nút “Xóa dữ liệu mẫu” cho phép người dùng làm sạch toàn bộ bảng điểm chỉ bằng một lần chạm để bắt đầu nhập điểm thật của mình.
Chương 4: TIỆN ÍCH VÀ TRẢI NGHIỆM NGƯỜI DÙNG
Người phụ trách: Nguyễn Đình Hiếu — MSV: 26ATT077
4.1. Luồng nhập liệu nhanh và giảm thiểu ma sát thao tác
Trải nghiệm cốt lõi của một ứng dụng sổ điểm là tốc độ nhập hàng chục con số liên tiếp mà không phải rời tay khỏi bàn phím. Website Sổ điểm tích hợp bốn tiểu tiết tinh tế tối ưu hóa trực tiếp cho luồng nhập liệu này:
1.Điều hướng thông minh bằng phím Enter: Tất cả các ô nhập tên môn, tín chỉ và điểm đều mang lớp .nav kèm thuộc tính enterkeyhint= “next” . Bộ lắng nghe keydown bắt sự kiện phím Enter , ngăn hành vi mặc định và tự động chuyển tiêu điểm sang ô .nav kế tiếp trong danh sách. Khi đang ở ô cuối cùng của môn cuối cùng và nhấn Enter , ứng dụng tự động tạo thêm một môn học mới và đưa co+n trỏ vào ô tên môn mới đó.
2.Tự động bôi đen toàn bộ nội dung khi chạm vào ô điểm: Bộ lắng nghe focusin trên các ô input.sc:not([data-g]) tự động gọi t.select() . Nhờ đó, khi cần sửa một con điểm cũ (ví dụ sửa 7.5 thành 8.0 ), người dùng chỉ việc chạm vào ô và gõ ngay số mới mà không cần bấm phím xóa lùi nhiều lần.
3.Chấp nhận cả dấu phẩy và dấu chấm thập phân: Người dùng Việt Nam thường dùng dấu phẩy (8,5 ) trên bàn phím điện thoại hoặc dấu chấm ( 8.5 ) trên máy tính. Hàm L.parse chuyển đổi linh hoạt cả hai ký tự mà không báo lỗi, loại bỏ hoàn toàn sự khó chịu thường gặp ở thẻ <input type=”number”> mặc định của trình duyệt.
4.Báo lỗi tức thì tại chỗ không ngắt quãng: Khi nhập sai (ví dụ nhập 12 hoặc xyz ), viền và chữ của ô nhập chuyển sang màu đỏ ( .sc.bad ) kèm dòng hướng dẫn rõ nguyên nhân ngay dưới thẻ môn, hoàn toàn không bật hộp thoại alert() làm gián đoạn quá trình nhập liệu.
4.2. Thanh tiêu đề dính và chỉ báo thu gọn tự động
Khi bảng điểm có nhiều môn học (8–12 môn), người dùng phải cuộn trang xuống dưới để nhập điểm cho các môn cuối danh sách, khiến khu vực điểm tổng kết (.hero ) bị khuất khỏi tầm mắt. Để khắc phục điều này, ứng dụng sử dụng API IntersectionObserver trong hàm watchHero() để theo dõi khu vực #hero với biên trên rootMargin: '-70px 0px 0px 0px' .
Ngay khi phần điểm tổng kết cuộn khuất lên phía trên thanh tiêu đề, hệ thống tự động thêm lớp .stuck vào #bar (hiện đường viền đáy mảnh, ẩn chữ "Sổ điểm" để dành không gian trên màn hình nhỏ) và mở hiển thị chỉ báo thu gọn #mini mang đúng màu xếp loại và giá trị điểm trung bình/GPA hiện hành. Nhờ vậy, khi chỉnh sửa điểm ở môn cuối cùng của trang, người học vẫn quan sát trực tiếp sự tăng giảm của điểm tổng kết ngay trên thanh trên cùng.
4.3. Cơ chế phản hồi trạng thái (Toast) và Hoàn tác tức thời (Undo)
Trong một ứng dụng lưu tự động không có nút xác nhận cho từng thao tác xóa, việc bấm nhầm nút thùng rác xóa mất một môn học hoặc cả một học kỳ có thể gây tâm lý lo lắng cho người dùng. Thay vì hiện hộp thoại hỏi “Bạn có chắc muốn xóa không?” gây chậm thao tác cho mọi lần xóa, website áp dụng mẫu thiết kế hiện đại Xóa tức thì + Hoàn tác (Undo Toast).
Cụ thể, các hàm delSub , delCourse và delTerm lưu giữ đối tượng vừa xóa ( rm) cùng chỉ số vị trí cũ ( i) trong một hàm đóng (closure), sau đó gọi toast(msg,undoFn). Thanh thông báo xuất hiện ở đáy màn hình trong 6,5 giây  kèm nút gạch chân Hoàn tác. Nếu người dùng bấm Hoàn tác, hệ thống chèn lại chính xác môn học hoặc học kỳ đó về đúng vị trí cũ ( splice(I,0, rm) ), khôi phục thẻ đang xem và lưu lại trạng thái. Đối với các thông báo thông thường không cần hoàn tác (như sao chép bảng thành công), Toast tự ẩn gọn sau 3,2 giây.
4.4. Cơ chế chống thao tác nhầm cho hành động phá hủy dữ liệu
Riêng với hành động mang tính phá hủy toàn bộ và không thể hoàn tác là nút “Xóa toàn bộ dữ liệu” trong hộp thoại Nhập và xuất điểm, ứng dụng cài đặt cơ chế bảo vệ hai bước ngay trên chính nút bấm ( data-armed ): lần bấm đầu tiên không xóa dữ liệu mà đổi nhãn nút thành “Bấm lần nữa để xóa hết” trong vòng 4 giây. Nếu người dùng thực sự muốn xóa, họ nhấn lần thứ hai trong khoảng thời gian đó; nếu chỉ chạm nhầm, sau 4 giây nút tự động trở về trạng thái an toàn ban đầu.
4.5. Khả năng tiếp cận theo chuẩn WAI-ARIA và WCAG 2.1
Mã nguồn index.htnl thể hiện mức độ đầu tư nghiêm túc cho khả năng tiếp cận W3C (2018) và chuẩn WAI-ARIA W3C (2023), đảm bảo mọi người dùng — bao gồm người dùng chỉ thao tác bằng bàn phím hoặc trình đọc màn hình — đều sử dụng được đầy đủ chức năng:
 Cấu trúc mốc ngữ nghĩa rõ ràng: Sử dụng đúng thẻ <header> , <main> , <nav arialabel=”Học kỳ”> , <section> , <article> và <dialog aria-labelledby=”…”> .
 Trạng thái tương tác tường minh: Nhóm chọn đối tượng dùng role=”group”; mọi nút chuyển chế độ và thẻ học kỳ đều cập nhật chính xác aria-pressed=”true/false” ; các nút chỉ có biểu tượng SVG đều có aria-label tiếng Việt rõ nghĩa (ví dụ “Xóa môn Toán”, “Thêm một ô điểm thường xuyên”) và bản thân thẻ SVG mang aria-hidden=”true” để trình đọc màn hình không đọc thừa mã đồ họa.
Quản lý tiêu điểm và hộp thoại: Định nghĩa vòng tiêu điểm rõ ràng bằng :focus-visible
{ outline: 2.5px solid var(--blue); outline-offset: 2px; } ; sử dụng phần tử
<dialog> gốc kết hợp showModal() giúp hỗ trợ đóng bằng phím Esc , khóa cuộn nền ( html.lock ) và đóng khi nhấn ra vùng nền mờ bên ngoài.
 Vùng thông báo động và giảm chuyển động: Thanh Toast sử dụng role=”status” arialive=”polite” ; toàn bộ hoạt họa vòng khoanh tay và trượt thanh thước tự động tắt khi người dùng bật tùy chọn giảm chuyển động trên hệ điều hành thông qua @media (prefers-reduced-motion: reduce) .
4.6. Tối ưu hóa cho thiết bị di động
Trên điện thoại cảm ứng, các nút bấm chính đều đạt hoặc tiệm cận chuẩn vùng chạm tối thiểu
42px–44px ( .icon-btn 42×42px, .sc cao 44px, .btn tối thiểu 44px, .add 52px). Các ô nhập số sử dụng inputmode=”decimal” (hoặc inputmode=”numeric” cho số tín chỉ còn lại) để hệ điều hành bật ngay bàn phím số gọn gàng. Đặc biệt, ở chế độ Sinh viên, do ô điểm chấp nhận cả điểm chữ (A, B+) lẫn số, ứng dụng còn cho phép người dùng tự chuyển đổi trong Cài đặt giữa bàn phím Chữ và số hoặc Chỉ số tùy thói quen nhập liệu của bản thân.
4.7. Đánh giá trải nghiệm người dùng theo 10 nguyên tắc Heuristic của Nielsen
Bảng 4.1: Đánh giá trải nghiệm người dùng website Sổ điểm theo 10 nguyên tắc Heuristic
Nguyên tắc Heuristic	Cách website Sổ điểm đáp ứng trong thực tế	Mức đáp ứng
1. Hiển thị trạng thái hệ
thống	Cập nhật điểm, màu xếp loại, thước đo và chỉ báo #mini tức thời; thông báo rõ trạng thái tạm tính ( prov ) và phản hồi qua Toast.	Rất tốt
2. Tương đồng với thế giới thực	Mô phỏng trang vở ô ly, lề đỏ, nét bút khoanh điểm và lời phê nghiêng; dùng thuật ngữ tiếng Việt chuẩn học vụ (Thường xuyên, Giữa kỳ, Tín chỉ, GPA).	Rất tốt
3. Quyền kiểm soát và tự do	Có nút Hoàn tác (Undo) khi xóa môn/học kỳ, nút Khôi phục mặc định trong Cài đặt và nút Xóa dữ liệu mẫu một chạm.	Rất tốt
4. Nhất quán và chuẩn mực	Hệ thống màu sắc theo xếp loại ( --t-* ) thống nhất từ vòng điểm, thước đo, thẻ môn đến bảng tổng hợp và thanh so sánh.	Rất tốt
5. Phòng ngừa lỗi	Kiểm tra biên 0–10 và tín chỉ 0–30, chấp nhận dấu phẩy/chấm, yêu cầu nhấn 2 lần mới xóa toàn bộ dữ liệu, khóa ô nhập khi ở tab Cả năm.	Tốt
6. Nhận diện hơn là ghi
nhớ	Hiển thị rõ hệ số nhân ( ×1, ×2, ×3 ) ngay trên nhãn cột điểm, có placeholder ví dụ ( 8.5 hoặc B+ ) và nút chip chọn nhanh GPA mục tiêu.	Rất tốt
7. Linh hoạt và hiệu quả	Hỗ trợ nhập nhanh hàng loạt từ Excel/CSV, chuyển ô bằng phím Enter, chọn loại bàn phím di động và sao chép nhanh sang Excel tiếng Việt.	Rất tốt
8. Thiết kế thẩm mỹ và tối giản	Loại bỏ hoàn toàn quảng cáo, thanh điều hướng thừa và yếu tố trang trí rườm rà; mọi thành phần trên màn hình đều phục vụ trực tiếp việc xem/nhập điểm.	Rất tốt
9. Hỗ trợ nhận biết và khắc phục lỗi	Bôi đỏ đúng ô nhập sai kèm hướng dẫn cụ thể bằng tiếng Việt (ví dụ: “Nhập số từ 0 đến 10, ví dụ 7.5 hoặc 7,5”).	Rất tốt
10. Trợ giúp và tài liệu hóa	Cung cấp hướng dẫn ngắn gọn ngay trong hộp thoại Nhập/Xuất và ghi chú giải thích quy chế trong từng mục Cài đặt.	Tốt
Chương 5: CÔNG NGHỆ VÀ CÁCH HOẠT ĐỘNG
Người phụ trách: Đường Xuân Hội — MSV: 26ATT087
5.1. Kiến trúc ứng dụng đơn tệp không phụ thuộc thư viện
Một đặc điểm kỹ thuật rất ấn tượng của website Sổ điểm là toàn bộ ứng dụng — bao gồm cấu trúc HTML, hệ thống kiểu dáng CSS (khoảng 190 dòng), mô-đun nghiệp vụ tính toán, trình kết xuất giao diện, bộ phân tích CSV/TSV và cả trình tạo tệp Excel .xlsx — đều được đóng gói gọn gàng trong một tệp HTML duy nhất ( so-diem.html , khoảng 580 dòng mã nguồn sạch, không sử dụng bất kỳ thư viện hay framework JavaScript bên ngoài nào như React, Vue, Bootstrap hay SheetJS).
Kiến trúc không phụ thuộc (Zero-Dependency) mang lại bốn lợi ích kỹ thuật vượt trội: (1) Dung lượng tải trang cực nhỏ (chỉ khoảng vài chục kilobyte), mở gần như tức thì ngay cả trên kết nối mạng di động yếu; (2) Không phải đối mặt với rủi ro lỗ hổng bảo mật hay lỗi tương thích phiên bản từ các gói phụ thuộc bên thứ ba; (3) Có thể chạy trực tiếp từ tệp cục bộ hoặc triển khai lên bất kỳ dịch vụ lưu trữ tĩnh nào như SITE123 mà không cần bước biên dịch (build step); và (4) Toàn bộ luồng dữ liệu minh bạch, dễ đọc và dễ bảo trì lâu dài.
5.2. Phân tách mô-đun nghiệp vụ thuần (L) và tầng hiển thị DOM
Dù nằm trong cùng một tệp, mã JavaScript (bật chế độ nghiêm ngặt 'use strict' ) được phân tách rạch ròi thành các khối kiến trúc độc lập:
 Khối Logic thuần const L = (() => { ... })() (đánh dấu giữa /*LOGIC-START*/ và /*LOGIC-END*/ ): Áp dụng mẫu thiết kế hàm tự thực thi (IIFE) để đóng gói 26 hàm nghiệp vụ thuần túy (pure functions), hoàn toàn không tham chiếu tới document, window hay biến trạng thái toàn cục S . Nhờ tính độc lập hoàn toàn với DOM, khối L có thể dễ dàng trích xuất để chạy kiểm thử đơn vị (Unit Test) tự động trong môi trường Node.js.
 Khối Tiện ích và Biểu tượng ( $ , $$ , esc , uid , debounce , ico ): Cung cấp các hàm bọc ngắn gọn giúp mã nguồn súc tích và chống tấn công chèn mã (XSS) thông qua hàm thoát ký tự HTML esc() áp dụng nhất quán cho mọi dữ liệu người dùng nhập vào trước khi đưa vào chuỗi HTML.
 Khối Quản lý trạng thái ( S , fresh , normalize , load , save ): Kiểm soát vòng đời dữ liệu và đồng bộ hóa an toàn với localStorage .
 Khối Kết xuất giao diện ( renderAll , renderTabs , renderView , renderList , refreshHS , refreshUni ): Áp dụng chiến lược cập nhật hai tầng — chỉ dựng lại toàn bộ khung DOM (renderView) khi đổi chế độ hoặc chuyển học kỳ; còn khi người dùng đang gõ điểm, chỉ gọi hàm refresh() để cập nhật tại chỗ giá trị tính toán, màu sắc, cảnh báo và biểu đồ mà không làm mất tiêu điểm (focus) của con trỏ nhập liệu.
 Khối Điều phối sự kiện và Khởi động ( onInput , onClick , boot ): Kết nối tương tác người dùng với trạng thái và bộ kết xuất.
5.3. Cấu trúc trạng thái (S), chuẩn hóa dữ liệu và cơ chế lưu trữ localStorage
Toàn bộ dữ liệu ứng dụng được lưu dưới một khóa duy nhất KEY = 'so-diem-v1' trong localStorage dưới dạng chuỗi JSON có đánh số phiên bản ( v: 1 ) MDN Web Docs (2024b). Sơ đồ cấu trúc đối tượng trạng thái S được thể hiện như sau:
{
  “v”: 1,
  “mode”: “hs”,          // “hs” (Học sinh) | “uni” (Sinh viên)
  “theme”: null,         // null (theo hệ thống) | “light” | “dark”
  “sample”: true,        // cờ hiển thị thanh thông báo dữ liệu mẫu
  “sep”: “,”,            // dấu thập phân khi sao chép TSV: “,” hoặc “.”   “hs”: {
    “term”: 1,           // 1 | 2 | “y” (Cả năm)
    “target”: “8”,
    “cfg”: { "wTx": “1”, “wGk”: “2”, “wCk”: “3”, “wY1’: “1”, “wY2”: “2”, “dec”: 
“1”, “style”:”old”, “cuts”: [“8”, “6.5”, “5”, “3.5”] },
    “subjects”: [
      { “id”: “…”, “name”: “Toán”, “w”: “1”, “t”: { “1”: { “tx”: [“8”, “9”, 
“7.5”], “gk”: “8.5”, “ck”: “9” }, “2”: { ... } } }
    ]
  },
  “uni”: {
    “tab”: “all”,        // “all” (Tích lũy) | id học kỳ
    “cfg”: { “scale”: [ ... ], “cuts”: [“3.6”, “3.2”, “2.5”, “2”, “1”], “retake”: 
“best”, “kb”: “text” },
    “plan”: { “target”: “3.2”, “remain”: “30” },
    “terms”: [
      { “id”: “…”, “name”: “HK1 2025–26”, “courses”: [ { “id”: “…”, “name”: 
“Giải tích 1”, “cr”:”3”, “sc”: “8.5”, “on”: true, “rt”: false } ] }
    ]
  }
}
Một điểm thiết kế rất an toàn là hàm normalize(o) khi khởi động: thay vì tin tưởng tuyệt đối vào chuỗi JSON đọc từ localStorage , hàm này kiểm tra và chuẩn hóa lại mọi trường dữ liệu — bổ sung giá trị mặc định nếu thiếu khóa, ép kiểu an toàn cho mảng tx , cuts , scale , kiểm tra thẻ uni.tab còn tồn tại hay không và tự động quay về ‘all’ nếu học kỳ cũ đã bị xóa. Ngoài ra, cả load() lẫn save() đều bọc trong khối try...catch để ứng dụng vẫn vận hành bình thường trên bộ nhớ RAM ngay cả khi trình duyệt chặn localStorage (ví dụ ở chế độ riêng tư nghiêm ngặt).
5.4. Cơ chế ủy quyền sự kiện và tối ưu hiệu năng bằng Debounce
Thay vì gắn hàng trăm bộ lắng nghe sự kiện riêng lẻ lên từng nút bấm và ô nhập điểm (dễ gây rò rỉ bộ nhớ và phải gắn lại mỗi khi kết xuất lại danh sách), ứng dụng áp dụng triệt để mẫu Ủy quyền sự kiện (Event Delegation) tại cấp gốc document :
  Một bộ lắng nghe click duy nhất tìm phần tử cha gần nhất mang thuộc tính data-act (e.target.closest(‘[data-act]’) và rẽ nhánh xử lý gọn gàng qua câu lệnh switch (a) cho tất cả 22 hành động khác nhau của ứng dụng.
 Một bộ lắng nghe input (và change ) duy nhất đọc các thuộc tính dữ liệu data-g (nhóm cài đặt), data-f (tên trường), data-s (mã môn học sinh), data-c (mã học phần sinh viên) và data-i (chỉ số mảng) để định vị chính xác dữ liệu cần cập nhật.
Về mặt hiệu năng, hàm save() sử dụng bộ định thời trì hoãn (debounce) 250ms để gom nhiều thao tác gõ phím liên tiếp thành một lần tuần tự hóa JSON và ghi vào localStorage duy nhất. Tương tự, việc thay đổi tham số trong Cài đặt dùng debounce(rerender, 180) và sự kiện thay đổi kích thước cửa sổ vẽ lại biểu đồ SVG dùng debounce(refresh, 150) , giúp loại bỏ hoàn toàn hiện tượng giật khung hình.
5.5. Phân tích thuật toán xếp hạng, sắp xếp kết quả và xử lý trường hợp biên
Trong kế hoạch công việc Tuần 3–4, chức năng xếp hạng và sắp xếp kết quả theo điểm (hiện thực tập trung tại hàm barsHTML(items, bands, d, tgt) kết hợp tính toán hi / lo trong refreshHS() và tổng hợp xếp hạng học lực qua L.classify() ) đóng vai trò giúp người học
nhận diện trực quan thứ hạng giữa các môn học:
 Lọc dữ liệu trống và sắp xếp giảm dần: Hàm barsHTML thực hiện items.filter(i => i.v !== null).sort((a, b) => b.v - a.v). Bước lọc loại bỏ hoàn toàn các môn chưa nhập điểm (giá trị null) để chúng không bị xếp nhầm xuống đáy với điểm 0. Nếu toàn bộ danh sách sau khi lọc đều trống (!list.length), hệ thống không vẽ biểu đồ rỗng mà hiển thị thông điệp thân thiện: “Nhập điểm để xem so sánh giữa các môn”.
Xử lý trường hợp bằng điểm (Tie-handling): Kể từ chuẩn ECMAScript 2019 (ES10), phương thức Array.prototype.sort trên mọi trình duyệt hiện đại được đảm bảo là thuật toán sắp xếp ổn định (Stable Sort). Do đó, khi hai môn học có cùng điểm trung bình ( b.v a.v === 0 ), thứ tự tương đối ban đầu của chúng trong bảng điểm được giữ nguyên nhất quán, không bị nhảy vị trí ngẫu nhiên khi người dùng nhập điểm cho môn khác.
Xử lý môn cao nhất / thấp nhất khi có ít môn: Trong phần thống kê .stats của chế độ Học sinh, hệ thống dùng reduce để tìm môn điểm cao nhất ( hi ) và thấp nhất ( lo ). Đặc biệt, điều kiện lo && sc.length > 1 đảm bảo khi mới chỉ có duy nhất 1 môn có điểm, ô “Thấp nhất” sẽ hiển thị dấu gạch ngang  thay vì lặp lại vô nghĩa cùng tên môn với ô “Cao nhất”.
Xử lý trường hợp bằng điểm khi học lại (Chế độ Sinh viên): Trong L.cumList với chính sách best , điều kiện so sánh x.gp > keep.gp || (x.gp === keep.gp && x.i > keep.i) xử lý tường minh trường hợp hai lần học đạt cùng một mức điểm hệ 4 bằng cách giữ lại lần học mới hơn (chỉ số i lớn hơn).
5.6. Cơ chế tự tạo tệp Excel (.xlsx) thuần JavaScript
Một điểm sáng kỹ thuật đặc biệt trong khối L là chức năng xuất tệp Excel chuẩn Microsoft Open XML ( .xlsx ) được viết hoàn toàn bằng JavaScript thuần chỉ trong khoảng 45 dòng mã nguồn mà không cần nhúng thư viện ngoài nặng hàng trăm kilobyte. Quy trình tạo tệp L.xlsx(rows, sheet) gồm 4 bước chuẩn hóa:
1.Tính độ rộng cột và sinh XML bảng tính: Duyệt qua mảng hai chiều rows để ước lượng độ rộng tối ưu cho từng cột (giới hạn từ 8 đến 40 ký tự), chuyển chỉ số cột sang ký hiệu chữ cái Excel ( A, B, ..., Z, AA qua hàm colName ), thoát các ký tự điều khiển và ký tự đặc biệt XML ( xmlEsc ). Các giá trị số được ghi trực tiếp vào thẻ <v> để Excel nhận diện đúng kiểu số học bất kể cài đặt dấu thập phân vùng miền; chuỗi văn bản ghi bằng t=”inlineStr” ; dòng tiêu đề đầu tiên áp dụng kiểu chữ in đậm ( s=”1” ) và thiết lập cố
định dòng tiêu đề khi cuộn ( <pane ySplit=”1”state=”frozen”/> ).
2.Tạo bộ 6 tệp cấu trúc OOXML tối thiểu: Bao gồm [Content_Types].xml , _rels/.rels , xl/workbook.xml , xl/_rels/workbook.xml.rels , xl/styles.xml và xl/worksheets/sheet1.xml .
3.Tính mã kiểm tra toàn vẹn CRC-32: Bảng tra cứu crcTable 256 phần tử (đa thức chuẩn 0xEDB88320 ) tính mã băm crc32 cho từng luồng byte UTF-8 mã hóa qua TextEncoder .
4.Đóng gói định dạng lưu trữ ZIP: Hàm zip(files) dựng đầy đủ Local File Header ( 0x04034b50 ), dữ liệu nhị phân không nén (phương thức STORE), Central Directory Header
( 0x02014b50 ) và End of Central Directory Record ( 0x06054b50 ) với cờ UTF-8 ( 0x0800 ) để hỗ trợ tên tệp và nội dung tiếng Việt không bị lỗi phông, trả về mảng Uint8Array hoàn chỉnh.
5.7. Kỹ thuật đồ họa vector SVG nội tuyến
Ứng dụng không sử dụng bất kỳ tệp hình ảnh raster (PNG/JPG) hay phông chữ biểu tượng (Icon Font) nào. Toàn bộ 10 biểu tượng giao diện trong đối tượng ico được định nghĩa bằng
SVG nội tuyến ( viewBox=”0 0 24 24” ) dùng thuộc tính stroke=”currentColor” giúp biểu tượng tự động đổi màu theo chế độ Sáng/Tối và sắc nét tuyệt đối trên mọi mật độ điểm ảnh Retina/HiDPI.
Tương tự, biểu đồ đường GPA ( drawChart ) tự tính toán tỷ lệ trục tung linh hoạt dựa trên giá trị nhỏ nhất thực tế ( lo = Math.max(0, Math.floor((Math.min(...vals) - 0.4) * 2) / 2) ) và trục hoành tự co giãn theo chiều rộng thực của phần tử chứa ( el.clientWidth ), đảm bảo đường biểu đồ luôn tận dụng tốt không gian hiển thị và tự vẽ lại ngay khi người dùng xoay ngang điện thoại.
5.8. Triển khai trực tuyến và khả năng tương thích đa môi trường
Sản phẩm được xuất bản trực tuyến trên nền tảng lưu trữ tĩnh SITE123 tại địa chỉ https://6ae97534978cb.site123.me/ qua giao thức mã hóa HTTPS. Trong hàm khởi động boot() , ứng dụng kiểm tra năng lực tải tệp môi trường ( DL ) để tự động ẩn/hiện nút tải tệp Excel tương ứng, đồng thời luôn duy trì sẵn nút "Sao chép bảng" với cơ chế dự phòng hai tầng
(ưu tiên navigator.clipboard.writeText hiện đại và tự động lùi về document.execCommand(‘copy’) khi chạy trong các trình duyệt nhúng hạn chế quyền Clipboard như Zalo in-app browser). Nhờ vậy, người dùng trên mọi thiết bị đều có phương án trích xuất bảng điểm tin cậy.
Chương 6: Kiểm THỬ VÀ ĐÁNH GIÁ
Người phụ trách: Trần Văn Phát — MSV: 26ATT162
6.1. Mục tiêu, phạm vi và phương pháp kiểm thử
Hoạt động kiểm thử ở Tuần 4 nhằm xác minh toàn bộ các thành phần tích hợp từ các thành viên (giao diện HTML/CSS, nghiệp vụ tính điểm, chức năng xếp hạng và lưu trữ cục bộ) vận hành ăn khớp, chính xác và không phát sinh lỗi hồi quy. Nhóm kết hợp ba phương pháp kiểm thử:
Kiểm thử hộp đen (Black-box Testing): Kiểm tra trực tiếp trên giao diện trình duyệt theo các kịch bản tương tác thực tế của học sinh và sinh viên.
Kiểm thử giá trị biên và phân vùng tương đương: Tập trung vào các điểm tới hạn như điểm 0 , 10 , 10.01 , số âm, dấu phẩy thập phân, ngưỡng làm tròn 7.95 → 8.0 , số tín chỉ 0 và 30 , bảng điểm rỗng và trường hợp bằng điểm.
Kiểm thử đa thiết bị và khả năng tiếp cận: Kiểm tra trên máy tính để bàn (1440px), máy tính bảng (780px), điện thoại phổ thông (375px–430px), ở cả chế độ Sáng/Tối và khi thao tác hoàn toàn bằng bàn phím.
6.2. Kịch bản kiểm thử chức năng chế độ Học sinh
Bảng 6.1 liệt kê 10 kịch bản kiểm thử trọng tâm cho chế độ Học sinh, đối chiếu trực tiếp kết quả mong đợi với hành vi đã cài đặt trong mô-đun logic L và tầng giao diện của index.html .
Bảng 6.1: Bộ kịch bản kiểm thử chế độ Học sinh (TC-HS-01 đến TC-HS-10)
Mã TC	Hạng mục	Dữ liệu đầu vào / Thao tác	Kết quả mong đợi	Đánh giá
TC-HS01	Tính ĐTB môn chuẩn TT22	Nhập TX: 8, 9, 7.5 ; GK:
8.5 ; CK: 9 (hệ số 1-2-3, làm tròn 1 chữ số).	(24.5×1 + 8.5×2 +
9×3) ÷ 8 = 68.5 ÷ 8 = 8.5625 → hiển thị 8.6, xếp loại Giỏi (màu xanh lục).	Đạt
TC-HS02	Điểm tạm tính khi thiếu cột	Chỉ nhập TX: 8.5, 9 và GK: 9 ; để trống CK.	Tính tạm (17.5 + 18) ÷
4 = 8.875 → 8.9 với viền nét đứt ( prov ) và dòng phụ “tạm tính, còn thiếu điểm”.	Đạt
TC-HS03	Thêm / bớt ô thường xuyên	−
Bấm nút + liên tiếp đến khi đủ 8 ô TX; sau đó bấm nút đến khi còn 1 ô.	Chặn ở biên tối đa 8 ô và tối thiểu 1 ô; không gây lỗi mảng hay mất dữ liệu các ô còn lại.	Đạt
TC-HS04	Hệ số môn bằng 0	Đặt hệ số môn w = 0 cho một môn có ĐTB 5.0 .	Môn vẫn hiển thị ĐTB riêng
5.0 nhưng không tham gia tính ĐTB chung học kỳ và không tính vào số môn đã có điểm ở Hero.	Đạt
TC-HS05	Tính điểm Cả
năm	Môn Toán: ĐTB HK1 = 8.6 , ĐTB HK2 = 8.9 (hệ số HK1=1, HK2=2).	(8.6×1 + 8.9×2) ÷ 3 =
26.4 ÷ 3 = 8.8 → hiển
thị 8.8 tại cột Cả năm của #yearTbl .	Đạt
TC-HS06	Dự báo điểm mục tiêu khả thi	Mục tiêu 8.0 ; môn có TX: 7, 7.5 , GK: 7.5 , thiếu CK.	Giải với ngưỡng làm tròn
7.95 : tính đúng mức điểm tối thiểu ở CK làm tròn lên 1 chữ số và hiển thị gợi ý màu xanh dương.	Đạt
TC-HS07	Dự báo bất khả thi (>10)	Mục tiêu 9.5 ; môn đã có TX: 5, 5 , GK: 5 , thiếu CK.	Hiện khung cảnh báo nền đỏ nhạt cho biết dù đạt 10 ở CK, điểm tối đa môn này chỉ đạt 6.9 .	Đạt
TC-HS08	Dự báo đã chắc chắn đạt	Mục tiêu 6.5 ; môn đã có TX: 9, 9, 9 , GK: 9.5 , thiếu CK.	Tính ra x ≤ 0 → hiện khung nền xanh lá kèm biểu tượng tích: “Đã chắc chắn đạt 6.5 cho môn này”.	Đạt
TC-HS09	Đổi hệ xếp loại sang TT22	Mở Cài đặt → chọn “Tốt, Khá, Đạt, Chưa đạt”.	Lời phê ở Hero đổi từ Giỏi sang Tốt; dải màu thước
.ruler cập nhật còn 4 vùng màu tương ứng.	Đạt
TC-HS10	Xóa môn và Hoàn tác	Nhấn biểu tượng thùng rác xóa môn Toán; trong vòng 6.5 giây nhấn “Hoàn tác” trên Toast.	Môn Toán biến mất rồi được khôi phục nguyên vẹn toàn bộ điểm HK1, HK2 vào đúng vị trí ban đầu.	Đạt
6.3. Kịch bản kiểm thử chức năng chế độ Sinh viên
Bảng 6.2 tổng hợp 10 kịch bản kiểm thử cốt lõi đối với hệ tín chỉ của chế độ Sinh viên.
Bảng 6.2: Bộ kịch bản kiểm thử chế độ Sinh viên (TC-SV-01 đến TC-SV-10)
Mã TC	Hạng mục	Dữ liệu đầu vào / Thao tác	Kết quả mong đợi	Đánh giá
TC-SV-01	Quy đổi hệ 10 làm tròn biên	Nhập điểm hệ 10 là 8.46 (bảng mặc định A từ 8.5).	Làm tròn 1 chữ số thành
8.5 trước khi tra bảng → quy đổi ra điểm chữ A, thang 4 là 4.0.	Đạt
TC-SV-02	Nhập trực tiếp điểm chữ	Nhập b+ (chữ thường) hoặc
B + (có khoảng trắng) vào ô điểm.	Chuẩn hóa chuỗi và nhận diện chính xác điểm B+ (3.5); chỉ số điểm hệ 10 hiện dấu * kèm ghi chú loại trừ môn điểm chữ.	Đạt
TC-SV-03	Môn không tính vào GPA	Bỏ chọn hộp kiểm “Tính vào GPA”ở môn Giáo dục thể chất 1 (1 TC, điểm 8).	Môn không đóng góp vào GPA kỳ, GPA tích lũy và tổng số tín chỉ tích lũy.	Đạt
TC-SV-04	Học cải thiện (chính sách best)	HK1: Vật lý ĐC 1 (3 TC, 4.5 → D). HK2: Vật lý ĐC 1 (3 TC, 7.0 → B, đánh dấu rt ).	GPA tích lũy chỉ tính lần học ở HK2 (3.0); thẻ môn ở HK1 hiện chú thích không tính vào GPA tích lũy.	Đạt
TC-SV-05	Học cải thiện
(chính sách last)	Đổi cài đặt sang “lấy lần học cuối”; giả sử lần 2 điểm thấp hơn lần 1.	GPA tích lũy cập nhật ngay theo điểm lần học sau cùng và loại bỏ lần học đầu tiên.	Đạt
TC-SV-06	Tính tín chỉ đạt với môn F	Nhập một môn 3 TC với điểm 3.0 (F, thang 4 = 0).	Vẫn tính vào mẫu số tín chỉ của GPA (làm giảm GPA), nhưng không cộng vào chỉ số “Tín chỉ đạt”( earned ).	Đạt
TC-SV-07	Tùy chỉnh bảng quy đổi	Mở Cài đặt → Thêm dòng A+ | 9.0 | 4.0 ; nhập môn mới điểm 9.2 .	Hệ thống tự sắp xếp lại bảng giảm dần theo min và quy đổi 9.2 thành A+
(4.0).	Đạt
TC-SV-08	Biểu đồ đường
GPA	Chuyển sang thẻ Tích lũy khi có từ 2 học kỳ trở lên.	Vẽ đủ 2 đường (nét đứt xanh cho GPA kỳ, nét liền mực đậm cho GPA tích lũy) kèm nhãn số rõ ràng không chồng lấn.	Đạt
TC-SV-09	Lập kế hoạch GPA mục tiêu	Bấm chip “Giỏi 3.2”, nhập 30 tín chỉ còn lại.	Hiển thị đúng khoảng GPA cuối khóa (min–max), mức GPA trung bình cần đạt cho 30 TC còn lại và mức điểm chữ tương đương.	Đạt
TC-SV-10	Thêm / đổi tên / xóa học kỳ	Bấm + Học kỳ , sửa tên thành “HK Hè 2026”, sau đó xóa và bấm Hoàn tác.	Thanh tab cập nhật tên tức thì theo từng ký tự gõ; xóa đưa về tab Tích lũy và Hoàn tác khôi phục đúng học kỳ đó.	Đạt
6.4. Kịch bản kiểm thử Nhập/Xuất, Lưu trữ, Giao diện và Tiếp cận
Bảng 6.3 kiểm chứng nhóm yêu cầu phi chức năng, tiện ích dữ liệu và khả năng tương thích của sản phẩm.
Bảng 6.3: Bộ kịch bản kiểm thử tiện ích, lưu trữ và giao diện (TC-UX-01 đến TC-UX-10)
Mã TC	Hạng mục	Thao tác kiểm thử	Kết quả mong đợi	Đánh giá
TC-UX01	Nhập dấu phẩy thập phân	Gõ 7,75 vào ô điểm thường xuyên và ô điểm sinh viên.	Chấp nhận hợp lệ tương đương 7.75 , không báo đỏ .bad và tính toán chính xác.	Đạt
TC-UX02	Nhập nhanh từ
Excel (Tab)	Dán 3 dòng phân tách bằng Tab vào hộp thoại Nhập/Xuất ở chế độ Học sinh (gồm 1 môn trùng tên đã có).	Cập nhật điểm môn trùng tên, thêm 2 môn mới, đóng hộp thoại và hiện Toast báo
“Đã thêm 3 môn”.	Đạt
TC-UX03	Sao chép bảng TSV	Chọn dấu thập phân , và nhấn “Sao chép bảng”, dán vào Excel tiếng Việt.	Dữ liệu tách đúng cột, các con số dùng dấu phẩy ( 8,6 ) được Excel nhận diện đúng kiểu số.	Đạt
TC-UX04	Xuất tệp Excel (.xlsx)	Gọi hàm sinh tệp
L.xlsx(rows, name) và
mở tệp bằng Microsoft Excel / WPS Office.	Tệp mở sạch không báo lỗi sửa chữa, dòng tiêu đề in đậm và cố định (freeze pane), điểm lưu ở định dạng số.	Đạt
TC-UX05	Lưu trữ bền vững cục bộ	Sửa điểm, đổi sang giao diện Tối, tải lại trang (F5) và kiểm tra tab Network.	Dữ liệu và chế độ Tối giữ nguyên hoàn toàn; không phát sinh yêu cầu mạng nào gửi dữ liệu điểm ra ngoài.	Đạt
TC-UX06	Bảo vệ nút Xóa toàn bộ	Nhấn 1 lần vào “Xóa toàn bộ dữ liệu” rồi chờ 5 giây không nhấn tiếp.	Nút đổi nhãn cảnh báo
trong 4 giây rồi tự trở lại bình thường; dữ liệu không bị xóa.	Đạt
TC-UX07	Sticky Header &
Mini Pill	Cuộn trang xuống dưới vượt qua khu vực #hero .	Thanh tiêu đề hiện viền đáy, chỉ báo #mini xuất hiện với đúng màu xếp loại và điểm cập nhật theo thời gian thực.	Đạt
TC-UX08	Điều hướng phím Enter	Gõ điểm rồi nhấn phím
Enter liên tiếp đến hết môn cuối cùng.	Con trỏ nhảy tuần tự qua từng ô .nav ; tại ô cuối cùng tự tạo thêm môn mới và focus vào ô tên môn.	Đạt
TC-UX09	Giao diện đáp ứng	Kiểm tra hiển thị ở 3 độ rộng:
375px (di động), 780px
(tablet), 1440px (desktop).	Không tràn ngang, danh sách môn chuyển mượt từ 1 cột sang 2 cột tại 780px , hộp thoại chuyển từ Bottom Sheet sang Modal giữa màn hình tại 640px .	Đạt
TC-UX10	Chế độ Tối & Tiếp cận	Bật giao diện Tối, dùng phím Tab và Esc mở/đóng hộp thoại Cài đặt.	Màu bảng xanh và chữ phấn tương phản rõ, viền focus hiện rõ, nhấn Esc đóng hộp thoại và mở khóa cuộn trang.	Đạt
6.5. Kiểm thử các trường hợp biên, bằng điểm và dữ liệu trống
Theo yêu cầu cụ thể trong kế hoạch công việc của Nguyễn Đình Hiếu và Đường Xuân Hội, nhóm dành một nhóm kiểm thử riêng cho các tình huống ngoại lệ thường gây lỗi trong các ứng dụng tính điểm:
 Dữ liệu trống hoàn toàn: Sau khi bấm “Xóa dữ liệu mẫu”, toàn bộ điểm trống không gây lỗi chia cho 0 ( NaN hay Infinity );Hero hiển thị ký tự —, lời phê “Nhập điểm để bắt đầu”, kim thước ẩn đi ( opacity: 0 ), biểu đồ so sánh và biểu đồ đường hiển thị câu hướng dẫn thay vì vùng trống lỗi.
 Giá trị biên sai định dạng: Nhập -2 , 10.5 , 1e2 , abc vào ô điểm đều bị L.score từ chối (trả về NaN ), bôi đỏ ô và bỏ qua khỏi phép tính trung bình để không làm hỏng kết quả của các ô hợp lệ khác. Nhập tín chỉ 0 , -3 hoặc 35 (vượt 30) bị L.course gắn cờ crBad = true kèm thông báo “Số tín chỉ phải là số lớn hơn 0”.
 Trường hợp nhiều môn bằng điểm nhau: Khi 3 môn cùng đạt ĐTB 8.5 , thanh so sánh barsHTML hiển thị cả 3 môn với độ dài thanh bằng nhau chính xác ( 85% ) và giữ đúng thứ tự gốc trong sổ điểm nhờ tính ổn định của phép sắp xếp; nếu 2 môn đồng hạng cao nhất hoặc thấp nhất, chỉ số thống kê chọn nhất quán môn xuất hiện đầu tiên mà không phát sinh lỗi hiển thị.
 Thiếu tên môn hoặc tên môn chứa ký tự đặc biệt HTML: Nếu người dùng để trống tên môn, giao diện tự động hiển thị nhãn thay thế “Chưa đặt tên” trong thống kê và biểu đồ; nếu nhập chuỗi chứa thẻ <script> vào tên môn, hàm esc() thoát toàn bộ ký tự đặc biệt giúp vô hiệu hóa hoàn toàn nguy cơ chèn mã độc XSS.
6.6. Tổng hợp các vấn đề kỹ thuật đã nhận diện và xử lý
Trong quá trình tích hợp và kiểm thử (Tuần 4), Bảng 6.4 ghi nhận những vấn đề kỹ thuật thực tế dễ phát sinh và cơ chế xử lý hiệu quả đã được tích hợp trực tiếp vào phiên bản hoàn chỉnh của so-diem.html .
Bảng 6.4: Danh sách các vấn đề kỹ thuật và giải pháp đã xử lý trong sản phẩm
Vấn đề nhận diện	Nguyên nhân kỹ thuật	Giải pháp đã áp dụng trong mã nguồn
Sai số làm tròn dấu phẩy động ( 7.95 ,
8.25 )	Biểu diễn nhị phân IEEE 754 trong JavaScript khiến một số số thập phân bị lệch nhỏ (ví dụ
8.249999... ).	Bổ sung hằng số hiệu chỉnh + 1e-9 trong L.round và trừ 1e-9 trong L.up1 , L.up2 .
Toast bị ẩn sau lớp nền mờ của hộp thoại	Phần tử <dialog> mở bằng showModal() nằm trên lớp Top
Layer cao hơn mọi z-index của body .	Hàm toast() tự động kiểm tra document.querySelector(‘dialog[op
en]’) và chuyển phần tử Toast vào trong hộp thoại đang mở.
Mất tiêu điểm con trỏ khi đang gõ điểm	Nếu dựng lại toàn bộ innerHTML của danh sách môn
sau mỗi lần gõ, trình duyệt sẽ đóng bàn phím di động.	Tách riêng renderList() (chỉ gọi khi thêm/xóa môn) và refresh() (chỉ cập nhật kết quả và lớp CSS tại chỗ).
Lỗi dấu thập phân khi dán sang Excel tiếng
Việt	Excel cài đặt vùng Việt Nam dùng dấu phẩy làm phân cách thập phân; dán dấu chấm sẽ bị hiểu thành ngày tháng (như 8.5 → 8-May ).	Cho phép chọn dấu thập phân , hoặc . khi sao chép TSV và lưu số học thuần trong tệp .xlsx .
Dữ liệu cũ trong localStorage bị thiếu trường	Khi cập nhật thêm tính năng mới, dữ liệu lưu từ phiên bản trước có thể thiếu khóa mới gây lỗi runtime.	Xây dựng hàm normalize(o) vá toàn bộ trường thiếu theo cấu trúc mặc định trước khi chạy giao diện.
6.7. Đánh giá tổng thể: Ưu điểm, hạn chế và hướng phát triển
Đánh giá tổng quan chất lượng sản phẩm Website Sổ điểm
Website Sổ điểm là một sản phẩm web cá nhân được thiết kế chỉn chu cả về thẩm mỹ lẫn kỹ thuật: nhỏ gọn trong một tệp duy nhất, phản hồi tức thì, bảo vệ tuyệt đối quyền riêng tư, hỗ trợ đầy đủ hai bậc đào tạo Học sinh và Sinh viên với khả năng tùy biến quy chế cao và kiểm soát chặt chẽ các trường hợp biên.
Những ưu điểm nổi bật:
 Kiến trúc siêu nhẹ và độc lập: Không phụ thuộc thư viện bên ngoài, không cần máy chủ backend, vận hành mượt mà trên mọi thiết bị kể cả cấu hình thấp.
 Bản sắc giao diện độc đáo và nhân văn: Phong cách vở ô ly, chế độ tối bảng xanh và hoạt họa bút chấm điểm tạo thiện cảm mạnh mẽ, đồng thời vẫn giữ bố cục gọn gàng, dễ đọc số liệu.
 Nghiệp vụ sâu sát thực tế giáo dục Việt Nam: Đáp ứng từ Thông tư 22/2021/TT-BGDĐT, hệ số môn, dự báo điểm thi đến học chế tín chỉ, học lại/cải thiện và Excel tiếng Việt.
 Tiêu chuẩn kỹ thuật và tiếp cận cao: Tuân thủ HTML5 ngữ nghĩa, WAI-ARIA, thoát ký tự chống XSS, lưu trữ an toàn và trải nghiệm nhập liệu tối ưu.
Những hạn chế còn tồn tại và hướng phát triển tiếp theo:
 Chưa xét điều kiện khống chế từng môn khi xếp loại Học sinh: Phiên bản hiện tại xếp loại chỉ dựa trên điểm trung bình chung. Trong bản nâng cấp tới, có thể bổ sung tùy chọn kiểm tra điều kiện khống chế (ví dụ theo Thông tư 22: số môn đạt từ 8.0 trở lên và không có môn nào dưới 6.5).
 Nút tải tệp Excel phụ thuộc năng lực môi trường DL : Trong môi trường trình duyệt web thông thường ngoài khung chạy nhúng, có thể bổ sung cơ chế tải tệp tiêu chuẩn qua
Blob và URL.createObjectURL để người dùng tải trực tiếp tệp .xlsx ngay trên mọi trình duyệt web độc lập.
 Chưa hỗ trợ sao lưu / khôi phục toàn trạng thái JSON một chạm: Hiện người dùng nhập/xuất theo từng bảng điểm (CSV/TSV/Excel). Việc bổ sung thêm nút xuất và nhập tệp sao lưu JSON toàn phần (gồm cả 2 chế độ, nhiều học kỳ và toàn bộ cài đặt) sẽ giúp việc chuyển thiết bị giữa điện thoại và máy tính trở nên trọn vẹn hơn.
 Đóng gói thành Ứng dụng Web Tiến bộ (PWA): Bổ sung manifest.json và Service Worker để học sinh, sinh viên có thể ghim ứng dụng ra màn hình chính điện thoại và sử dụng hoàn toàn ngoại tuyến khi không có Internet.
KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN 
1.KẾT LUẬN
Qua 4 tuần triển khai nghiêm túc theo kế hoạch phân công của Nhóm 2, đề tài phân tích và hoàn thiện website Sổ điểm ( https://bachgiahung12022008-prog.github.io/bao_cao/ ) đã đạt được toàn bộ các mục tiêu đề ra cả về mặt sản phẩm ứng dụng lẫn tài liệu báo cáo học thuật. Website đã chứng minh rằng một ứng dụng web phía máy khách lưu trữ cục bộ, được thiết kế cẩn trọng từ trải nghiệm người dùng đến từng hàm tính toán biên và khả năng tiếp cận, hoàn toàn có thể mang lại giải pháp quản lý điểm số cá nhân nhanh chóng, an toàn và thực tiễn cho đông đảo học sinh, sinh viên.
Quá trình thực hiện đề tài cũng giúp 5 thành viên Nhóm 2 rèn luyện kỹ năng làm việc nhóm có kế hoạch, phân chia trách nhiệm rõ ràng theo từng tuần, kết hợp chặt chẽ giữa phân tích yêu cầu, thiết kế giao diện đáp ứng, lập trình thuật toán, kiểm thử chất lượng và tổng hợp tài liệu kỹ thuật chuyên nghiệp. Đây là nền tảng quan trọng để nhóm tiếp tục mở rộng, hoàn thiện các tính năng nâng cao cho sản phẩm trong tương lai
2.HƯỚNG PHÁT TRIỂN
Mặc dù website Sổ điểm đã đáp ứng đầy đủ các yêu cầu cốt lõi về tính toán điểm trung bình, xếp hạng môn học, dự báo mục tiêu và bảo mật dữ liệu cục bộ, sản phẩm vẫn còn nhiều dư địa để hoàn thiện hơn nữa nhằm phục vụ sát sao nhu cầu thực tế của học sinh và sinh viên. Trong tương lai, nhóm định hướng phát triển hệ thống theo bốn hướng trọng tâm sau:
1. Hoàn thiện nghiệp vụ xếp loại học lực theo quy chế chuyên sâu
Bổ sung điều kiện khống chế từng môn (Chế độ Học sinh): Phiên bản hiện tại mới xét xếp loại học lực dựa trên điểm trung bình chung. Trong bản cập nhật tiếp theo, hệ thống sẽ bổ sung tùy chọn kiểm tra tự động các điều kiện khống chế theo Thông tư 22/2021/TT-BGDĐT (ví dụ: mức Tốt yêu cầu tất cả các môn đánh giá bằng nhận xét đạt mức Đạt, điểm trung bình các môn từ 6.5 trở lên và có ít nhất 6 môn đạt từ 8.0 trở lên; hoặc ngưỡng điểm liệt của các môn cốt lõi như Toán, Ngữ văn, Ngoại ngữ).
Tích hợp sẵn bộ mẫu quy chế các trường đại học (Chế độ Sinh viên): Xây dựng thư viện cấu hình mẫu (presets) tương ứng với quy chế đào tạo tín chỉ của một số trường đại học phổ biến tại Việt Nam (như Trường Đại học Nghệ An và các trường khối kỹ thuật, sư phạm, kinh tế), giúp sinh viên chỉ cần chọn tên trường để tự động áp dụng đúng bảng quy đổi điểm chữ, thang điểm 4 và quy tắc xét học lại/cải thiện mà không cần tự nhập tay.
2. Đóng gói thành Ứng dụng Web Tiến bộ (PWA) hỗ trợ ngoại tuyến toàn diện
Cài đặt như ứng dụng di động gốc: Bổ sung tệp cấu hình manifest.json và Service Worker để nâng cấp website thành một Progressive Web App (PWA). Nhờ đó, học sinh và sinh viên có thể ghim trực tiếp biểu tượng "Sổ điểm" ra màn hình chính của điện thoại (Android/iOS) và mở ứng dụng toàn màn hình như một phần mềm độc lập.
Hoạt động 100% không cần Internet (Offline-First): Sử dụng bộ nhớ đệm Cache Storage để lưu trữ toàn bộ mã nguồn HTML, CSS, JavaScript và phông chữ cục bộ, đảm bảo người học có thể tra cứu, nhập điểm và tính toán mọi lúc mọi nơi kể cả khi ở trong lớp học không có kết nối mạng.
3. Nâng cao khả năng sao lưu, khôi phục và chuyển đổi dữ liệu đa thiết bị
Sao lưu và khôi phục toàn trạng thái qua tệp JSON: Bổ sung tính năng xuất và nhập một tệp sao lưu tổng hợp duy nhất (.json) chứa đồng thời toàn bộ dữ liệu của cả hai chế độ Học sinh – Sinh viên, danh sách nhiều học kỳ và toàn bộ thiết lập cá nhân hóa. Điều này giúp người dùng dễ dàng chuyển dữ liệu giữa điện thoại và máy tính hoặc khôi phục lại bảng điểm khi đổi thiết bị mới mà vẫn giữ nguyên nguyên tắc không phụ thuộc máy chủ trung gian.
Hoàn thiện cơ chế tải tệp Excel (.xlsx) trên mọi trình duyệt: Mở rộng trình xuất tệp Excel thuần JavaScript hiện tại bằng cơ chế tạo đối tượng Blob và URL.createObjectURL, giúp người dùng tải trực tiếp tệp bảng điểm .xlsx về máy trên mọi trình duyệt web độc lập (Chrome, Safari, Edge, Cốc Cốc) mà không bị giới hạn bởi môi trường nhúng.
4. Mở rộng tiện ích thông minh và trực quan hóa dữ liệu học tập
Bổ sung biểu đồ phân tích cơ cấu điểm và tín chỉ: Bên cạnh biểu đồ đường tiến độ GPA, hệ thống có thể tích hợp thêm biểu đồ tròn hoặc biểu đồ cột phân bổ tỷ lệ điểm chữ (A, B+, B, C...) và tiến độ hoàn thành khối lượng tín chỉ toàn khóa để sinh viên có cái nhìn trực quan hơn về năng lực học tập từng nhóm môn.
Xuất phiếu báo cáo học tập dạng hình ảnh hoặc PDF: Bổ sung tính năng kết xuất bảng tổng hợp kết quả học kỳ dưới dạng ảnh PNG hoặc tệp PDF được trình bày đẹp mắt theo phong cách trang vở ô ly, thuận tiện cho học sinh, sinh viên lưu trữ làm kỷ niệm hoặc chia sẻ nhanh với phụ huynh và cố vấn học tập.
