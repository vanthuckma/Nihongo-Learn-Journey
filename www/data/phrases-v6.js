/* Mẫu câu kaiwa theo tình huống. Định dạng mỗi dòng: tiếng Nhật | nghĩa tiếng Việt | ghi chú cách dùng */
var V6_PHRASES = [
{ id: 'greet', icon: '👋', name: 'Chào hỏi cơ bản', jp: '挨拶', desc: 'Những câu dùng mỗi ngày, ở mọi nơi.', items: `
おはようございます。|Chào buổi sáng.|Ở công ty dùng câu này khi gặp nhau lần đầu trong ngày, kể cả ca chiều/đêm.
こんにちは。|Xin chào (ban ngày).|Ít dùng với đồng nghiệp trong công ty; dùng với người ngoài.
こんばんは。|Chào buổi tối.|
お疲れ様です。|Anh/chị vất vả rồi.|Câu chào đa năng nhất ở công ty: gặp ở hành lang, mở đầu điện thoại nội bộ, email nội bộ.
お先に失礼します。|Tôi xin phép về trước.|Nói khi về trước đồng nghiệp.
お疲れ様でした。|Anh/chị đã vất vả rồi (cuối ngày).|Đáp lại người về trước, hoặc khi kết thúc công việc.
はじめまして。グエンと申します。|Rất hân hạnh. Tôi tên là Nguyễn.|申します là khiêm nhường của 言います.
ベトナムから参りました。|Tôi đến từ Việt Nam.|参りました là khiêm nhường của 来ました.
どうぞよろしくお願いいたします。|Rất mong được giúp đỡ.|Kết thúc phần giới thiệu bản thân.
いつもお世話になっております。|Cảm ơn quý vị luôn giúp đỡ.|Câu mở đầu chuẩn khi gọi điện/email cho khách hàng, đối tác.
ご無沙汰しております。|Lâu rồi không liên lạc.|Lịch sự, dùng với người lớn tuổi, khách hàng.
ありがとうございます。|Cảm ơn.|
どういたしまして。|Không có gì.|Với cấp trên nên nói いえいえ hoặc とんでもないです.
すみません。|Xin lỗi / Làm ơn.|Dùng để gọi người, xin lỗi nhẹ, hoặc cảm ơn khi được giúp.
失礼します。|Xin phép (vào/ra phòng).|Nói khi gõ cửa vào phòng, hoặc khi rời đi.
いってきます。|Tôi đi đây.|Khi rời nhà/công ty đi ra ngoài, người ở lại đáp いってらっしゃい。
ただいま戻りました。|Tôi đã về.|Khi quay lại văn phòng, người khác đáp おかえりなさい。
よい週末を。|Chúc cuối tuần vui vẻ.|
`},
{ id: 'work', icon: '🧑‍💼', name: 'Câu cửa miệng nơi làm việc', jp: '職場の基本', desc: 'Nghe hiểu và trả lời cấp trên, đồng nghiệp.', items: `
承知しました。|Tôi đã hiểu (sẽ làm).|Lịch sự hơn 分かりました. Dùng với cấp trên, khách hàng.
かしこまりました。|Vâng, tôi xin tuân lệnh.|Rất lịch sự, hay dùng với khách hàng.
了解です。|OK, đã rõ.|Chỉ dùng với đồng nghiệp ngang hàng; tránh dùng với cấp trên.
少々お待ちください。|Xin vui lòng đợi một chút.|
確認いたします。|Tôi sẽ kiểm tra.|
確認してから折り返しご連絡します。|Tôi kiểm tra xong sẽ liên lạc lại.|
もう一度お願いできますか。|Anh/chị nói lại một lần nữa được không?|Khi nghe không rõ — đừng ngại hỏi lại.
もう少しゆっくり話していただけますか。|Anh/chị có thể nói chậm hơn chút không?|
つまり、〜ということですね。|Tóm lại là ~, đúng không ạ?|Xác nhận lại để tránh hiểu sai.
念のため確認させてください。|Cho tôi xác nhận lại cho chắc.|
今、お時間よろしいでしょうか。|Bây giờ anh/chị có thời gian không ạ?|Câu mở đầu trước khi hỏi/báo cáo cấp trên.
ちょっとご相談したいことがあるのですが。|Tôi có việc muốn xin ý kiến.|
手伝いましょうか。|Để tôi giúp nhé?|
何かお手伝いできることはありますか。|Có việc gì tôi giúp được không?|
すぐやります。|Tôi làm ngay.|
今日中に終わらせます。|Tôi sẽ hoàn thành trong hôm nay.|
勉強になりました。|Tôi đã học được nhiều điều.|Cảm ơn khi được chỉ bảo.
ご指導ありがとうございました。|Cảm ơn anh/chị đã hướng dẫn.|
`},
{ id: 'hourensou', icon: '📣', name: 'Báo cáo · Liên lạc · Thảo luận', jp: '報連相（ほうれんそう）', desc: 'Kỹ năng quan trọng nhất khi làm việc với người Nhật.', items: `
ご報告があります。|Tôi có việc cần báo cáo.|
〜の件でご報告します。|Tôi xin báo cáo về việc ~.|
結論から申し上げますと、〜。|Nói kết luận trước thì ~.|Người Nhật đánh giá cao báo cáo kết luận trước, lý do sau.
予定どおり進んでいます。|Công việc đang tiến triển đúng kế hoạch.|
作業が予定より遅れています。|Công việc đang chậm hơn kế hoạch.|
原因は〜だと考えられます。|Nguyên nhân được cho là ~.|
現在、原因を調査中です。|Hiện đang điều tra nguyên nhân.|
進捗状況をご報告します。|Tôi xin báo cáo tình hình tiến độ.|
〜が完了しました。|~ đã hoàn thành.|
問題が発生しました。|Đã phát sinh sự cố.|Báo ngay khi có vấn đề, đừng tự giải quyết một mình.
至急ご確認いただけますか。|Anh/chị kiểm tra gấp giúp tôi được không?|
どのように対応すればよろしいでしょうか。|Tôi nên xử lý thế nào ạ?|
〜してもよろしいでしょうか。|Tôi làm ~ có được không ạ?|Xin phép trước khi làm.
ご判断をお願いします。|Xin anh/chị quyết định.|
明日、休みをいただきたいのですが。|Ngày mai tôi muốn xin nghỉ.|
体調不良のため、本日お休みをいただけますか。|Vì không khỏe, hôm nay cho tôi xin nghỉ được không?|Gọi điện trước giờ làm.
電車が遅れているため、10分ほど遅れます。|Tàu bị trễ nên tôi sẽ đến muộn khoảng 10 phút.|Liên lạc ngay khi biết sẽ đến muộn.
`},
{ id: 'phone', icon: '📞', name: 'Điện thoại công việc', jp: '電話対応', desc: 'Nghe máy, gọi đi, nhận lời nhắn.', items: `
はい、〇〇株式会社でございます。|Vâng, công ty 〇〇 xin nghe.|Câu nhấc máy chuẩn.
お電話ありがとうございます。|Cảm ơn quý khách đã gọi điện.|
失礼ですが、お名前を伺ってもよろしいでしょうか。|Xin lỗi, cho tôi hỏi quý danh được không ạ?|
〇〇様でいらっしゃいますね。|Có phải anh/chị 〇〇 không ạ?|
田中はただいま席を外しております。|Anh Tanaka hiện không có ở chỗ.|Với người ngoài công ty, gọi đồng nghiệp mình không kèm さん.
田中は本日休みをいただいております。|Anh Tanaka hôm nay nghỉ.|
戻りましたら、折り返しお電話いたしましょうか。|Khi anh ấy về, tôi bảo gọi lại cho anh/chị nhé?|
よろしければ、ご伝言を承ります。|Nếu được, tôi xin nhận lời nhắn.|
恐れ入りますが、お電話が少し遠いようです。|Xin lỗi, điện thoại hơi khó nghe.|Lịch sự thay cho "nghe không rõ".
〇〇社のグエンと申しますが、田中様はいらっしゃいますか。|Tôi là Nguyễn của công ty 〇〇, anh Tanaka có ở đó không ạ?|Khi gọi đi.
では、また改めてお電話いたします。|Vậy tôi sẽ gọi lại sau.|
念のため、お電話番号を頂戴できますか。|Cho tôi xin số điện thoại để chắc chắn.|
復唱いたします。|Tôi xin nhắc lại.|Nhắc lại nội dung, số, ngày giờ để kiểm tra.
失礼いたします。|Xin phép (cúp máy).|Đợi bên kia cúp trước.
`},
{ id: 'meeting', icon: '🗣️', name: 'Họp & trình bày', jp: '会議・打ち合わせ', desc: 'Phát biểu ý kiến, hỏi, đồng ý/không đồng ý khéo.', items: `
それでは、会議を始めます。|Vậy chúng ta bắt đầu cuộc họp.|
本日の議題は〜です。|Chủ đề hôm nay là ~.|
資料の3ページをご覧ください。|Xin hãy xem trang 3 của tài liệu.|
一点、質問してもよろしいでしょうか。|Tôi xin hỏi một điểm được không ạ?|
私の考えを申し上げます。|Tôi xin trình bày ý kiến của mình.|
おっしゃることはよく分かります。ただ、〜。|Tôi hiểu rõ ý anh/chị. Tuy nhiên ~.|Cách phản đối mềm mỏng.
その点については、検討させてください。|Về điểm đó, xin cho chúng tôi xem xét.|
賛成です。|Tôi tán thành.|
別の案もあります。|Còn một phương án khác.|
メリットとデメリットを整理しました。|Tôi đã tổng hợp ưu và nhược điểm.|
次回までに資料をまとめておきます。|Tôi sẽ tổng hợp tài liệu trước buổi sau.|
では、〜さんが担当ということでよろしいですか。|Vậy anh/chị ~ phụ trách nhé?|
期限はいつまでにしましょうか。|Hạn chót là khi nào ạ?|
議事録を共有します。|Tôi sẽ chia sẻ biên bản họp.|
本日はありがとうございました。|Cảm ơn mọi người hôm nay.|
`},
{ id: 'email', icon: '✉️', name: 'Mẫu câu email', jp: 'ビジネスメール', desc: 'Mở đầu, nhờ vả, gửi file, kết thư.', items: `
〇〇株式会社　田中様|Kính gửi anh/chị Tanaka, công ty 〇〇|Dòng đầu email: tên công ty + tên + 様.
いつもお世話になっております。|Cảm ơn quý công ty luôn hỗ trợ.|Câu mở đầu gần như bắt buộc.
〇〇社のグエンです。|Tôi là Nguyễn của công ty 〇〇.|
お疲れ様です。製造部のグエンです。|Chào anh/chị, tôi là Nguyễn bộ phận sản xuất.|Email nội bộ.
標記の件について、ご連絡いたします。|Tôi xin liên lạc về việc nêu ở tiêu đề.|
資料を添付いたしますので、ご確認ください。|Tôi gửi kèm tài liệu, xin anh/chị kiểm tra.|
ご確認のほど、よろしくお願いいたします。|Rất mong anh/chị kiểm tra giúp.|
お手数をおかけしますが、よろしくお願いいたします。|Xin lỗi vì làm phiền, rất mong được giúp đỡ.|
ご多忙のところ恐縮ですが、〜いただけますでしょうか。|Xin lỗi khi anh/chị đang bận, có thể ~ giúp được không?|
〜までにご返信いただけますと幸いです。|Nếu anh/chị phản hồi trước ~ thì thật tốt.|
ご不明な点がございましたら、お気軽にお問い合わせください。|Nếu có điểm nào chưa rõ, xin cứ liên hệ.|
返信が遅くなり、申し訳ございません。|Xin lỗi vì trả lời muộn.|
引き続きよろしくお願いいたします。|Rất mong tiếp tục được hợp tác.|
取り急ぎご報告まで。|Báo cáo nhanh trước như vậy.|Kết thư ngắn khi gửi gấp.
`},
{ id: 'genba', icon: '🦺', name: 'Công trường & an toàn', jp: '現場・安全', desc: 'Chào buổi sáng (朝礼), KY, chỉ thị an toàn.', items: `
ご安全に！|Làm việc an toàn nhé!|Câu chào đặc trưng ở công trường, nhà máy.
今日も一日、安全作業でお願いします。|Hôm nay cũng mong mọi người làm việc an toàn.|Kết thúc 朝礼 (họp buổi sáng).
ヨシ！|Tốt / Đã kiểm tra!|Dùng trong 指差し確認 (chỉ tay xác nhận): chỉ vào đối tượng và hô "〇〇、ヨシ！".
指差し確認をしてください。|Hãy chỉ tay xác nhận.|
足元に注意してください。|Hãy chú ý dưới chân.|
頭上注意！|Chú ý phía trên đầu!|
危ない！離れて！|Nguy hiểm! Tránh ra!|
ヘルメットのあご紐を締めてください。|Hãy cài quai mũ bảo hộ.|
安全帯（フルハーネス）を使用してください。|Hãy dùng dây đai an toàn.|Bắt buộc khi làm việc trên cao.
立入禁止です。|Cấm vào.|
KY活動を始めます。|Bắt đầu hoạt động KY (dự đoán nguy hiểm).|KY = 危険予知.
この作業で、どんな危険がありますか。|Công việc này có những nguy hiểm gì?|Câu hỏi trong buổi KY.
ヒヤリハットを報告してください。|Hãy báo cáo các tình huống suýt xảy ra tai nạn.|
重機の旋回範囲に入らないでください。|Đừng vào vùng quay của máy công trình.|
玉掛けの合図をお願いします。|Xin ra hiệu móc cẩu.|
作業を中断してください。|Hãy tạm dừng công việc.|
片付けをしてから帰りましょう。|Hãy dọn dẹp rồi mới về.|整理整頓 (sắp xếp gọn gàng) rất được coi trọng.
`},
{ id: 'factory', icon: '🏭', name: 'Nhà máy & thiết bị', jp: '工場・設備', desc: 'Vận hành, sự cố, bảo trì, chất lượng.', items: `
設備が停止しました。|Thiết bị đã dừng.|
アラームが出ています。|Đang có cảnh báo (alarm).|
非常停止ボタンを押してください。|Hãy nhấn nút dừng khẩn cấp.|
電源を切ってから作業してください。|Hãy ngắt điện rồi mới làm.|
ロックアウトしましたか。|Đã khóa nguồn (lockout) chưa?|
異音がします。|Có tiếng kêu lạ.|
センサーが反応しません。|Cảm biến không phản ứng.|
原点復帰してから再起動します。|Về gốc rồi khởi động lại.|
不良品が出ています。|Đang có hàng lỗi.|
寸法を測ってもらえますか。|Đo kích thước giúp tôi được không?|
段取り替えをします。|Tôi sẽ chuyển đổi (setup) dây chuyền.|
定期点検の日程を決めましょう。|Hãy chốt lịch kiểm tra định kỳ.|
5Sを徹底しましょう。|Hãy thực hiện triệt để 5S.|整理・整頓・清掃・清潔・しつけ.
なぜなぜ分析をしましょう。|Hãy phân tích "tại sao tại sao".|Hỏi "tại sao" 5 lần để tìm nguyên nhân gốc.
`},
{ id: 'it', icon: '💻', name: 'IT & phát triển phần mềm', jp: 'IT・開発', desc: 'Trao đổi kỹ thuật, review, báo lỗi.', items: `
仕様を確認させてください。|Cho tôi xác nhận lại đặc tả.|
この仕様で問題ないでしょうか。|Đặc tả này có vấn đề gì không ạ?|
不具合を再現できました。|Đã tái hiện được lỗi.|
再現手順を教えていただけますか。|Cho tôi biết các bước tái hiện được không?|
ログを確認します。|Tôi sẽ kiểm tra log.|
修正版をリリースしました。|Đã phát hành bản sửa.|
レビューをお願いできますか。|Nhờ anh/chị review giúp được không?|
コメントありがとうございます。修正します。|Cảm ơn góp ý. Tôi sẽ sửa.|
影響範囲を調査します。|Tôi sẽ điều tra phạm vi ảnh hưởng.|
テスト環境で確認済みです。|Đã kiểm tra trên môi trường test.|
本番環境に反映してもよろしいですか。|Tôi áp dụng lên môi trường thật được không?|
工数はどのくらいかかりますか。|Mất bao nhiêu công (man-hour)?|
見積もりは3人日です。|Ước tính là 3 người-ngày.|
バックアップを取ってから作業します。|Tôi sẽ sao lưu rồi mới làm.|
画面を共有してもいいですか。|Tôi chia sẻ màn hình được không?|
`},
{ id: 'request', icon: '🙏', name: 'Nhờ vả & từ chối khéo', jp: '依頼・断り', desc: 'Nhờ người khác và từ chối mà không mất lòng.', items: `
お願いがあるのですが。|Tôi có việc muốn nhờ.|
〜していただけませんか。|Anh/chị có thể ~ giúp tôi không?|
〜していただけると助かります。|Nếu anh/chị ~ giúp thì tôi rất cảm kích.|
お忙しいところすみません。|Xin lỗi đã làm phiền lúc anh/chị bận.|
もしよろしければ、〜。|Nếu không phiền thì ~.|
申し訳ないのですが、今日はちょっと…。|Thật xin lỗi, hôm nay thì hơi…|Người Nhật thường bỏ lửng câu để từ chối nhẹ nhàng.
せっかくですが、今回は遠慮しておきます。|Cảm ơn lời mời, nhưng lần này tôi xin phép không tham gia.|
あいにく、その日は予定が入っております。|Tiếc là hôm đó tôi đã có lịch.|
検討させていただきます。|Cho tôi xem xét thêm.|Nhiều khi mang nghĩa từ chối khéo.
今は手が離せないので、30分後でもいいですか。|Giờ tôi đang bận tay, 30 phút nữa được không?|
助かりました。ありがとうございます。|Anh/chị giúp tôi nhiều quá, cảm ơn.|
`},
{ id: 'apology', icon: '🙇', name: 'Xin lỗi', jp: 'お詫び', desc: 'Từ nhẹ đến trang trọng.', items: `
すみません、遅れました。|Xin lỗi, tôi đến muộn.|
申し訳ありません。|Tôi xin lỗi.|Lịch sự hơn すみません.
申し訳ございません。|Tôi thành thật xin lỗi.|Trang trọng nhất, dùng với khách hàng.
ご迷惑をおかけして、申し訳ございません。|Thành thật xin lỗi vì đã gây phiền phức.|
私の確認不足でした。|Là do tôi kiểm tra chưa kỹ.|Nhận lỗi rõ ràng được đánh giá cao.
以後、気をつけます。|Từ nay tôi sẽ chú ý.|
二度とこのようなことがないよう、再発防止に努めます。|Tôi sẽ nỗ lực phòng ngừa để việc này không tái diễn.|
大変失礼いたしました。|Tôi thật thất lễ.|
お待たせして申し訳ありません。|Xin lỗi đã để anh/chị đợi.|
`},
{ id: 'shop', icon: '🛒', name: 'Mua sắm & nhà hàng', jp: '買い物・レストラン', desc: 'Cửa hàng tiện lợi, siêu thị, quán ăn.', items: `
これをください。|Cho tôi cái này.|
いくらですか。|Bao nhiêu tiền?|
袋はいりません。|Tôi không cần túi.|Ở konbini sẽ được hỏi 袋はご利用ですか？
温めてください。|Hâm nóng giúp tôi.|Khi mua cơm hộp ở konbini.
カードで払えますか。|Trả bằng thẻ được không?|
レシートをください。|Cho tôi hóa đơn.|
試着してもいいですか。|Tôi mặc thử được không?|
もう少し大きいサイズはありますか。|Có cỡ lớn hơn chút không?|
二人です。|Hai người.|Khi nhân viên hỏi 何名様ですか？
禁煙席をお願いします。|Cho tôi chỗ không hút thuốc.|
おすすめは何ですか。|Món nào được khuyên dùng?|
注文をお願いします。|Cho tôi gọi món.|
お会計をお願いします。|Cho tôi thanh toán.|
別々でお願いします。|Cho tính tiền riêng.|
ごちそうさまでした。|Cảm ơn vì bữa ăn.|Nói khi ăn xong, khi ra về.
`},
{ id: 'hospital', icon: '🏥', name: 'Bệnh viện & sức khỏe', jp: '病院・体調', desc: 'Mô tả triệu chứng, đặt lịch khám.', items: `
初診です。|Tôi khám lần đầu.|
保険証を持っています。|Tôi có thẻ bảo hiểm.|Từ 2024 có thể dùng マイナ保険証.
熱があります。|Tôi bị sốt.|
頭が痛いです。|Tôi đau đầu.|
喉が痛くて、咳が出ます。|Tôi đau họng và bị ho.|
お腹の調子が悪いです。|Bụng tôi không ổn.|
昨日から体がだるいです。|Từ hôm qua người tôi mệt mỏi.|
めまいがします。|Tôi bị chóng mặt.|
アレルギーはありません。|Tôi không bị dị ứng.|
薬は一日何回飲めばいいですか。|Thuốc uống ngày mấy lần?|
診断書をいただけますか。|Cho tôi xin giấy chẩn đoán được không?|Để nộp công ty khi nghỉ ốm.
救急車を呼んでください。|Hãy gọi xe cấp cứu.|Số 119.
`},
{ id: 'life', icon: '🏢', name: 'Thủ tục & nhà ở', jp: '役所・銀行・住まい', desc: 'Ủy ban, ngân hàng, bất động sản, rác.', items: `
転入届を出したいのですが。|Tôi muốn nộp đơn chuyển đến.|Trong vòng 14 ngày sau khi chuyển nhà.
在留カードを見せてください。|Hãy cho xem thẻ lưu trú.|
この書類の書き方を教えてください。|Chỉ cho tôi cách viết giấy này.|
口座を開設したいです。|Tôi muốn mở tài khoản.|
印鑑は必要ですか。|Có cần con dấu không?|
海外に送金したいのですが。|Tôi muốn chuyển tiền ra nước ngoài.|
部屋を探しています。|Tôi đang tìm phòng.|
家賃はいくらですか。|Tiền thuê nhà bao nhiêu?|
初期費用はどのくらいかかりますか。|Chi phí ban đầu khoảng bao nhiêu?|
燃えるゴミは何曜日ですか。|Rác cháy được đổ vào thứ mấy?|
お湯が出ないんですが、見ていただけますか。|Nước nóng không chạy, xem giúp tôi được không?|
`},
{ id: 'casual', icon: '🍻', name: 'Nói chuyện phiếm & tiệc', jp: '雑談・飲み会', desc: 'Làm thân với đồng nghiệp người Nhật.', items: `
いい天気ですね。|Trời đẹp nhỉ.|Mở đầu small talk phổ biến nhất.
最近、寒くなりましたね。|Dạo này trời lạnh rồi nhỉ.|
週末は何をしましたか。|Cuối tuần anh/chị làm gì?|
趣味は何ですか。|Sở thích của anh/chị là gì?|
日本の生活にはもう慣れましたか。|Đã quen cuộc sống ở Nhật chưa?|Bạn sẽ được hỏi câu này rất nhiều.
おかげさまで、だいぶ慣れました。|Nhờ mọi người, tôi đã quen nhiều rồi.|
乾杯！|Cạn ly! / Kanpai!|
どうぞ、お注ぎします。|Mời anh, để tôi rót.|Văn hóa rót bia cho cấp trên.
もう十分いただきました。|Tôi uống đủ rồi ạ.|Từ chối uống thêm lịch sự.
ベトナム料理を食べたことがありますか。|Anh/chị đã ăn món Việt chưa?|
ぜひ今度、一緒に行きましょう。|Lần tới nhất định đi cùng nhau nhé.|
今日はごちそうさまでした。|Cảm ơn anh/chị đã đãi hôm nay.|Ngày hôm sau nên cảm ơn lại lần nữa.
`},
{ id: 'emergency', icon: '🚨', name: 'Khẩn cấp & thiên tai', jp: '緊急・災害', desc: 'Động đất, cháy, tai nạn.', items: `
助けて！|Cứu với!|
火事だ！|Cháy!|Gọi 119.
地震です。机の下に隠れてください。|Động đất. Hãy trốn dưới gầm bàn.|
避難所はどこですか。|Nơi lánh nạn ở đâu?|
けが人がいます。|Có người bị thương.|
警察を呼んでください。|Hãy gọi cảnh sát.|Số 110.
落ち着いてください。|Hãy bình tĩnh.|
エレベーターは使わないでください。|Đừng dùng thang máy.|
財布を落としました。|Tôi bị rơi ví.|Đến 交番 (đồn cảnh sát nhỏ).
道に迷いました。|Tôi bị lạc đường.|
`},
];
