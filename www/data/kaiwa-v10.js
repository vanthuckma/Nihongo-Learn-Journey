/* Hội thoại v10: viết lại 8 bài gốc quá ngắn (2–3 câu) thành bài đầy đủ, giữ ID và tình huống (khớp ảnh minh họa),
 * và thêm 4 bài trình độ N2–N1 (kính ngữ công việc). Nội dung biên soạn mới; nên nhờ người bản ngữ duyệt lại. */
(function () {
  const L = t => t.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
  const P = (i, title, lines, meta) => { if (typeof dialogs === 'undefined' || !dialogs[i]) return; dialogs[i][0] = title; dialogs[i][2] = L(lines); dialogs[i][3] = meta; };

  P(1, 'Trao đổi tại nhà máy: đồ gá bị vướng', `
A|お疲れさまです。ちょっと見ていただけますか。治具とカバーが干渉しているようです。|Chào anh. Anh xem giúp được không? Hình như đồ gá đang vướng vào nắp che.
B|どのあたりですか。|Ở khoảng chỗ nào?
A|右側のこの部分です。カバーを閉めると、ここが当たってしまいます。|Phần bên phải này. Khi đóng nắp thì chỗ này bị chạm.
B|確かに当たっていますね。いつからですか。|Đúng là bị chạm thật. Từ khi nào vậy?
A|昨日、新しい治具に交換してからです。|Từ hôm qua, sau khi thay đồ gá mới.
B|図面の寸法と比べてみましたか。|Anh đã so với kích thước trên bản vẽ chưa?
A|はい。治具の高さが図面より三ミリ高くなっています。|Rồi. Chiều cao đồ gá cao hơn bản vẽ 3 mm.
B|それなら、取付位置を見直す必要がありますね。|Vậy thì cần xem lại vị trí lắp đặt.
A|設計の方にも連絡したほうがいいでしょうか。|Có nên liên lạc cả bên thiết kế không ạ?
B|はい、写真を撮って報告してください。それまで、この機械は使わないでください。|Có, hãy chụp ảnh rồi báo cáo. Đến lúc đó đừng dùng máy này.
A|分かりました。「使用禁止」の札を掛けておきます。|Tôi hiểu. Tôi sẽ treo biển "Cấm sử dụng".
B|お願いします。作業前の安全確認も忘れないでくださいね。|Nhờ anh. Đừng quên kiểm tra an toàn trước khi làm việc nhé.
`, {
    jp: '治具とカバーの干渉', level: 'N4–N3', roles: { A: 'Công nhân', B: 'Trưởng ca' },
    ctx: 'Sau khi thay đồ gá mới, nắp che máy bị vướng. Mục tiêu: mô tả vị trí, thời điểm, so với bản vẽ và thống nhất cách xử lý an toàn.',
    keys: [['治具', 'じぐ', 'Đồ gá'], ['干渉', 'かんしょう', 'Vướng, chạm nhau'], ['取付位置', 'とりつけいち', 'Vị trí lắp'], ['使用禁止', 'しようきんし', 'Cấm sử dụng']],
    pats: [['〜ようです', 'Hình như…'], ['〜たほうがいいでしょうか', 'Có nên… không ạ?'], ['〜ておきます', 'Làm sẵn…']],
    check: [['なぜ治具とカバーが当たりますか。', '治具の高さが図面より三ミリ高いからです。']],
    vary: [['Lần này vít cố định bị lỏng. Hãy báo cho trưởng ca.', '治具の固定ねじが緩んでいるようです。確認していただけますか。', 'Hình như vít cố định đồ gá bị lỏng. Anh kiểm tra giúp được không?']],
  });

  P(4, 'Hẹn lịch họp với khách hàng qua điện thoại', `
A|お世話になっております。ABC工業の佐藤です。|Xin chào, tôi là Satō của công ty ABC.
B|お世話になっております。どのようなご用件でしょうか。|Xin chào anh. Anh cần việc gì ạ?
A|新しい設備の仕様について、一度お打ち合わせをお願いしたいのですが。|Tôi muốn xin một buổi họp về đặc tả thiết bị mới.
B|かしこまりました。いつ頃がよろしいでしょうか。|Vâng. Khoảng khi nào thì tiện cho anh ạ?
A|明日の午後はご都合いかがでしょうか。|Chiều mai anh có tiện không ạ?
B|明日は午前中が会議で、午後三時以降でしたら大丈夫です。|Sáng mai tôi họp, từ 3 giờ chiều trở đi thì được.
A|では、三時からお願いできますか。一時間ほどを予定しております。|Vậy xin hẹn từ 3 giờ được không ạ? Dự kiến khoảng một tiếng.
B|承知しました。場所は弊社の会議室でよろしいですか。|Vâng. Địa điểm ở phòng họp công ty chúng tôi được không ạ?
A|はい、こちらから伺います。出席者は私と技術担当の二名です。|Vâng, chúng tôi sẽ đến. Người tham dự là tôi và một kỹ sư, tổng hai người.
B|かしこまりました。資料は事前にいただけますか。|Vâng. Anh có thể gửi tài liệu trước được không ạ?
A|はい、本日中にメールでお送りいたします。|Vâng, trong hôm nay tôi sẽ gửi qua email.
B|ありがとうございます。では、明日三時にお待ちしております。|Cảm ơn anh. Vậy 3 giờ chiều mai chúng tôi đợi anh.
A|よろしくお願いいたします。失礼いたします。|Rất mong được giúp đỡ. Tôi xin phép cúp máy.
`, {
    jp: '打ち合わせの日程調整', level: 'N3', roles: { A: 'Nhân viên kinh doanh', B: 'Khách hàng' },
    ctx: 'Gọi điện cho khách hàng để hẹn họp. Mục tiêu: nêu mục đích, hỏi lịch, chốt giờ, địa điểm, người tham dự và tài liệu.',
    keys: [['用件', 'ようけん', 'Việc cần bàn'], ['都合', 'つごう', 'Sự thuận tiện'], ['弊社', 'へいしゃ', 'Công ty chúng tôi'], ['事前', 'じぜん', 'Trước']],
    pats: [['〜をお願いしたいのですが', 'Tôi muốn xin…'], ['〜はご都合いかがでしょうか', '… có tiện không ạ?'], ['〜でしたら大丈夫です', 'Nếu là … thì được.']],
    check: [['打ち合わせは何時からですか。', '明日の午後三時からです。']],
    vary: [['Khách bận cả ngày mai. Hãy đề nghị ngày khác.', 'では、明後日の午前中はいかがでしょうか。', 'Vậy sáng ngày kia thì sao ạ?']],
  });

  P(5, 'Kiểm tra bản vẽ và kết quả đo', `
A|この部品の寸法は図面と一致していますか。|Kích thước linh kiện này có khớp bản vẽ không?
B|はい。外径は五十ミリで、測定結果は公差内です。|Có. Đường kính ngoài 50 mm, kết quả đo nằm trong dung sai.
A|穴の位置はどうですか。|Vị trí lỗ thì sao?
B|穴の位置は少しずれています。図面では中心から二十ミリですが、実測は二十・〇八ミリです。|Vị trí lỗ hơi lệch. Bản vẽ là 20 mm từ tâm, thực đo là 20,08 mm.
A|公差はいくつですか。|Dung sai là bao nhiêu?
B|プラスマイナス〇・〇五ミリです。〇・〇三ミリ超えています。|Cộng trừ 0,05 mm. Vượt 0,03 mm.
A|何個測りましたか。|Đã đo bao nhiêu cái?
B|十個のうち三個が公差外でした。|Trong 10 cái có 3 cái ngoài dung sai.
A|測定器の校正は確認しましたか。|Đã kiểm tra hiệu chuẩn dụng cụ đo chưa?
B|はい。今朝、ゲージで確認済みです。|Rồi. Sáng nay đã kiểm tra bằng căn mẫu.
A|では、公差外の三個は別の箱に分けて、不良として記録してください。|Vậy hãy tách 3 cái ngoài dung sai vào hộp riêng và ghi nhận là hàng lỗi.
B|分かりました。加工条件も確認しましょうか。|Tôi hiểu. Có cần kiểm tra cả điều kiện gia công không ạ?
A|お願いします。原因が分かったら報告してください。|Nhờ anh. Biết nguyên nhân thì báo cáo nhé.
`, {
    jp: '図面と測定結果の確認', level: 'N3', roles: { A: 'Trưởng QC', B: 'Nhân viên đo' },
    ctx: 'So sánh kết quả đo với bản vẽ. Mục tiêu: báo số liệu chính xác, nêu dung sai, số lượng lỗi và cách cách ly hàng lỗi.',
    keys: [['寸法', 'すんぽう', 'Kích thước'], ['公差', 'こうさ', 'Dung sai'], ['実測', 'じっそく', 'Đo thực tế'], ['校正', 'こうせい', 'Hiệu chuẩn']],
    pats: [['〜のうち〜', 'Trong số … có …'], ['〜済みです', 'Đã … xong'], ['〜たら報告してください', 'Khi … thì báo cáo']],
    check: [['公差外の部品はいくつありましたか。', '十個のうち三個です。']],
    vary: [['Tất cả đều trong dung sai. Hãy báo cáo ngắn gọn.', '十個すべて公差内でした。記録表に記入しておきます。', 'Cả 10 cái đều trong dung sai. Tôi sẽ ghi vào bảng.']],
  });

  P(6, 'Điều tra tín hiệu đầu vào PLC', `
A|三番ラインのセンサーが反応しないそうですね。入力信号は正常ですか。|Nghe nói cảm biến dây chuyền 3 không phản hồi. Tín hiệu đầu vào có bình thường không?
B|PLCのモニターでは、X10がオンになりません。|Trên màn hình giám sát PLC, X10 không lên ON.
A|センサー本体のランプはどうですか。|Đèn trên thân cảm biến thì sao?
B|ワークを置くと、ランプは点灯します。|Đặt phôi vào thì đèn có sáng.
A|では、センサーは動いていますね。配線を確認しましたか。|Vậy cảm biến vẫn hoạt động. Đã kiểm tra dây chưa?
B|現在、端子台までの配線を確認しています。|Hiện tôi đang kiểm tra dây đến cầu đấu.
A|テスターで電圧も測ってください。作業前に必ず電源を切って、ロックアウトしてください。|Hãy đo cả điện áp bằng đồng hồ. Trước khi làm nhất định phải ngắt nguồn và khóa (LOTO).
B|はい。……端子台のネジが緩んでいました。|Vâng. ... Vít ở cầu đấu bị lỏng.
A|それが原因かもしれませんね。締め直したら、もう一度確認しましょう。|Có thể đó là nguyên nhân. Siết lại rồi kiểm tra lần nữa.
B|締め直しました。電源を入れて確認します。……X10がオンになりました。|Đã siết lại. Tôi bật nguồn kiểm tra. ... X10 đã lên ON.
A|よかったです。ほかの端子も念のため点検してください。|Tốt rồi. Để chắc chắn, hãy kiểm tra cả các cực khác.
B|分かりました。点検結果は日報に書いておきます。|Tôi hiểu. Tôi sẽ ghi kết quả kiểm tra vào báo cáo ngày.
`, {
    jp: '入力信号の調査', level: 'N3', roles: { A: 'Kỹ sư điện', B: 'Kỹ thuật viên' },
    ctx: 'Cảm biến không vào PLC. Mục tiêu: khoanh vùng từ cảm biến, dây đến PLC, nói rõ thao tác an toàn trước khi chạm vào dây.',
    keys: [['入力信号', 'にゅうりょくしんごう', 'Tín hiệu đầu vào'], ['端子台', 'たんしだい', 'Cầu đấu dây'], ['緩む', 'ゆるむ', 'Bị lỏng'], ['念のため', 'ねんのため', 'Để chắc chắn']],
    pats: [['〜そうですね', 'Nghe nói…'], ['〜かもしれません', 'Có thể là…'], ['〜たら、もう一度〜', 'Sau khi … thì … lần nữa']],
    check: [['原因は何でしたか。', '端子台のネジが緩んでいました。']],
    vary: [['Dây không lỏng, nhưng cảm biến không sáng đèn. Hãy báo lại.', 'センサーのランプが点灯しません。センサー本体の故障の可能性があります。', 'Đèn cảm biến không sáng. Có khả năng hỏng thân cảm biến.']],
  });

  P(7, 'Mua vé tàu ở quầy', `
A|すみません、名古屋までの切符を一枚お願いします。|Xin lỗi, cho tôi một vé đi Nagoya.
B|片道ですか、往復ですか。|Một chiều hay khứ hồi ạ?
A|片道でお願いします。新幹線で行きたいです。|Một chiều ạ. Tôi muốn đi Shinkansen.
B|何時ごろの列車がよろしいですか。|Anh muốn đi chuyến khoảng mấy giờ?
A|十時ごろに出る列車はありますか。|Có chuyến nào chạy khoảng 10 giờ không?
B|十時三分発の「のぞみ」があります。指定席と自由席、どちらになさいますか。|Có chuyến Nozomi 10:03. Anh chọn ghế chỉ định hay ghế tự do?
A|指定席でお願いします。窓側は空いていますか。|Ghế chỉ định ạ. Còn ghế cạnh cửa sổ không?
B|はい、空いております。十一号車の六番A席です。|Vâng, còn ạ. Toa 11, ghế 6A.
A|いくらですか。|Bao nhiêu tiền ạ?
B|一万一千三百円です。|11.300 yên ạ.
A|カードで払えますか。|Tôi trả bằng thẻ được không?
B|はい、こちらにカードを入れてください。……こちらが切符と領収書です。|Được ạ, xin cho thẻ vào đây. ... Đây là vé và hóa đơn.
A|何番線から出ますか。|Tàu chạy từ đường ray số mấy?
B|十四番線です。発車の十分前には、ホームにお越しください。|Đường ray số 14. Anh hãy lên sân ga trước giờ chạy 10 phút.
A|分かりました。ありがとうございます。|Tôi hiểu rồi. Cảm ơn.
`, {
    jp: '新幹線の切符を買う', level: 'N4', roles: { A: 'Hành khách', B: 'Nhân viên ga' },
    ctx: 'Mua vé Shinkansen ở quầy. Mục tiêu: nói điểm đến, loại vé, giờ, loại ghế, cách thanh toán và hỏi đường ray.',
    keys: [['片道', 'かたみち', 'Một chiều'], ['往復', 'おうふく', 'Khứ hồi'], ['指定席', 'していせき', 'Ghế chỉ định'], ['〜番線', 'ばんせん', 'Đường ray số…']],
    pats: [['〜でお願いします', 'Cho tôi …'], ['〜は空いていますか', 'Còn … trống không?'], ['〜で払えますか', 'Trả bằng … được không?']],
    check: [['列車は何番線から出ますか。', '十四番線からです。']],
    vary: [['Bạn muốn vé khứ hồi, về vào ngày mai.', '往復でお願いします。帰りは明日の夕方です。', 'Cho tôi vé khứ hồi. Chiều mai tôi về.']],
  });

  P(9, 'Báo cáo kiểm thử sau khi sửa phần mềm', `
A|修正後の動作確認は完了しましたか。|Đã kiểm tra hoạt động sau khi sửa xong chưa?
B|単体試験は完了しました。三十件すべて合格です。|Kiểm thử đơn vị xong rồi. Cả 30 mục đều đạt.
A|ありがとうございます。修正内容をもう一度説明してもらえますか。|Cảm ơn. Anh giải thích lại nội dung sửa được không?
B|データ保存時に、ファイルが開いていると例外が出ていました。保存前に確認する処理を追加しました。|Khi lưu dữ liệu, nếu file đang mở thì phát sinh ngoại lệ. Tôi đã thêm xử lý kiểm tra trước khi lưu.
A|ほかの機能への影響はありませんか。|Có ảnh hưởng đến chức năng khác không?
B|保存処理は三つの画面で使われているので、影響範囲を洗い出しました。|Xử lý lưu dùng ở 3 màn hình nên tôi đã liệt kê phạm vi ảnh hưởng.
A|では、結合試験もお願いします。その三つの画面を中心に確認してください。|Vậy nhờ anh kiểm thử tích hợp. Hãy kiểm tra tập trung vào 3 màn hình đó.
B|承知しました。回帰試験も合わせて実施します。|Vâng. Tôi sẽ làm cả kiểm thử hồi quy.
A|いつまでに終わりそうですか。|Khoảng khi nào xong?
B|明日の昼までには終わる見込みです。|Dự kiến xong trước trưa mai.
A|分かりました。結果は試験報告書にまとめて、レビューを依頼してください。|Được. Tổng hợp kết quả vào báo cáo kiểm thử rồi nhờ review nhé.
B|はい。不具合が見つかった場合は、すぐにご連絡します。|Vâng. Nếu phát hiện lỗi tôi sẽ liên lạc ngay.
`, {
    jp: '修正後の試験報告', level: 'N3–N2', roles: { A: 'Trưởng nhóm', B: 'Lập trình viên' },
    ctx: 'Báo cáo kiểm thử sau khi sửa lỗi. Mục tiêu: nêu kết quả bằng số, giải thích nội dung sửa, phạm vi ảnh hưởng và kế hoạch kiểm thử tiếp.',
    keys: [['単体試験', 'たんたいしけん', 'Kiểm thử đơn vị'], ['結合試験', 'けつごうしけん', 'Kiểm thử tích hợp'], ['影響範囲', 'えいきょうはんい', 'Phạm vi ảnh hưởng'], ['洗い出す', 'あらいだす', 'Liệt kê, rà soát']],
    pats: [['〜見込みです', 'Dự kiến…'], ['〜を中心に', 'Tập trung vào…'], ['〜場合は', 'Trường hợp…']],
    check: [['結合試験では何を中心に確認しますか。', '保存処理を使う三つの画面です。']],
    vary: [['Kiểm thử đơn vị có 2 mục không đạt. Hãy báo cáo.', '単体試験で二件不合格がありました。原因を調査中です。', 'Kiểm thử đơn vị có 2 mục không đạt. Tôi đang điều tra nguyên nhân.']],
  });

  P(10, 'Xác nhận cuộc họp nội bộ', `
A|明日の打ち合わせは何時からでしょうか。|Cuộc họp ngày mai bắt đầu lúc mấy giờ ạ?
B|午後二時からです。第二会議室を予約しました。|Từ 2 giờ chiều. Tôi đã đặt phòng họp số 2.
A|承知しました。議題は何でしょうか。|Vâng. Chủ đề họp là gì ạ?
B|来月の生産計画と、新しい設備の導入スケジュールです。|Kế hoạch sản xuất tháng sau và lịch đưa thiết bị mới vào.
A|私は何を準備すればよろしいでしょうか。|Tôi cần chuẩn bị gì ạ?
B|先月の稼働率のデータをまとめてもらえますか。|Anh tổng hợp giúp số liệu tỷ lệ vận hành tháng trước được không?
A|はい。グラフにして、資料を十部印刷しておきます。|Vâng. Tôi sẽ làm thành biểu đồ và in sẵn 10 bộ tài liệu.
B|助かります。オンラインで参加する人もいるので、データも共有フォルダに入れてください。|Tốt quá. Có người tham gia trực tuyến nên hãy để cả file vào thư mục chung.
A|分かりました。会議のリンクはもう送られていますか。|Tôi hiểu. Link họp đã được gửi chưa ạ?
B|まだです。今日の夕方に送ります。|Chưa. Chiều nay tôi sẽ gửi.
A|承知しました。資料は午前中に準備いたします。|Vâng. Tôi sẽ chuẩn bị tài liệu trong buổi sáng.
B|よろしくお願いします。議事録はグエンさんにお願いしてもいいですか。|Nhờ anh. Biên bản họp nhờ anh Nguyễn được không?
A|はい、担当します。|Vâng, tôi sẽ phụ trách.
`, {
    jp: '社内会議の確認', level: 'N3', roles: { A: 'Nhân viên', B: 'Trưởng nhóm' },
    ctx: 'Hỏi lại thông tin cuộc họp nội bộ. Mục tiêu: xác nhận giờ, phòng, chủ đề, việc cần chuẩn bị và người ghi biên bản.',
    keys: [['議題', 'ぎだい', 'Chủ đề họp'], ['稼働率', 'かどうりつ', 'Tỷ lệ vận hành'], ['共有フォルダ', 'きょうゆうフォルダ', 'Thư mục chung'], ['議事録', 'ぎじろく', 'Biên bản họp']],
    pats: [['〜ばよろしいでしょうか', 'Tôi nên … ạ?'], ['〜てもらえますか', 'Làm giúp … được không?'], ['〜ておきます', 'Làm sẵn…']],
    check: [['Aさんは何を準備しますか。', '先月の稼働率のデータをグラフにして、資料を十部印刷します。']],
    vary: [['Bạn không dự được cuộc họp. Hãy xin phép và đề nghị gửi tài liệu.', '申し訳ありませんが、明日は出張のため欠席させていただきます。資料は事前にお送りします。', 'Xin lỗi, mai tôi đi công tác nên xin vắng mặt. Tôi sẽ gửi tài liệu trước.']],
  });

  P(11, 'Hỏi đường đến ga', `
A|すみません、駅はどこですか。|Xin lỗi, ga ở đâu ạ?
B|この道をまっすぐ行ってください。二つ目の信号を右に曲がると、左側に見えます。|Anh đi thẳng đường này. Rẽ phải ở đèn giao thông thứ hai, ga ở bên tay trái.
A|二つ目の信号を右ですね。歩いて何分ぐらいかかりますか。|Đèn thứ hai rẽ phải nhé. Đi bộ mất khoảng mấy phút ạ?
B|十分ぐらいです。でも、雨が降っているので、バスのほうが楽かもしれません。|Khoảng 10 phút. Nhưng trời mưa nên đi xe buýt có lẽ đỡ hơn.
A|バス停はどこにありますか。|Bến xe buýt ở đâu ạ?
B|あのコンビニの前です。「駅前行き」に乗れば、三つ目で降りられます。|Trước cửa hàng tiện lợi kia. Lên xe "đi trước ga" rồi xuống ở bến thứ ba.
A|バスはよく来ますか。|Xe buýt có hay chạy không ạ?
B|十五分おきに来ますよ。|Cứ 15 phút có một chuyến.
A|料金はいくらですか。|Giá vé bao nhiêu ạ?
B|二百十円です。ICカードも使えます。|210 yên. Dùng được cả thẻ IC.
A|ご親切にありがとうございます。助かりました。|Cảm ơn anh đã tận tình. Giúp tôi nhiều quá.
B|いいえ。気をつけて。|Không có gì. Đi cẩn thận nhé.
`, {
    jp: '駅までの道を聞く', level: 'N5–N4', roles: { A: 'Người hỏi đường', B: 'Người đi đường' },
    ctx: 'Hỏi đường đến ga khi trời mưa. Mục tiêu: nghe hiểu chỉ đường, hỏi thời gian, chọn phương tiện và cảm ơn.',
    keys: [['信号', 'しんごう', 'Đèn giao thông'], ['曲がる', 'まがる', 'Rẽ'], ['バス停', 'バスてい', 'Bến xe buýt'], ['〜おきに', 'おきに', 'Cứ cách…']],
    pats: [['〜と、〜に見えます', 'Khi … thì sẽ thấy …'], ['〜ほうが楽かもしれません', '… có lẽ đỡ hơn'], ['〜ば、〜られます', 'Nếu … thì có thể …']],
    check: [['バスは何分おきに来ますか。', '十五分おきに来ます。']],
    vary: [['Bạn muốn hỏi đường đến bưu điện.', 'すみません、郵便局はこの近くにありますか。', 'Xin lỗi, gần đây có bưu điện không ạ?']],
  });
})();

