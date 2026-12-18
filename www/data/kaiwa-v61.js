/* Hội thoại kaiwa bổ sung v6.1 — tình huống công việc & đời sống hay gặp nhất. Mỗi dòng: vai (A/B) | tiếng Nhật | tiếng Việt */
var V6_DIALOGS = window.V6_DIALOGS || [];
V6_DIALOGS.push(
{ id: 'k61-delay', title: 'Báo cáo chậm tiến độ (報連相)', jp: '進捗遅れの報告', cat: 'Văn phòng & khách hàng', level: 'N4–N3', roles: { A: 'Trưởng ban (課長)', B: 'Bạn' }, note: 'Báo xấu càng sớm càng tốt: kết luận trước → lý do → phương án → xin chỉ thị.', lines: `
B|課長、今お時間よろしいでしょうか。|Trưởng ban (課長), bây giờ anh có chút thời gian không ạ?
A|うん、どうした？|Ừ, có chuyện gì thế?
B|申し訳ありません。A社の図面の件ですが、予定より2日ほど遅れそうです。|Em xin lỗi. Về bản vẽ của công ty A, có lẽ sẽ chậm khoảng 2 ngày so với kế hoạch.
A|そうか。原因は何？|Vậy à. Nguyên nhân là gì?
B|先週、お客様から仕様の変更があって、修正に時間がかかっています。|Tuần trước khách hàng thay đổi thông số kỹ thuật nên việc sửa mất thời gian.
A|なるほど。で、いつまでにできそう？|Ra vậy. Thế khi nào thì xong được?
B|来週の水曜日までには必ず提出できます。|Chắc chắn em nộp được trước thứ Tư tuần sau.
B|お客様には私から連絡してもよろしいでしょうか。|Em liên lạc với khách hàng được không ạ?
A|いや、私から一言伝えておくよ。早めに報告してくれて助かった。|Không, để anh nói một câu với họ. Em báo sớm thế này giúp anh nhiều đấy.
B|ありがとうございます。今後は変更が出たらすぐ相談します。|Cảm ơn anh. Từ nay có thay đổi em sẽ trao đổi ngay ạ.
` },
{ id: 'k61-ask-again', title: 'Hỏi lại khi chưa hiểu chỉ thị', jp: '指示を聞き返す', cat: 'Văn phòng & khách hàng', level: 'N4', roles: { A: 'Tiền bối', B: 'Bạn' }, note: 'Không hiểu thì hỏi lại ngay và nhắc lại (復唱) để xác nhận — người Nhật đánh giá cao việc này.', lines: `
A|グエンさん、この資料、10部コピーして、会議室に置いといて。|Anh Nguyễn, tài liệu này copy 10 bản rồi để sẵn ở phòng họp nhé.
B|すみません、もう一度お願いできますか。何部でしょうか。|Xin lỗi, anh nói lại giúp em được không? Bao nhiêu bản ạ?
A|10部。両面で、ホチキスで留めてね。|10 bản. In hai mặt, bấm ghim nhé.
B|「りょうめん」というのは、紙の表と裏の両方に印刷するという意味ですか。|"Ryōmen" nghĩa là in cả mặt trước và mặt sau tờ giấy phải không ạ?
A|そうそう。|Đúng rồi.
B|確認します。両面で10部コピーして、ホチキスで留めて、会議室に置く、ですね。|Em xác nhận lại: copy hai mặt 10 bản, bấm ghim, để ở phòng họp, đúng không ạ?
A|うん、それでお願い。2時の会議までにね。|Ừ, nhờ em nhé. Trước cuộc họp lúc 2 giờ.
B|かしこまりました。1時半までに準備しておきます。|Em hiểu rồi. Em sẽ chuẩn bị xong trước 1 rưỡi.
` },
{ id: 'k61-meeting', title: 'Phát biểu ý kiến trong cuộc họp', jp: '会議で意見を言う', cat: 'Văn phòng & khách hàng', level: 'N3', roles: { A: 'Chủ trì', B: 'Bạn' }, note: 'Mẫu lịch sự: 〜と思うのですが / 〜はいかがでしょうか / 一つ提案があります.', lines: `
A|では、新しい生産ラインのレイアウトについて、意見はありますか。|Vậy về bố trí dây chuyền sản xuất mới, có ai có ý kiến không?
B|一つ提案してもよろしいでしょうか。|Em xin phép đề xuất một ý được không ạ?
A|どうぞ。|Mời anh.
B|この案だと、作業者の動線が長くなると思うのですが。|Theo phương án này, em nghĩ đường di chuyển của công nhân sẽ dài ra.
B|検査台を組立工程の隣に移してはいかがでしょうか。|Chuyển bàn kiểm tra sang cạnh công đoạn lắp ráp thì thế nào ạ?
A|なるほど。でも、スペースは足りるかな。|Ra vậy. Nhưng không biết diện tích có đủ không.
B|図面で確認したところ、通路を50センチ狭くすれば置けます。|Em đã kiểm tra trên bản vẽ, nếu thu hẹp lối đi 50 cm thì đặt được.
A|安全面は問題ない？|Về mặt an toàn có vấn đề gì không?
B|通路幅は基準の80センチ以上を確保できます。|Lối đi vẫn đảm bảo trên 80 cm theo tiêu chuẩn.
A|いいですね。じゃ、グエンさん、次回までに修正案をまとめてください。|Hay đấy. Vậy anh Nguyễn tổng hợp phương án sửa trước buổi sau nhé.
B|承知しました。|Tôi đã rõ.
` },
{ id: 'k61-overtime', title: 'Nhận / từ chối tăng ca lịch sự', jp: '残業の相談', cat: 'Văn phòng & khách hàng', level: 'N4–N3', roles: { A: 'Cấp trên', B: 'Bạn' }, note: 'Từ chối mềm: あいにく〜 / 申し訳ないのですが〜 + đưa phương án thay thế.', lines: `
A|グエンさん、悪いんだけど、今日1時間ぐらい残業できる？|Anh Nguyễn, ngại quá, hôm nay tăng ca khoảng 1 tiếng được không?
B|申し訳ないのですが、今日は病院の予約があって、6時には出たいんです。|Em xin lỗi, hôm nay em có hẹn ở bệnh viện nên muốn về lúc 6 giờ.
A|そうか、それなら仕方ないね。|Vậy à, thế thì đành chịu.
B|その代わり、明日の朝、30分早く来て対応しましょうか。|Thay vào đó, sáng mai em đến sớm 30 phút để làm được không ạ?
A|本当？助かるよ。じゃあ、検査記録の入力をお願いできる？|Thật à? Thế thì đỡ quá. Vậy nhờ em nhập hồ sơ kiểm tra nhé?
B|はい、明日の9時までに終わらせます。|Vâng, em sẽ làm xong trước 9 giờ sáng mai.
A|ありがとう。お大事にね。|Cảm ơn. Giữ gìn sức khỏe nhé.
B|ありがとうございます。お先に失礼します。|Cảm ơn anh. Em xin phép về trước.
` },
{ id: 'k61-visitor', title: 'Tiếp khách đến công ty', jp: '来客の受付と案内', cat: 'Văn phòng & khách hàng', level: 'N3', roles: { A: 'Khách', B: 'Bạn (lễ tân)' }, note: 'Kính ngữ tiếp khách: いらっしゃいませ / お待ちしておりました / ご案内いたします.', lines: `
A|すみません、山田電機の佐藤と申します。2時に製造部の田中様とお約束しているのですが。|Xin lỗi, tôi là Sato của công ty Yamada Denki. Tôi có hẹn với anh Tanaka bộ phận sản xuất lúc 2 giờ.
B|山田電機の佐藤様ですね。お待ちしておりました。|Ông Sato của Yamada Denki phải không ạ. Chúng tôi đang đợi ông.
B|ただいま田中に連絡いたしますので、少々お待ちください。|Tôi sẽ liên lạc với anh Tanaka ngay, xin ông vui lòng đợi một chút.
A|はい、お願いします。|Vâng, nhờ anh.
B|お待たせいたしました。会議室にご案内いたします。こちらへどうぞ。|Xin lỗi đã để ông chờ. Tôi xin dẫn ông tới phòng họp. Mời ông đi lối này.
B|足元にお気をつけください。|Xin ông cẩn thận dưới chân.
A|ありがとうございます。|Cảm ơn anh.
B|こちらでお掛けになってお待ちください。田中はすぐに参ります。|Mời ông ngồi đây đợi ạ. Anh Tanaka sẽ đến ngay.
B|お飲み物はコーヒーとお茶、どちらがよろしいですか。|Ông dùng cà phê hay trà ạ?
A|では、お茶をお願いします。|Vậy cho tôi trà.
` },
{ id: 'k61-plc-change', title: 'Sửa chương trình PLC tại nhà máy khách', jp: 'PLCプログラムの変更確認', cat: 'Điện & PLC', level: 'N3', roles: { A: 'Phụ trách nhà máy', B: 'Bạn (kỹ sư)' }, note: 'Trước khi ghi chương trình: sao lưu → xác nhận dừng máy → giải thích phạm vi thay đổi.', lines: `
B|本日はコンベアの停止タイマーの変更に参りました。|Hôm nay tôi đến để thay đổi timer dừng băng tải.
A|よろしくお願いします。ラインはいつ止めればいいですか。|Nhờ anh. Khi nào thì cần dừng dây chuyền?
B|書き込みの前に、現在のプログラムのバックアップを取ります。それは運転中でも大丈夫です。|Trước khi ghi, tôi sẽ sao lưu chương trình hiện tại. Việc đó máy đang chạy cũng được.
B|書き込みは10分ほどかかりますので、その間だけ停止をお願いします。|Việc ghi mất khoảng 10 phút, chỉ cần dừng trong khoảng đó thôi.
A|わかりました。昼休みの12時からでどうですか。|Tôi hiểu rồi. Từ 12 giờ, giờ nghỉ trưa, được không?
B|はい、大丈夫です。変更するのはタイマーT20の設定値で、3秒から5秒にします。|Vâng, được ạ. Phần thay đổi là giá trị đặt của timer T20, từ 3 giây lên 5 giây.
B|ほかの回路には手を入れません。|Tôi không động vào mạch khác.
A|書き込んだ後の確認はどうしますか。|Sau khi ghi thì kiểm tra thế nào?
B|手動で一度動かして、停止のタイミングを一緒に確認していただけますか。|Cho chạy thủ công một lần, rồi anh cùng tôi xác nhận thời điểm dừng được không ạ?
A|了解です。では12時に制御盤の前で。|Rõ rồi. Vậy 12 giờ gặp ở trước tủ điều khiển.
` },
{ id: 'k61-alarm', title: 'Máy báo lỗi — hỗ trợ qua điện thoại', jp: '設備アラームの電話対応', cat: 'Điện & PLC', level: 'N3', roles: { A: 'Công nhân vận hành', B: 'Bạn (bảo trì)' }, note: 'Hỏi theo thứ tự: máy nào → mã lỗi → tình trạng hiện tại → đã làm gì.', lines: `
A|もしもし、2号機が急に止まって、赤いランプが点滅しています。|Alo, máy số 2 đột nhiên dừng, đèn đỏ đang nhấp nháy.
B|わかりました。画面にアラーム番号は出ていますか。|Tôi hiểu rồi. Trên màn hình có hiện số alarm không?
A|「E-105 エア圧低下」と出ています。|Hiện "E-105 áp suất khí giảm".
B|エアの元バルブが開いているか確認してもらえますか。機械の後ろの青いバルブです。|Anh kiểm tra giúp van khí chính có đang mở không? Là cái van màu xanh phía sau máy.
A|あ、半分しか開いていません。|À, chỉ mở có một nửa.
B|全開にして、圧力計が0.5メガパスカル以上になっているか見てください。|Anh mở hết cỡ rồi xem đồng hồ áp suất có trên 0,5 MPa không.
A|0.55になりました。|Lên 0,55 rồi.
B|では、リセットボタンを押してから、原点復帰をしてください。|Vậy anh nhấn nút reset rồi cho máy về gốc.
A|動きました！ありがとうございます。|Chạy rồi! Cảm ơn anh.
B|よかったです。念のため、後で現場を見に行きます。誰がバルブを触ったかも確認しておきましょう。|Tốt quá. Để chắc chắn, lát nữa tôi sẽ xuống xem. Ta cũng nên kiểm tra xem ai đã động vào van.
` },
{ id: 'k61-ky', title: 'Họp KY buổi sáng ở công trường', jp: 'KYミーティング', cat: 'Công trường & xây dựng', level: 'N4–N3', roles: { A: 'Đốc công', B: 'Bạn' }, note: 'KY = 危険予知: nêu nguy hiểm “〜して〜になる” → biện pháp “〜する” → hô khẩu hiệu “ヨシ！”.', lines: `
A|おはようございます。今日の作業は3階の足場の組み立てです。|Chào buổi sáng. Công việc hôm nay là lắp giàn giáo tầng 3.
A|どんな危険があると思いますか。グエンさん。|Anh nghĩ có những nguy hiểm gì? Anh Nguyễn.
B|はい。足場の端で作業するとき、足を滑らせて墜落する危険があります。|Vâng. Khi làm việc ở mép giàn giáo, có nguy cơ trượt chân và rơi xuống.
A|そうですね。対策は？|Đúng vậy. Biện pháp là gì?
B|安全帯を必ず親綱に掛けてから作業します。|Luôn móc dây an toàn vào dây chính rồi mới làm việc.
A|ほかには？|Còn gì nữa?
B|上から材料が落ちる危険もあるので、下に人を入れないように立入禁止にします。|Còn nguy cơ vật liệu rơi từ trên, nên khoanh vùng cấm vào để không ai ở bên dưới.
A|いいですね。では、今日の目標は「安全帯を確実に使用しよう」。|Tốt. Vậy mục tiêu hôm nay: "Sử dụng dây an toàn đúng cách".
A|指差し呼称、いきます。安全帯使用、ヨシ！|Chỉ tay hô to nào. Sử dụng dây an toàn, Tốt!
B|安全帯使用、ヨシ！|Sử dụng dây an toàn, Tốt!
A|今日も一日、ご安全に！|Hôm nay cũng làm việc an toàn nhé!
B|ご安全に！|An toàn nhé!
` },
{ id: 'k61-hiyari', title: 'Báo cáo suýt tai nạn (ヒヤリハット)', jp: 'ヒヤリハット報告', cat: 'Công trường & xây dựng', level: 'N3', roles: { A: 'Chỉ huy', B: 'Bạn' }, note: 'Báo cáo ngắn gọn: khi nào, ở đâu, chuyện gì, vì sao, đề xuất.', lines: `
B|所長、ヒヤリハットの報告があります。|Chỉ huy trưởng, em có báo cáo về một sự cố suýt tai nạn.
A|うん、聞かせて。|Ừ, kể anh nghe.
B|今朝10時ごろ、資材置き場でフォークリフトが後ろから近づいてきて、ぶつかりそうになりました。|Khoảng 10 giờ sáng nay, ở bãi vật tư, xe nâng tiến tới từ phía sau và suýt đâm vào em.
A|けがはなかった？|Có bị thương không?
B|はい、大丈夫です。バックのブザーが鳴っていましたが、重機の音で聞こえませんでした。|Vâng, em không sao. Còi lùi xe có kêu nhưng tiếng máy công trình to nên em không nghe thấy.
A|それは危なかったね。|Nguy hiểm thật.
B|歩行者の通路とフォークリフトの通路を、色の違うテープで分けたらどうでしょうか。|Em đề xuất phân chia lối đi bộ và lối xe nâng bằng băng dán khác màu thì sao ạ?
A|いい提案だ。明日の朝礼で全員に共有しよう。報告書も書いておいてくれる？|Đề xuất hay. Buổi chào sáng mai sẽ chia sẻ với mọi người. Em viết báo cáo luôn nhé?
B|はい、今日中に提出します。|Vâng, em sẽ nộp trong hôm nay.
` },
{ id: 'k61-defect', title: 'Phát hiện hàng lỗi trên dây chuyền', jp: '不良品の発見と報告', cat: 'Cơ khí & nhà máy', level: 'N4–N3', roles: { A: 'Tổ trưởng', B: 'Bạn' }, note: 'Nguyên tắc 止める・呼ぶ・待つ: dừng máy, gọi người phụ trách, chờ chỉ thị.', lines: `
B|班長、すみません。ちょっと見ていただけますか。|Tổ trưởng (班長), xin lỗi. Anh xem giúp em một chút được không?
A|どうした？|Sao thế?
B|この部品、穴の位置がずれているようです。ラインは止めました。|Linh kiện này hình như vị trí lỗ bị lệch. Em đã dừng dây chuyền rồi.
A|本当だ。何個ぐらいある？|Đúng thật. Có khoảng bao nhiêu cái?
B|さっきから確認したところ、5個ありました。全部この箱に分けてあります。|Em kiểm tra từ lúc nãy thì có 5 cái. Em đã tách hết vào thùng này.
A|ありがとう。いつから出ているかわかる？|Cảm ơn. Có biết bắt đầu bị từ khi nào không?
B|10時の段取り替えの後からだと思います。|Em nghĩ là từ sau lần thay đổi khuôn lúc 10 giờ.
A|じゃあ、10時以降の製品を全部チェックしよう。品質管理にも連絡しておいて。|Vậy kiểm tra toàn bộ sản phẩm từ sau 10 giờ. Báo cả bên quản lý chất lượng nữa.
B|わかりました。すぐ連絡します。|Em hiểu rồi. Em liên lạc ngay.
` },
{ id: 'k61-standup', title: 'Họp nhanh buổi sáng của đội IT', jp: '朝会（デイリースクラム）', cat: 'IT & tự động hóa', level: 'N3', roles: { A: 'Leader', B: 'Bạn' }, note: 'Mẫu 3 ý: 昨日やったこと / 今日やること / 困っていること.', lines: `
A|では朝会を始めます。グエンさんからお願いします。|Bắt đầu họp sáng nhé. Mời anh Nguyễn trước.
B|はい。昨日はログイン画面の実装を終わらせて、レビューに出しました。|Vâng. Hôm qua tôi hoàn thành phần màn hình đăng nhập và gửi review rồi.
B|今日はパスワード再設定の機能に取りかかります。|Hôm nay tôi bắt đầu làm chức năng đặt lại mật khẩu.
B|困っていることは、メール送信のテスト環境がまだないことです。|Vấn đề đang vướng là chưa có môi trường test gửi email.
A|それなら、鈴木さんが先週設定したはずだよ。|Cái đó thì hình như anh Suzuki đã cài tuần trước rồi.
B|そうなんですか。鈴木さん、後で接続情報を教えていただけますか。|Vậy ạ. Anh Suzuki, lát nữa chỉ cho tôi thông tin kết nối được không ạ?
A|鈴木さん、お願いできる？|Anh Suzuki, nhờ anh nhé?
A|ほかに共有はありますか。……では、今日もよろしくお願いします。|Còn ai cần chia sẻ gì không? …Vậy hôm nay cũng nhờ mọi người nhé.
` },
{ id: 'k61-incident', title: 'Sự cố hệ thống — báo khách hàng', jp: 'システム障害の連絡', cat: 'IT & tự động hóa', level: 'N3–N2', roles: { A: 'Khách hàng', B: 'Bạn' }, note: 'Báo sự cố: xin lỗi → hiện trạng → ảnh hưởng → thời gian dự kiến → hẹn báo lại.', lines: `
B|お世話になっております。ABCシステムのグエンです。|Cảm ơn quý công ty luôn hợp tác. Tôi là Nguyễn của ABC System.
B|現在、受注システムに障害が発生しておりまして、ご連絡いたしました。|Hiện hệ thống nhận đơn hàng đang gặp sự cố nên tôi liên lạc.
A|えっ、いつからですか。|Hả, từ lúc nào vậy?
B|本日9時15分ごろからです。画面は表示されますが、注文の登録ができない状態です。|Từ khoảng 9 giờ 15 hôm nay. Màn hình vẫn hiển thị nhưng không đăng ký đơn hàng được.
A|困りましたね。復旧の見込みは？|Phiền quá. Dự kiến bao giờ khôi phục?
B|原因はデータベースの容量不足と見ておりまして、11時までの復旧を目指しております。|Chúng tôi xác định nguyên nhân là dung lượng cơ sở dữ liệu bị thiếu, đang cố gắng khôi phục trước 11 giờ.
B|大変ご迷惑をおかけして、申し訳ございません。|Thành thật xin lỗi vì đã gây phiền hà lớn.
A|わかりました。その間はFAXで受け付けます。|Tôi hiểu rồi. Trong thời gian đó chúng tôi sẽ nhận đơn qua FAX.
B|ありがとうございます。進捗は30分ごとにメールでご報告いたします。|Cảm ơn quý công ty. Cứ 30 phút chúng tôi sẽ báo cáo tiến độ qua email.
` },
{ id: 'k61-lunch', title: 'Nói chuyện giờ nghỉ trưa', jp: '昼休みの雑談', cat: 'Đời sống', level: 'N4', roles: { A: 'Đồng nghiệp Nhật', B: 'Bạn' }, note: 'Văn nói thân mật: 〜んだ / 〜じゃない？ / 〜よね. Hỏi lại để câu chuyện tiếp tục.', lines: `
A|グエンさん、週末は何してたの？|Anh Nguyễn, cuối tuần làm gì thế?
B|友達と鎌倉に行ってきました。大仏を初めて見ました。|Tôi đi Kamakura với bạn. Lần đầu được thấy tượng Đại Phật.
A|いいね！混んでたでしょう。|Hay đấy! Chắc đông lắm nhỉ.
B|はい、すごく混んでいました。でも、しらす丼がおいしかったです。|Vâng, đông lắm. Nhưng cơm cá shirasu ngon lắm.
A|しらす丼か、いいなあ。ベトナムにも似た料理ある？|Shirasu-don à, thích nhỉ. Việt Nam có món nào giống không?
B|うーん、似ているのはないですけど、魚の料理は多いですよ。今度ベトナム料理の店に行きませんか。|Ừm, giống thì không có, nhưng món cá thì nhiều lắm. Lần tới đi quán Việt Nam không?
A|行きたい！フォーが食べたいな。|Muốn đi! Thèm phở quá.
B|じゃあ、来週の金曜日はどうですか。|Vậy thứ Sáu tuần sau thì sao?
A|いいよ。楽しみにしてる。|Được đấy. Mong quá.
` },
{ id: 'k61-supermarket', title: 'Đi siêu thị', jp: 'スーパーで買い物', cat: 'Đời sống', level: 'N5–N4', roles: { A: 'Nhân viên', B: 'Bạn' }, note: 'Câu hay nghe ở quầy: 袋はご利用ですか / ポイントカードはお持ちですか / 温めますか.', lines: `
B|すみません、豆腐はどこにありますか。|Xin lỗi, đậu phụ ở đâu ạ?
A|豆腐は、あちらの冷蔵コーナーの奥にございます。|Đậu phụ ở phía trong góc đồ lạnh đằng kia ạ.
B|ありがとうございます。|Cảm ơn.
A|いらっしゃいませ。ポイントカードはお持ちですか。|Xin chào quý khách. Quý khách có thẻ tích điểm không ạ?
B|いいえ、持っていません。|Không, tôi không có.
A|袋はご利用ですか。1枚3円です。|Quý khách có dùng túi không ạ? 1 chiếc 3 yên.
B|いいえ、大丈夫です。マイバッグがあります。|Không cần ạ. Tôi có túi riêng.
A|お会計、1,280円です。|Tổng cộng 1.280 yên ạ.
B|カードで払えますか。|Trả bằng thẻ được không?
A|はい、こちらにタッチしてください。……ありがとうございました。|Vâng, quý khách chạm thẻ vào đây. …Xin cảm ơn quý khách.
` },
{ id: 'k61-train', title: 'Đi tàu — hỏi đường, đi nhầm ga', jp: '駅で道を聞く', cat: 'Đời sống', level: 'N5–N4', roles: { A: 'Nhân viên ga', B: 'Bạn' }, note: '〜行き = tàu đi ~, 乗り換え = đổi tàu, 各駅停車 = tàu dừng mọi ga, 快速 = tàu nhanh.', lines: `
B|すみません、新宿に行きたいんですが、何番線ですか。|Xin lỗi, tôi muốn đến Shinjuku, đi đường ray số mấy ạ?
A|新宿でしたら、3番線の東京行きに乗って、品川で山手線に乗り換えてください。|Nếu đi Shinjuku thì lên tàu đi Tokyo ở đường số 3, rồi đổi sang tuyến Yamanote ở Shinagawa.
B|快速に乗ってもいいですか。|Đi tàu nhanh có được không?
A|はい、快速も品川に止まります。|Vâng, tàu nhanh cũng dừng ở Shinagawa.
B|あのう、実は駅を乗り過ごしてしまったんですが……。|À, thật ra tôi đã đi quá ga rồi...
A|大丈夫ですよ。精算機で差額を払ってください。|Không sao đâu. Anh trả tiền chênh lệch ở máy điều chỉnh vé nhé.
B|精算機はどこですか。|Máy điều chỉnh vé ở đâu ạ?
A|改札の手前、右側にあります。|Ở phía trước cửa soát vé, bên phải.
B|わかりました。ありがとうございました。|Tôi hiểu rồi. Cảm ơn anh nhiều.
` },
{ id: 'k61-izakaya', title: 'Gọi món ở quán ăn', jp: '居酒屋で注文', cat: 'Đời sống', level: 'N5–N4', roles: { A: 'Nhân viên quán', B: 'Bạn' }, note: '〜をください / 〜をお願いします / おすすめは何ですか / お会計お願いします.', lines: `
A|いらっしゃいませ！何名様ですか。|Xin chào! Quý khách đi mấy người ạ?
B|3人です。|3 người.
A|こちらのお席へどうぞ。お飲み物はお決まりですか。|Mời ngồi bàn này. Quý khách chọn đồ uống chưa ạ?
B|とりあえず、生ビール2つとウーロン茶1つお願いします。|Trước mắt cho 2 bia tươi và 1 trà Ô long.
B|おすすめの料理は何ですか。|Món nào quán gợi ý ạ?
A|今日は焼き鳥の盛り合わせと、刺身がおすすめです。|Hôm nay có xiên gà nướng thập cẩm và sashimi là ngon nhất ạ.
B|じゃあ、それを両方ください。あと、枝豆も。|Vậy cho cả hai món đó. Thêm đậu nành luộc nữa.
B|すみません、この料理に豚肉は入っていますか。|Xin lỗi, món này có thịt lợn không ạ?
A|いいえ、鶏肉だけです。|Không, chỉ có thịt gà thôi ạ.
B|すみません、お会計お願いします。別々にできますか。|Xin lỗi, cho tính tiền. Tính riêng từng người được không?
A|はい、できます。|Vâng, được ạ.
` },
{ id: 'k61-neighbor', title: 'Chào hàng xóm & phân loại rác', jp: '近所のあいさつとゴミ出し', cat: 'Đời sống', level: 'N4', roles: { A: 'Hàng xóm', B: 'Bạn' }, note: 'Khi chuyển nhà nên mang quà nhỏ đi chào. Rác: 燃えるゴミ / 燃えないゴミ / 資源ゴミ / 粗大ゴミ.', lines: `
B|はじめまして。隣の203号室に引っ越してきたグエンです。|Xin chào. Tôi là Nguyễn, mới chuyển đến phòng 203 bên cạnh.
B|これ、つまらないものですが、どうぞ。|Đây là chút quà nhỏ, mời bác nhận.
A|まあ、ご丁寧にありがとうございます。何か困ったことがあったら言ってくださいね。|Ồ, chu đáo quá, cảm ơn cháu. Có gì khó khăn cứ nói nhé.
B|ありがとうございます。あのう、ゴミの出し方を教えていただけますか。|Cảm ơn bác. À, bác chỉ cho cháu cách đổ rác được không ạ?
A|燃えるゴミは月曜日と木曜日、朝8時までに出してください。|Rác cháy được thì thứ Hai và thứ Năm, đổ trước 8 giờ sáng.
A|ペットボトルと缶は水曜日です。キャップとラベルは外してね。|Chai nhựa và lon thì thứ Tư. Nhớ tháo nắp và nhãn nhé.
B|大きい家具を捨てたいときはどうすればいいですか。|Khi muốn bỏ đồ nội thất lớn thì làm thế nào ạ?
A|粗大ゴミは市役所に電話して、予約が必要なんですよ。|Rác cỡ lớn thì phải gọi điện cho tòa thị chính để đặt lịch đấy.
B|わかりました。いろいろありがとうございます。これからよろしくお願いします。|Cháu hiểu rồi. Cảm ơn bác nhiều. Từ nay mong bác giúp đỡ.
` },
{ id: 'k61-bank', title: 'Ngân hàng — gửi tiền về nước', jp: '銀行で海外送金', cat: 'Đời sống', level: 'N4–N3', roles: { A: 'Nhân viên ngân hàng', B: 'Bạn' }, note: 'Mang theo 在留カード và 通帳. 手数料 = phí, 為替レート = tỷ giá, 受取人 = người nhận.', lines: `
A|いらっしゃいませ。本日はどのようなご用件でしょうか。|Xin chào quý khách. Hôm nay quý khách cần gì ạ?
B|ベトナムの家族に送金したいんですが。|Tôi muốn chuyển tiền cho gia đình ở Việt Nam.
A|かしこまりました。在留カードと通帳をお持ちですか。|Vâng ạ. Quý khách có mang thẻ cư trú và sổ ngân hàng không?
B|はい、これです。|Vâng, đây ạ.
A|こちらの用紙に、受取人のお名前と口座番号、銀行名をご記入ください。|Quý khách vui lòng điền tên người nhận, số tài khoản và tên ngân hàng vào giấy này.
B|手数料はいくらですか。|Phí là bao nhiêu ạ?
A|1回につき4,000円です。それから、為替レートは本日のレートになります。|Mỗi lần là 4.000 yên. Và tỷ giá sẽ tính theo tỷ giá hôm nay.
B|何日ぐらいで届きますか。|Khoảng mấy ngày thì đến ạ?
A|通常、2〜3営業日です。|Thông thường là 2 đến 3 ngày làm việc.
B|わかりました。では、10万円お願いします。|Tôi hiểu rồi. Vậy cho tôi chuyển 100.000 yên.
` },
{ id: 'k61-salon', title: 'Đi cắt tóc', jp: '美容院で', cat: 'Đời sống', level: 'N4', roles: { A: 'Thợ cắt tóc', B: 'Bạn' }, note: '短くする = cắt ngắn, そろえる = tỉa cho đều, 刈り上げ = cạo/cắt sát hai bên.', lines: `
A|今日はどうなさいますか。|Hôm nay anh muốn cắt thế nào ạ?
B|全体的に短くしてください。横は刈り上げでお願いします。|Cắt ngắn toàn bộ giúp tôi. Hai bên cắt sát.
A|上の長さはどのくらいにしますか。|Phần trên để dài khoảng bao nhiêu ạ?
B|3センチぐらい残してください。前髪は眉毛にかからないくらいで。|Để lại khoảng 3 cm. Tóc mái không chạm lông mày là được.
A|かしこまりました。シャンプーもされますか。|Vâng ạ. Anh có gội đầu luôn không?
B|はい、お願いします。|Vâng, nhờ chị.
A|お湯加減はいかがですか。|Nước ấm thế này được chưa ạ?
B|ちょうどいいです。|Vừa rồi ạ.
A|はい、終わりました。後ろはこんな感じです。いかがですか。|Xong rồi ạ. Phía sau thế này. Anh thấy sao ạ?
B|いいですね。ありがとうございます。|Đẹp lắm. Cảm ơn chị.
` },
{ id: 'k61-phone-contract', title: 'Làm hợp đồng điện thoại', jp: '携帯電話の契約', cat: 'Đời sống', level: 'N4–N3', roles: { A: 'Nhân viên cửa hàng', B: 'Bạn' }, note: '料金プラン = gói cước, ギガ = GB dữ liệu, 解約 = hủy hợp đồng, 違約金 = phí phạt.', lines: `
B|すみません、スマホの契約をしたいんですが。|Xin lỗi, tôi muốn làm hợp đồng điện thoại thông minh.
A|ありがとうございます。本人確認書類と、お支払いのカードをお持ちですか。|Cảm ơn quý khách. Quý khách có giấy tờ tùy thân và thẻ thanh toán không ạ?
B|在留カードとキャッシュカードがあります。|Tôi có thẻ cư trú và thẻ ngân hàng.
A|データはどのくらいお使いになりますか。|Quý khách dùng dữ liệu khoảng bao nhiêu ạ?
B|動画をよく見るので、たくさん使います。一番安い無制限のプランはどれですか。|Tôi hay xem video nên dùng nhiều. Gói không giới hạn rẻ nhất là gói nào ạ?
A|こちらのプランですと、月3,000円で使い放題です。|Gói này thì 3.000 yên một tháng, dùng thoải mái.
B|海外への電話はかけられますか。|Có gọi ra nước ngoài được không ạ?
A|はい、ただし別料金になります。|Được ạ, nhưng tính phí riêng.
B|途中で解約したら、違約金はかかりますか。|Nếu hủy giữa chừng thì có mất phí phạt không?
A|このプランは違約金はかかりません。|Gói này không mất phí phạt ạ.
B|じゃあ、これでお願いします。|Vậy cho tôi gói này.
` }
);
