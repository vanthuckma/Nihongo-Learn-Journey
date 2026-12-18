/* Ngữ pháp N1 bổ sung (v6.3). Mỗi dòng: mẫu | nghĩa | cấu trúc | ghi chú | ví dụ 1 | dịch 1 | ví dụ 2 | dịch 2 */
var V6_GRAMMAR = window.V6_GRAMMAR || {};
V6_GRAMMAR.N1 = (V6_GRAMMAR.N1 || '') + `
〜が早いか|Vừa mới ~ thì lập tức|V-る／V-た + が早いか|Hai hành động xảy ra gần như cùng lúc; văn viết, không dùng cho ý chí của người nói.|ベルが鳴るが早いか、生徒たちは教室を飛び出した。|Chuông vừa reo, học sinh đã lao ra khỏi lớp.|彼は家に着くが早いか、パソコンを開いた。|Anh ấy vừa về đến nhà là mở ngay máy tính.
〜や否や|Vừa ~ thì ngay lập tức|V-る + や否や／や|Văn viết, sắc thái bất ngờ.|新製品が発売されるや否や、注文が殺到した。|Sản phẩm mới vừa ra mắt, đơn hàng đã đổ về tới tấp.|ドアを開けるや、猫が飛び込んできた。|Vừa mở cửa thì con mèo nhảy vào.
〜なり|Vừa ~ là liền|V-る + なり|Chủ ngữ hai vế giống nhau; hành động sau thường bất ngờ.|彼女は電話を切るなり、泣き出した。|Cô ấy vừa cúp máy là bật khóc.|部長は席に着くなり、会議を始めた。|Trưởng phòng vừa ngồi xuống là bắt đầu họp ngay.
〜そばから|Vừa ~ xong thì lại ~ (lặp lại)|V-る／V-た + そばから|Việc làm xong lại bị phá ngay, lặp đi lặp lại.|片付けるそばから、子どもが散らかす。|Vừa dọn xong thì bọn trẻ lại bày ra.|覚えたそばから忘れてしまう。|Vừa nhớ xong là quên luôn.
〜てからというもの|Kể từ khi ~ thì (thay đổi hẳn)|V-て + からというもの|Nhấn mạnh sự thay đổi kéo dài sau một sự kiện.|日本に来てからというもの、毎日日本語で日記を書いている。|Từ khi sang Nhật, ngày nào tôi cũng viết nhật ký bằng tiếng Nhật.|子どもが生まれてからというもの、生活が一変した。|Từ khi có con, cuộc sống thay đổi hoàn toàn.
〜を限りに|Kể từ ~ là chấm dứt; hết cỡ|N + を限りに|Thông báo kết thúc từ một thời điểm; 声を限りに = hét hết cỡ.|本日を限りに、この店は閉店いたします。|Cửa hàng sẽ đóng cửa kể từ sau hôm nay.|声を限りに助けを呼んだ。|Gào hết sức để kêu cứu.
〜に至っては|Đến như ~ thì (còn tệ hơn)|N + に至っては|Đưa ra ví dụ cực đoan nhất trong một chuỗi.|どの部署も遅れているが、開発部に至っては半年も遅れている。|Bộ phận nào cũng chậm, đến như phòng phát triển thì chậm tới nửa năm.|兄も弟も料理が苦手で、父に至ってはお湯も沸かせない。|Anh và em đều kém nấu ăn, đến bố thì nước sôi cũng không đun được.
〜に至る|Đi đến (kết cục) ~|N／V-る + に至る|Kết quả sau một quá trình dài.|議論を重ねた結果、合意に至った。|Sau nhiều lần thảo luận, đã đi đến thỏa thuận.|小さなミスが大事故に至ることもある。|Lỗi nhỏ cũng có thể dẫn đến tai nạn lớn.
〜に至っても|Ngay cả khi đã đến mức ~ mà vẫn|N／V-る + に至っても|Phê phán việc vẫn không thay đổi dù tình hình đã nghiêm trọng.|事故が起きるに至っても、会社は対策を取らなかった。|Dù đã xảy ra tai nạn, công ty vẫn không có biện pháp.|ここに至っても、彼は非を認めない。|Đến nước này rồi mà anh ta vẫn không nhận lỗi.
〜を皮切りとして|Mở đầu bằng ~|N + を皮切りとして／に|Bắt đầu một chuỗi sự kiện.|東京公演を皮切りとして、全国ツアーが始まる。|Mở màn bằng buổi diễn ở Tokyo, chuyến lưu diễn toàn quốc bắt đầu.|彼の発言を皮切りに、次々と意見が出た。|Bắt đầu từ phát biểu của anh ấy, ý kiến liên tục được đưa ra.
〜にあって|Ở trong (hoàn cảnh) ~|N + にあって|Văn viết, nhấn mạnh hoàn cảnh đặc biệt.|厳しい経済状況にあって、売上を伸ばしている。|Trong tình hình kinh tế khó khăn, vẫn tăng được doanh thu.|異国にあって、家族の大切さを知った。|Ở nơi đất khách, tôi mới biết gia đình quý giá.
〜をもってすれば|Nếu dùng (năng lực) ~ thì|N + をもってすれば|Đánh giá cao năng lực, phương tiện.|彼の技術をもってすれば、この問題は解決できるだろう。|Với kỹ thuật của anh ấy thì vấn đề này sẽ giải quyết được.|最新の設備をもってすれば、一日で完成する。|Với thiết bị mới nhất thì một ngày là xong.
〜をもってしても|Dù dùng đến ~ cũng (không)|N + をもってしても|Ngay cả phương tiện mạnh nhất cũng không được.|最新の医学をもってしても、治すことは難しい。|Dù với y học hiện đại nhất cũng khó chữa.|彼の力をもってしても、チームは勝てなかった。|Dù có sức của anh ấy, đội vẫn không thắng.
〜といったらない|~ không gì bằng, cực kỳ|N／A-い + といったらない|Nhấn mạnh cảm xúc ở mức cao nhất.|一人で海外の空港に着いたときの心細さといったらなかった。|Cảm giác bơ vơ khi một mình đến sân bay nước ngoài thật không gì tả nổi.|あの景色の美しさといったらない。|Cảnh đó đẹp không gì sánh bằng.
〜極まる／極まりない|Cực kỳ ~|Na + 極まる／極まりない|Văn viết, thường đánh giá tiêu cực.|彼の態度は失礼極まりない。|Thái độ của anh ta vô lễ hết mức.|危険極まる運転をしてはいけない。|Không được lái xe nguy hiểm cực độ như vậy.
〜の極み|Đỉnh điểm của ~|N + の極み|Văn viết, lễ nghi.|このような賞をいただき、光栄の極みです。|Được nhận giải thưởng này là vinh dự tột bậc.|疲労の極みに達していた。|Đã mệt mỏi đến tột cùng.
〜の至り|Vô cùng ~ (lễ nghi)|N + の至り|Dùng trong phát biểu trang trọng.|若気の至りで、失礼なことを言ってしまいました。|Vì bồng bột tuổi trẻ, tôi đã nói điều thất lễ.|皆様にお集まりいただき、感激の至りです。|Được mọi người tề tựu, tôi vô cùng xúc động.
〜てやまない|Luôn luôn (mong, cầu) ~ tha thiết|V-て + やまない|Đi với 願う, 祈る, 期待する, 愛する.|皆様のご健康を願ってやみません。|Tôi luôn cầu chúc sức khỏe của quý vị.|彼の成功を期待してやまない。|Tôi luôn tha thiết mong anh ấy thành công.
〜を禁じ得ない|Không thể kìm được ~|N + を禁じ得ない|Cảm xúc tự phát; văn viết.|被害者の話に涙を禁じ得なかった。|Không cầm được nước mắt khi nghe lời nạn nhân.|この判決には怒りを禁じ得ない。|Không kìm được phẫn nộ trước phán quyết này.
〜ないではおかない／ずにはおかない|Nhất định sẽ ~ (không thể không)|V-ない + ではおかない／V-ず + にはおかない|Tác động tự nhiên tất yếu hoặc quyết tâm mạnh.|この映画は観る人を感動させずにはおかない。|Bộ phim này chắc chắn làm người xem cảm động.|犯人を見つけ出さないではおかない。|Nhất định phải tìm ra thủ phạm.
〜ないではすまない／ずにはすまない|Không thể không ~ (bắt buộc)|V-ない + ではすまない／V-ず + にはすまない|Xét theo lẽ thường hay tình huống, buộc phải làm.|お客様に迷惑をかけた以上、謝らずにはすまない。|Đã gây phiền cho khách thì không thể không xin lỗi.|これだけの損害なら、弁償しないではすまないだろう。|Thiệt hại cỡ này thì không thể không bồi thường.
〜を余儀なくさせる|Buộc (ai) phải ~|N + を余儀なくさせる|Dạng sai khiến của 〜を余儀なくされる; chủ ngữ là nguyên nhân.|台風が工事の中止を余儀なくさせた。|Cơn bão buộc công trình phải dừng.|円高が工場の海外移転を余儀なくさせた。|Đồng yên tăng giá buộc nhà máy phải chuyển ra nước ngoài.
〜にかたくない|Không khó để ~ (tưởng tượng)|N／V-る + にかたくない|Đi với 想像, 察する, 理解.|家族の悲しみは想像にかたくない。|Không khó để tưởng tượng nỗi đau của gia đình.|彼が反対する理由は察するにかたくない。|Không khó đoán lý do anh ấy phản đối.
〜に足る|Đáng để ~, đủ để ~|V-る／N + に足る|Văn viết; phủ định: 取るに足らない (không đáng kể).|彼は信頼するに足る人物だ。|Anh ấy là người đáng tin cậy.|これは取るに足らない問題だ。|Đây là vấn đề không đáng kể.
〜に値する|Đáng ~|V-る／N + に値する|Đánh giá giá trị.|この本は一読に値する。|Cuốn sách này đáng đọc một lần.|彼の努力は称賛に値する。|Nỗ lực của anh ấy đáng được khen ngợi.
〜に堪える|Đáng để ~, chịu đựng nổi|V-る／N + に堪える|鑑賞に堪える = đáng thưởng thức.|プロの鑑賞に堪える作品だ。|Đây là tác phẩm đáng để dân chuyên nghiệp thưởng thức.|この建物は大地震に堪える設計になっている。|Tòa nhà được thiết kế để chịu được động đất lớn.
〜ないまでも|Dù không đến mức ~ thì ít nhất|V-ない + までも|Mức thấp hơn vẫn mong đạt được.|毎日とは言わないまでも、週に一度は連絡してほしい。|Không đến mức mỗi ngày, nhưng ít ra tuần một lần hãy liên lạc.|全額返せないまでも、半分は返すべきだ。|Dù không trả hết được thì cũng nên trả một nửa.
〜までだ／までのことだ|Chỉ việc ~ là xong; chỉ là ~ thôi|V-る／V-た + までだ|Quyết tâm khi không còn cách khác, hoặc giải thích chỉ đơn thuần.|電車がないなら、歩いて帰るまでだ。|Nếu hết tàu thì đi bộ về là xong.|聞かれたから答えたまでのことです。|Được hỏi thì tôi trả lời thôi.
〜ばそれまでだ|Nếu ~ thì mọi thứ hết ý nghĩa|V-ば + それまでだ|Nếu điều kiện xảy ra thì công sức trước đó vô ích.|いくら準備しても、当日病気になればそれまでだ。|Chuẩn bị đến đâu mà hôm đó ốm thì cũng hết.|データも消えてしまえばそれまでだ。|Dữ liệu mà mất thì coi như xong.
〜までもない|Không cần phải ~|V-る + までもない|Việc đã rõ, không cần làm.|言うまでもなく、安全が第一だ。|Khỏi phải nói, an toàn là trên hết.|わざわざ行くまでもない。メールで十分だ。|Không cần phải đến tận nơi. Gửi mail là đủ.
〜には及ばない|Không cần phải ~|V-る／N + には及ばない|Lịch sự, trấn an người khác.|ご心配には及びません。|Quý vị không cần lo lắng.|わざわざお越しいただくには及びません。|Không cần phải phiền đến tận nơi.
〜ものを|Giá mà ~ thì đã ~ (tiếc nuối)|Thể thông thường + ものを|Trách móc, tiếc nuối vì không làm.|一言相談してくれれば手伝ったものを。|Giá mà nói với tôi một câu thì tôi đã giúp rồi.|早く病院に行けばよかったものを。|Giá đi viện sớm thì tốt rồi.
〜とばかりに|Như thể muốn nói ~|Câu trích dẫn + とばかりに|Thái độ thể hiện rõ dù không nói ra.|彼は「もう帰れ」とばかりに背を向けた。|Anh ta quay lưng như thể muốn nói "về đi".|チャンスとばかりに攻撃を始めた。|Như thể đây là cơ hội, họ bắt đầu tấn công.
〜んばかりに|Như sắp ~ đến nơi|V-ない (bỏ ない) + んばかりに|泣かんばかり, 言わんばかり.|彼女は泣かんばかりに頼んできた。|Cô ấy nhờ như sắp khóc đến nơi.|溢れんばかりの笑顔だった。|Nụ cười rạng rỡ như muốn tràn ra.
〜ともなく／ともなしに|Vô tình ~, không chủ ý|V-る + ともなく|Đi với 見る, 聞く, 言う.|聞くともなくラジオを聞いていた。|Nghe radio một cách vô thức.|どこからともなく音楽が聞こえてきた。|Không biết từ đâu tiếng nhạc vang lên.
〜ながらに|Vẫn nguyên ~, trong khi ~|N／V-ます + ながらに|Cố định: 涙ながらに, 生まれながらに, 昔ながらの.|彼は涙ながらに事情を話した。|Anh ấy vừa khóc vừa kể sự tình.|昔ながらの製法で作っています。|Được làm theo cách truyền thống như xưa.
〜ながらも|Tuy ~ nhưng|N／A／V-ます + ながらも|Văn viết, tương phản.|狭いながらも楽しい我が家。|Nhà tuy chật nhưng vui.|彼は反対しながらも、最後は協力してくれた。|Tuy phản đối nhưng cuối cùng anh ấy vẫn hợp tác.
〜なりに／なりの|Theo cách của ~|N／A + なりに|Trong khả năng, giới hạn riêng.|私なりに頑張ってみます。|Tôi sẽ cố gắng theo cách của mình.|子どもには子どもなりの考えがある。|Trẻ con có suy nghĩ riêng của trẻ con.
〜なり〜なり|Hoặc ~ hoặc ~ (gợi ý)|N／V-る + なり + N／V-る + なり|Liệt kê lựa chọn, thường dùng khi khuyên.|分からなければ、先生に聞くなり辞書で調べるなりしなさい。|Không hiểu thì hỏi thầy hoặc tra từ điển đi.|電話なりメールなりで連絡してください。|Hãy liên lạc bằng điện thoại hay mail đều được.
〜であれ〜であれ|Dù là ~ hay ~|N + であれ + N + であれ|Văn viết, không ngoại lệ.|社員であれアルバイトであれ、ルールは守らなければならない。|Dù là nhân viên chính thức hay làm thêm đều phải tuân thủ quy tắc.|晴天であれ雨天であれ、試合は行われる。|Dù nắng hay mưa, trận đấu vẫn diễn ra.
〜であれ|Dù là ~ đi nữa|Từ nghi vấn／N + であれ|Tương đương 〜でも, trang trọng hơn.|理由が何であれ、遅刻は許されない。|Lý do là gì đi nữa, đi muộn không được chấp nhận.|誰であれ、規則は同じだ。|Dù là ai thì quy tắc vẫn vậy.
〜といい〜といい|Cả ~ lẫn ~ đều|N + といい + N + といい|Đánh giá dựa trên nhiều mặt.|味といい値段といい、この店は申し分ない。|Cả vị lẫn giá, quán này không chê vào đâu được.|デザインといい機能といい、最高の製品だ。|Cả thiết kế lẫn tính năng đều tuyệt vời.
〜といわず〜といわず|Bất kể ~ hay ~ (khắp)|N + といわず + N + といわず|Mọi nơi, mọi lúc không phân biệt.|手といわず足といわず、泥だらけだ。|Cả tay lẫn chân đều lấm bùn.|昼といわず夜といわず、工事の音がする。|Bất kể ngày đêm đều có tiếng thi công.
〜たりとも|Dù chỉ ~ cũng không|Một (一) + đơn vị + たりとも|Phủ định tuyệt đối.|一日たりとも休めない。|Không thể nghỉ dù chỉ một ngày.|一円たりとも無駄にできない。|Không thể lãng phí dù chỉ một yên.
〜すら|Ngay cả ~|N + すら|Văn viết của 〜さえ.|忙しくて、食事をする時間すらない。|Bận đến mức không có cả thời gian ăn.|専門家ですら原因が分からない。|Ngay cả chuyên gia cũng không biết nguyên nhân.
〜だに|Chỉ ~ thôi cũng|V-る／N + だに|Cố định: 想像するだに, 考えるだに, 夢にだに.|事故のことは思い出すだに恐ろしい。|Chỉ nhớ lại vụ tai nạn thôi cũng thấy sợ.|優勝するとは夢にだに思わなかった。|Chưa từng mơ đến việc vô địch.
〜にして|Ngay cả ~ mới; ở mức ~|N + にして|Chỉ người, tuổi, thời điểm đặc biệt.|この難問は彼にして初めて解ける。|Bài khó này phải là anh ấy mới giải được.|四十歳にして初めて海外に行った。|Đến 40 tuổi mới lần đầu đi nước ngoài.
〜ならいざしらず|Nếu là ~ thì đã đành, nhưng|N + ならいざしらず|So sánh trường hợp đặc biệt với hiện tại.|子どもならいざしらず、大人がそんなことをするとは。|Trẻ con thì đã đành, người lớn mà làm vậy thì...|昔ならいざしらず、今は誰でも海外に行ける。|Ngày xưa thì không nói, giờ ai cũng có thể ra nước ngoài.
〜はおろか|Đừng nói ~, ngay cả ~ cũng|N + はおろか|Thường kết hợp với も／さえ, câu phủ định.|漢字はおろか、ひらがなも書けない。|Đừng nói kanji, ngay cả hiragana cũng không viết được.|彼は貯金はおろか、借金まである。|Đừng nói tiết kiệm, anh ta còn nợ nần.
〜もさることながら|~ đã đành, ~ cũng|N + もさることながら|Thừa nhận A, nhấn mạnh B hơn.|この店は味もさることながら、サービスも素晴らしい。|Quán này vị ngon đã đành, phục vụ cũng tuyệt vời.|能力もさることながら、人柄が大事だ。|Năng lực đã đành, nhân cách mới quan trọng.
〜をおいて|Ngoài ~ ra không còn|N + をおいて + (ない)|Đánh giá duy nhất.|このプロジェクトのリーダーは彼をおいてほかにいない。|Ngoài anh ấy ra không ai làm trưởng dự án này được.|今をおいてチャンスはない。|Ngoài lúc này ra không còn cơ hội nào.
〜を問わず|Bất kể ~|N + を問わず|Không phân biệt (tuổi, giới tính, kinh nghiệm…).|経験の有無を問わず、応募できます。|Có kinh nghiệm hay không đều ứng tuyển được.|このアプリは年齢を問わず人気がある。|Ứng dụng này được ưa chuộng ở mọi lứa tuổi.
〜をものともせずに|Bất chấp ~ (khó khăn)|N + をものともせずに|Khen ngợi sự dũng cảm vượt khó.|彼は怪我をものともせずに試合に出た。|Anh ấy bất chấp chấn thương vẫn ra sân.|強風をものともせずに作業を続けた。|Bất chấp gió mạnh vẫn tiếp tục làm việc.
〜をよそに|Mặc kệ ~, phớt lờ ~|N + をよそに|Phớt lờ lo lắng, phản đối của người khác.|親の心配をよそに、彼は海外へ旅立った。|Mặc kệ bố mẹ lo lắng, anh ấy vẫn ra nước ngoài.|住民の反対をよそに、工事が始まった。|Bất chấp sự phản đối của dân, công trình vẫn khởi công.
〜いかんにかかわらず|Bất kể ~ thế nào|N(の) + いかんにかかわらず|Văn viết, văn bản quy định.|理由のいかんにかかわらず、提出期限は延長しない。|Bất kể lý do gì, hạn nộp sẽ không gia hạn.|結果のいかんにかかわらず、報告してください。|Dù kết quả thế nào cũng hãy báo cáo.
〜いかんだ|Tùy thuộc vào ~|N(の) + いかんだ|Kết quả phụ thuộc điều kiện.|合格できるかどうかは、今後の努力いかんだ。|Đậu hay không tùy vào nỗ lực từ nay.|契約更新は、売上いかんで決まる。|Gia hạn hợp đồng tùy thuộc doanh thu.
〜をめぐって|Xoay quanh (vấn đề) ~|N + をめぐって／をめぐる|Thường đi với tranh luận, đối lập.|新しい規則をめぐって、議論が続いている。|Tranh luận vẫn tiếp diễn xoay quanh quy định mới.|遺産をめぐる争い。|Tranh chấp xoay quanh di sản.
〜に即して|Phù hợp với, dựa theo (thực tế)|N + に即して|Bám sát thực tế, quy định.|現場の実情に即して計画を立てる。|Lập kế hoạch bám sát thực tế hiện trường.|法律に即して処理します。|Xử lý theo đúng pháp luật.
〜に照らして|Đối chiếu với ~|N + に照らして|Căn cứ vào tiêu chuẩn, quy định, kinh nghiệm.|規則に照らして判断する。|Phán đoán đối chiếu với quy tắc.|過去の事例に照らしてみると、問題はない。|Đối chiếu với các trường hợp trước thì không có vấn đề.
〜を前提に|Với tiền đề là ~|N + を前提に（して）|Trong kinh doanh, kỹ thuật.|結婚を前提に付き合っている。|Hẹn hò với tiền đề là sẽ kết hôn.|再利用を前提に設計する。|Thiết kế với tiền đề là tái sử dụng.
〜ずくめ|Toàn là ~|N + ずくめ|Thường đi với 良いこと, 黒, ごちそう.|今年はいいことずくめの一年だった。|Năm nay toàn chuyện tốt.|黒ずくめの服装をしていた。|Mặc toàn đồ đen.
〜まみれ|Lấm đầy ~|N + まみれ|Vật bẩn bám khắp (泥, 汗, 血, ほこり).|作業を終えると、全身汗まみれだった。|Làm xong thì người đẫm mồ hôi.|ほこりまみれの本棚を掃除した。|Dọn kệ sách phủ đầy bụi.
〜めく|Có vẻ ~, mang dáng dấp ~|N + めく／めいた|春めく, 皮肉めいた, 謎めいた.|三月に入り、だいぶ春めいてきた。|Sang tháng ba, trời đã ra dáng mùa xuân.|彼は皮肉めいた言い方をした。|Anh ta nói giọng có vẻ mỉa mai.
〜じみる|Có vẻ như ~ (tiêu cực)|N + じみる／じみた|子どもじみた, 年寄りじみた.|そんな子どもじみたことはやめなさい。|Thôi đừng làm chuyện trẻ con như thế.|説教じみた話は聞きたくない。|Không muốn nghe kiểu giảng đạo.
〜きらいがある|Có khuynh hướng ~ (xấu)|V-る／N の + きらいがある|Phê bình nhẹ nhàng.|彼は物事を大げさに言うきらいがある。|Anh ấy có xu hướng nói quá mọi chuyện.|最近の若者は活字離れのきらいがある。|Giới trẻ gần đây có xu hướng xa rời sách báo.
〜であろうと|Dù là ~ đi nữa|N + であろうと／であろうが|Văn viết, nhượng bộ mạnh.|相手が社長であろうと、間違いは指摘すべきだ。|Dù đối phương là giám đốc, sai thì nên chỉ ra.|どんなに困難であろうと、やり遂げる。|Dù khó khăn thế nào cũng làm đến cùng.
〜(よ)うが〜まいが|Dù có ~ hay không|V-よう + が + V-る + まいが|Kết quả không đổi.|雨が降ろうが降るまいが、出発する。|Dù mưa hay không vẫn xuất phát.|君が賛成しようがしまいが、私は決めた。|Cậu đồng ý hay không thì tôi đã quyết.
〜(よ)うにも〜ない|Dù muốn ~ cũng không thể|V-よう + にも + V-可能 ない|Có ý định nhưng bị cản trở.|熱があって、起きようにも起きられない。|Bị sốt nên muốn dậy cũng không dậy nổi.|連絡先が分からず、連絡しようにもできない。|Không biết địa chỉ liên lạc nên muốn liên lạc cũng chịu.
〜まじき|Không được phép ~ (trái đạo lý)|V-る + まじき + N|Đi với 教師／学生として.|それは医師としてあるまじき行為だ。|Đó là hành vi một bác sĩ không được phép làm.|社会人にあるまじき発言だ。|Phát ngôn không thể chấp nhận ở người đi làm.
〜べからず|Cấm ~|V-る + べからず|Biển báo, văn cổ.|芝生に入るべからず。|Cấm vào bãi cỏ.|働かざる者食うべからず。|Không làm thì không ăn.
〜べからざる|Không thể ~ (không được)|V-る + べからざる + N|欠くべからざる = không thể thiếu.|水は生活に欠くべからざるものだ。|Nước là thứ không thể thiếu trong đời sống.|許すべからざる行為だ。|Hành vi không thể tha thứ.
〜べくもない|Không thể nào ~|V-る + べくもない|Đi với 望む, 知る, 比べる.|素人の私には、プロの技術は望むべくもない。|Với người nghiệp dư như tôi, kỹ thuật chuyên nghiệp là điều không thể mơ.|事実は知るべくもない。|Sự thật thì không cách nào biết được.
〜ずじまい|Rốt cuộc đã không ~|V-ず + じまい|Tiếc vì cuối cùng không làm được.|忙しくて、旅行の写真を見ずじまいだった。|Bận quá nên cuối cùng chưa xem ảnh du lịch.|結局、彼の本音は聞けずじまいだった。|Rốt cuộc chẳng nghe được lời thật lòng của anh ấy.
〜ずとも|Dù không ~ cũng|V-ず + とも|Văn viết của 〜なくても.|言わずとも分かる。|Không cần nói cũng hiểu.|急がずとも間に合う。|Không vội cũng kịp.
〜てしかるべきだ|Lẽ ra phải ~, đương nhiên nên ~|V-て + しかるべきだ|Phê bình việc chưa được làm.|会社は事故について説明があってしかるべきだ。|Công ty lẽ ra phải giải thích về vụ tai nạn.|彼の努力は評価されてしかるべきだ。|Nỗ lực của anh ấy đáng được ghi nhận.
〜てはばからない|Không ngần ngại ~|V-て + はばからない|Nói, khẳng định không e dè (thường phê phán).|彼は自分が一番だと言ってはばからない。|Anh ta không ngần ngại nói mình giỏi nhất.|反対意見を公言してはばからない。|Công khai ý kiến phản đối không e dè.
〜とあれば|Nếu là ~ thì (sẵn sàng)|N／Thể thường + とあれば|Vì lý do đặc biệt thì chấp nhận.|お客様の頼みとあれば、断れない。|Nếu là khách nhờ thì không thể từ chối.|子どものためとあれば、何でもする。|Nếu vì con thì làm gì cũng được.
〜とあって|Vì là ~ (nên đặc biệt)|N／Thể thường + とあって|Tình huống đặc biệt dẫn đến kết quả.|連休とあって、観光地はどこも混雑している。|Vì là kỳ nghỉ dài nên điểm du lịch nào cũng đông.|有名人が来るとあって、会場は満員だった。|Vì có người nổi tiếng đến nên hội trường kín chỗ.
〜と相まって|Kết hợp với ~|N + と相まって|Hai yếu tố cộng hưởng.|才能と努力が相まって、彼は成功した。|Tài năng cộng với nỗ lực, anh ấy đã thành công.|円安と相まって、輸出が伸びた。|Kết hợp với đồng yên yếu, xuất khẩu tăng.
〜とは裏腹に|Trái ngược với ~|N + とは裏腹に|Nói một đằng, thực tế một nẻo.|言葉とは裏腹に、彼は不満そうだった。|Trái với lời nói, anh ấy có vẻ bất mãn.|予想とは裏腹に、売上は落ちた。|Trái với dự đoán, doanh thu giảm.
〜にひきかえ|Trái ngược với ~|N + にひきかえ|So sánh đối lập, thường kèm đánh giá.|兄にひきかえ、弟は真面目だ。|Trái ngược với anh, em trai rất nghiêm túc.|去年にひきかえ、今年は売上が好調だ。|Khác với năm ngoái, năm nay doanh thu tốt.
〜にもまして|Hơn cả ~|N + にもまして|何にもまして = hơn hết thảy.|今年は去年にもまして暑い。|Năm nay còn nóng hơn cả năm ngoái.|何にもまして健康が大切だ。|Sức khỏe quan trọng hơn hết thảy.
〜をもって（手段）|Bằng (phương tiện) ~|N + をもって|Văn viết, trang trọng.|結果は書面をもってお知らせします。|Kết quả sẽ được thông báo bằng văn bản.|誠意をもって対応いたします。|Chúng tôi sẽ xử lý bằng sự chân thành.
〜をして〜させる|Khiến (ai) phải ~|N + をして + V-させる|Văn viết, chủ thể là sự vật gây tác động.|彼の熱意は、上司をして計画を認めさせた。|Nhiệt huyết của anh ấy khiến cấp trên phải chấp thuận kế hoạch.|その景色は、詩人をして言葉を失わせた。|Cảnh ấy khiến thi sĩ cũng phải câm lặng.
〜ところを|Đang lúc ~ (xin lỗi, cảm ơn)|N の／A／V + ところを|Lời mở đầu lịch sự.|お忙しいところを、ありがとうございます。|Cảm ơn quý vị đã dành thời gian dù đang bận.|お休みのところを申し訳ありません。|Xin lỗi đã làm phiền lúc anh đang nghỉ.
〜といえども|Dù là ~ đi nữa|N／Thể thường + といえども|Văn viết, nhượng bộ.|専門家といえども、間違うことはある。|Dù là chuyên gia cũng có lúc sai.|子どもといえども、ルールは守るべきだ。|Dù là trẻ con cũng nên tuân thủ quy tắc.
〜と思いきや|Cứ tưởng ~ ai ngờ|Thể thường + と思いきや|Kết quả trái với dự đoán.|簡単な仕事かと思いきや、三日もかかった。|Tưởng việc đơn giản, ai ngờ mất ba ngày.|晴れると思いきや、急に雨が降り出した。|Tưởng trời nắng, ai ngờ mưa ập xuống.
〜ものと思われる|Có lẽ là ~ (suy đoán khách quan)|Thể thường + ものと思われる|Văn báo chí, báo cáo.|事故の原因は整備不良によるものと思われる。|Nguyên nhân tai nạn được cho là do bảo dưỡng kém.|犯人は裏口から侵入したものと思われる。|Thủ phạm có lẽ đột nhập từ cửa sau.
〜を受けて|Đáp lại, tiếp nhận ~|N + を受けて|Phản ứng sau một sự kiện, kết quả.|調査結果を受けて、改善策をまとめた。|Tiếp nhận kết quả điều tra, đã tổng hợp biện pháp cải thiện.|お客様の声を受けて、仕様を変更しました。|Đáp lại ý kiến khách hàng, đã thay đổi đặc tả.
〜に先駆けて|Đi trước ~, tiên phong|N + に先駆けて|Làm trước người khác.|他社に先駆けて、新技術を導入した。|Đi trước các công ty khác, đã áp dụng công nghệ mới.|全国に先駆けて、条例が施行された。|Điều lệ được thi hành sớm nhất cả nước.
〜をもってすら|Ngay cả với ~ cũng|N + をもってすら|Văn viết, nhấn mạnh hơn をもってしても.|最新技術をもってすら、予測は困難だ。|Ngay cả với công nghệ mới nhất, dự báo vẫn khó.|彼の経験をもってすら、解決できなかった。|Ngay cả với kinh nghiệm của anh ấy cũng không giải quyết được.
〜からある／からする|Đến tận ~ (con số lớn)|Số lượng + からある／からする|からある: kích thước; からする: giá tiền.|十キロからある荷物を一人で運んだ。|Một mình mang hành lý nặng đến hơn 10 kg.|百万円からする時計を買った。|Mua chiếc đồng hồ giá đến cả triệu yên.
〜かたがた|Nhân tiện ~, kết hợp ~|N + かたがた|Văn thư từ, công việc (お礼かたがた, ご挨拶かたがた).|お礼かたがた、ご挨拶に伺いました。|Tôi đến chào hỏi, nhân tiện để cảm ơn.|散歩かたがた、買い物に行った。|Đi mua sắm, kết hợp đi dạo.
〜がてら|Nhân tiện ~|N／V-ます + がてら|Văn nói nhiều hơn かたがた.|駅まで散歩がてら、手紙を出しに行った。|Đi dạo ra ga, nhân tiện gửi thư.|買い物がてら、新しいカフェに寄った。|Nhân tiện đi mua sắm, ghé quán cà phê mới.
〜にかこつけて|Lấy cớ ~|N + にかこつけて|Mượn lý do để làm việc khác.|出張にかこつけて、観光を楽しんだ。|Lấy cớ đi công tác để du lịch.|病気にかこつけて、会議を休んだ。|Lấy cớ ốm để nghỉ họp.
〜とおぼしき|Có vẻ là ~|N + とおぼしき + N|Văn viết, suy đoán từ bề ngoài.|犯人とおぼしき男が逮捕された。|Một người đàn ông có vẻ là thủ phạm đã bị bắt.|四十代とおぼしき女性。|Người phụ nữ trông khoảng 40 tuổi.
〜たところで|Dù có ~ thì cũng (vô ích)|V-た + ところで|Kết quả không như mong muốn.|今から急いだところで、間に合わないだろう。|Giờ có vội thì cũng không kịp.|謝ったところで、許してもらえない。|Có xin lỗi cũng chẳng được tha.
〜ばこそ|Chính vì ~ nên|V-ば／A-ければ + こそ|Nhấn mạnh lý do (thường tích cực).|君のことを思えばこそ、厳しく言うのだ。|Chính vì nghĩ cho em nên tôi mới nói nghiêm khắc.|健康であればこそ、働ける。|Chính vì khỏe mạnh nên mới làm việc được.
〜こととて|Vì là ~ (xin thông cảm)|Thể thường + こととて|Văn cổ, lời xin lỗi.|慣れぬこととて、失礼いたしました。|Vì chưa quen nên tôi đã thất lễ.|子どものしたこととて、大目に見てください。|Vì là việc trẻ con làm, xin bỏ qua cho.
〜なしに／なくして|Nếu không có ~ thì không|N + なしに／なくして（は）|Điều kiện tất yếu.|皆さんの協力なくして、成功はなかった。|Không có sự hợp tác của mọi người thì đã không thành công.|許可なしに入ってはいけない。|Không được vào khi chưa được phép.
〜もそこそこに|Làm ~ qua loa rồi vội|N + もそこそこに|Không làm đầy đủ vì vội.|挨拶もそこそこに、本題に入った。|Chào hỏi qua loa rồi vào thẳng vấn đề.|朝食もそこそこに家を出た。|Ăn sáng vội vàng rồi ra khỏi nhà.
〜あっての|Có ~ thì mới có ~|N + あっての + N|Nhấn mạnh tiền đề không thể thiếu.|お客様あっての商売です。|Có khách hàng thì mới có kinh doanh.|健康あっての仕事だ。|Có sức khỏe mới làm việc được.
〜にとどまらず|Không chỉ dừng ở ~|N + にとどまらず|Phạm vi lan rộng hơn.|この問題は一企業にとどまらず、業界全体の課題だ。|Vấn đề này không chỉ của một công ty mà của cả ngành.|被害は東京にとどまらず、関東全域に広がった。|Thiệt hại không chỉ ở Tokyo mà lan khắp vùng Kantō.
〜ないものでもない|Cũng không phải là không ~|V-ない + ものでもない|Khả năng có, dù thấp.|条件次第では、引き受けないものでもない。|Tùy điều kiện, cũng không phải không nhận.|急げば、間に合わないものでもない。|Nếu vội thì cũng không phải không kịp.
〜には当たらない|Không đáng để ~|V-る + には当たらない|Đi với 驚く, 責める, 非難する.|彼が怒るのも驚くには当たらない。|Anh ấy nổi giận cũng chẳng có gì đáng ngạc nhiên.|小さなミスで彼を責めるには当たらない。|Không đáng trách anh ấy vì lỗi nhỏ.
〜にかまけて|Mải mê ~ (mà lơ là việc khác)|N + にかまけて|Biện minh cho sự sao nhãng.|仕事にかまけて、家族をおろそかにしていた。|Mải công việc mà lơ là gia đình.|遊びにかまけて、勉強しなかった。|Mải chơi nên không học.
〜をおして|Bất chấp (khó khăn) ~ mà vẫn|N + をおして|Đi với 病, 反対, 悪天候.|病をおして会議に出席した。|Dù ốm vẫn tham dự cuộc họp.|周囲の反対をおして結婚した。|Bất chấp phản đối xung quanh, vẫn kết hôn.
〜ないとも限らない|Không phải là không thể ~|V-ない + とも限らない|Đề phòng khả năng xấu.|事故が起きないとも限らないので、保険に入った。|Không chắc sẽ không có tai nạn nên đã mua bảo hiểm.|雨が降らないとも限らない。傘を持って行こう。|Biết đâu trời mưa, mang ô theo thôi.
`;