/* Bài mới N2–N1 */
window.V6_DIALOGS = window.V6_DIALOGS || [];
window.V6_DIALOGS.push(
  {
    id: 'k10-claim', title: 'Xử lý khiếu nại chất lượng với khách hàng', jp: '品質クレームへの対応', cat: 'Văn phòng & khách hàng', level: 'N2–N1',
    roles: { A: 'Khách hàng (trưởng mua hàng)', B: 'Trưởng phòng chất lượng' },
    ctx: 'Lô hàng giao có lỗi, khách hàng gọi điện khiếu nại. Mục tiêu: xin lỗi đúng mức, xác nhận sự việc, đưa ra biện pháp tạm thời và cam kết báo cáo nguyên nhân.',
    note: 'Nội dung biên soạn mới; nên nhờ người bản ngữ duyệt lại.',
    keys: [['納品', 'のうひん', 'Giao hàng'], ['ロット', 'ロット', 'Lô'], ['暫定対策', 'ざんていたいさく', 'Biện pháp tạm thời'], ['恒久対策', 'こうきゅうたいさく', 'Biện pháp lâu dài'], ['全数検査', 'ぜんすうけんさ', 'Kiểm tra toàn bộ'], ['再発防止', 'さいはつぼうし', 'Ngăn tái phát']],
    pats: [['〜ましたこと、深くお詫び申し上げます', 'Xin thành thật xin lỗi vì đã…'], ['〜次第、ご報告いたします', 'Ngay khi … sẽ báo cáo'], ['〜を踏まえて', 'Dựa trên…'], ['〜に際しては', 'Khi…']],
    check: [['B社はいつまでに何を提出しますか。', '今週金曜日までに、原因と恒久対策をまとめた報告書を提出します。']],
    vary: [['Khách yêu cầu giao hàng thay thế ngay trong ngày mai.', '代替品につきましては、明日午前中に納品できるよう手配いたします。', 'Về hàng thay thế, chúng tôi sẽ thu xếp để giao trong sáng mai.']],
    lines: `
A|先日納品いただいた部品の件ですが、ロットの一部に寸法不良が見つかりました。|Về linh kiện quý công ty giao hôm trước, chúng tôi phát hiện lỗi kích thước ở một phần lô hàng.
B|このたびはご迷惑をおかけしましたこと、深くお詫び申し上げます。具体的な状況をお伺いしてもよろしいでしょうか。|Chúng tôi thành thật xin lỗi vì đã gây phiền hà. Cho phép tôi hỏi tình hình cụ thể được không ạ?
A|五百個のうち、十二個が公差を外れていました。組立工程で発覚したため、ラインを一時止めざるを得ませんでした。|Trong 500 cái, 12 cái vượt dung sai. Phát hiện ở công đoạn lắp ráp nên chúng tôi buộc phải tạm dừng dây chuyền.
B|ライン停止にまで至ってしまい、誠に申し訳ございません。該当のロット番号を教えていただけますか。|Thật vô cùng xin lỗi vì đã đến mức phải dừng dây chuyền. Anh cho biết số lô liên quan được không ạ?
A|ロット番号は二四一二〇五です。不良品の写真と測定データはメールでお送りしました。|Số lô là 241205. Ảnh hàng lỗi và số liệu đo đã gửi qua email.
B|拝見いたしました。まずは暫定対策として、同じロットの在庫を全数検査し、良品のみを本日中に再出荷いたします。|Tôi đã xem. Trước mắt, biện pháp tạm thời là kiểm tra toàn bộ hàng tồn cùng lô và chỉ xuất lại hàng đạt trong hôm nay.
A|原因はもう分かっているのですか。|Đã biết nguyên nhân chưa?
B|現時点では、加工機の刃具の摩耗が疑われますが、断定はできておりません。調査結果が出次第、ご報告いたします。|Hiện tại nghi do dao cụ máy gia công bị mòn nhưng chưa thể khẳng định. Ngay khi có kết quả điều tra chúng tôi sẽ báo cáo.
A|今回のような問題が続くようでは、取引を見直さざるを得ません。|Nếu những vấn đề như lần này còn tiếp diễn, chúng tôi buộc phải xem xét lại việc giao dịch.
B|ごもっともです。今回の事態を踏まえ、出荷前検査の基準を見直し、再発防止を徹底いたします。|Anh nói rất đúng. Dựa trên sự việc lần này, chúng tôi sẽ xem lại tiêu chuẩn kiểm tra trước xuất hàng và triệt để ngăn tái phát.
A|報告書はいつまでにいただけますか。|Khi nào chúng tôi nhận được báo cáo?
B|今週金曜日までに、原因と恒久対策をまとめた報告書を提出いたします。|Trước thứ Sáu tuần này, chúng tôi sẽ nộp báo cáo tổng hợp nguyên nhân và biện pháp lâu dài.
A|分かりました。ラインへの影響を最小限にしたいので、再出荷の時間が決まったら連絡してください。|Được. Chúng tôi muốn giảm thiểu ảnh hưởng tới dây chuyền, nên khi chốt giờ xuất lại hãy liên lạc.
B|承知いたしました。重ねてお詫び申し上げます。引き続きよろしくお願いいたします。|Vâng. Một lần nữa xin lỗi quý công ty. Rất mong tiếp tục nhận được sự hợp tác.
`,
  },
  {
    id: 'k10-negotiation', title: 'Đàm phán giá và thời hạn với nhà cung cấp', jp: '仕入先との価格・納期交渉', cat: 'Văn phòng & khách hàng', level: 'N2–N1',
    roles: { A: 'Nhân viên mua hàng', B: 'Nhân viên kinh doanh nhà cung cấp' },
    ctx: 'Nhà cung cấp muốn tăng giá 8%. Mục tiêu: hỏi căn cứ, đưa phương án thay thế, thương lượng lịch giao và chốt bước tiếp theo một cách lịch sự.',
    note: 'Nội dung biên soạn mới; nên nhờ người bản ngữ duyệt lại.',
    keys: [['値上げ', 'ねあげ', 'Tăng giá'], ['原材料', 'げんざいりょう', 'Nguyên vật liệu'], ['発注量', 'はっちゅうりょう', 'Lượng đặt hàng'], ['納期', 'のうき', 'Thời hạn giao'], ['妥協案', 'だきょうあん', 'Phương án thỏa hiệp'], ['持ち帰る', 'もちかえる', 'Mang về xem xét']],
    pats: [['〜とはいえ', 'Tuy nói vậy nhưng…'], ['〜いかんでは', 'Tùy vào … mà…'], ['〜かねます', 'Khó có thể…'], ['〜を前提に', 'Với tiền đề…']],
    check: [['最終的にどのような案で検討することになりましたか。', '年間発注量を増やすことを前提に、値上げ幅を四パーセントに抑える案です。']],
    vary: [['Nhà cung cấp không thể giảm giá. Hãy đề nghị kéo dài thời hạn thanh toán.', '価格の変更が難しいようでしたら、お支払い条件を六十日に延ばしていただくことは可能でしょうか。', 'Nếu khó thay đổi giá, liệu có thể kéo dài điều kiện thanh toán lên 60 ngày không?']],
    lines: `
B|本日はお時間をいただき、ありがとうございます。先日ご案内した価格改定の件でございます。|Cảm ơn anh đã dành thời gian hôm nay. Về việc điều chỉnh giá mà chúng tôi đã thông báo hôm trước.
A|八パーセントの値上げというお話でしたね。正直なところ、当社としてはかなり厳しい数字です。|Là tăng 8% đúng không. Thật lòng mà nói, với công ty chúng tôi đó là con số khá khắt khe.
B|ご事情はお察しいたします。とはいえ、原材料費が一年で二割近く上がっておりまして、弊社努力だけでは吸収しきれない状況です。|Chúng tôi thấu hiểu hoàn cảnh của anh. Tuy vậy, chi phí nguyên liệu đã tăng gần 20% trong một năm, nỗ lực của riêng công ty chúng tôi không thể gánh hết.
A|値上げの根拠となる資料を拝見できますか。|Chúng tôi có thể xem tài liệu làm căn cứ tăng giá được không?
B|はい、こちらが原材料の価格推移と、製造原価の内訳でございます。|Vâng, đây là diễn biến giá nguyên liệu và bảng chi tiết giá thành sản xuất.
A|拝見しました。ただ、このままの条件では社内の承認が下りかねます。|Tôi đã xem. Có điều, với điều kiện như thế này thì e là khó được duyệt trong công ty.
B|では、発注量いかんでは、値上げ幅を抑えることも検討できますが。|Vậy thì, tùy theo lượng đặt hàng, chúng tôi cũng có thể xem xét hạ mức tăng.
A|来年度は年間発注量を一・五倍に増やす予定です。それを前提に、四パーセントでお願いできないでしょうか。|Năm sau chúng tôi dự kiến tăng lượng đặt hàng cả năm lên 1,5 lần. Với tiền đề đó, liệu có thể để mức 4% không?
B|四パーセントですか……。即答はいたしかねますので、一度社に持ち帰って検討させてください。|4% ạ... Tôi không thể trả lời ngay, xin cho tôi mang về công ty xem xét.
A|承知しました。もう一点、納期についてもご相談があります。現在の三週間を二週間に短縮できませんか。|Được. Còn một điểm nữa, về thời hạn giao. Có thể rút từ 3 tuần hiện nay xuống 2 tuần không?
B|月ごとの発注予定を事前に共有していただければ、二週間での対応も可能かと存じます。|Nếu quý công ty chia sẻ trước kế hoạch đặt hàng từng tháng, chúng tôi nghĩ có thể đáp ứng trong 2 tuần.
A|それは助かります。来月から三か月分の予定をお送りするようにします。|Vậy thì tốt quá. Từ tháng sau chúng tôi sẽ gửi kế hoạch trước 3 tháng.
B|ありがとうございます。価格の件は、来週水曜日までに正式にご回答いたします。|Cảm ơn anh. Về giá, chúng tôi sẽ trả lời chính thức trước thứ Tư tuần sau.
A|では、その回答を踏まえて、改めて社内で検討いたします。よろしくお願いいたします。|Vậy dựa trên câu trả lời đó, chúng tôi sẽ xem xét lại trong công ty. Rất mong được hợp tác.
`,
  },
  {
    id: 'k10-interview', title: 'Phỏng vấn chuyển việc kỹ sư', jp: '転職面接', cat: 'IT & tự động hóa', level: 'N2–N1',
    roles: { A: 'Người phỏng vấn', B: 'Ứng viên' },
    ctx: 'Phỏng vấn vị trí kỹ sư phần mềm điều khiển. Mục tiêu: trình bày kinh nghiệm bằng ví dụ cụ thể, lý do chuyển việc tích cực, điểm yếu và câu hỏi ngược.',
    note: 'Nội dung biên soạn mới; nên nhờ người bản ngữ duyệt lại.',
    keys: [['志望動機', 'しぼうどうき', 'Động cơ ứng tuyển'], ['携わる', 'たずさわる', 'Tham gia, đảm nhận'], ['実績', 'じっせき', 'Thành tích'], ['課題', 'かだい', 'Thách thức, vấn đề'], ['貢献', 'こうけん', 'Đóng góp'], ['逆質問', 'ぎゃくしつもん', 'Câu hỏi ngược']],
    pats: [['〜に携わってまいりました', 'Tôi đã tham gia…'], ['〜を通じて', 'Thông qua…'], ['〜ならではの', 'Đặc trưng chỉ có ở…'], ['〜べく', 'Để…']],
    check: [['Bさんは前の職場でどんな実績がありますか。', '検査装置の通信処理を見直し、タクトタイムを十五パーセント短縮しました。']],
    vary: [['Người phỏng vấn hỏi về mức lương mong muốn.', '前職の年収を踏まえ、五百万円前後を希望しておりますが、御社の規定に従います。', 'Dựa trên thu nhập ở công ty cũ, tôi mong muốn khoảng 5 triệu yên/năm, nhưng sẽ tuân theo quy định của quý công ty.']],
    lines: `
A|本日はお越しいただき、ありがとうございます。まず、簡単に自己紹介をお願いします。|Cảm ơn anh đã đến hôm nay. Trước tiên, anh tự giới thiệu ngắn gọn nhé.
B|グエンと申します。ベトナムの大学で制御工学を学び、来日後五年間、検査装置のソフトウェア開発に携わってまいりました。|Tôi là Nguyễn. Tôi học kỹ thuật điều khiển ở đại học tại Việt Nam, sau khi sang Nhật đã làm phát triển phần mềm thiết bị kiểm tra 5 năm.
A|これまでの仕事で、最も成果を上げたと思う経験を教えてください。|Hãy cho biết kinh nghiệm anh thấy đạt thành quả lớn nhất trong công việc từ trước đến nay.
B|PCとPLCの通信処理を非同期に見直し、タクトタイムを十五パーセント短縮しました。現場の方々と何度も検証を重ねた結果です。|Tôi đã sửa xử lý truyền thông PC–PLC sang bất đồng bộ và rút ngắn takt time 15%. Đó là kết quả của nhiều lần kiểm chứng cùng anh chị ở hiện trường.
A|なるほど。では、転職を考えた理由は何ですか。|Ra vậy. Vậy lý do anh nghĩ đến chuyển việc là gì?
B|現職では保守が中心で、設計の上流から関わる機会が限られています。御社なら、構想段階から製品づくりに携われると考えました。|Ở công ty hiện tại chủ yếu là bảo trì, cơ hội tham gia từ khâu thiết kế ban đầu bị hạn chế. Tôi nghĩ ở quý công ty có thể tham gia làm sản phẩm từ giai đoạn ý tưởng.
A|当社を志望した理由をもう少し詳しく聞かせてください。|Hãy nói kỹ hơn lý do anh chọn ứng tuyển vào công ty chúng tôi.
B|御社の三次元計測技術は、自動車業界ならではの高い精度が求められる分野で実績があります。その技術を海外工場に展開するお手伝いをしたいと考えております。|Công nghệ đo 3D của quý công ty có thành tích trong lĩnh vực đòi hỏi độ chính xác cao đặc trưng của ngành ô tô. Tôi muốn góp phần đưa công nghệ đó ra các nhà máy ở nước ngoài.
A|ご自身の課題だと思う点はありますか。|Anh có điểm nào tự thấy là hạn chế không?
B|一人で抱え込みがちなところです。現在は、進捗を毎日共有し、早めに相談するよう心がけております。|Tôi hay ôm việc một mình. Hiện tôi luôn chú ý chia sẻ tiến độ mỗi ngày và trao đổi sớm.
A|日本語での顧客対応は問題ありませんか。|Tiếp khách bằng tiếng Nhật có vấn đề gì không?
B|仕様の打ち合わせや障害報告は日本語で行っております。さらに専門性を高めるべく、技術文書の読解にも取り組んでおります。|Tôi họp đặc tả và báo cáo sự cố bằng tiếng Nhật. Để nâng cao chuyên môn hơn nữa, tôi cũng đang luyện đọc hiểu tài liệu kỹ thuật.
A|最後に、何か質問はありますか。|Cuối cùng, anh có câu hỏi gì không?
B|入社後、最初の半年でどのような成果を期待されているか、お伺いできますでしょうか。|Tôi có thể hỏi quý công ty kỳ vọng thành quả gì ở tôi trong nửa năm đầu không ạ?
A|まずは既存装置の改修を通じて、当社の開発プロセスを理解していただきたいと考えています。|Trước hết, chúng tôi muốn anh hiểu quy trình phát triển của công ty thông qua việc cải tiến thiết bị hiện có.
B|承知いたしました。本日は貴重なお時間をいただき、ありがとうございました。|Tôi đã hiểu. Cảm ơn quý vị đã dành thời gian quý báu hôm nay.
`,
  },
  {
    id: 'k10-board', title: 'Báo cáo sự cố lên ban giám đốc', jp: '経営層への障害報告', cat: 'IT & tự động hóa', level: 'N1',
    roles: { A: 'Giám đốc nhà máy', B: 'Trưởng phòng hệ thống' },
    ctx: 'Hệ thống quản lý sản xuất dừng 3 giờ. Mục tiêu: báo cáo ngắn gọn theo trình tự kết luận → ảnh hưởng → nguyên nhân → biện pháp, dùng văn phong trang trọng N1.',
    note: 'Nội dung biên soạn mới; nên nhờ người bản ngữ duyệt lại.',
    keys: [['障害', 'しょうがい', 'Sự cố (hệ thống)'], ['復旧', 'ふっきゅう', 'Khôi phục'], ['冗長化', 'じょうちょうか', 'Dự phòng'], ['看過', 'かんか', 'Bỏ qua, xem nhẹ'], ['是正', 'ぜせい', 'Chấn chỉnh'], ['抜本的', 'ばっぽんてき', 'Triệt để, tận gốc']],
    pats: [['〜をもって', 'Kể từ / bằng…'], ['〜に至った', 'Đã dẫn đến…'], ['〜を余儀なくされた', 'Bị buộc phải…'], ['〜ことのないよう', 'Để không còn…']],
    check: [['障害の直接の原因は何でしたか。', 'データベースサーバーのディスク容量不足です。']],
    vary: [['Giám đốc hỏi chi phí của biện pháp. Hãy trả lời là sẽ báo cáo sau khi báo giá.', '費用につきましては、見積もりを取得し次第、改めてご報告いたします。', 'Về chi phí, ngay khi có báo giá chúng tôi sẽ báo cáo lại.']],
    lines: `
A|昨日の生産管理システムの停止について、報告を聞かせてください。|Hãy báo cáo về việc hệ thống quản lý sản xuất dừng hôm qua.
B|はい。結論から申し上げますと、システムは昨日十六時をもって完全に復旧しております。|Vâng. Nói kết luận trước, hệ thống đã hoàn toàn khôi phục từ 16 giờ hôm qua.
A|影響はどの程度でしたか。|Mức ảnh hưởng thế nào?
B|約三時間、三つのラインで実績入力ができず、手書きでの記録を余儀なくされました。出荷への遅れは生じておりません。|Khoảng 3 tiếng, 3 dây chuyền không nhập được số liệu thực tế, buộc phải ghi chép tay. Không phát sinh chậm xuất hàng.
A|原因は何だったのですか。|Nguyên nhân là gì?
B|データベースサーバーのディスク容量不足です。ログファイルが想定以上に増え、書き込みができなくなったことで停止に至りました。|Là thiếu dung lượng ổ đĩa của máy chủ cơ sở dữ liệu. File log tăng ngoài dự kiến, không ghi được nữa nên dẫn đến dừng hệ thống.
A|監視はしていなかったのですか。|Không có giám sát sao?
B|容量の警告は出ておりましたが、担当者間の引き継ぎが不十分で、看過されておりました。管理上の不備であり、弁解の余地もございません。|Cảnh báo dung lượng đã xuất hiện nhưng việc bàn giao giữa người phụ trách không đầy đủ nên bị bỏ qua. Đây là thiếu sót trong quản lý, chúng tôi không có gì để biện minh.
A|再発防止策は。|Biện pháp ngăn tái phát thì sao?
B|三点ございます。第一に、ログの自動削除の設定。第二に、警告をメールだけでなく現場の表示灯にも出すこと。第三に、サーバーの冗長化です。|Có ba điểm. Một, thiết lập tự xóa log. Hai, cảnh báo không chỉ qua email mà hiện cả trên đèn báo hiện trường. Ba, dự phòng máy chủ.
A|一と二はすぐにできますね。三はいつ頃になりますか。|Một và hai làm ngay được nhỉ. Còn ba khoảng khi nào?
B|一と二は今週中に実施いたします。冗長化については、予算の承認をいただいた上で、来期第一四半期中の完了を目指します。|Một và hai sẽ làm trong tuần này. Về dự phòng, sau khi được duyệt ngân sách, chúng tôi đặt mục tiêu hoàn thành trong quý I kỳ tới.
A|分かりました。二度とこのようなことのないよう、抜本的に見直してください。|Được. Hãy xem xét lại tận gốc để chuyện này không bao giờ lặp lại.
B|承知いたしました。引き継ぎ手順も是正し、来週の部長会で改めてご報告いたします。|Vâng. Chúng tôi sẽ chấn chỉnh cả quy trình bàn giao và báo cáo lại ở cuộc họp trưởng phòng tuần sau.
`,
  }
);

/* Chỉnh lại cấp độ một số bài cũ cho khớp độ khó thực tế (câu ngắn, kính ngữ cơ bản). */
(function () {
  const LV = { d2: 'N3', d8: 'N3', d12: 'N3', 'k6-apology': 'N2', 'k7-spec': 'N2' };
  if (typeof dialogs !== 'undefined') for (const [id, lv] of Object.entries(LV)) { const i = /^d(\d+)$/.exec(id); if (i && dialogs[+i[1]]) dialogs[+i[1]][3] = { ...(dialogs[+i[1]][3] || {}), level: lv }; }
  for (const d of window.V6_DIALOGS) if (LV[d.id]) d.level = LV[d.id];
})();
