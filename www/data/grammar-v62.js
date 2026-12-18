/* Ngữ pháp bổ sung v6.2 — N3 & N2 đủ để luyện thi JLPT. Mỗi dòng: mẫu | nghĩa | cấu trúc | ghi chú | ví dụ 1 | dịch 1 | ví dụ 2 | dịch 2 */
var V6_GRAMMAR = window.V6_GRAMMAR || {};
V6_GRAMMAR.N3 = (V6_GRAMMAR.N3 || '') + `
〜ようになる|Trở nên (có thể) ~, bắt đầu ~|V-る／V-可能形 + ようになる|Diễn tả thay đổi dần về năng lực hoặc thói quen. Phủ định: 〜なくなる.|日本語で電話ができるようになりました。|Tôi đã có thể nói chuyện điện thoại bằng tiếng Nhật.|最近、朝早く起きるようになった。|Dạo này tôi bắt đầu dậy sớm.
〜ように（目的）|Để ~ (mục đích)|V-る／V-ない + ように|Dùng với động từ không chủ ý (可能形, なる, わかる…). Với động từ chủ ý dùng 〜ために.|忘れないように、メモしておきます。|Để không quên, tôi sẽ ghi chú lại.|後ろの人にも聞こえるように、大きい声で話してください。|Hãy nói to để người phía sau cũng nghe được.
〜ように言う／頼む|Bảo / nhờ (ai) ~|V-る／V-ない + ように + 言う・頼む・注意する|Truyền đạt gián tiếp mệnh lệnh, nhờ vả.|課長に、明日までに報告書を出すように言われました。|Tôi bị trưởng phòng bảo nộp báo cáo trước ngày mai.|田中さんに、遅れないように伝えてください。|Hãy nhắn anh Tanaka đừng đến muộn.
〜ことにしている|Tôi có thói quen / quy tắc ~ (tự đặt ra)|V-る／V-ない + ことにしている|Quyết định của bản thân đã thành thói quen.|毎朝、ニュースを日本語で聞くことにしています。|Mỗi sáng tôi tập thói quen nghe tin tức bằng tiếng Nhật.|夜10時以降はメールを見ないことにしている。|Tôi đặt quy tắc không xem mail sau 10 giờ tối.
〜ことになっている|Theo quy định thì ~|V-る／V-ない + ことになっている|Quy tắc, lịch đã được quyết định (không phải do mình).|現場ではヘルメットをかぶることになっています。|Ở công trường, theo quy định phải đội mũ bảo hộ.|会議は毎週月曜日に行うことになっている。|Cuộc họp được quy định tổ chức vào thứ Hai hàng tuần.
〜ようだ／〜みたいだ（比喩）|Giống như ~ (so sánh, ví von)|N の／V普通形 + ようだ；N／V普通形 + みたいだ|みたい là văn nói. Dùng 〜ような N / 〜ように V.|彼の日本語はまるで日本人のようだ。|Tiếng Nhật của anh ấy cứ như người Nhật.|今日は夏みたいに暑いね。|Hôm nay nóng như mùa hè nhỉ.
〜ようだ（推量）|Hình như ~ (suy đoán dựa trên quan sát)|普通形（Nの／なAな）+ ようだ|Dựa vào cảm nhận, quan sát của bản thân; lịch sự hơn みたいだ.|機械の調子が悪いようです。|Hình như máy đang trục trặc.|誰か来たようだ。|Hình như có ai đến.
〜そうだ（伝聞）|Nghe nói ~|普通形 + そうだ|Truyền đạt thông tin nghe được; thường đi với 〜によると.|天気予報によると、明日は雪が降るそうです。|Theo dự báo thời tiết, nghe nói ngày mai có tuyết.|あの工場は来年閉鎖するそうだ。|Nghe nói nhà máy đó sẽ đóng cửa năm sau.
〜って|Nghe nói ~ / ~ là (văn nói)|普通形／N + って|Văn nói của 〜そうだ, 〜という, 〜とは.|部長、今日休みだって。|Nghe nói trưởng phòng hôm nay nghỉ đấy.|「ポカヨケ」って何ですか。|"Pokayoke" là gì vậy?
〜っけ|~ nhỉ? (hỏi lại điều mình quên)|普通形（だった）+ っけ|Văn nói, tự hỏi hoặc hỏi lại thông tin.|会議は何時からだったっけ。|Cuộc họp bắt đầu lúc mấy giờ nhỉ?|この部品、どこに置いたっけ。|Linh kiện này mình để đâu rồi nhỉ?
〜とか|Nào là ~ (liệt kê) / nghe nói hình như ~|N／V + とか|Liệt kê ví dụ trong văn nói; hoặc truyền đạt thông tin không chắc chắn.|休みの日は掃除とか洗濯とかをします。|Ngày nghỉ tôi dọn dẹp, giặt giũ các thứ.|山田さん、来月結婚するとか。|Nghe đâu anh Yamada tháng sau cưới.
〜なんて|~ như thế này thì… (ngạc nhiên, coi nhẹ)|N／普通形 + なんて|Diễn tả ngạc nhiên, bất ngờ hoặc xem nhẹ.|一日で全部終わらせるなんて無理です。|Làm xong hết trong một ngày thì không thể nào.|ここで君に会うなんて、びっくりした。|Gặp cậu ở đây thật bất ngờ.
〜くらい／〜ぐらい（程度）|Đến mức ~|普通形／N + くらい|Chỉ mức độ; 〜くらい〜はない: không gì bằng.|泣きたいくらい疲れた。|Mệt đến mức muốn khóc.|日本の夏くらい蒸し暑いところはない。|Không đâu oi bức bằng mùa hè Nhật.
〜ほど〜ない|Không ~ bằng|N1 は N2 ほど + Aない|So sánh phủ định.|今年の冬は去年ほど寒くない。|Mùa đông năm nay không lạnh bằng năm ngoái.|この仕事は思ったほど難しくなかった。|Công việc này không khó như tôi nghĩ.
〜に比べて|So với ~|N + に比べて／比べると|Dùng để so sánh hai sự vật.|去年に比べて、不良品が半分に減った。|So với năm ngoái, hàng lỗi giảm một nửa.|東京に比べると、大阪は物価が安い。|So với Tokyo, giá cả ở Osaka rẻ hơn.
〜はずだ|Chắc chắn là ~ (theo lý)|普通形（Nの／なAな）+ はずだ|Suy luận chắc chắn dựa trên căn cứ.|メールは昨日送ったので、もう届いているはずです。|Hôm qua tôi đã gửi mail nên chắc chắn đã đến rồi.|電源を入れたから動くはずなんだけど…。|Đã bật nguồn rồi nên lẽ ra phải chạy chứ…
〜まま|Để nguyên ~, giữ nguyên trạng thái|V-た／V-ない／N の／A + まま|Trạng thái không thay đổi.|エアコンをつけたまま寝てしまった。|Tôi lỡ ngủ mà vẫn để điều hòa bật.|靴のまま入らないでください。|Xin đừng đi nguyên giày vào.
〜てからでないと|Nếu chưa ~ thì không thể|V-て + からでないと／からでなければ|Vế sau là phủ định / khó khăn.|上司に確認してからでないと、お返事できません。|Nếu chưa xác nhận với cấp trên thì tôi không thể trả lời.|電源を切ってからでないと、点検してはいけない。|Chưa ngắt nguồn thì không được kiểm tra.
〜たところ|Sau khi ~ thì (phát hiện)|V-た + ところ|Làm thử rồi kết quả là… (thường là phát hiện mới).|お客様に聞いてみたところ、すぐ返事が来ました。|Tôi thử hỏi khách hàng thì có câu trả lời ngay.|調べたところ、配線が外れていた。|Kiểm tra thì thấy dây điện bị tuột.
〜ところだった|Suýt nữa thì ~|V-る + ところだった|Việc xấu suýt xảy ra.|もう少しで電車に乗り遅れるところだった。|Suýt nữa thì lỡ tàu.|確認しなければ、間違った部品を送るところでした。|Nếu không kiểm tra thì suýt gửi nhầm linh kiện.
〜ばよかった|Giá mà ~ thì tốt (hối tiếc)|V-ば + よかった|Hối tiếc việc đã (không) làm.|もっと早く相談すればよかった。|Giá mà tôi trao đổi sớm hơn.|あんなこと、言わなければよかった。|Giá mà tôi đã không nói điều đó.
〜のに（不満・逆接）|Vậy mà ~, thế mà ~|普通形（なAな／Nな）+ のに|Thể hiện bất mãn, ngạc nhiên khi kết quả trái kỳ vọng.|何度も説明したのに、まだ分かってもらえない。|Đã giải thích bao lần mà vẫn chưa hiểu.|日曜日なのに、出勤しなければならない。|Chủ nhật mà vẫn phải đi làm.
〜としても|Cho dù ~ đi nữa|普通形 + としても|Giả định; vế sau không thay đổi.|今から急いだとしても、間に合わないだろう。|Dù giờ có vội đi nữa chắc cũng không kịp.|安いとしても、品質が悪いものは買わない。|Dù có rẻ thì đồ kém chất lượng tôi cũng không mua.
たとえ〜ても|Cho dù ~ thì|たとえ + V-て／Aくて／Nでも + も|Nhấn mạnh giả định.|たとえ失敗しても、もう一度挑戦します。|Cho dù có thất bại, tôi sẽ thử lại lần nữa.|たとえ雨でも、工事は予定どおり行います。|Cho dù trời mưa, công trình vẫn tiến hành theo kế hoạch.
〜にしても|Dù là ~ thì cũng|N／普通形 + にしても|Thừa nhận vế trước nhưng vế sau vẫn đúng.|忙しいにしても、連絡ぐらいはしてほしい。|Dù bận thì ít ra cũng nên liên lạc.|冗談にしても、言いすぎだ。|Dù là đùa thì cũng quá lời.
〜ながら（逆接）|Tuy ~ nhưng|V-ます／Aい／N + ながら(も)|Hai trạng thái trái ngược; văn viết.|悪いと知りながら、やめられない。|Tuy biết là xấu nhưng không bỏ được.|狭いながらも、楽しい我が家。|Tuy chật nhưng là ngôi nhà vui vẻ của tôi.
〜くせに|Mặc dù ~ vậy mà (chê trách)|普通形（なAな／Nの）+ くせに|Thái độ trách móc, khinh thường; không dùng với người trên.|知っているくせに、教えてくれない。|Biết rõ mà không chịu chỉ cho.|新人のくせに、生意気だ。|Là lính mới mà láo.
〜とたん（に）|Vừa ~ thì ngay lập tức|V-た + とたん(に)|Việc bất ngờ xảy ra ngay sau đó.|スイッチを入れたとたん、ブレーカーが落ちた。|Vừa bật công tắc thì aptomat nhảy.|立ち上がったとたんに、めまいがした。|Vừa đứng dậy thì chóng mặt.
〜最中（に）|Đang lúc ~ thì|V-ている／N の + 最中(に)|Đang giữa chừng một việc thì có chuyện xảy ra.|会議の最中に、電話が鳴った。|Đang giữa cuộc họp thì điện thoại reo.|作業している最中に、停電した。|Đang làm việc thì mất điện.
〜てはじめて|Phải ~ rồi mới (nhận ra)|V-て + はじめて|Sau trải nghiệm mới hiểu ra điều gì.|日本に来てはじめて、敬語の大切さが分かった。|Phải đến Nhật tôi mới hiểu tầm quan trọng của kính ngữ.|病気になってはじめて、健康のありがたさを知った。|Bị ốm rồi mới biết quý sức khỏe.
〜までに|Trước (thời hạn) ~|N／V-る + までに|Hạn chót; khác まで (suốt đến khi).|金曜日までに見積書を送ってください。|Hãy gửi bảng báo giá trước thứ Sáu.|お客様が来るまでに、会議室を準備します。|Tôi sẽ chuẩn bị phòng họp trước khi khách đến.
〜ついでに|Nhân tiện ~|V-る／V-た／N の + ついでに|Tận dụng việc chính để làm thêm việc khác.|コンビニに行くついでに、切手を買ってきてくれる？|Nhân tiện đi konbini mua giúp tôi tem được không?|出張のついでに、友達に会った。|Nhân chuyến công tác tôi gặp bạn.
〜に代わって|Thay cho ~, thay mặt ~|N + に代わって／に代わり|Thay thế người / vật.|社長に代わって、私がご挨拶申し上げます。|Thay mặt giám đốc, tôi xin phát biểu chào mừng.|最近は人に代わって、ロボットが溶接をしている。|Gần đây robot hàn thay cho con người.
〜によると／〜によれば|Theo ~ (nguồn tin)|N + によると|Nguồn thông tin; vế sau thường là 〜そうだ／〜らしい.|ニュースによると、台風が近づいているそうだ。|Theo tin tức, bão đang đến gần.|課長の話によれば、来月から新しいシステムを使うらしい。|Theo lời trưởng phòng, hình như từ tháng sau dùng hệ thống mới.
〜をはじめ（として）|Tiêu biểu là ~, trước tiên là|N + をはじめ(として)|Nêu ví dụ tiêu biểu trong nhóm.|社長をはじめ、社員全員が参加した。|Toàn bộ nhân viên, đứng đầu là giám đốc, đã tham gia.|この工場では、トヨタをはじめ多くの会社の部品を作っている。|Nhà máy này làm linh kiện cho nhiều công ty, tiêu biểu là Toyota.
〜を中心に|Lấy ~ làm trung tâm|N + を中心に(して)／を中心とする|Trọng tâm, nhân vật chính.|若者を中心に、このアプリが人気だ。|Ứng dụng này được ưa chuộng chủ yếu trong giới trẻ.|新しいプロジェクトは山田さんを中心に進めます。|Dự án mới sẽ tiến hành với anh Yamada làm trung tâm.
〜をこめて|Gửi gắm ~, với tất cả ~|N + をこめて|Thường đi với 心, 愛, 感謝.|感謝の気持ちをこめて、手紙を書きました。|Tôi viết thư với tất cả lòng biết ơn.|心をこめて料理を作った。|Tôi đã nấu ăn bằng cả tấm lòng.
〜わりに（は）|So với ~ thì (khá là)|普通形（なAな／Nの）+ わりに|Kết quả khác với mức mong đợi từ điều kiện.|この店は値段のわりに、おいしい。|Quán này ngon so với giá tiền.|よく勉強したわりには、点数が悪かった。|Học kỹ thế mà điểm lại kém.
〜だけでなく|Không chỉ ~ mà còn|普通形（なAな／N）+ だけでなく|Thường đi với 〜も.|彼は日本語だけでなく、英語も話せる。|Anh ấy không chỉ nói được tiếng Nhật mà cả tiếng Anh.|この機械は速いだけでなく、精度も高い。|Máy này không chỉ nhanh mà còn chính xác cao.
〜ばかりか|Không những ~ mà còn|普通形（なAな／N）+ ばかりか|Nhấn mạnh hơn だけでなく; vế sau thường mức độ cao hơn.|彼は遅刻したばかりか、資料も忘れてきた。|Anh ta không những đến muộn mà còn quên tài liệu.|この薬は効かないばかりか、副作用もある。|Thuốc này không những không hiệu quả mà còn có tác dụng phụ.
〜はもちろん|~ thì đương nhiên, (cả ~ nữa)|N + はもちろん|Điều hiển nhiên, thêm điều khác.|この店は平日はもちろん、週末も混んでいる。|Quán này ngày thường đã đông, cuối tuần thì khỏi nói.|安全はもちろん、品質にも注意してください。|An toàn là đương nhiên, hãy chú ý cả chất lượng.
〜さえ|Ngay cả ~ (cũng)|N(+trợ từ) + さえ|Nhấn mạnh ví dụ cực đoan.|忙しくて、昼ご飯を食べる時間さえない。|Bận đến mức ngay cả thời gian ăn trưa cũng không có.|子供でさえ知っていることだ。|Đó là chuyện ngay cả trẻ con cũng biết.
〜こそ|Chính ~ (nhấn mạnh)|N + こそ|Nhấn mạnh; こちらこそ.|今年こそ、N2に合格したい。|Năm nay nhất định tôi muốn đỗ N2.|「よろしくお願いします。」「こちらこそ。」|"Rất mong được giúp đỡ." "Chính tôi mới phải nói vậy."
〜なんか／〜など（軽視）|~ như là (coi nhẹ / khiêm tốn)|N + なんか／など|Coi nhẹ, khiêm tốn hoặc phủ định mạnh.|私なんか、まだまだです。|Tôi thì còn kém lắm.|嘘なんかついていません。|Tôi không hề nói dối.
〜きる|Làm hết, làm trọn ~|V-ます + きる|Hoàn toàn; 〜きれない: không thể ~ hết.|マラソンを最後まで走りきった。|Tôi đã chạy hết quãng marathon.|仕事が多すぎて、一日ではやりきれない。|Việc nhiều quá, một ngày không làm hết.
〜かける|Đang ~ dở, ~ dở dang|V-ます + かける／かけの N|Hành động chưa hoàn thành.|読みかけの本が机の上にある。|Cuốn sách đang đọc dở để trên bàn.|言いかけて、やめた。|Định nói rồi lại thôi.
〜出す|Bắt đầu ~ (đột ngột)|V-ます + 出す|Hành động bắt đầu bất chợt.|急に雨が降り出した。|Đột nhiên trời đổ mưa.|赤ちゃんが急に泣き出した。|Em bé đột nhiên òa khóc.
〜直す|Làm lại ~|V-ます + 直す|Làm lại cho đúng / tốt hơn.|間違えたので、書き直します。|Vì sai nên tôi viết lại.|図面を見直してください。|Hãy xem lại bản vẽ.
〜合う|~ lẫn nhau|V-ます + 合う|Hành động tương hỗ.|問題点をチームで話し合いましょう。|Cả đội hãy thảo luận về vấn đề.|困ったときは助け合うことが大切だ。|Khi khó khăn, giúp đỡ lẫn nhau là quan trọng.
〜がる|(Người khác) cảm thấy ~, muốn ~|Aい／なA (bỏ い・な) + がる；V-たがる|Diễn tả cảm xúc của ngôi thứ ba.|子供が新しいゲームを欲しがっている。|Bọn trẻ đang muốn trò chơi mới.|彼は寒がりで、夏でも長袖を着ている。|Anh ấy hay lạnh, mùa hè cũng mặc áo dài tay.
〜がち|Hay ~, có khuynh hướng ~ (xấu)|V-ます／N + がち|Xu hướng không tốt.|冬は運動不足になりがちだ。|Mùa đông dễ bị thiếu vận động.|彼は病気がちで、よく休む。|Anh ấy hay ốm nên thường nghỉ.
〜気味|Hơi ~, có vẻ ~|V-ます／N + 気味|Có dấu hiệu nhẹ (thường không tốt).|ちょっと風邪気味なので、早く帰ります。|Tôi hơi cảm nên xin về sớm.|最近、仕事が遅れ気味だ。|Dạo này công việc có vẻ chậm.
〜的|Mang tính ~|N(Hán) + 的(な／に)|Tạo tính từ đuôi な từ danh từ Hán.|具体的に説明してください。|Hãy giải thích cụ thể.|これは技術的な問題です。|Đây là vấn đề mang tính kỹ thuật.
〜させてください|Xin cho phép tôi ~|V-使役て + ください|Xin phép làm gì một cách lịch sự.|その仕事、私にやらせてください。|Việc đó xin để tôi làm.|今日は早めに帰らせていただけませんか。|Hôm nay cho phép tôi về sớm được không ạ?
〜させられる（使役受身）|Bị bắt phải ~|V-使役受身（させられる／される）|Bị ép làm điều không muốn.|子供のころ、毎日ピアノを練習させられた。|Hồi nhỏ tôi bị bắt tập piano mỗi ngày.|飲み会で歌を歌わされた。|Tôi bị bắt hát ở buổi nhậu.
〜ことだ（忠告）|Nên ~ (khuyên)|V-る／V-ない + ことだ|Lời khuyên của người trên.|上手になりたければ、毎日練習することだ。|Muốn giỏi thì nên luyện tập mỗi ngày.|分からないときは、一人で悩まないことだ。|Khi không hiểu thì đừng một mình phiền não.
〜ものだ（当然・回想）|Lẽ đương nhiên là ~ / ngày xưa thường ~|V-る + ものだ；V-た + ものだ|Bản chất / lời khuyên chung; hoặc hồi tưởng thói quen xưa.|人の話は最後まで聞くものだ。|Nghe người khác nói thì phải nghe đến cuối.|学生のころは、よく徹夜したものだ。|Hồi sinh viên tôi hay thức trắng đêm.
〜てしかたがない|~ không chịu nổi, rất ~|V-て／Aくて／なAで + しかたがない|Cảm xúc, cảm giác mạnh không kiểm soát được.|眠くてしかたがない。|Buồn ngủ không chịu nổi.|家族に会いたくてしかたがない。|Tôi nhớ gia đình da diết.
〜てたまらない|~ không chịu được|V-て／Aくて／なAで + たまらない|Cảm xúc, cảm giác rất mạnh.|歯が痛くてたまらない。|Đau răng không chịu được.|合格して、うれしくてたまらない。|Đỗ rồi, vui không tả nổi.
〜ようがない|Không có cách nào ~|V-ます + ようがない|Muốn làm cũng không có cách.|連絡先が分からないので、連絡しようがない。|Không biết thông tin liên lạc nên không có cách nào liên lạc.|ここまで壊れたら、直しようがない。|Hỏng đến mức này thì không sửa được.
〜に加えて|Thêm vào ~, ngoài ~ ra còn|N + に加えて|Bổ sung yếu tố.|雨に加えて、風も強くなってきた。|Ngoài mưa, gió cũng mạnh lên.|基本給に加えて、残業手当が出ます。|Ngoài lương cơ bản còn có phụ cấp tăng ca.
〜うえ（に）|Hơn nữa, không những ~ mà còn|普通形（なAな／Nの）+ うえ(に)|Thêm thông tin cùng chiều (tốt + tốt / xấu + xấu).|この部屋は広いうえに、駅から近い。|Phòng này rộng, lại gần ga.|道に迷ったうえ、雨にも降られた。|Đã lạc đường lại còn bị mưa.
〜とすると／〜とすれば|Nếu giả sử ~ thì|普通形 + とすると／とすれば|Giả định để suy luận.|会議が2時間かかるとすると、終わるのは5時だ。|Nếu cuộc họp mất 2 tiếng thì 5 giờ mới xong.|留学するとすれば、どこの国がいいですか。|Nếu đi du học thì nước nào tốt?
〜場合（は）|Trường hợp ~|V普通形／Aい／なAな／Nの + 場合(は)|Giả định tình huống; hay dùng trong quy định, hướng dẫn.|異常が発生した場合は、すぐに機械を止めてください。|Trường hợp xảy ra bất thường, hãy dừng máy ngay.|雨の場合は、中止します。|Nếu mưa sẽ hủy.
〜ごとに|Cứ mỗi ~|N／V-る + ごとに|Lặp lại theo từng đơn vị.|1時間ごとに温度を記録してください。|Hãy ghi nhiệt độ mỗi giờ.|会うごとに、彼の日本語は上手になっている。|Mỗi lần gặp, tiếng Nhật của anh ấy lại giỏi hơn.
〜おきに|Cách ~ một lần|数量 + おきに|Cách quãng. 1日おき = cách 1 ngày.|このバスは10分おきに来ます。|Xe buýt này cứ 10 phút có một chuyến.|1日おきにジムに通っている。|Tôi đi gym cách ngày.
〜に従って|Theo ~ / càng ~ càng|N／V-る + に従って|1) Làm theo chỉ thị; 2) thay đổi tương ứng.|マニュアルに従って、作業してください。|Hãy làm việc theo hướng dẫn.|年を取るに従って、体力が落ちる。|Càng lớn tuổi, thể lực càng giảm.
〜につれて|Càng ~ thì càng|N／V-る + につれて|Thay đổi tỷ lệ thuận tự nhiên.|日本の生活に慣れるにつれて、友達も増えた。|Càng quen cuộc sống ở Nhật, bạn bè càng nhiều.|時間がたつにつれて、痛みが消えた。|Thời gian trôi đi, cơn đau biến mất.
〜とともに|Cùng với ~|N／V-る + とともに|Cùng nhau; đồng thời; thay đổi theo.|家族とともに、日本に来ました。|Tôi đến Nhật cùng gia đình.|技術の進歩とともに、生活が便利になった。|Cùng với tiến bộ kỹ thuật, cuộc sống trở nên tiện lợi.
〜かどうか|Có ~ hay không|普通形（なA／N）+ かどうか|Câu hỏi có/không lồng trong câu.|間に合うかどうか、まだ分かりません。|Vẫn chưa biết có kịp hay không.|電源が入っているかどうか、確認してください。|Hãy kiểm tra xem nguồn đã bật chưa.
〜ずつ|Mỗi ~, từng ~|数量 + ずつ|Chia đều, tăng dần.|一人2枚ずつ取ってください。|Mỗi người lấy 2 tờ.|少しずつ日本語が分かるようになった。|Tôi dần dần hiểu tiếng Nhật.
〜だらけ|Đầy ~, toàn ~ (xấu)|N + だらけ|Nhiều quá mức, thường tiêu cực.|この書類は間違いだらけだ。|Tài liệu này toàn lỗi.|作業の後、服が油だらけになった。|Sau khi làm việc, quần áo dính đầy dầu.
〜向き／〜向け|Phù hợp với ~ / dành cho ~|N + 向き(だ／の)；N + 向け(だ／の)|向き: tự nhiên phù hợp; 向け: được làm ra dành cho.|この料理は子供向きだ。|Món này hợp với trẻ em.|これは外国人向けの日本語教科書です。|Đây là sách tiếng Nhật dành cho người nước ngoài.
〜ため（に）（原因）|Vì ~ (nguyên nhân, trang trọng)|普通形（なAな／Nの）+ ため(に)|Văn viết, thông báo.|事故のため、電車が遅れています。|Do tai nạn nên tàu đang bị trễ.|大雨が降ったため、工事が中止になった。|Vì mưa lớn nên công trình bị tạm dừng.
〜から〜にかけて|Từ ~ đến ~ (khoảng)|N1 から N2 にかけて|Phạm vi thời gian/không gian không rõ ranh giới.|今夜から明日の朝にかけて、雪が降るでしょう。|Từ tối nay đến sáng mai có lẽ sẽ có tuyết.|関東から東北にかけて地震があった。|Có động đất từ vùng Kanto đến Tohoku.
〜ふりをする|Giả vờ ~|普通形（なAな／Nの）+ ふりをする|Làm như thể.|分からないのに、分かったふりをしてはいけない。|Không hiểu mà giả vờ hiểu là không được.|彼は寝たふりをしている。|Anh ta đang giả vờ ngủ.
〜つもりだった／〜たつもり|Đã định ~ / cứ tưởng là đã ~|V-る + つもりだった；V-た + つもり|Ý định không thành / niềm tin chủ quan.|今日中に終わらせるつもりだったが、無理だった。|Tôi định làm xong trong hôm nay nhưng không được.|ちゃんと説明したつもりですが、伝わっていなかった。|Tôi tưởng đã giải thích kỹ nhưng họ lại không hiểu.
〜というのは|~ nghĩa là, ~ là|N + というのは〜ことだ|Giải thích định nghĩa.|「ホウレンソウ」というのは、報告・連絡・相談のことです。|"Hourenso" nghĩa là báo cáo, liên lạc, trao đổi.|残業というのは、決められた時間以上に働くことだ。|Tăng ca là làm việc quá giờ quy định.
〜というより|Nói là ~ thì đúng hơn là|普通形 + というより|So sánh cách diễn đạt phù hợp hơn.|今日は涼しいというより、寒い。|Hôm nay nói lạnh thì đúng hơn là mát.|彼は先輩というより、友達のような存在だ。|Anh ấy giống bạn hơn là tiền bối.
〜といっても|Tuy nói là ~ nhưng|普通形 + といっても|Thực tế không như người ta nghĩ.|日本語が話せるといっても、簡単な会話だけです。|Nói là biết tiếng Nhật nhưng chỉ hội thoại đơn giản thôi.|休みといっても、半日だけだ。|Gọi là nghỉ nhưng chỉ nửa ngày.
〜ないことはない|Không phải là không ~|V-ない／Aくない + ことはない|Khẳng định yếu, có khả năng.|難しいけど、できないことはない。|Khó nhưng không phải là không làm được.|行きたくないことはないが、時間がない。|Không phải không muốn đi nhưng không có thời gian.
`;
V6_GRAMMAR.N2 = (V6_GRAMMAR.N2 || '') + `
〜あげく（に）|Sau một hồi ~ cuối cùng thì (kết quả xấu)|V-た／N の + あげく|Sau quá trình dài, kết quả không mong muốn.|さんざん迷ったあげく、何も買わなかった。|Phân vân mãi, cuối cùng chẳng mua gì.|長時間の議論のあげく、結論は出なかった。|Sau thời gian dài tranh luận, cuối cùng không có kết luận.
〜末（に）|Sau khi ~ (kỹ lưỡng) cuối cùng|V-た／N の + 末(に)|Sau nỗ lực, suy nghĩ; kết quả thường tích cực hoặc trung tính.|よく考えた末に、転職を決めた。|Sau khi suy nghĩ kỹ, tôi quyết định chuyển việc.|話し合いの末、新しい方法を採用することになった。|Sau khi bàn bạc, đã quyết định áp dụng phương pháp mới.
〜以上（は）|Một khi đã ~ thì|普通形 + 以上(は)|Đã như vậy thì đương nhiên phải…|引き受けた以上は、最後まで責任を持ちます。|Một khi đã nhận thì tôi sẽ chịu trách nhiệm đến cùng.|約束した以上、守らなければならない。|Đã hứa thì phải giữ.
〜からには|Một khi đã ~ thì nhất định|普通形 + からには|Giống 以上は, mang ý quyết tâm.|日本に来たからには、N1に合格したい。|Đã đến Nhật thì nhất định muốn đỗ N1.|やるからには、一番を目指そう。|Đã làm thì hãy nhắm vị trí số một.
〜上は|Một khi đã ~ (trang trọng)|V-る／V-た + 上は|Văn viết, trang trọng.|契約を結んだ上は、条件を守るべきだ。|Đã ký hợp đồng thì phải tuân thủ điều kiện.|こうなった上は、全力でやるしかない。|Đã đến nước này thì chỉ còn cách làm hết sức.
〜限り|Chừng nào còn ~ / trong phạm vi ~|V-る／V-ている／N である + 限り|Điều kiện duy trì; 〜ない限り: chừng nào chưa ~.|体が元気な限り、働き続けたい。|Chừng nào còn khỏe tôi muốn tiếp tục làm việc.|許可がない限り、ここに入ってはいけない。|Chừng nào chưa được phép thì không được vào đây.
〜限りでは|Theo phạm vi (tôi biết) thì|V-る／V-た + 限りでは|Giới hạn phạm vi thông tin.|私が知っている限りでは、彼はまじめな人です。|Theo như tôi biết, anh ấy là người nghiêm túc.|調べた限りでは、問題は見つからなかった。|Trong phạm vi đã kiểm tra, không phát hiện vấn đề.
〜かと思うと／〜かと思ったら|Vừa mới ~ thì đã (ngay)|V-た + かと思うと|Hai sự việc trái ngược xảy ra liên tiếp (người khác / hiện tượng).|空が暗くなったかと思うと、急に雨が降り出した。|Trời vừa tối sầm thì mưa đổ xuống.|帰ってきたかと思ったら、また出かけた。|Vừa về đến thì lại đi ra ngoài.
〜か〜ないかのうちに|Vừa mới ~ (chưa kịp) thì đã|V-る／V-た + か + V-ない + かのうちに|Hai việc gần như đồng thời.|ベルが鳴るか鳴らないかのうちに、学生たちは教室を出た。|Chuông chưa kịp reo xong, học sinh đã ra khỏi lớp.|横になるかならないかのうちに、眠ってしまった。|Vừa nằm xuống đã ngủ mất.
〜がたい|Khó mà ~|V-ます + がたい|Khó về mặt tâm lý (信じがたい, 許しがたい).|彼がそんなことをしたとは信じがたい。|Thật khó tin anh ấy đã làm điều đó.|それは理解しがたい考え方だ。|Đó là cách nghĩ khó hiểu.
〜かのようだ|Cứ như thể là ~|普通形（N・なA である）+ かのようだ|So sánh với điều không thật.|彼は何も知らないかのような顔をしていた。|Anh ta làm mặt như thể chẳng biết gì.|まるで春が来たかのような暖かさだ。|Ấm áp như thể mùa xuân đã đến.
〜からして|Ngay từ ~ (đã)|N + からして|Lấy ví dụ cơ bản nhất để đánh giá.|この店は入口からしておしゃれだ。|Quán này ngay từ lối vào đã sành điệu.|あの人は話し方からして、偉そうだ。|Người kia ngay từ cách nói đã có vẻ kiêu căng.
〜からすると／〜からすれば|Xét từ ~, nhìn từ ~|N + からすると|Căn cứ hoặc góc nhìn để phán đoán.|親の立場からすると、子供には安全な仕事をしてほしい。|Từ góc độ cha mẹ, muốn con làm việc an toàn.|この数字からすれば、目標達成は難しい。|Xét từ con số này, đạt mục tiêu là khó.
〜きり|Chỉ ~ / từ khi ~ rồi không|V-た + きり；N + きり|1) Chỉ có; 2) sau đó không thay đổi.|彼とは去年会ったきり、連絡していない。|Từ lần gặp năm ngoái tôi chưa liên lạc với anh ấy.|二人きりで話したい。|Tôi muốn nói chuyện riêng hai người.
〜げ|Có vẻ ~ (vẻ mặt, dáng điệu)|Aい（bỏ い）／なA + げ|Vẻ bề ngoài cảm xúc.|彼女は寂しげな顔をしていた。|Cô ấy có gương mặt buồn bã.|子供たちが楽しげに遊んでいる。|Bọn trẻ đang chơi có vẻ vui.
〜ことだから|Vì là ~ (nên chắc chắn)|N の + ことだから|Dựa vào tính cách người đó để phán đoán.|まじめな田中さんのことだから、きっと間に合わせるだろう。|Anh Tanaka nghiêm túc thế nên chắc chắn sẽ kịp.|あの人のことだから、また遅れてくるよ。|Người đó thì kiểu gì cũng lại đến muộn.
〜ことなく|Mà không ~|V-る + ことなく|Văn viết của 〜ないで.|彼は休むことなく、10時間働き続けた。|Anh ấy làm liên tục 10 tiếng không nghỉ.|迷うことなく、この会社を選んだ。|Tôi chọn công ty này không chút do dự.
〜ことに（は）|Thật là ~ (cảm xúc người nói)|V-た／Aい／なAな + ことに|Nhấn mạnh cảm xúc trước sự việc.|うれしいことに、昇進が決まった。|Thật vui là tôi đã được thăng chức.|驚いたことに、彼は一度で合格した。|Thật ngạc nhiên là anh ấy đỗ ngay lần đầu.
〜際（に）|Khi ~ (trang trọng)|V-る／V-た／N の + 際(に)|Dùng trong thông báo, văn bản công việc.|お帰りの際は、忘れ物にご注意ください。|Khi ra về, xin chú ý đồ để quên.|機械を使用する際には、必ず保護メガネをかけてください。|Khi sử dụng máy, nhất định đeo kính bảo hộ.
〜次第で／〜次第だ|Tùy thuộc vào ~|N + 次第で／次第だ|Kết quả phụ thuộc vào yếu tố.|結果次第で、計画を変更します。|Tùy kết quả mà sẽ thay đổi kế hoạch.|合格できるかどうかは、あなたの努力次第だ。|Đỗ hay không tùy vào nỗ lực của bạn.
〜上（じょう）|Về mặt ~|N + 上(は／の)|Về phương diện (法律上, 仕事上, 安全上).|安全上の理由で、ここは立入禁止です。|Vì lý do an toàn, khu này cấm vào.|仕事上の付き合いも大切だ。|Quan hệ trong công việc cũng quan trọng.
〜ずにはいられない|Không thể không ~|V-ない（bỏ ない）+ ずにはいられない（する→せずには）|Không kìm được cảm xúc / hành động.|あの映画を見て、泣かずにはいられなかった。|Xem phim đó tôi không cầm được nước mắt.|困っている人を見ると、助けずにはいられない。|Thấy người gặp khó tôi không thể không giúp.
〜せいか|Có lẽ vì ~ (không chắc)|普通形（なAな／Nの）+ せいか|Nguyên nhân phỏng đoán, kết quả thường xấu.|寝不足のせいか、頭が痛い。|Có lẽ do thiếu ngủ nên đau đầu.|年のせいか、最近疲れやすい。|Có lẽ vì tuổi tác, dạo này dễ mệt.
〜だけあって|Đúng là ~ có khác|普通形（なAな／N）+ だけあって|Đánh giá tích cực xứng với danh tiếng.|さすがプロだけあって、作業が早い。|Đúng là dân chuyên nghiệp, làm nhanh thật.|10年日本に住んでいただけあって、日本語がうまい。|Sống ở Nhật 10 năm có khác, tiếng Nhật giỏi.
〜だけに|Chính vì ~ nên (càng)|普通形（なAな／N）+ だけに|Vì lý do đặc biệt nên mức độ càng cao.|期待していただけに、失敗が残念だ。|Chính vì kỳ vọng nhiều nên thất bại càng tiếc.|ベテランだけに、ミスは許されない。|Chính vì là người kỳ cựu nên càng không được phép sai.
〜たところで|Dù có ~ thì cũng (vô ích)|V-た + ところで|Vế sau phủ định, vô ích.|今から急いだところで、もう間に合わない。|Giờ có vội thì cũng không kịp nữa.|いくら説明したところで、彼は信じないだろう。|Giải thích bao nhiêu thì anh ta cũng không tin.
〜っこない|Không đời nào ~ (văn nói)|V-ます + っこない|Phủ định mạnh khả năng.|こんな量、一日でできっこない。|Lượng này không đời nào làm xong trong một ngày.|宝くじなんて当たりっこない。|Xổ số thì không đời nào trúng.
〜つつ（も）|Vừa ~ / tuy ~ nhưng|V-ます + つつ(も)|1) Đồng thời (văn viết); 2) つつも: trái ngược.|体に悪いと知りつつも、たばこをやめられない。|Biết là hại sức khỏe nhưng không bỏ được thuốc lá.|景色を楽しみつつ、山道を歩いた。|Vừa ngắm cảnh vừa đi đường núi.
〜てならない|~ không chịu được (tự nhiên trào lên)|V-て／Aくて／なAで + ならない|Cảm xúc tự phát mạnh; văn viết hơn たまらない.|故郷の母のことが心配でならない。|Tôi lo cho mẹ ở quê không yên.|彼が犯人のような気がしてならない。|Tôi cứ có cảm giác anh ta là thủ phạm.
〜てしょうがない|~ quá, ~ không chịu nổi (văn nói)|V-て／Aくて／なAで + しょうがない|Văn nói của しかたがない.|暑くてしょうがない。|Nóng không chịu nổi.|新しい仕事が楽しくてしょうがない。|Công việc mới vui quá.
〜てはいられない|Không thể cứ ~ mãi được|V-て + はいられない|Tình thế buộc phải hành động.|試験まで1か月だから、遊んではいられない。|Còn 1 tháng nữa thi nên không thể chơi mãi được.|のんびりしてはいられない。すぐ出発しよう。|Không thể thong thả được. Xuất phát ngay thôi.
〜というと|Nói đến ~ thì (nghĩ ngay đến)|N + というと／といえば|Liên tưởng tiêu biểu.|日本の冬というと、温泉を思い出す。|Nói đến mùa đông Nhật là tôi nhớ đến suối nước nóng.|ベトナムといえば、フォーが有名ですね。|Nói đến Việt Nam thì phở nổi tiếng nhỉ.
〜というものだ|Đó chính là ~ (nhận định)|普通形 + というものだ|Khẳng định bản chất, lẽ thường.|人の物を勝手に使うのは、失礼というものだ。|Tự tiện dùng đồ người khác thì đúng là thất lễ.|これが人生というものだ。|Đó chính là cuộc đời.
〜というものではない|Không hẳn là ~|普通形 + というものではない|Phủ định quan niệm chung.|高ければいいというものではない。|Không phải cứ đắt là tốt.|長く働けば成果が出るというものではない。|Không phải cứ làm lâu là có kết quả.
〜どころか|Không những không ~ mà ngược lại|普通形（なA／N）+ どころか|Phủ định mạnh, thực tế trái ngược.|休むどころか、昼ご飯を食べる時間もなかった。|Đừng nói nghỉ, ngay cả thời gian ăn trưa cũng không có.|薬を飲んだが、良くなるどころか悪くなった。|Uống thuốc rồi nhưng không đỡ mà còn tệ hơn.
〜どころではない|Không phải lúc để ~|V-る／N + どころではない|Tình hình không cho phép.|忙しくて、旅行どころではない。|Bận quá, không phải lúc đi du lịch.|試験前で、遊ぶどころではない。|Trước kỳ thi, không phải lúc chơi bời.
〜ところを|Đang lúc ~ (mà làm phiền / bị)|V普通形／Aい／N の + ところを|Hay dùng trong câu cảm ơn, xin lỗi.|お忙しいところをすみません。|Xin lỗi đã làm phiền lúc anh đang bận.|たばこを吸っているところを先生に見られた。|Bị thầy bắt gặp lúc đang hút thuốc.
〜としたら|Giả sử ~ thì|普通形 + としたら|Giả định.|もし宝くじが当たったとしたら、何をしますか。|Giả sử trúng xổ số thì bạn làm gì?|この情報が本当だとしたら、大変なことだ。|Nếu thông tin này là thật thì nguy to.
〜ないではいられない|Không thể không ~|V-ない + ではいられない|Giống ずにはいられない (văn nói hơn).|そのニュースを聞いて、笑わないではいられなかった。|Nghe tin đó tôi không nhịn được cười.|彼の態度には、一言言わないではいられない。|Với thái độ của anh ta, tôi không thể không nói một câu.
〜にあたって／〜にあたり|Nhân dịp ~, khi bắt đầu ~|V-る／N + にあたって|Thời điểm quan trọng; trang trọng.|開発を始めるにあたって、全員で目標を確認した。|Khi bắt đầu phát triển, cả nhóm xác nhận mục tiêu.|新年にあたり、一言ご挨拶申し上げます。|Nhân dịp năm mới, tôi xin có đôi lời.
〜において／〜における|Tại ~, trong ~ (trang trọng)|N + において／における N|Văn viết của で.|会議は第一会議室において行われます。|Cuộc họp được tổ chức tại phòng họp số 1.|製造業におけるAIの活用が進んでいる。|Việc ứng dụng AI trong ngành sản xuất đang tiến triển.
〜に限って|Riêng ~ thì (không/lại)|N + に限って|1) Đúng lúc ~ thì lại (xui); 2) riêng người đó thì không thể.|急いでいる日に限って、電車が遅れる。|Cứ đúng hôm vội là tàu lại trễ.|うちの子に限って、そんなことはしない。|Riêng con tôi thì không làm chuyện đó.
〜に際して|Khi ~, nhân dịp ~ (trang trọng)|V-る／N + に際して|Giống にあたって; văn bản, thông báo.|ご利用に際しては、注意事項をお読みください。|Khi sử dụng, xin đọc các điều cần lưu ý.|入社に際して、必要な書類を提出した。|Khi vào công ty, tôi đã nộp các giấy tờ cần thiết.
〜に先立って|Trước khi ~ (chuẩn bị)|V-る／N + に先立って|Làm trước để chuẩn bị cho việc lớn.|工事開始に先立って、近所に説明会を開いた。|Trước khi khởi công, đã tổ chức buổi giải thích cho hàng xóm.|発売に先立って、試作品をテストした。|Trước khi bán ra, đã thử nghiệm sản phẩm mẫu.
〜にしろ／〜にせよ|Dù là ~ đi nữa|普通形 + にしろ／にせよ|Văn viết của にしても; 〜にしろ〜にしろ: dù A hay B.|どんな理由があるにせよ、遅刻はよくない。|Dù có lý do gì, đi muộn là không tốt.|行くにしろ行かないにしろ、連絡してください。|Đi hay không đi thì cũng hãy liên lạc.
〜に過ぎない|Chỉ là ~, không hơn|普通形／N + に過ぎない|Nhấn mạnh sự nhỏ bé.|これは私の個人的な意見に過ぎません。|Đây chỉ là ý kiến cá nhân của tôi.|噂は噂に過ぎない。|Tin đồn chỉ là tin đồn.
〜に相違ない|Chắc chắn là ~ (văn viết)|普通形（N／なA）+ に相違ない|Văn viết của に違いない.|これは彼の字に相違ない。|Đây chắc chắn là chữ của anh ấy.|原因は配線ミスに相違ない。|Nguyên nhân chắc chắn là lỗi đi dây.
〜につき|Vì ~ (thông báo) / mỗi ~|N + につき|1) Lý do trong thông báo; 2) đơn vị.|工事中につき、通行止め。|Đang thi công nên cấm đi qua.|駐車料金は1時間につき300円です。|Phí đỗ xe là 300 yên mỗi giờ.
〜につけ（て）|Mỗi khi ~ thì (lại nhớ, cảm thấy)|V-る + につけ(て)|Thường đi với 見る, 聞く, 思う.|この写真を見るにつけ、故郷を思い出す。|Mỗi lần nhìn bức ảnh này tôi lại nhớ quê.|何かにつけて、彼は文句を言う。|Hễ có chuyện gì là anh ta lại phàn nàn.
〜に反して|Trái với ~|N + に反して／に反する|Trái với dự đoán, kỳ vọng, quy định.|予想に反して、売り上げが伸びた。|Trái với dự đoán, doanh thu tăng.|規則に反する行為は禁止です。|Hành vi trái quy định bị cấm.
〜にほかならない|Chính là ~, không gì khác ngoài ~|N + にほかならない|Khẳng định mạnh.|今回の成功は、皆さんの努力の結果にほかなりません。|Thành công lần này chính là kết quả nỗ lực của mọi người.|この事故の原因は、確認不足にほかならない。|Nguyên nhân sự cố này không gì khác ngoài thiếu kiểm tra.
〜はともかく（として）|~ thì chưa bàn, tạm gác ~|N + はともかく(として)|Gác lại vấn đề này, nói vấn đề quan trọng hơn.|見た目はともかく、味はいい。|Hình thức thì chưa bàn, nhưng vị ngon.|値段はともかく、まず性能を確認しよう。|Giá cả tạm gác lại, trước tiên kiểm tra tính năng.
〜はもとより|~ thì đương nhiên, ngay cả ~|N + はもとより|Trang trọng hơn はもちろん.|この製品は国内はもとより、海外でも人気がある。|Sản phẩm này trong nước thì khỏi nói, nước ngoài cũng được ưa chuộng.|安全はもとより、効率も考えなければならない。|An toàn đã đành, còn phải nghĩ đến hiệu suất.
〜ばかりに|Chỉ vì ~ mà (kết quả xấu)|普通形（なAな／Nである）+ ばかりに|Nguyên nhân dẫn tới hậu quả đáng tiếc.|確認しなかったばかりに、大きなミスになった。|Chỉ vì không kiểm tra mà thành lỗi lớn.|お金がないばかりに、進学をあきらめた。|Chỉ vì không có tiền mà phải bỏ học tiếp.
〜ほかない／〜よりほかない|Chỉ còn cách ~|V-る + ほかない／しかない|Không còn lựa chọn nào khác.|電車が止まっているので、歩いて帰るほかない。|Tàu dừng rồi nên chỉ còn cách đi bộ về.|部品が届かない以上、待つよりほかない。|Linh kiện chưa đến thì chỉ còn cách đợi.
〜まい|Quyết không ~ / chắc không ~|V-る + まい（する→するまい／すまい）|Ý chí phủ định hoặc suy đoán phủ định (văn viết).|二度と同じミスはするまいと決心した。|Tôi quyết tâm không lặp lại lỗi cũ.|この雨では、彼は来るまい。|Mưa thế này chắc anh ấy không đến.
〜まみれ|Bê bết ~, dính đầy ~|N + まみれ|Dính đầy chất lỏng / bẩn (汗, 泥, 油, 血).|一日中働いて、汗まみれになった。|Làm cả ngày, người đầy mồ hôi.|子供たちが泥まみれで遊んでいる。|Bọn trẻ chơi người bê bết bùn.
〜もかまわず|Bất chấp ~|N(の) + もかまわず|Không để ý đến điều lẽ ra nên để ý.|彼は人目もかまわず、大声で泣いた。|Anh ấy khóc to bất chấp ánh mắt người khác.|雨に濡れるのもかまわず、走り続けた。|Bất chấp ướt mưa, tôi vẫn chạy tiếp.
〜ものか|Quyết không ~ (văn nói: もんか)|普通形（なAな／Nな）+ ものか|Phủ định mạnh bằng câu hỏi tu từ.|あんな店、二度と行くものか。|Cái quán đó tôi không bao giờ quay lại.|負けるもんか。|Không đời nào chịu thua.
〜ものがある|Thật sự có gì đó ~ (cảm nhận)|V-る／Aい／なAな + ものがある|Cảm nhận mạnh của người nói.|彼の演奏には、人を感動させるものがある。|Tiếng đàn của anh ấy có sức làm người ta cảm động.|毎日同じ作業をするのは、つらいものがある。|Làm cùng một việc mỗi ngày thật có phần vất vả.
〜ものだから|Vì ~ (biện minh, giải thích)|普通形（なAな／Nな）+ ものだから|Lý do mang tính cá nhân, thanh minh. Văn nói: もんだから.|道が混んでいたものですから、遅れてしまいました。|Vì đường đông nên tôi đã đến muộn.|あまりに安かったものだから、つい買ってしまった。|Rẻ quá nên tôi lỡ mua.
〜ものなら|Nếu mà ~ được thì|V-可能形 + ものなら；V-よう + ものなら|1) Ước điều khó; 2) nếu lỡ làm thì hậu quả lớn.|できるものなら、もう一度学生に戻りたい。|Nếu được thì tôi muốn trở lại làm sinh viên.|彼に意見しようものなら、すぐ怒られる。|Nếu lỡ góp ý với anh ta là bị nổi giận ngay.
〜やら〜やら|Nào là ~ nào là|N／V-る + やら|Liệt kê nhiều thứ, thường cảm giác bận rộn, hỗn tạp.|引っ越しで、掃除やら手続きやらで忙しい。|Chuyển nhà nên bận nào dọn dẹp nào thủ tục.|うれしいやら恥ずかしいやら、複雑な気持ちだ。|Vừa vui vừa ngượng, cảm xúc lẫn lộn.
〜わけない／〜わけはない|Không lẽ nào ~ / dễ dàng|普通形 + わけがない／わけはない|Phủ định khả năng chắc chắn (N3 わけがない); わけない: dễ dàng.|こんな簡単な作業、わけないよ。|Việc đơn giản thế này dễ ợt.|彼が知らないわけはない。|Không lý nào anh ấy không biết.
〜を問わず|Bất kể ~, không phân biệt ~|N + を問わず|Thường với 年齢, 性別, 経験, 国籍.|経験を問わず、誰でも応募できます。|Không kể kinh nghiệm, ai cũng ứng tuyển được.|この工場は昼夜を問わず、稼働している。|Nhà máy này vận hành bất kể ngày đêm.
〜をきっかけに|Nhân cơ hội ~, ~ là khởi đầu|N + をきっかけに(して)|Sự kiện mở đầu cho thay đổi.|日本のアニメをきっかけに、日本語を勉強し始めた。|Nhờ anime Nhật mà tôi bắt đầu học tiếng Nhật.|この事故をきっかけに、安全ルールが見直された。|Từ sự cố này, quy định an toàn được xem xét lại.
〜を契機に|Nhân dịp ~ (trang trọng)|N + を契機に(して)／を契機として|Văn viết của をきっかけに.|転勤を契機に、新しい生活を始めた。|Nhân dịp chuyển công tác, tôi bắt đầu cuộc sống mới.|オリンピックを契機として、町が大きく変わった。|Thành phố thay đổi lớn nhân dịp Olympic.
〜を除いて|Ngoại trừ ~|N + を除いて(は)／を除き|Loại trừ.|日曜日を除いて、毎日営業しています。|Mở cửa hàng ngày trừ Chủ nhật.|一部の部品を除き、全て国内で生産している。|Trừ một số linh kiện, tất cả sản xuất trong nước.
〜をめぐって|Xoay quanh ~ (tranh luận)|N + をめぐって／をめぐる N|Vấn đề gây tranh cãi, bàn luận.|新しい工場の建設をめぐって、住民が反対している。|Cư dân phản đối xung quanh việc xây nhà máy mới.|予算をめぐる議論が続いている。|Cuộc tranh luận xoay quanh ngân sách vẫn tiếp diễn.
〜抜きで／〜抜きに|Không có ~, bỏ qua ~|N + 抜きで／抜きに(は)|〜抜きには〜ない: thiếu ~ thì không thể.|今日の会議は、課長抜きで進めます。|Cuộc họp hôm nay tiến hành không có trưởng phòng.|彼の協力抜きには、このプロジェクトは成功しなかった。|Không có sự hợp tác của anh ấy, dự án này đã không thành công.
〜抜く|~ đến cùng|V-ます + 抜く|Làm triệt để dù khó khăn.|最後まで走り抜いた。|Tôi đã chạy đến tận cùng.|考え抜いて出した結論です。|Đây là kết luận sau khi suy nghĩ thấu đáo.
〜得る（うる／える）|Có thể ~ (khả năng)|V-ます + 得る；phủ định: 得ない|Khả năng xảy ra; văn viết.|それは十分あり得る話だ。|Đó là chuyện hoàn toàn có thể xảy ra.|こんなミスは、普通では考え得ない。|Lỗi như thế này bình thường không thể nghĩ tới.
〜てこそ|Chính vì ~ mới|V-て + こそ|Có điều kiện đó thì mới có giá trị.|自分でやってみてこそ、本当に理解できる。|Phải tự làm thử mới thật sự hiểu được.|健康であってこそ、いい仕事ができる。|Có sức khỏe mới làm tốt công việc.
〜はさておき|Tạm gác ~ lại|N + はさておき|Chuyển sang chủ đề quan trọng hơn.|冗談はさておき、本題に入りましょう。|Đùa thì để sau, vào vấn đề chính thôi.|費用はさておき、まず実現可能か検討しよう。|Chi phí tạm gác, trước hết xem có khả thi không.
〜にこたえて|Đáp ứng ~|N + にこたえて／にこたえる N|Đáp lại kỳ vọng, yêu cầu.|お客様の要望にこたえて、新しい機能を追加した。|Đáp ứng mong muốn của khách hàng, đã thêm chức năng mới.|期待にこたえられるよう頑張ります。|Tôi sẽ cố gắng để đáp lại kỳ vọng.
〜をもって|Bằng ~ / vào thời điểm ~ (trang trọng)|N + をもって|Phương tiện; mốc thời gian kết thúc.|本日をもって、この店は閉店いたします。|Kể từ hôm nay cửa hàng xin đóng cửa.|書面をもってご連絡いたします。|Chúng tôi sẽ liên lạc bằng văn bản.
`;
