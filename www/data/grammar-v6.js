/* Ngữ pháp N5→N1. Mỗi dòng: mẫu | nghĩa | cấu trúc | ghi chú | ví dụ 1 | dịch 1 | ví dụ 2 | dịch 2 */
var V6_GRAMMAR = {
N5: `
N は N です|N là N|N1 は N2 です／じゃありません|は (đọc wa) đánh dấu chủ đề. Phủ định: じゃありません (nói) / ではありません (viết).|私はエンジニアです。|Tôi là kỹ sư.|田中さんは学生じゃありません。|Anh Tanaka không phải sinh viên.
N の N|N của N; N thuộc N|N1 の N2|Nối hai danh từ: sở hữu, thuộc tính, nguồn gốc.|これは会社のパソコンです。|Đây là máy tính của công ty.|日本の車は高いです。|Xe hơi Nhật đắt.
これ・それ・あれ・どれ|Cái này / đó / kia / nào|これ (gần người nói), それ (gần người nghe), あれ (xa cả hai)|Đi với danh từ: この・その・あの・どの + N.|これは何ですか。|Cái này là gì?|あの人はだれですか。|Người kia là ai?
N が あります／います|Có (đồ vật / người, động vật)|N が あります (vật) / います (người, con vật)|Chỉ nơi chốn: 場所 に N が あります.|机の上にパソコンがあります。|Trên bàn có máy tính.|会議室に部長がいます。|Trưởng phòng đang ở phòng họp.
V ます／ません／ました|Thể lịch sự: làm / không làm / đã làm|Vます・Vません・Vました・Vませんでした|Thể cơ bản dùng ở nơi làm việc.|毎朝7時に起きます。|Mỗi sáng tôi dậy lúc 7 giờ.|昨日は残業しませんでした。|Hôm qua tôi không làm thêm giờ.
N に 行きます|Đi / đến / về (đâu)|場所 へ／に 行きます・来ます・帰ります|へ đọc là "e".|明日、大阪へ行きます。|Ngày mai tôi đi Osaka.|8時に会社に来ます。|Tôi đến công ty lúc 8 giờ.
N で V|Làm gì ở đâu / bằng gì|場所 で V; 手段 で V|で chỉ nơi diễn ra hành động hoặc phương tiện.|食堂で昼ご飯を食べます。|Tôi ăn trưa ở nhà ăn.|電車で会社へ行きます。|Tôi đi làm bằng tàu điện.
N を V|Làm (tác động vào) N|N を V|を (đọc o) đánh dấu tân ngữ.|コーヒーを飲みます。|Tôi uống cà phê.|メールを送りました。|Tôi đã gửi email.
Vませんか|Cùng làm ~ không?|Vませんか|Lời mời lịch sự. Đáp: いいですね、Vましょう。|一緒に昼ご飯を食べませんか。|Cùng ăn trưa không?|週末、映画を見ませんか。|Cuối tuần đi xem phim không?
Vましょう|Hãy cùng làm ~|Vましょう|Đề nghị cùng làm, hoặc nhận lời mời.|少し休みましょう。|Nghỉ một chút đi.|始めましょう。|Bắt đầu thôi.
い形容詞・な形容詞|Tính từ đuôi い / な|高い→高くない／高かった; 静か→静かじゃない／静かだった|Tính từ な đứng trước danh từ cần な: 静かな部屋.|この仕事は難しいです。|Công việc này khó.|ここは静かな町です。|Đây là thị trấn yên tĩnh.
N が 好きです／上手です|Thích / giỏi N|N が 好き・嫌い・上手・下手・分かります|Đối tượng của cảm xúc, năng lực dùng が.|私は日本料理が好きです。|Tôi thích món Nhật.|彼はプログラミングが上手です。|Anh ấy giỏi lập trình.
〜から|Vì ~ (nên)|Câu1 から、Câu2|Nêu lý do chủ quan. Có thể đứng cuối câu trả lời: 〜からです。|時間がないから、タクシーで行きます。|Vì không có thời gian nên đi taxi.|どうして休みましたか。…熱があったからです。|Sao nghỉ vậy? …Vì bị sốt.
Vたいです|Muốn làm ~|Vます bỏ ます + たい|Chỉ nói mong muốn của bản thân. Đối tượng có thể dùng が hoặc を.|日本で働きたいです。|Tôi muốn làm việc ở Nhật.|新しいパソコンが欲しいです。|Tôi muốn có máy tính mới. (欲しい: muốn có N)
Vに 行きます|Đi để làm ~|Vます bỏ ます + に 行きます・来ます|Mục đích của việc di chuyển.|コンビニへ弁当を買いに行きます。|Tôi đi konbini mua cơm hộp.|日本へ技術を勉強しに来ました。|Tôi đến Nhật để học kỹ thuật.
Vてください|Hãy làm ~|Vて + ください|Yêu cầu, chỉ thị lịch sự. Dùng rất nhiều ở nơi làm việc.|ここに名前を書いてください。|Hãy viết tên vào đây.|少し待ってください。|Hãy đợi một chút.
Vています|Đang làm ~; trạng thái|Vて + います|Hành động đang diễn ra, hoặc trạng thái kết quả (結婚しています, 住んでいます).|今、会議をしています。|Bây giờ đang họp.|大阪に住んでいます。|Tôi sống ở Osaka.
Vてもいいですか|Làm ~ được không?|Vて + もいいですか|Xin phép. Từ chối: すみません、ちょっと…|写真を撮ってもいいですか。|Tôi chụp ảnh được không?|ここに座ってもいいですか。|Tôi ngồi đây được không?
Vてはいけません|Không được làm ~|Vて + はいけません|Cấm đoán, quy định. Biển báo hay dùng.|ここでたばこを吸ってはいけません。|Không được hút thuốc ở đây.|機械に触ってはいけません。|Không được chạm vào máy.
Vないでください|Xin đừng làm ~|Vない + でください|Yêu cầu không làm.|電源を切らないでください。|Xin đừng tắt nguồn.|心配しないでください。|Đừng lo lắng.
Vて、Vて、V|Làm ~ rồi làm ~|Vて nối các hành động theo thứ tự|Chuỗi hành động.|朝起きて、シャワーを浴びて、会社へ行きます。|Sáng dậy, tắm rồi đi làm.|確認して、報告します。|Kiểm tra rồi báo cáo.
Vてから|Sau khi làm ~ thì|Vて + から|Nhấn mạnh thứ tự trước sau.|安全を確認してから、作業を始めます。|Sau khi kiểm tra an toàn mới bắt đầu làm việc.|仕事が終わってから、日本語を勉強します。|Xong việc rồi tôi học tiếng Nhật.
N より N のほうが|N2 hơn N1|N1 より N2 のほうが Adj|So sánh hơn. Hỏi: N1 と N2 と どちらが Adj ですか。|電車よりバスのほうが安いです。|Xe buýt rẻ hơn tàu điện.|東京と大阪とどちらが好きですか。|Tokyo và Osaka thích nơi nào hơn?
N の 中で N が いちばん|Trong N thì N là nhất|N の中で 何／どこ／だれ が いちばん Adj ですか|So sánh nhất.|日本料理の中で何がいちばん好きですか。|Trong các món Nhật thích món nào nhất?|チームの中で彼がいちばん速いです。|Trong đội anh ấy nhanh nhất.
Vる前に|Trước khi làm ~|Vる・Nの + 前に|Động từ luôn ở thể từ điển.|寝る前に、日本語を勉強します。|Trước khi ngủ tôi học tiếng Nhật.|会議の前に資料を準備します。|Chuẩn bị tài liệu trước cuộc họp.
`,
N4: `
Vることができます|Có thể làm ~|Vる・N + ことができます|Năng lực hoặc khả năng (được phép). Tương đương thể khả năng.|フォークリフトを運転することができます。|Tôi có thể lái xe nâng.|ここでカードを使うことができます。|Ở đây có thể dùng thẻ.
Thể khả năng（V-える）|Có thể làm ~|Nhóm I: 書く→書ける; Nhóm II: 見る→見られる; する→できる, 来る→来られる|Tân ngữ thường đổi を → が.|日本語が話せます。|Tôi nói được tiếng Nhật.|明日は来られますか。|Ngày mai anh đến được không?
Vたことがあります|Đã từng làm ~|Vた + ことがあります|Kinh nghiệm trong quá khứ.|富士山に登ったことがあります。|Tôi đã từng leo núi Phú Sĩ.|PLCを使ったことがありますか。|Bạn đã từng dùng PLC chưa?
Vたり Vたり します|Lúc thì ~ lúc thì ~; làm như ~, ~|Vた + り、Vた + り します|Liệt kê vài hành động tiêu biểu.|休みの日は掃除したり、買い物したりします。|Ngày nghỉ tôi dọn dẹp, đi mua sắm…|週末は本を読んだり、映画を見たりします。|Cuối tuần tôi đọc sách, xem phim…
Thể thông thường (普通形)|Cách nói thân mật|行く／行かない／行った／行かなかった|Dùng với bạn bè, gia đình; và bên trong câu ghép (と思う, って…).|明日、何する？|Mai làm gì?|もう帰った？|Về rồi à?
〜と思います|Tôi nghĩ là ~|普通形 + と思います|Nêu ý kiến, phỏng đoán. Hỏi ý kiến: 〜についてどう思いますか。|この方法がいいと思います。|Tôi nghĩ cách này tốt.|部長はもう帰ったと思います。|Tôi nghĩ trưởng phòng đã về rồi.
〜と言っていました|(Ai đó) đã nói là ~|普通形 + と言っていました|Truyền đạt lời người khác.|田中さんは明日休むと言っていました。|Anh Tanaka nói mai sẽ nghỉ.|部長が会議は3時からだと言っていました。|Trưởng phòng nói họp từ 3 giờ.
Vなければなりません|Phải làm ~|Vない bỏ い + ければなりません|Nghĩa vụ. Nói tắt: なきゃ／なくちゃ.|明日までに報告書を出さなければなりません。|Phải nộp báo cáo trước ngày mai.|毎日、日報を書かなければなりません。|Mỗi ngày phải viết báo cáo ngày.
Vなくてもいいです|Không cần làm ~ cũng được|Vない bỏ い + くてもいいです|Không bắt buộc.|明日は来なくてもいいです。|Mai không cần đến cũng được.|靴を脱がなくてもいいですよ。|Không cần cởi giày đâu.
〜とき|Khi ~|普通形・Nの + とき|Vる とき: trước/khi hành động; Vた とき: sau khi đã làm.|分からないとき、先輩に聞きます。|Khi không hiểu tôi hỏi tiền bối.|日本に来たとき、日本語が全然分かりませんでした。|Lúc mới đến Nhật tôi không hiểu tiếng Nhật chút nào.
〜たら|Nếu ~ / Sau khi ~|Vた + ら|Điều kiện đa năng nhất trong hội thoại.|終わったら、連絡してください。|Xong thì liên lạc nhé.|雨が降ったら、試合は中止です。|Nếu mưa thì trận đấu hủy.
〜ても|Dù ~ cũng|Vて・Adjくて・Nで + も|Nghịch tiếp.|何度説明しても、分かってもらえません。|Giải thích bao nhiêu lần cũng không được hiểu.|雨が降っても、工事は続けます。|Dù mưa vẫn tiếp tục thi công.
〜と（条件）|Hễ ~ thì (tất yếu)|Vる + と|Kết quả tự nhiên, máy móc, chỉ đường. Không dùng cho ý chí.|このボタンを押すと、機械が止まります。|Nhấn nút này thì máy dừng.|右に曲がると、駅があります。|Rẽ phải sẽ thấy nhà ga.
〜ば|Nếu ~|Vば (書けば, 見れば); Adj い→ければ; N なら|Điều kiện giả định. 〜ばいいですか: nên làm thế nào?|安ければ、買います。|Nếu rẻ thì mua.|どうすればいいですか。|Tôi nên làm thế nào?
Vてしまいました|Lỡ làm ~ / làm xong hết|Vて + しまいました (nói: 〜ちゃった)|Tiếc nuối hoặc hoàn tất.|書類をなくしてしまいました。|Tôi lỡ làm mất giấy tờ.|もう全部食べてしまいました。|Đã ăn hết sạch rồi.
Vておきます|Làm sẵn ~|Vて + おきます|Chuẩn bị trước, hoặc để nguyên trạng thái.|会議の前に資料をコピーしておきます。|Tôi sẽ photo tài liệu sẵn trước cuộc họp.|窓は開けておいてください。|Cứ để cửa sổ mở.
Vてあります|(Đã được ai đó) làm sẵn|他動詞 Vて + あります|Trạng thái do người làm có chủ đích.|壁に注意事項が貼ってあります。|Trên tường có dán sẵn lưu ý.|会議室は予約してあります。|Phòng họp đã được đặt sẵn.
Vてみます|Thử làm ~|Vて + みます|Thử làm để biết.|一度、やってみます。|Tôi sẽ thử làm một lần.|この設定を変えてみてください。|Hãy thử thay đổi cài đặt này.
Vようと思います|Tôi định làm ~|Thể ý chí (行こう, 食べよう, しよう) + と思います|Ý định của bản thân. 〜つもりです cũng tương tự.|来年、N2を受けようと思います。|Năm sau tôi định thi N2.|今日は早く帰ろうと思います。|Hôm nay tôi định về sớm.
〜つもりです|Dự định ~|Vる・Vない + つもりです|Kế hoạch đã quyết.|夏休みに国へ帰るつもりです。|Nghỉ hè tôi định về nước.|もうたばこは吸わないつもりです。|Tôi định không hút thuốc nữa.
〜そうです（様態）|Trông có vẻ ~|Vます bỏ ます／Adj bỏ い・な + そうです|Phán đoán qua quan sát. いい→よさそう.|雨が降りそうです。|Trời có vẻ sắp mưa.|このケーキはおいしそうですね。|Bánh này trông ngon nhỉ.
〜そうです（伝聞）|Nghe nói ~|普通形 + そうです|Truyền đạt thông tin nghe được. 〜によると đi kèm nguồn.|天気予報によると、明日は雪だそうです。|Theo dự báo, mai có tuyết.|あの会社は来月移転するそうです。|Nghe nói công ty đó tháng sau chuyển địa điểm.
〜ようです／みたいです|Hình như ~|普通形 (Nの／な) + ようです; みたい (văn nói)|Suy đoán dựa trên căn cứ.|誰もいないようです。|Hình như không có ai.|このセンサー、壊れているみたいです。|Cảm biến này hình như hỏng rồi.
〜かもしれません|Có lẽ ~ (khả năng thấp)|普通形 (N／な bỏ だ) + かもしれません|Phỏng đoán không chắc chắn.|午後から雨が降るかもしれません。|Chiều có thể mưa.|配線が原因かもしれません。|Có lẽ dây dẫn là nguyên nhân.
〜はずです|Chắc chắn là ~ (theo lý)|普通形 (Nの／な) + はずです|Phán đoán có căn cứ logic.|荷物は今日届くはずです。|Hàng chắc chắn hôm nay sẽ tới.|彼は知っているはずです。|Anh ấy chắc chắn biết.
Thể bị động（受身）|Bị / được ~|書く→書かれる; 見る→見られる; する→される|Người chịu tác động làm chủ ngữ, người làm dùng に.|部長にほめられました。|Tôi được trưởng phòng khen.|この製品は世界中で使われています。|Sản phẩm này được dùng khắp thế giới.
Thể sai khiến（使役）|Bắt / cho phép ai làm ~|書く→書かせる; 見る→見させる; する→させる|〜させてください: xin cho tôi làm ~ (rất hay dùng).|課長は部下に報告書を書かせました。|Trưởng nhóm bắt cấp dưới viết báo cáo.|その仕事は私にやらせてください。|Hãy để tôi làm việc đó.
あげる・もらう・くれる|Cho / nhận / (người khác) cho tôi|AはBにNをあげる; AはBにNをもらう; BはAにNをくれる|Vてあげる／もらう／くれる: làm giúp. Với cấp trên: いただく／くださる.|先輩が仕事を教えてくれました。|Tiền bối đã dạy việc cho tôi.|同僚に手伝ってもらいました。|Tôi được đồng nghiệp giúp.
〜ために|Để ~ / Vì ~|Vる・Nの + ために|Mục đích có chủ ý; hoặc nguyên nhân (văn viết).|資格を取るために、毎晩勉強しています。|Tôi học mỗi tối để lấy chứng chỉ.|事故のため、電車が遅れています。|Do tai nạn, tàu đang trễ.
〜ように|Để (có thể) ~|V可能形・Vない・自動詞 + ように|Mục tiêu trạng thái, không chủ ý trực tiếp. 〜ように言う: dặn ai làm gì.|忘れないように、メモします。|Ghi chú để không quên.|遅れないように言ってください。|Hãy dặn họ đừng đến muộn.
〜ようになりました|Đã trở nên (có thể) ~|V可能形・Vる + ようになりました|Thay đổi năng lực/thói quen.|日本語で電話ができるようになりました。|Tôi đã có thể gọi điện bằng tiếng Nhật.|毎朝運動するようになりました。|Tôi đã có thói quen tập thể dục mỗi sáng.
〜し、〜し|Vừa ~ lại vừa ~|普通形 + し|Liệt kê lý do.|この部屋は広いし、駅から近いし、いいですね。|Phòng này vừa rộng vừa gần ga, tốt nhỉ.|雨だし、疲れたし、今日は帰ります。|Trời mưa lại mệt, hôm nay tôi về.
〜ながら|Vừa ~ vừa ~|Vます bỏ ます + ながら|Hai hành động đồng thời của cùng một người.|音楽を聞きながら、勉強します。|Vừa nghe nhạc vừa học.|働きながら、大学に通っています。|Vừa đi làm vừa học đại học.
〜すぎます|Quá ~|Vます・Adj bỏ い/な + すぎます|Mức độ vượt quá.|昨日は飲みすぎました。|Hôm qua uống quá nhiều.|この説明は難しすぎます。|Lời giải thích này khó quá.
〜やすい／〜にくい|Dễ ~ / Khó ~|Vます bỏ ます + やすい／にくい||このペンは書きやすいです。|Bút này dễ viết.|この字は読みにくいです。|Chữ này khó đọc.
`,
N3: `
〜ばかり|Toàn là ~ / chỉ toàn ~|N・Vて + ばかり|Nhấn mạnh sự lặp lại, thường mang ý phàn nàn.|彼は文句ばかり言っています。|Anh ta toàn than phiền.|遊んでばかりいないで、勉強しなさい。|Đừng chỉ chơi mãi, học đi.
Vたばかり|Vừa mới ~|Vた + ばかり|Cảm giác thời gian ngắn (chủ quan).|日本に来たばかりです。|Tôi vừa mới sang Nhật.|この機械は買ったばかりなのに、もう壊れた。|Máy này vừa mua mà đã hỏng.
〜ところ|Sắp / đang / vừa ~|Vる／Vている／Vた + ところです|Thời điểm của hành động.|今から出かけるところです。|Tôi đang chuẩn bị đi ra ngoài.|ちょうど今、終わったところです。|Vừa mới xong.
〜うちに|Trong lúc còn ~|Vる／Vない／Adj／Nの + うちに|Làm trước khi trạng thái thay đổi.|若いうちに、いろいろな経験をしたいです。|Tôi muốn trải nghiệm nhiều thứ khi còn trẻ.|忘れないうちにメモしておきます。|Ghi lại khi còn chưa quên.
〜間（あいだ）／〜間に|Trong suốt ~ / Trong khoảng ~|Vている・Nの + 間 (suốt) / 間に (một lúc trong)|間: liên tục suốt thời gian; 間に: xảy ra một lần trong khoảng đó.|会議の間、携帯の電源を切ってください。|Trong suốt cuộc họp hãy tắt điện thoại.|留守の間に荷物が届きました。|Trong lúc vắng nhà thì hàng đã đến.
〜ようにする|Cố gắng (tạo thói quen) ~|Vる／Vない + ようにしています|Nỗ lực duy trì.|毎日、日本語のニュースを聞くようにしています。|Tôi cố gắng nghe tin tiếng Nhật mỗi ngày.|遅刻しないようにしてください。|Hãy cố gắng đừng đến muộn.
〜ことにする／〜ことになる|Quyết định ~ / Được quyết định ~|Vる／Vない + ことにしました／ことになりました|ことにする: tự mình quyết; ことになる: do tổ chức/hoàn cảnh quyết.|来月から自転車で通勤することにしました。|Tôi quyết định từ tháng sau đi làm bằng xe đạp.|来年、本社に転勤することになりました。|Tôi được quyết định chuyển về trụ sở chính năm sau.
〜について|Về ~|N + について|Chủ đề của nói, nghĩ, điều tra.|新しいシステムについて説明します。|Tôi xin giải thích về hệ thống mới.|この件について、どう思いますか。|Anh nghĩ thế nào về việc này?
〜によって|Do / bởi / tùy theo ~|N + によって／による|Nguyên nhân; người làm (bị động); phương tiện; khác nhau tùy ~.|人によって考え方が違います。|Mỗi người một cách nghĩ.|地震によって、工場が被害を受けました。|Nhà máy bị thiệt hại do động đất.
〜に対して|Đối với ~ / Ngược lại với ~|N + に対して／に対する|Đối tượng của thái độ, hành động; hoặc đối lập.|お客様に対して、丁寧に話してください。|Hãy nói lịch sự với khách hàng.|兄は背が高いのに対して、弟は低い。|Anh thì cao, ngược lại em thì thấp.
〜として|Với tư cách là ~|N + として|Vai trò, lập trường.|エンジニアとして日本で働いています。|Tôi làm việc ở Nhật với tư cách kỹ sư.|会社の代表として出席します。|Tôi tham dự với tư cách đại diện công ty.
〜にとって|Đối với (ai) ~|N + にとって|Góc nhìn, đánh giá từ phía ai.|私にとって、家族が一番大切です。|Đối với tôi gia đình là quan trọng nhất.|外国人にとって、敬語は難しいです。|Với người nước ngoài, kính ngữ thật khó.
〜わけ（だ）|Thảo nào / tức là ~|普通形 (Nの／な) + わけだ|Kết luận hợp lý.|10年も住んでいたなら、日本語が上手なわけですね。|Sống tới 10 năm thì thảo nào giỏi tiếng Nhật.|つまり、明日は休みというわけです。|Tóm lại là mai được nghỉ.
〜わけではない|Không hẳn là ~|普通形 + わけではない|Phủ định một phần.|日本料理が嫌いなわけではありません。|Không hẳn là tôi ghét món Nhật.|全部分かったわけではない。|Không phải đã hiểu hết.
〜わけがない|Không đời nào ~|普通形 + わけがない|Phủ định mạnh, chắc chắn không thể.|こんな難しい仕事、一日でできるわけがない。|Việc khó thế này không thể xong trong một ngày.|彼がそんなことを言うわけがない。|Anh ấy không đời nào nói vậy.
〜はずがない|Không thể nào ~|普通形 + はずがない|Phủ định dựa trên căn cứ.|鍵をかけたから、開いているはずがない。|Đã khóa rồi nên không thể nào đang mở.|彼が知らないはずがない。|Anh ấy không thể nào không biết.
〜べき|Nên / phải ~|Vる + べきだ (する→すべき)|Nghĩa vụ đạo lý, lời khuyên mạnh.|安全ルールは必ず守るべきです。|Quy tắc an toàn nhất định phải tuân thủ.|もっと早く相談すべきでした。|Lẽ ra nên xin ý kiến sớm hơn.
〜ずに|Mà không ~|Vない bỏ ない + ずに (する→せずに)|Văn viết của 〜ないで.|確認せずに作業を始めてはいけません。|Không được bắt đầu làm mà không kiểm tra.|朝ご飯を食べずに出かけました。|Tôi đi ra ngoài mà không ăn sáng.
〜っぽい|Có vẻ ~ / hay ~|N・Vます・Adj + っぽい|Văn nói. Tính chất, khuynh hướng.|最近、忘れっぽくなった。|Dạo này hay quên.|この服は子どもっぽい。|Bộ đồ này trông trẻ con.
〜らしい|Nghe nói / đúng chất ~|普通形 + らしい; N + らしい (đúng kiểu)|Truyền đạt gián tiếp; hoặc tính chất điển hình.|部長は来月退職するらしいです。|Nghe nói trưởng phòng tháng sau nghỉ hưu.|今日は春らしい天気ですね。|Hôm nay đúng là thời tiết mùa xuân.
〜おかげで／〜せいで|Nhờ ~ / Tại ~|普通形 (Nの／な) + おかげで／せいで|おかげで: kết quả tốt; せいで: kết quả xấu.|先輩のおかげで、仕事に慣れました。|Nhờ tiền bối mà tôi quen việc.|雨のせいで、工事が遅れました。|Tại mưa mà công trình bị chậm.
〜ば〜ほど|Càng ~ càng ~|Vば Vる ほど; Adjければ Adjい ほど|Tỷ lệ thuận.|練習すればするほど上手になります。|Càng luyện càng giỏi.|早ければ早いほどいいです。|Càng sớm càng tốt.
〜さえ〜ば|Chỉ cần ~ là ~|N さえ Vば; Vます さえ すれば|Điều kiện tối thiểu.|この資格さえあれば、就職できます。|Chỉ cần có chứng chỉ này là xin được việc.|時間さえあれば、手伝います。|Chỉ cần có thời gian là tôi giúp.
〜かわりに|Thay vì ~ / Đổi lại ~|Vる・Nの + かわりに|Thay thế; hoặc trao đổi.|部長のかわりに、私が出席します。|Tôi tham dự thay trưởng phòng.|日本語を教えるかわりに、ベトナム語を習っています。|Tôi dạy tiếng Nhật, đổi lại được học tiếng Việt.
〜たびに|Mỗi lần ~|Vる・Nの + たびに|Mỗi lần A thì luôn B.|この写真を見るたびに、国を思い出します。|Mỗi lần xem ảnh này tôi lại nhớ quê.|出張のたびに、お土産を買います。|Mỗi lần công tác tôi mua quà.
〜とおりに|Đúng như ~|Vる／Vた・Nの + とおりに|Làm theo đúng hướng dẫn, kế hoạch.|マニュアルのとおりに操作してください。|Hãy thao tác đúng như sổ tay.|言われたとおりにやりました。|Tôi đã làm đúng như được dặn.
〜てほしい|Muốn (người khác) làm ~|Vて + ほしい|Mong muốn đối với người khác.|もっと早く連絡してほしかった。|Tôi muốn anh liên lạc sớm hơn.|この件は誰にも言わないでほしい。|Mong anh đừng nói việc này với ai.
〜ようとする|Định / cố làm ~ (thì…)|Thể ý chí + とする|Ngay lúc sắp làm; hoặc nỗ lực.|家を出ようとしたとき、電話が鳴った。|Đúng lúc định ra khỏi nhà thì điện thoại reo.|思い出そうとしても思い出せない。|Cố nhớ mà không nhớ ra.
〜ことはない|Không cần phải ~|Vる + ことはない|Khuyên không cần làm.|心配することはないですよ。|Không cần lo đâu.|わざわざ来ることはない。|Không cần cất công đến.
〜ということだ|Nghe nói ~ / Có nghĩa là ~|普通形 + ということだ|Truyền đạt, hoặc kết luận.|明日の会議は中止ということです。|Nghe nói họp ngày mai bị hủy.|つまり、予算が足りないということですね。|Tức là ngân sách không đủ nhỉ.
〜にしては|So với ~ thì (khác kỳ vọng)|普通形・N + にしては||初めてにしては、上手ですね。|Lần đầu mà giỏi vậy.|新人にしては、よくできている。|So với người mới thì làm tốt lắm.
`,
N2: `
〜に関して|Liên quan đến ~|N + に関して／に関する|Trang trọng hơn について, hay dùng trong công việc.|この件に関して、ご質問はありますか。|Về việc này có câu hỏi nào không?|品質に関する問い合わせが増えています。|Các câu hỏi liên quan chất lượng đang tăng.
〜に基づいて|Dựa trên ~|N + に基づいて／に基づく|Căn cứ, cơ sở.|データに基づいて判断します。|Phán đoán dựa trên dữ liệu.|契約に基づく作業です。|Đây là công việc dựa trên hợp đồng.
〜に沿って|Theo / dọc theo ~|N + に沿って|Tuân theo phương châm, kế hoạch; hoặc dọc theo.|計画に沿って作業を進めます。|Tiến hành công việc theo kế hoạch.|川に沿って歩きました。|Đi bộ dọc bờ sông.
〜を通じて／〜を通して|Thông qua ~ / Suốt ~|N + を通じて／を通して|Phương tiện, trung gian; hoặc suốt khoảng thời gian.|研修を通じて、多くのことを学びました。|Thông qua khóa đào tạo tôi học được nhiều điều.|この地域は一年を通じて暖かい。|Vùng này ấm áp quanh năm.
〜に応じて|Tùy theo / đáp ứng ~|N + に応じて／に応じた|Thay đổi tương ứng.|経験に応じて給料が決まります。|Lương được quyết định tùy kinh nghiệm.|お客様の要望に応じた提案をします。|Đưa ra đề xuất đáp ứng yêu cầu khách.
〜にわたって|Trải suốt / trên phạm vi ~|N (thời gian, phạm vi) + にわたって||3日間にわたって点検が行われました。|Việc kiểm tra kéo dài suốt 3 ngày.|広い範囲にわたって停電した。|Mất điện trên phạm vi rộng.
〜をもとに|Lấy ~ làm cơ sở|N + をもとに（して）|Chất liệu, nguồn gốc để tạo ra cái gì.|アンケートの結果をもとに、改善案を作りました。|Tôi lập phương án cải thiện dựa trên kết quả khảo sát.|実話をもとにした映画です。|Bộ phim dựa trên chuyện có thật.
〜上で|Sau khi ~ / Trên phương diện ~|Vた・Nの + 上で; Vる + 上で|Làm A rồi mới B (cẩn thận); hoặc "khi làm ~ thì".|内容を確認した上で、ご連絡します。|Sau khi xác nhận nội dung, tôi sẽ liên lạc.|仕事をする上で、一番大切なことは何ですか。|Khi làm việc, điều quan trọng nhất là gì?
〜次第|Ngay khi ~ / Tùy thuộc ~|Vます bỏ ます + 次第; N + 次第だ|Công việc: 確認次第 = ngay khi xác nhận xong.|結果が分かり次第、お知らせします。|Ngay khi biết kết quả tôi sẽ báo.|成功するかどうかはあなた次第です。|Thành công hay không tùy vào bạn.
〜ものの|Tuy ~ nhưng|普通形 + ものの|Văn viết. Thừa nhận A nhưng thực tế B.|対策はとったものの、完全には解決していない。|Tuy đã có biện pháp nhưng chưa giải quyết hoàn toàn.|免許は持っているものの、ほとんど運転しない。|Tuy có bằng lái nhưng hầu như không lái.
〜にもかかわらず|Mặc dù ~ (vậy mà)|普通形・N + にもかかわらず|Trang trọng, ngạc nhiên trước kết quả.|雨にもかかわらず、多くの人が集まった。|Mặc dù mưa nhưng rất nhiều người đến.|注意したにもかかわらず、同じミスが起きた。|Mặc dù đã nhắc nhưng vẫn xảy ra lỗi tương tự.
〜からこそ|Chính vì ~|普通形 + からこそ|Nhấn mạnh lý do.|大切な仕事だからこそ、慎重に進めたい。|Chính vì là việc quan trọng nên muốn làm thận trọng.|失敗したからこそ、学べたことがある。|Chính vì thất bại mới học được.
〜からといって|Không phải chỉ vì ~ mà|普通形 + からといって、〜わけではない|Phản bác suy luận đơn giản.|日本人だからといって、敬語が完璧なわけではない。|Không phải cứ là người Nhật thì kính ngữ hoàn hảo.|安いからといって、すぐ買うのはよくない。|Không nên mua ngay chỉ vì rẻ.
〜ないことには|Nếu không ~ thì không thể|Vない + ことには、〜ない|Điều kiện tiên quyết.|現場を見ないことには、判断できません。|Không xem hiện trường thì không phán đoán được.|やってみないことには、分からない。|Không thử thì không biết.
〜わけにはいかない|Không thể (vì lý do đạo lý) ~|Vる + わけにはいかない; Vない + わけにはいかない (buộc phải)|Không thể làm vì trách nhiệm, lẽ thường.|大事な会議なので、休むわけにはいかない。|Cuộc họp quan trọng nên không thể nghỉ.|頼まれたら、やらないわけにはいかない。|Đã được nhờ thì không thể không làm.
〜ざるを得ない|Đành phải ~|Vない bỏ ない + ざるを得ない (する→せざるを得ない)|Bất đắc dĩ.|部品が届かないので、生産を止めざるを得ない。|Linh kiện không về nên đành phải dừng sản xuất.|上司の指示なら、従わざるを得ない。|Nếu là chỉ thị cấp trên thì đành phải theo.
〜かねない|Có thể (dẫn đến điều xấu)|Vます bỏ ます + かねない|Nguy cơ tiêu cực.|このままでは事故につながりかねない。|Cứ thế này có thể dẫn đến tai nạn.|確認を怠ると、大きな問題になりかねない。|Lơ là kiểm tra có thể thành vấn đề lớn.
〜かねる|Khó mà ~ (từ chối lịch sự)|Vます bỏ ます + かねます|Dùng trong dịch vụ/kinh doanh để từ chối.|そのご要望にはお応えしかねます。|Chúng tôi khó đáp ứng yêu cầu đó.|私では判断しかねますので、上司に確認します。|Tôi khó tự quyết nên sẽ hỏi cấp trên.
〜おそれがある|Có nguy cơ ~|Vる・Nの + おそれがある|Văn viết, tin tức, cảnh báo.|台風が上陸するおそれがあります。|Có nguy cơ bão đổ bộ.|このままでは納期に遅れるおそれがある。|Cứ thế này có nguy cơ trễ hạn giao.
〜に違いない|Chắc chắn là ~|普通形 (N／な bỏ だ) + に違いない|Phán đoán mạnh dựa trên trực giác.|あの人は経験者に違いない。|Người đó chắc chắn là người có kinh nghiệm.|鍵は会社に忘れたに違いない。|Chắc chắn để quên chìa khóa ở công ty.
〜一方だ|Ngày càng ~|Vる + 一方だ|Xu hướng một chiều (thường xấu).|材料費は上がる一方だ。|Chi phí vật liệu ngày càng tăng.|問題は増える一方です。|Vấn đề ngày càng nhiều.
〜つつある|Đang dần ~|Vます bỏ ます + つつある|Văn viết, biến đổi đang diễn ra.|状況は改善しつつあります。|Tình hình đang dần cải thiện.|技術は進歩しつつある。|Kỹ thuật đang tiến bộ.
〜に限らず|Không chỉ ~ mà cả|N + に限らず||この製品は若者に限らず、高齢者にも人気だ。|Sản phẩm này không chỉ được giới trẻ mà cả người cao tuổi ưa chuộng.|日本に限らず、世界中で人手不足だ。|Không chỉ Nhật mà khắp thế giới thiếu nhân lực.
〜ばかりでなく|Không chỉ ~ mà còn|普通形 + ばかりでなく、〜も||彼は技術ばかりでなく、マネジメントも得意だ。|Anh ấy không chỉ giỏi kỹ thuật mà còn giỏi quản lý.|コストばかりでなく、品質も重要です。|Không chỉ chi phí mà chất lượng cũng quan trọng.
〜とは限らない|Không hẳn lúc nào cũng ~|普通形 + とは限らない|Thường đi với 必ずしも.|高い物が必ずしもいいとは限らない。|Đồ đắt không hẳn đã tốt.|マニュアル通りにすればうまくいくとは限らない。|Làm đúng sổ tay chưa chắc đã suôn sẻ.
〜ことから|Từ việc ~ (nên)|普通形 + ことから|Nêu căn cứ, nguồn gốc tên gọi.|現場に油が残っていたことから、漏れが分かった。|Từ việc dầu còn lại ở hiện trường mà phát hiện bị rò.|富士山が見えることから、この名前が付いた。|Vì nhìn thấy núi Phú Sĩ nên có tên này.
〜反面|Mặt khác ~|普通形 (Nである／な) + 反面|Hai mặt trái ngược của một sự việc.|自動化は便利な反面、初期費用が高い。|Tự động hóa tiện lợi nhưng mặt khác chi phí ban đầu cao.|都会は便利な反面、家賃が高い。|Thành phố tiện nhưng tiền nhà đắt.
〜にかけては|Về mặt ~ thì (không thua ai)|N + にかけては|Khen năng lực nổi trội.|配線の速さにかけては、彼が一番だ。|Về tốc độ đi dây thì anh ấy số một.|料理にかけては自信があります。|Về nấu ăn thì tôi tự tin.
〜て以来|Kể từ khi ~|Vて + 以来|Từ mốc quá khứ đến nay.|日本に来て以来、ずっとこの会社で働いています。|Từ khi đến Nhật tôi làm ở công ty này suốt.|入社して以来、無遅刻です。|Từ khi vào công ty chưa đi muộn lần nào.
〜っぱなし|Để nguyên ~ (không xử lý)|Vます bỏ ます + っぱなし|Thường là phê bình.|電気をつけっぱなしにしないでください。|Đừng để đèn bật suốt.|工具を出しっぱなしにするな。|Đừng để dụng cụ bày ra đó.
`,
N1: `
〜をもって|Bằng ~ / Vào thời điểm ~|N + をもって|Rất trang trọng, thông báo chính thức.|本日をもって退職いたします。|Tôi xin nghỉ việc kể từ hôm nay.|書面をもってご通知いたします。|Chúng tôi xin thông báo bằng văn bản.
〜に際して|Nhân dịp / Khi ~|Vる・N + に際して|Trang trọng, dịp đặc biệt.|ご利用に際して、注意事項をお読みください。|Khi sử dụng, xin đọc các lưu ý.|入社に際して、書類を提出してください。|Khi vào công ty, xin nộp hồ sơ.
〜を踏まえて|Dựa trên (xem xét) ~|N + を踏まえて|Hay dùng trong họp, báo cáo.|前回の反省を踏まえて、手順を見直しました。|Dựa trên rút kinh nghiệm lần trước, đã xem lại quy trình.|現状を踏まえた上で判断します。|Phán đoán sau khi cân nhắc hiện trạng.
〜に即して|Phù hợp với / bám sát ~|N + に即して|Theo thực tế, quy định.|実態に即した対策が必要だ。|Cần biện pháp sát với thực tế.|法律に即して処理します。|Xử lý theo đúng pháp luật.
〜いかんによらず|Bất kể ~ thế nào|N の + いかんによらず／いかんにかかわらず|Văn bản trang trọng.|理由のいかんによらず、無断欠勤は認めません。|Bất kể lý do gì, không chấp nhận nghỉ không phép.|結果のいかんにかかわらず、報告してください。|Dù kết quả thế nào cũng hãy báo cáo.
〜ならでは|Chỉ có ở ~|N + ならではの N|Nét đặc trưng riêng.|職人ならではの技術だ。|Đó là kỹ thuật chỉ người thợ lành nghề mới có.|地元ならではの料理を楽しんだ。|Thưởng thức món ăn đặc trưng địa phương.
〜を余儀なくされる|Buộc phải ~ (do hoàn cảnh)|N + を余儀なくされる|Văn viết, tin tức.|台風の影響で、工事は中断を余儀なくされた。|Do bão, công trình buộc phải tạm dừng.|業績悪化で、工場は閉鎖を余儀なくされた。|Vì làm ăn sa sút, nhà máy buộc phải đóng cửa.
〜を皮切りに|Bắt đầu từ ~|N + を皮切りに|Khởi điểm của chuỗi sự kiện.|東京を皮切りに、全国で説明会を開きます。|Bắt đầu từ Tokyo, sẽ tổ chức buổi giới thiệu toàn quốc.|この製品を皮切りに、新シリーズを展開する。|Bắt đầu bằng sản phẩm này, sẽ triển khai dòng mới.
〜に至るまで|Cho đến cả ~|N + に至るまで|Phạm vi bao trùm đến cả điều bất ngờ.|部品の一つ一つに至るまで、厳しく検査している。|Kiểm tra nghiêm ngặt đến từng linh kiện.|子どもから高齢者に至るまで、利用できる。|Từ trẻ em đến người già đều dùng được.
〜ともなると|Một khi đã là ~ thì|N・Vる + ともなると／ともなれば|Ở mức độ, vị trí cao thì đương nhiên.|部長ともなると、責任も重い。|Đã là trưởng phòng thì trách nhiệm cũng nặng.|年末ともなると、どこも忙しい。|Cuối năm thì đâu cũng bận.
〜かたわら|Bên cạnh (công việc chính) ~|Vる・Nの + かたわら|Song song hai hoạt động dài hạn.|会社に勤めるかたわら、日本語を教えている。|Bên cạnh làm công ty, tôi còn dạy tiếng Nhật.|研究のかたわら、本を書いている。|Song song với nghiên cứu, ông ấy viết sách.
〜ずにはいられない|Không thể không ~|Vない bỏ ない + ずにはいられない|Cảm xúc tự nhiên không kìm được.|あの映画を見たら、泣かずにはいられない。|Xem phim đó thì không thể không khóc.|彼の努力には感心せずにはいられない。|Không thể không khâm phục nỗ lực của anh ấy.
〜までもない|Không cần phải ~|Vる + までもない|Hiển nhiên, không đáng làm.|言うまでもなく、安全が第一です。|Khỏi phải nói, an toàn là trên hết.|この程度の修理なら、業者を呼ぶまでもない。|Sửa mức này thì không cần gọi thợ.
〜に越したことはない|Tốt nhất là ~|Vる・Adj・N + に越したことはない|Lời khuyên hiển nhiên.|準備は早いに越したことはない。|Chuẩn bị càng sớm càng tốt.|確認するに越したことはない。|Kiểm tra lại vẫn là tốt nhất.
〜とはいえ|Tuy nói là ~ nhưng|普通形・N + とはいえ|Thừa nhận rồi đưa ra thực tế ngược lại.|春とはいえ、まだ寒い。|Tuy là mùa xuân nhưng vẫn lạnh.|自動化したとはいえ、人の確認は欠かせない。|Dù đã tự động hóa, sự kiểm tra của con người vẫn không thể thiếu.
〜べく|Để ~ (văn viết)|Vる + べく (する→すべく)|Mục đích trang trọng.|納期に間に合わせるべく、全員で取り組んだ。|Để kịp hạn giao, tất cả cùng nỗ lực.|問題を解決すべく、調査を開始した。|Đã bắt đầu điều tra để giải quyết vấn đề.
〜まじき|Không được phép ~ (trái đạo lý)|Vる + まじき N|Rất trang trọng, phê phán.|それは社会人としてあるまじき行為だ。|Đó là hành vi không thể chấp nhận với một người đi làm.|教師にあるまじき発言だ。|Phát ngôn không xứng với giáo viên.
〜をよそに|Mặc kệ ~|N + をよそに|Phớt lờ lo lắng, phản đối.|周囲の心配をよそに、彼は一人で出発した。|Mặc kệ mọi người lo lắng, anh ấy một mình lên đường.|反対をよそに、計画は進められた。|Bất chấp phản đối, kế hoạch vẫn được tiến hành.
〜ものを|Giá mà ~ thì đã (tiếc)|普通形 + ものを|Trách móc, tiếc nuối.|一言相談してくれればよかったものを。|Giá mà nói với tôi một lời thì đã tốt.|早く言えば手伝ったものを。|Nói sớm thì tôi đã giúp rồi.
〜とあって|Vì là ~ (dịp đặc biệt)|普通形・N + とあって|Tình huống đặc biệt dẫn đến kết quả.|連休とあって、高速道路は渋滞している。|Vì là kỳ nghỉ dài nên đường cao tốc tắc.|有名な講師が来るとあって、会場は満席だった。|Vì có diễn giả nổi tiếng nên hội trường kín chỗ.
〜にひきかえ|Trái ngược với ~|N・普通形の + にひきかえ|So sánh đối lập (thường chủ quan).|兄が真面目なのにひきかえ、弟は遊んでばかりいる。|Trái với người anh nghiêm túc, người em chỉ ham chơi.|去年にひきかえ、今年は売り上げが好調だ。|Ngược với năm ngoái, năm nay doanh thu tốt.
〜てやまない|Luôn mong ~ (từ đáy lòng)|Vて + やまない|Dùng với 願う, 期待する, 祈る.|皆様のご活躍を願ってやみません。|Luôn cầu chúc mọi người thành công.|成功を期待してやまない。|Luôn kỳ vọng vào thành công.
〜いかんでは|Tùy theo ~ mà|N + いかんでは／いかんによっては|Kết quả có thể thay đổi tùy điều kiện.|検査結果いかんでは、出荷を停止します。|Tùy kết quả kiểm tra mà có thể dừng xuất hàng.|天候いかんによっては、延期する場合があります。|Tùy thời tiết có thể sẽ hoãn.
〜にかかわる|Liên quan (ảnh hưởng lớn) đến ~|N + にかかわる|Ảnh hưởng nghiêm trọng (命、信用…).|これは命にかかわる問題だ。|Đây là vấn đề liên quan đến tính mạng.|会社の信用にかかわるミスだ。|Lỗi ảnh hưởng đến uy tín công ty.
`,
'Chủ đề': `
Kính ngữ: 尊敬語|Tôn kính ngữ — nâng hành động người trên|いらっしゃる (行く/来る/いる)・召し上がる (食べる)・おっしゃる (言う)・ご覧になる (見る)・お/ご〜になる|Dùng cho hành động của khách hàng, cấp trên.|部長は何時にいらっしゃいますか。|Mấy giờ trưởng phòng đến ạ?|資料をご覧になりましたか。|Anh/chị đã xem tài liệu chưa ạ?
Kính ngữ: 謙譲語|Khiêm nhường ngữ — hạ hành động của mình|参る (行く/来る)・申す (言う)・拝見する (見る)・伺う (聞く/訪ねる)・いたす (する)・お/ご〜する|Dùng cho hành động của bản thân, người trong công ty khi nói với người ngoài.|明日、御社に伺います。|Ngày mai tôi sẽ đến quý công ty.|資料を拝見しました。|Tôi đã xem tài liệu.
Kính ngữ: 丁寧語|Thể lịch sự|です・ます・ございます|ございます là dạng lịch sự cao của あります.|こちらが会議室でございます。|Đây là phòng họp ạ.|何かご質問はございますか。|Quý vị có câu hỏi gì không ạ?
〜させていただきます|Xin phép được làm ~|Vさせて + いただきます|Rất phổ biến trong kinh doanh; đừng lạm dụng.|本日の司会を務めさせていただきます。|Tôi xin phép được dẫn chương trình hôm nay.|資料を送らせていただきます。|Tôi xin phép gửi tài liệu.
〜ていただけますか|Có thể làm ~ giúp tôi không?|Vて + いただけますか／いただけないでしょうか|Nhờ vả lịch sự với cấp trên, khách hàng.|もう一度説明していただけますか。|Anh/chị giải thích lại giúp tôi được không?|明日までにご返信いただけないでしょうか。|Có thể phản hồi trước ngày mai được không ạ?
`,
};
