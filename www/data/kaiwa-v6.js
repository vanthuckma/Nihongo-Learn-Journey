/* Hội thoại kaiwa v6. Mỗi dòng: vai (A/B) | tiếng Nhật | tiếng Việt */
var V6_DIALOGS = [
{ id: 'k6-first-day', title: 'Ngày đầu đi làm', jp: '初出勤の自己紹介', cat: 'Văn phòng & khách hàng', level: 'N5–N4', roles: { A: 'Trưởng nhóm', B: 'Nhân viên mới' }, note: 'Giới thiệu bản thân ngắn gọn: tên → đến từ đâu → kinh nghiệm → よろしくお願いします. Ở công ty Nhật thường gọi bằng họ: グエン・ミン → グエンさん.', lines: `
A|皆さん、おはようございます。今日から新しい仲間が入ります。|Chào mọi người. Từ hôm nay có thành viên mới.
B|おはようございます。はじめまして。グエン・ミンと申します。|Chào buổi sáng. Rất hân hạnh được gặp mọi người. Tôi là Nguyễn Minh.
B|ベトナムのハノイから参りました。|Tôi đến từ Hà Nội, Việt Nam.
B|ベトナムでは3年間、工場の設備保全の仕事をしていました。|Ở Việt Nam tôi làm bảo trì thiết bị nhà máy 3 năm.
B|日本語はまだ勉強中ですが、一生懸命頑張ります。|Tiếng Nhật tôi vẫn đang học, nhưng tôi sẽ cố gắng hết sức.
B|どうぞよろしくお願いいたします。|Rất mong được mọi người giúp đỡ.
A|グエンさん、ありがとう。何か分からないことがあったら、いつでも聞いてくださいね。|Cảm ơn anh Nguyễn. Có gì không hiểu cứ hỏi bất cứ lúc nào nhé.
B|はい、ありがとうございます。|Vâng, cảm ơn anh.
A|最初の一週間は、田中さんと一緒に作業してください。|Tuần đầu tiên hãy làm việc cùng anh Tanaka.
B|承知しました。田中さん、よろしくお願いします。|Tôi hiểu rồi. Anh Tanaka, mong anh chỉ bảo.
A|では、まず工場の中を案内しますね。|Vậy trước tiên tôi dẫn anh đi xem nhà máy nhé.
B|はい、お願いします。|Vâng, nhờ anh.
`},
{ id: 'k6-chorei', title: 'Họp sáng & KY ở công trường', jp: '朝礼とKY活動', cat: 'Công trường & xây dựng', level: 'N4–N3', roles: { A: 'Tổ trưởng (職長)', B: 'Công nhân' }, note: 'KY = 危険予知: dự đoán nguy hiểm của công việc hôm nay và thống nhất biện pháp.', lines: `
A|おはようございます！|Chào buổi sáng!
B|おはようございます！|Chào buổi sáng!
A|今日の作業は、3階の足場の上での配管工事です。|Công việc hôm nay là thi công đường ống trên giàn giáo tầng 3.
A|では、KY活動を始めます。この作業で、どんな危険がありますか。|Bắt đầu hoạt động KY. Công việc này có nguy hiểm gì?
B|足場から落ちる危険があると思います。|Tôi nghĩ có nguy hiểm rơi từ giàn giáo.
A|そうですね。対策は何ですか。|Đúng vậy. Biện pháp là gì?
B|フルハーネスを必ず使って、フックを掛けてから移動します。|Nhất định dùng đai toàn thân, móc khóa rồi mới di chuyển.
A|いいですね。ほかにはありますか。|Tốt. Còn gì nữa không?
B|工具を落とす危険もあります。工具に落下防止のひもを付けます。|Cũng có nguy hiểm làm rơi dụng cụ. Tôi sẽ gắn dây chống rơi cho dụng cụ.
A|はい。下で作業する人にも声をかけてください。|Ừ. Hãy báo cho cả người làm ở bên dưới.
A|では、今日の目標です。「フックを掛けて、墜落ゼロ、ヨシ！」|Mục tiêu hôm nay: "Móc khóa an toàn, không rơi ngã, tốt!"
B|フックを掛けて、墜落ゼロ、ヨシ！|Móc khóa an toàn, không rơi ngã, tốt!
A|今日も一日、ご安全に！|Hôm nay cũng làm việc an toàn nhé!
B|ご安全に！|An toàn nhé!
`},
{ id: 'k6-crane', title: 'Chỉ thị khi cẩu hàng', jp: '玉掛け作業の合図', cat: 'Công trường & xây dựng', level: 'N4–N3', roles: { A: 'Người điều khiển cẩu', B: 'Người móc cẩu' }, lines: `
B|玉掛け、完了しました。|Đã móc cẩu xong.
A|ワイヤーの掛け方、確認しましたか。|Đã kiểm tra cách móc cáp chưa?
B|はい、確認しました。荷の重さは500キロです。|Rồi ạ. Hàng nặng 500 kg.
A|周りに人はいませんか。|Xung quanh không có người chứ?
B|立入禁止の範囲、ヨシ！人はいません。|Khu vực cấm vào, tốt! Không có người.
A|では、地切りします。|Vậy tôi nhấc khỏi mặt đất (thử).
B|少し上げてください。…ストップ！|Nâng lên một chút… Dừng!
B|バランス、ヨシ！巻き上げてください。|Cân bằng, tốt! Cẩu lên đi.
A|了解。巻き上げます。|Rõ. Cẩu lên.
B|吊り荷の下に入らないでください！|Đừng vào dưới hàng đang cẩu!
B|ゆっくり下げてください。…はい、着地しました。|Hạ từ từ… Vâng, đã chạm đất.
A|お疲れ様でした。|Vất vả rồi.
`},
{ id: 'k6-machine-stop', title: 'Báo cáo thiết bị dừng', jp: '設備停止の報告', cat: 'Cơ khí & nhà máy', level: 'N3', roles: { A: 'Tổ trưởng (班長)', B: 'Kỹ thuật viên' }, note: 'Báo cáo theo thứ tự: chuyện gì xảy ra → hiện trạng → đã làm gì → đề xuất.', lines: `
B|班長、今お時間よろしいでしょうか。|Tổ trưởng (班長), bây giờ anh có thời gian không ạ?
A|はい、どうしましたか。|Ừ, có chuyện gì vậy?
B|2号ラインのプレス機が停止しました。|Máy dập dây chuyền số 2 đã dừng.
A|いつ止まりましたか。|Dừng lúc nào?
B|10時15分ごろです。非常停止がかかって、アラームが出ています。|Khoảng 10 giờ 15. Bị dừng khẩn cấp và đang hiện cảnh báo.
A|けが人はいませんか。|Có ai bị thương không?
B|いません。作業者は全員無事です。|Không có. Công nhân đều an toàn.
A|アラームの内容は何ですか。|Nội dung cảnh báo là gì?
B|「安全カバー開」です。カバーのセンサーがずれていたようです。|"Nắp an toàn mở". Có vẻ cảm biến của nắp bị lệch.
A|センサーの位置を直せますか。|Có chỉnh lại vị trí cảm biến được không?
B|はい。ロックアウトしてから調整します。20分ほどかかると思います。|Được ạ. Tôi sẽ khóa nguồn rồi điều chỉnh. Chắc mất khoảng 20 phút.
A|分かりました。直ったら、試運転してから報告してください。|Được. Sửa xong thì chạy thử rồi báo cáo nhé.
B|承知しました。|Tôi hiểu rồi.
`},
{ id: 'k6-sensor', title: 'Điều tra cảm biến không phản ứng', jp: 'センサー不良の調査', cat: 'Điện & PLC', level: 'N3–N2', roles: { A: 'Kỹ sư điện', B: 'Kỹ sư PLC' }, lines: `
A|近接センサーが反応しないそうですね。|Nghe nói cảm biến tiệm cận không phản ứng nhỉ.
B|はい。ワークがあるのに、入力が入りません。|Vâng. Có phôi mà tín hiệu đầu vào không lên.
A|センサー本体のランプは点灯していますか。|Đèn trên thân cảm biến có sáng không?
B|いいえ、消えたままです。|Không, vẫn tắt.
A|では、まず電源を確認しましょう。24ボルト来ていますか。|Vậy trước hết kiểm tra nguồn. Có 24V không?
B|テスターで測ります。…23.8ボルトです。正常です。|Tôi đo bằng đồng hồ… 23.8V. Bình thường.
A|検出距離はどうですか。センサーとワークの隙間を見てください。|Khoảng cách phát hiện thế nào? Xem khe hở giữa cảm biến và phôi.
B|あ、5ミリ以上離れています。仕様では4ミリ以内です。|À, cách hơn 5 mm. Theo thông số là trong 4 mm.
A|取付金具が緩んで、ずれたのかもしれませんね。|Có lẽ giá đỡ bị lỏng nên lệch.
B|位置を調整して、ナットを締め直します。|Tôi sẽ chỉnh vị trí và siết lại đai ốc.
B|…反応しました。PLCの入力も入っています。|…Đã phản ứng. Đầu vào PLC cũng lên rồi.
A|よかった。緩み止めも付けておいてください。|Tốt rồi. Gắn thêm chống lỏng nữa nhé.
B|はい。点検表にも記録しておきます。|Vâng. Tôi sẽ ghi vào bảng kiểm tra.
`},
{ id: 'k6-progress', title: 'Báo cáo tiến độ cho cấp trên', jp: '進捗報告', cat: 'IT & tự động hóa', level: 'N3–N2', roles: { A: 'Trưởng phòng (部長)', B: 'Kỹ sư' }, note: 'Chức danh: 部長 = trưởng phòng/giám đốc bộ phận, 課長 = trưởng ban, 係長/班長 = tổ trưởng. Gọi cấp trên bằng chức danh (部長), không thêm さん. Kết luận trước (結論から), rồi lý do, rồi đề xuất. Phân biệt: 予定 = kế hoạch đã định; 見込み = dự kiến/khả năng (chưa chắc chắn); 納期 = hạn giao cho khách. Nói sớm khi chậm tiến độ.', lines: `
B|部長、検査システムの進捗をご報告してもよろしいでしょうか。|Trưởng phòng (部長), tôi xin báo cáo tiến độ hệ thống kiểm tra được không ạ?
A|はい、お願いします。|Ừ, báo cáo đi.
B|結論から申し上げますと、予定より2日遅れています。|Nói kết luận trước thì đang chậm 2 ngày so với kế hoạch.
A|理由は何ですか。|Lý do là gì?
B|照明の条件で誤検出が多く、調整に時間がかかっています。|Do điều kiện chiếu sáng nên phát hiện nhầm nhiều, việc điều chỉnh tốn thời gian.
A|納期には間に合いそうですか。|Có kịp hạn giao không?
B|はい。週末までに照明を変更すれば、間に合う見込みです。|Có ạ. Nếu đổi đèn trước cuối tuần thì dự kiến kịp.
A|照明の変更には費用がかかりますか。|Đổi đèn có tốn chi phí không?
B|はい、約5万円です。見積もりを添付してメールでお送りします。|Có, khoảng 50 nghìn yên. Tôi sẽ gửi email kèm báo giá.
A|分かりました。確認して、今日中に返事をします。|Được. Tôi xem rồi trả lời trong hôm nay.
B|ありがとうございます。よろしくお願いいたします。|Cảm ơn anh. Mong anh xem giúp.
`},
{ id: 'k6-spec', title: 'Họp xác nhận đặc tả với khách hàng', jp: '仕様確認の打ち合わせ', cat: 'IT & tự động hóa', level: 'N2', roles: { A: 'Khách hàng', B: 'Kỹ sư hệ thống' }, note: '要確認 (ようかくにん) = cần kiểm tra lại, không phải OK cũng không phải NG. 工数 (こうすう) = khối lượng công việc tính bằng người × thời gian, ví dụ 人日 (người-ngày), 人時 (người-giờ).', lines: `
B|本日はお時間をいただき、ありがとうございます。|Cảm ơn quý công ty đã dành thời gian hôm nay.
A|こちらこそ、よろしくお願いします。|Chúng tôi cũng vậy, mong được hợp tác.
B|早速ですが、検査画面の仕様について確認させてください。|Xin vào việc luôn, cho tôi xác nhận về đặc tả màn hình kiểm tra.
A|はい、どうぞ。|Vâng, mời anh.
B|判定結果は、OKとNGの二種類でよろしいでしょうか。|Kết quả phán định gồm hai loại OK và NG có được không ạ?
A|いえ、「要確認」も追加してほしいんです。|Không, chúng tôi muốn thêm cả loại "Cần xác nhận".
B|承知しました。「要確認」の場合、ラインは止めますか。|Tôi hiểu. Trường hợp "Cần xác nhận" thì có dừng dây chuyền không ạ?
A|止めずに、別のコンベアに流してください。|Không dừng, hãy cho chạy sang băng tải khác.
B|かしこまりました。その場合、PLCとの信号を一点追加する必要があります。|Vâng. Khi đó cần thêm một tín hiệu với PLC.
A|それは問題ありません。|Việc đó không vấn đề gì.
B|仕様変更になりますので、工数とスケジュールを再度お見積もりいたします。|Vì là thay đổi đặc tả nên chúng tôi xin báo giá lại khối lượng công (người-ngày) và tiến độ.
A|分かりました。いつごろいただけますか。|Được. Khoảng khi nào gửi được?
B|今週の金曜日までにお送りいたします。|Chúng tôi sẽ gửi trước thứ Sáu tuần này.
A|では、よろしくお願いします。|Vậy nhờ anh nhé.
`},
{ id: 'k6-review', title: 'Review mã nguồn', jp: 'コードレビュー', cat: 'IT & tự động hóa', level: 'N3', roles: { A: 'Senior', B: 'Lập trình viên' }, lines: `
B|田中さん、プルリクエストを出したので、レビューをお願いできますか。|Anh Tanaka, em đã tạo pull request, anh review giúp được không ạ?
A|いいですよ。どんな変更ですか。|Được thôi. Thay đổi gì vậy?
B|通信が切れたときに、自動で再接続する処理を追加しました。|Em thêm xử lý tự động kết nối lại khi mất kết nối.
A|なるほど。再接続は何回まで試しますか。|Ra vậy. Thử kết nối lại tối đa mấy lần?
B|3回です。それでもだめなら、エラーをログに出します。|3 lần ạ. Nếu vẫn không được thì ghi lỗi ra log.
A|いいですね。でも、この部分、例外処理が抜けていますよ。|Tốt đấy. Nhưng chỗ này thiếu xử lý ngoại lệ.
B|あ、本当ですね。すみません、修正します。|À, đúng thật. Xin lỗi, em sẽ sửa.
A|あと、待ち時間は設定ファイルから読むようにしたほうがいいと思います。|Ngoài ra anh nghĩ nên đọc thời gian chờ từ file cấu hình.
B|承知しました。テストも追加しておきます。|Em hiểu rồi. Em sẽ thêm cả test.
A|修正できたら、また声をかけてください。|Sửa xong thì gọi anh nhé.
B|はい、ありがとうございます。勉強になりました。|Vâng, cảm ơn anh. Em học được nhiều.
`},
{ id: 'k6-phone', title: 'Nhận điện thoại & chuyển lời nhắn', jp: '電話の取り次ぎ', cat: 'Văn phòng & khách hàng', level: 'N3–N2', roles: { A: 'Khách gọi đến', B: 'Bạn (nhân viên)' }, note: 'Kính ngữ trong/ngoài (内と外): với khách bên ngoài, gọi đồng nghiệp công ty mình không kèm さん/役職 (田中は…) và dùng khiêm nhường ngữ (申し伝えます, 承ります); gọi người của công ty khách là 〜様.', lines: `
B|お電話ありがとうございます。ABC工業、グエンでございます。|Cảm ơn quý khách đã gọi. Công ty ABC Kōgyō, Nguyễn xin nghe.
A|いつもお世話になっております。山田電機の佐藤と申します。|Cảm ơn anh luôn giúp đỡ. Tôi là Satō của Yamada Denki.
B|佐藤様、いつもお世話になっております。|Anh Satō, cảm ơn anh luôn giúp đỡ.
A|技術部の田中様はいらっしゃいますか。|Anh Tanaka bộ phận kỹ thuật có ở đó không ạ?
B|申し訳ございません。田中はただいま会議中でございます。|Thành thật xin lỗi. Tanaka hiện đang họp.
B|11時ごろ終わる予定ですが、いかがいたしましょうか。|Dự kiến khoảng 11 giờ xong, anh muốn thế nào ạ?
A|では、伝言をお願いできますか。|Vậy nhờ anh nhắn lại được không?
B|はい、承ります。|Vâng, tôi xin nhận.
A|部品の納期が来週の水曜日に変更になった、とお伝えください。|Xin nhắn là thời hạn giao linh kiện đổi sang thứ Tư tuần sau.
B|復唱いたします。部品の納期が来週の水曜日に変更、ということですね。|Tôi xin nhắc lại. Thời hạn giao linh kiện đổi sang thứ Tư tuần sau, đúng không ạ?
A|はい、そうです。|Vâng, đúng vậy.
B|承知いたしました。田中に申し伝えます。私、グエンが承りました。|Tôi đã rõ. Tôi sẽ chuyển lời cho Tanaka. Tôi là Nguyễn đã nhận lời nhắn.
A|よろしくお願いします。失礼いたします。|Nhờ anh nhé. Xin phép cúp máy.
B|失礼いたします。|Xin phép.
`},
{ id: 'k6-late', title: 'Gọi điện báo đến muộn', jp: '遅刻の連絡', cat: 'Văn phòng & khách hàng', level: 'N4', roles: { A: 'Cấp trên', B: 'Bạn' }, lines: `
A|はい、製造部です。|Vâng, bộ phận sản xuất đây.
B|おはようございます。グエンです。課長、申し訳ありません。|Chào buổi sáng. Tôi là Nguyễn. Trưởng ban (課長), tôi xin lỗi.
B|電車が事故で止まっていて、30分ほど遅れそうです。|Tàu dừng vì tai nạn nên tôi có thể đến muộn khoảng 30 phút.
A|そうですか。大丈夫ですよ。気をつけて来てください。|Vậy à. Không sao. Đến cẩn thận nhé.
B|ありがとうございます。9時の朝礼に間に合わないかもしれません。|Cảm ơn anh. Có thể tôi không kịp họp sáng lúc 9 giờ.
A|分かりました。朝礼の内容は後で伝えます。|Được. Nội dung họp sáng tôi sẽ báo lại sau.
B|遅延証明書をもらってから行きます。|Tôi sẽ lấy giấy chứng nhận tàu trễ rồi đến.
A|はい、お願いします。|Ừ, nhờ cậu.
B|ご迷惑をおかけして、すみません。失礼します。|Xin lỗi đã làm phiền. Tôi xin phép.
`},
{ id: 'k6-leave', title: 'Xin nghỉ phép', jp: '有給休暇の申請', cat: 'Văn phòng & khách hàng', level: 'N4–N3', roles: { A: 'Trưởng ban (課長)', B: 'Bạn' }, note: 'Ngày theo lịch (10→14 là 5 ngày) khác số ngày phép có lương (有給休暇) thực dùng: chỉ tính ngày làm việc, không tính ngày nghỉ của công ty.', lines: `
B|課長、今ちょっとよろしいでしょうか。|Trưởng ban (課長), bây giờ anh có rảnh chút không ạ?
A|はい、何ですか。|Ừ, chuyện gì?
B|来月の10日から14日まで、お休みをいただきたいのですが。|Tôi muốn xin nghỉ từ ngày 10 đến 14 tháng sau.
A|10日から14日ですね。有給は何日使いますか。|Từ ngày 10 đến 14 nhỉ. Dùng mấy ngày phép có lương?
B|間に土日がありますので、有給休暇は3日です。|Ở giữa có thứ Bảy, Chủ nhật nên tôi dùng 3 ngày phép có lương.
A|分かりました。何か用事ですか。|Được. Có việc gì à?
B|はい。妹の結婚式があるので、ベトナムに帰りたいんです。|Vâng. Em gái tôi cưới nên tôi muốn về Việt Nam.
A|それはおめでとうございます。仕事のほうは大丈夫ですか。|Chúc mừng nhé. Công việc thì ổn chứ?
B|はい。担当の作業は前の週までに終わらせます。|Vâng. Tôi sẽ hoàn thành phần việc mình phụ trách trước tuần đó.
B|引継ぎは田中さんにお願いしてあります。|Việc bàn giao tôi đã nhờ anh Tanaka.
A|分かりました。では、システムで申請しておいてください。|Được. Vậy hãy đăng ký trên hệ thống nhé.
B|ありがとうございます。すぐに申請します。|Cảm ơn anh. Tôi sẽ đăng ký ngay.
`},
{ id: 'k6-teach', title: 'Hướng dẫn người mới thao tác máy', jp: '新人への作業指導', cat: 'Cơ khí & nhà máy', level: 'N4', roles: { A: 'Tiền bối', B: 'Người mới' }, lines: `
A|今日はこの機械の操作を教えますね。|Hôm nay tôi dạy cậu thao tác máy này nhé.
B|はい、よろしくお願いします。メモを取ってもいいですか。|Vâng, nhờ anh. Tôi ghi chép được không ạ?
A|もちろん。まず、作業の前に必ず保護メガネをかけてください。|Tất nhiên. Trước hết, trước khi làm nhất định phải đeo kính bảo hộ.
B|はい、かけました。|Vâng, tôi đeo rồi.
A|次に、ワークをこの治具にセットします。向きに注意してください。|Tiếp theo, đặt phôi vào đồ gá này. Chú ý hướng.
B|この向きでいいですか。|Hướng này được chưa ạ?
A|はい、それでいいです。セットしたら、両手でスタートボタンを押します。|Ừ, thế được rồi. Đặt xong thì nhấn nút start bằng hai tay.
B|両手で、ですね。どうして両手なんですか。|Bằng hai tay ạ. Tại sao lại hai tay ạ?
A|手が機械の中に入らないようにするためです。安全のためですよ。|Để tay không lọt vào trong máy. Vì an toàn đấy.
B|なるほど。分かりました。|Ra vậy. Tôi hiểu rồi.
A|では、一回やってみてください。|Vậy cậu thử làm một lần xem.
B|…できました。|…Xong rồi ạ.
A|いいですね。分からないときは、自分で判断しないで、必ず聞いてください。|Tốt. Khi không hiểu thì đừng tự quyết, nhất định phải hỏi nhé.
B|はい、気をつけます。|Vâng, tôi sẽ chú ý.
`},
{ id: 'k6-apology', title: 'Xin lỗi khách hàng về hàng lỗi', jp: '客先での不良品のお詫び', cat: 'Văn phòng & khách hàng', level: 'N2–N1', roles: { A: 'Khách hàng', B: 'Phụ trách chất lượng' }, note: 'Trình tự: xin lỗi → báo nguyên nhân → biện pháp tạm thời → biện pháp lâu dài → cam kết.', lines: `
B|このたびは、弊社製品の不具合により、多大なご迷惑をおかけし、誠に申し訳ございませんでした。|Lần này do lỗi sản phẩm của chúng tôi đã gây phiền hà lớn, chúng tôi thành thật xin lỗi.
A|ラインが半日止まってしまい、大変困りました。|Dây chuyền bị dừng nửa ngày, chúng tôi rất khó khăn.
B|重ねてお詫び申し上げます。本日は、原因と対策についてご説明に参りました。|Một lần nữa xin lỗi. Hôm nay chúng tôi đến để giải thích nguyên nhân và biện pháp.
A|では、原因から聞かせてください。|Vậy hãy cho chúng tôi nghe nguyên nhân trước.
B|調査の結果、加工機の刃具の摩耗により、寸法が公差を外れていたことが分かりました。|Kết quả điều tra cho thấy do dao cụ máy gia công bị mòn nên kích thước vượt dung sai.
A|なぜ出荷前の検査で見つからなかったのですか。|Tại sao kiểm tra trước khi xuất hàng không phát hiện ra?
B|抜き取り検査の頻度が不十分でした。私どもの管理不足でございます。|Tần suất kiểm tra lấy mẫu chưa đủ. Đó là do chúng tôi quản lý chưa tốt.
B|暫定対策として、在庫品は全数検査を実施し、良品のみを再出荷いたします。|Biện pháp tạm thời: kiểm tra toàn bộ hàng tồn và chỉ xuất lại hàng đạt.
B|恒久対策として、刃具の交換基準を見直し、寸法の自動測定を導入いたします。|Biện pháp lâu dài: xem lại tiêu chuẩn thay dao cụ và đưa vào đo kích thước tự động.
A|いつから対策が実施されますか。|Từ khi nào biện pháp được thực hiện?
B|自動測定は今月末までに導入する予定です。進捗は逐次ご報告いたします。|Đo tự động dự kiến đưa vào trước cuối tháng này. Chúng tôi sẽ báo cáo tiến độ từng bước.
A|分かりました。二度とこのようなことがないよう、お願いします。|Tôi hiểu. Mong việc này không lặp lại.
B|再発防止に全力で取り組んでまいります。誠に申し訳ございませんでした。|Chúng tôi sẽ dốc toàn lực phòng ngừa tái diễn. Thành thật xin lỗi.
`},
{ id: 'k6-nomikai', title: 'Trò chuyện ở buổi nhậu công ty', jp: '飲み会での雑談', cat: 'Đời sống', level: 'N4', roles: { A: 'Đồng nghiệp Nhật', B: 'Bạn' }, lines: `
A|では、皆さん、お疲れ様でした！乾杯！|Nào mọi người, vất vả rồi! Cạn ly!
B|乾杯！|Cạn ly!
A|グエンさん、日本に来てどのくらいですか。|Anh Nguyễn sang Nhật bao lâu rồi?
B|もうすぐ2年になります。|Sắp được 2 năm rồi.
A|日本語、本当に上手になりましたね。|Tiếng Nhật giỏi lên thật đấy.
B|いえいえ、まだまだです。皆さんのおかげです。|Không đâu, vẫn còn kém lắm. Nhờ mọi người cả.
A|日本の食べ物で何が一番好きですか。|Đồ ăn Nhật anh thích món nào nhất?
B|焼き鳥が好きです。ベトナムのフォーも好きですけど。|Tôi thích yakitori. Dù tôi cũng thích phở Việt Nam.
A|フォー、食べてみたいですね。おいしい店、知っていますか。|Phở thì tôi muốn ăn thử. Anh có biết quán nào ngon không?
B|はい、駅の近くにあります。今度、一緒に行きませんか。|Có, gần ga có một quán. Lần tới đi cùng không?
A|いいですね！ぜひ行きましょう。|Hay đấy! Nhất định đi nhé.
B|あ、グラスが空いていますね。どうぞ。|À, ly của anh hết rồi. Mời anh.
A|ありがとう。じゃ、グエンさんにも。|Cảm ơn. Để tôi rót cho anh nữa.
`},
{ id: 'k6-clinic', title: 'Đi khám bệnh', jp: '病院で受診', cat: 'Đời sống', level: 'N4', roles: { A: 'Bác sĩ', B: 'Bạn' }, note: 'Hội thoại để học tiếng Nhật, không phải tư vấn y tế. Xét nghiệm âm tính chưa chắc đã loại trừ bệnh; hãy làm theo hướng dẫn của bác sĩ.', lines: `
A|今日はどうしましたか。|Hôm nay anh bị sao?
B|昨日の夜から熱があって、喉が痛いです。|Từ tối hôm qua tôi bị sốt và đau họng.
A|熱は何度ありますか。|Sốt bao nhiêu độ?
B|今朝、38度5分ありました。|Sáng nay 38,5 độ.
A|咳や鼻水は出ますか。|Có ho, sổ mũi không?
B|咳が少し出ます。鼻水は出ません。|Ho một chút. Không sổ mũi.
A|では、口を開けてください。…喉が赤くなっていますね。|Há miệng ra nào… Họng đỏ lên rồi.
A|念のため、インフルエンザの検査をしましょう。|Để chắc chắn, xét nghiệm cúm nhé.
B|はい、お願いします。|Vâng, nhờ bác sĩ.
A|インフルエンザの検査は陰性でした。ただ、検査が早いと陽性が出ないこともあります。|Xét nghiệm cúm âm tính. Tuy nhiên nếu xét nghiệm quá sớm thì có khi chưa ra dương tính.
A|今日は熱と喉の薬を三日分出します。悪くなったら、また来てください。|Hôm nay tôi kê thuốc hạ sốt và thuốc họng 3 ngày. Nếu nặng hơn thì hãy quay lại khám.
B|仕事は休んだほうがいいですか。|Tôi có nên nghỉ làm không ạ?
A|熱が下がるまでは、休んでください。|Hãy nghỉ cho đến khi hạ sốt.
B|分かりました。診断書をいただけますか。|Tôi hiểu rồi. Cho tôi xin giấy chẩn đoán được không ạ?
A|はい、受付でお渡しします。お大事に。|Được, sẽ đưa ở quầy lễ tân. Giữ gìn sức khỏe nhé.
`},
{ id: 'k6-apartment', title: 'Tìm phòng ở công ty bất động sản', jp: '不動産屋で部屋探し', cat: 'Đời sống', level: 'N4–N3', roles: { A: 'Nhân viên bất động sản', B: 'Bạn' }, lines: `
A|いらっしゃいませ。どのようなお部屋をお探しですか。|Xin chào. Anh đang tìm phòng như thế nào ạ?
B|会社の近くで、駅から歩いて10分以内の部屋を探しています。|Tôi tìm phòng gần công ty, đi bộ từ ga trong vòng 10 phút.
A|ご予算はどのくらいですか。|Ngân sách khoảng bao nhiêu ạ?
B|家賃は6万円ぐらいまでがいいです。|Tiền nhà tối đa khoảng 60 nghìn yên.
A|間取りのご希望はありますか。|Anh có mong muốn về bố cục phòng không?
B|1Kか1DKで、バスとトイレは別がいいです。|1K hoặc 1DK, nhà tắm và toilet riêng.
A|こちらはいかがでしょうか。駅から徒歩7分、家賃5万8千円です。|Phòng này thì sao ạ? Đi bộ 7 phút từ ga, 58 nghìn yên.
B|いいですね。初期費用はどのくらいかかりますか。|Được đấy. Chi phí ban đầu khoảng bao nhiêu?
A|敷金1か月、礼金なし、仲介手数料などで、合計20万円ほどです。|Cọc 1 tháng, không tiền lễ, cộng phí môi giới… tổng khoảng 200 nghìn yên.
B|外国人でも契約できますか。|Người nước ngoài có ký hợp đồng được không?
A|はい。在留カードと、保証会社の審査が必要です。|Được ạ. Cần thẻ lưu trú và thẩm định của công ty bảo lãnh.
B|一度、部屋を見せていただけますか。|Cho tôi xem phòng một lần được không?
A|はい、今からご案内できますよ。|Vâng, tôi có thể dẫn anh đi ngay bây giờ.
`},
{ id: 'k6-cityhall', title: 'Thủ tục chuyển đến ở ủy ban', jp: '市役所で転入届', cat: 'Đời sống', level: 'N4', roles: { A: 'Nhân viên ủy ban', B: 'Bạn' }, lines: `
B|すみません、引っ越しの手続きをしたいのですが。|Xin lỗi, tôi muốn làm thủ tục chuyển nhà.
A|転入届ですね。前はどちらに住んでいましたか。|Đơn chuyển đến nhỉ. Trước đây anh sống ở đâu?
B|名古屋市です。転出証明書を持ってきました。|Thành phố Nagoya. Tôi đã mang giấy chứng nhận chuyển đi.
A|ありがとうございます。在留カードもお願いします。|Cảm ơn anh. Cho tôi xin cả thẻ lưu trú.
B|はい、どうぞ。|Vâng, đây ạ.
A|この用紙に新しい住所と名前を書いてください。|Hãy viết địa chỉ mới và tên vào tờ này.
B|すみません、ここは何を書けばいいですか。|Xin lỗi, chỗ này tôi cần viết gì ạ?
A|そこは世帯主です。一人暮らしなら、ご自分のお名前です。|Đó là chủ hộ. Nếu sống một mình thì ghi tên anh.
B|分かりました。…書きました。|Tôi hiểu rồi… Viết xong rồi.
A|マイナンバーカードの住所も変更しますので、カードをお預かりします。|Tôi cũng đổi địa chỉ trên thẻ My Number, xin giữ thẻ một lát.
A|裏面に新しい住所を書きました。お返しします。|Tôi đã ghi địa chỉ mới ở mặt sau. Xin gửi lại anh.
B|ありがとうございました。健康保険の手続きもここでできますか。|Cảm ơn chị. Thủ tục bảo hiểm y tế cũng làm ở đây được không?
A|国民健康保険でしたら、3番の窓口へどうぞ。|Nếu là bảo hiểm y tế quốc dân thì mời anh sang quầy số 3.
`},
{ id: 'k6-delivery', title: 'Điều phối đưa vật tư vào công trường', jp: '資材搬入の調整', cat: 'Công trường & xây dựng', level: 'N3', roles: { A: 'Giám sát công trường', B: 'Bạn (nhà thầu phụ)' }, lines: `
B|お疲れ様です。明日の資材搬入について確認させてください。|Chào anh. Cho tôi xác nhận việc đưa vật tư vào ngày mai.
A|はい。何時ごろ到着予定ですか。|Ừ. Dự kiến khoảng mấy giờ đến?
B|トラックは朝8時半に着く予定です。4トン車が2台です。|Xe tải dự kiến đến 8 giờ rưỡi sáng. Hai xe 4 tấn.
A|8時半ですね。ゲートの前は狭いので、誘導員を一人つけてください。|8 rưỡi nhỉ. Trước cổng hẹp nên hãy bố trí một người điều hướng.
B|承知しました。荷降ろしはクレーンを使ってもいいですか。|Tôi hiểu. Dỡ hàng có được dùng cẩu không ạ?
A|はい。ただし、10時からは別の業者がクレーンを使います。|Được. Nhưng từ 10 giờ nhà thầu khác sẽ dùng cẩu.
B|では、10時までに荷降ろしを終わらせます。|Vậy chúng tôi sẽ dỡ hàng xong trước 10 giờ.
A|資材の置き場所は、北側の空いているスペースです。|Chỗ để vật tư là khoảng trống phía bắc.
B|雨の予報なので、シートで養生しておきます。|Vì dự báo mưa nên chúng tôi sẽ phủ bạt che chắn.
A|助かります。搬入が終わったら、連絡をお願いします。|Tốt quá. Đưa vào xong thì báo tôi nhé.
B|はい。では、明日よろしくお願いします。ご安全に。|Vâng. Vậy mai nhờ anh. An toàn nhé.
`},
];
