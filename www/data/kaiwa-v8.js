/* Hội thoại thực tế v8 — bổ sung theo đề xuất Build 11 (IT: thiết kế, đa luồng, Git, API, kiểm thử, phát hành; Đời sống: giao hàng, bệnh viện).
   Mỗi dòng: vai (A/B) | tiếng Nhật | tiếng Việt. Trường thêm: ctx (bối cảnh), note, keys (từ trọng tâm), pats (mẫu câu), check (tự kiểm tra).
   Trình độ chỉ mang tính tham khảo; nội dung chưa được người Nhật bản xứ thẩm định. */
var V6_DIALOGS = window.V6_DIALOGS || [];
V6_DIALOGS.push(
{ id: 'k8-design', title: 'Review thiết kế cơ bản', jp: '基本設計レビュー', cat: 'IT & tự động hóa', level: 'N2', roles: { A: 'Trưởng dự án (PM)', B: 'Kỹ sư thiết kế' },
  ctx: 'Kỹ sư trình bày tài liệu thiết kế cơ bản của màn hình quản lý tồn kho. Trưởng dự án đặt câu hỏi về phạm vi, hiệu năng và trường hợp ngoại lệ trước khi chuyển sang thiết kế chi tiết.',
  note: 'Trong review, người trình bày nên nêu rõ “điều đã quyết định” và “điều còn chờ xác nhận” (未決事項). Khi nhận góp ý, dùng 〜を反映します (sẽ phản ánh vào tài liệu) và hẹn thời hạn cụ thể.',
  keys: [['基本設計', 'きほんせっけい', 'Thiết kế cơ bản'], ['詳細設計', 'しょうさいせっけい', 'Thiết kế chi tiết'], ['画面遷移', 'がめんせんい', 'Chuyển màn hình'], ['想定', 'そうてい', 'Giả định, dự tính'], ['件数', 'けんすう', 'Số bản ghi'], ['応答時間', 'おうとうじかん', 'Thời gian phản hồi'], ['異常系', 'いじょうけい', 'Luồng bất thường (ngoại lệ)'], ['権限', 'けんげん', 'Quyền hạn'], ['未決事項', 'みけつじこう', 'Vấn đề chưa quyết định'], ['指摘', 'してき', 'Góp ý, chỉ ra'], ['反映', 'はんえい', 'Phản ánh (vào tài liệu)']],
  pats: [['〜を前提としています', 'Đang lấy … làm tiền đề'], ['〜と想定しています', 'Đang giả định là …'], ['〜については未定です', 'Về … thì chưa quyết định'], ['ご指摘の点を〜に反映します', 'Sẽ phản ánh điểm góp ý vào …']],
  vary: [['Bạn là người review. Hãy chỉ ra rằng tài liệu chưa ghi xử lý khi mất kết nối mạng và đề nghị bổ sung.', '一点、確認させてください。通信が切れた場合の処理が記載されていないようです。再接続の方法とユーザーへの表示を追記していただけますか。', 'Cho tôi xác nhận một điểm. Có vẻ tài liệu chưa ghi xử lý khi mất kết nối. Anh bổ sung cách kết nối lại và thông báo hiển thị cho người dùng được không?']],
  check: [['検索結果は何件まで想定していますか。', 'Tối đa 10.000 件, hiển thị 100 件 mỗi trang: 最大一万件で、一ページ百件ずつ表示します。'], ['未決事項は何ですか。', 'Quyền xuất CSV cho người dùng thông thường: 一般ユーザーにCSV出力の権限を与えるかどうかです。'], ['資料の修正はいつまでですか。', 'Thứ Tư: 水曜日までに修正します。']],
  lines: `
A|では、在庫管理画面の基本設計について説明をお願いします。|Vậy mời anh trình bày thiết kế cơ bản của màn hình quản lý tồn kho.
B|はい。まず、画面遷移図をご覧ください。一覧画面から詳細画面と編集画面に移る構成です。|Vâng. Trước tiên xin xem sơ đồ chuyển màn hình. Từ màn hình danh sách sẽ chuyển sang màn hình chi tiết và màn hình chỉnh sửa.
A|一覧画面の検索結果は、何件ぐらいを想定していますか。|Kết quả tìm kiếm ở màn hình danh sách đang dự tính khoảng bao nhiêu bản ghi?
B|最大一万件と想定しています。一ページ百件ずつ表示する予定です。|Dự tính tối đa 10.000 bản ghi. Mỗi trang hiển thị 100 bản ghi.
A|応答時間の目標はありますか。|Có mục tiêu về thời gian phản hồi không?
B|検索は三秒以内を目標にしています。お客様の現行システムと同じ条件です。|Mục tiêu tìm kiếm trong vòng 3 giây. Cùng điều kiện với hệ thống hiện tại của khách hàng.
A|わかりました。異常系の処理はどこに書いてありますか。|Tôi hiểu. Xử lý luồng bất thường được viết ở đâu?
B|資料の十二ページです。通信エラーと入力エラーの場合を記載しています。|Ở trang 12 của tài liệu. Có ghi trường hợp lỗi truyền thông và lỗi nhập liệu.
A|同じデータを二人が同時に編集した場合は、どうなりますか。|Nếu hai người cùng chỉnh sửa một dữ liệu cùng lúc thì sao?
B|すみません、その点はまだ記載していませんでした。後から保存した人にメッセージを出す方式で追加します。|Xin lỗi, điểm đó tôi chưa ghi. Tôi sẽ bổ sung theo cách hiện thông báo cho người lưu sau.
A|お願いします。それから、権限についてはどうですか。|Nhờ anh. Ngoài ra, về quyền hạn thì sao?
B|管理者は全機能を使えます。一般ユーザーは参照と編集のみを前提としています。|Quản trị viên dùng được toàn bộ chức năng. Người dùng thông thường được giả định chỉ xem và chỉnh sửa.
A|CSV出力は一般ユーザーも使えますか。|Người dùng thông thường có xuất CSV được không?
B|その点については未定です。お客様に確認中なので、未決事項として残しています。|Điểm đó chưa quyết định. Đang hỏi khách hàng nên tôi để lại như một vấn đề chưa quyết định.
A|未決事項は一覧にして、回答の期限も書いておいてください。|Hãy liệt kê các vấn đề chưa quyết định và ghi cả hạn trả lời.
B|承知しました。期限と担当者を追記します。|Tôi hiểu. Tôi sẽ ghi thêm hạn và người phụ trách.
A|全体としてはよくまとまっていると思います。今日の指摘は二点ですね。|Nhìn chung tôi thấy tài liệu được tổng hợp tốt. Góp ý hôm nay có hai điểm nhỉ.
B|はい。同時編集の扱いと、未決事項の一覧です。ご指摘の点を資料に反映します。|Vâng. Cách xử lý chỉnh sửa đồng thời và danh sách vấn đề chưa quyết định. Tôi sẽ phản ánh các điểm góp ý vào tài liệu.
A|いつまでに修正できそうですか。|Khi nào có thể sửa xong?
B|水曜日までに修正して、もう一度共有いたします。|Tôi sẽ sửa xong trước thứ Tư và chia sẻ lại.
` },

{ id: 'k8-thread', title: 'Lỗi đa luồng trong C#', jp: 'マルチスレッドの不具合', cat: 'IT & tự động hóa', level: 'N2', roles: { A: 'Kỹ sư chính (先輩)', B: 'Kỹ sư C#' },
  ctx: 'Ứng dụng C# đôi khi bị treo khi thu thập dữ liệu từ thiết bị. Kỹ sư trẻ hỏi ý kiến kỹ sư chính về cách sửa lỗi liên quan đến đa luồng.',
  note: 'デッドロック (khóa chết) và 競合 (tranh chấp dữ liệu) là hai lỗi đa luồng hay gặp. Khi đề xuất cách sửa, nói rõ “vì sao” (〜ため) và “rủi ro” (〜おそれがあります) để người nghe đánh giá được.',
  keys: [['スレッド', 'スレッド', 'Luồng (thread)'], ['固まる', 'かたまる', 'Bị treo, đứng'], ['デッドロック', 'デッドロック', 'Khóa chết'], ['競合', 'きょうごう', 'Tranh chấp (truy cập đồng thời)'], ['非同期', 'ひどうき', 'Bất đồng bộ'], ['待ち合わせ', 'まちあわせ', 'Chờ nhau (đồng bộ hóa)'], ['取得順', 'しゅとくじゅん', 'Thứ tự lấy (khóa)'], ['負荷', 'ふか', 'Tải'], ['再現率', 'さいげんりつ', 'Tỉ lệ tái hiện'], ['おそれ', 'おそれ', 'Nguy cơ']],
  pats: [['〜たまま', 'Vẫn ở trạng thái … (không thay đổi)'], ['〜おそれがあります', 'Có nguy cơ …'], ['〜ようにしてみます', 'Sẽ thử làm sao cho …'], ['〜ということは', 'Như vậy có nghĩa là …']],
  vary: [['Lỗi chưa tái hiện được sau khi sửa, nhưng bạn chưa chắc chắn đã hết. Hãy báo cáo trung thực.', '修正後、一晩テストを流しましたが、再現しませんでした。ただ、発生頻度が低いため、完全に直ったとはまだ言えません。もう二日間、様子を見させてください。', 'Sau khi sửa tôi đã chạy test suốt đêm và lỗi không tái hiện. Tuy nhiên tần suất vốn thấp nên chưa thể nói là đã sửa hoàn toàn. Xin cho tôi theo dõi thêm hai ngày.']],
  check: [['アプリはどんなときに固まりますか。', 'Khi thu thập dữ liệu, khoảng một lần mỗi ngày: データ収集中に、一日に一回ぐらい固まります。'], ['原因として何が考えられますか。', 'Khóa chết do hai luồng lấy khóa theo thứ tự khác nhau: 二つのスレッドがロックを違う順番で取得しているためのデッドロックです。'], ['.Result を使うと何が起きるおそれがありますか。', 'Luồng giao diện bị chặn và có thể treo: UIスレッドが止まって固まるおそれがあります。']],
  lines: `
B|すみません、今少しよろしいですか。データ収集アプリの件でご相談があります。|Xin lỗi, bây giờ anh có chút thời gian không? Em muốn hỏi ý kiến về ứng dụng thu thập dữ liệu.
A|いいですよ。どうしましたか。|Được. Có chuyện gì vậy?
B|データ収集中に、アプリが固まることがあるんです。一日に一回ぐらいです。|Trong lúc thu thập dữ liệu, ứng dụng đôi khi bị treo. Khoảng một lần mỗi ngày.
A|固まったときの状態は確認しましたか。|Em đã kiểm tra trạng thái lúc bị treo chưa?
B|はい。ダンプを取ったところ、二つのスレッドが待ち状態のままでした。|Vâng. Khi lấy dump thì thấy hai luồng vẫn ở trạng thái chờ.
A|ということは、デッドロックの可能性が高いですね。ロックはいくつ使っていますか。|Như vậy có nghĩa là khả năng cao là khóa chết. Em đang dùng mấy khóa?
B|二つです。通信用と、データ保存用です。|Hai khóa. Một cho truyền thông, một cho lưu dữ liệu.
A|ロックを取る順番は、どの処理でも同じになっていますか。|Thứ tự lấy khóa có giống nhau ở mọi xử lý không?
B|あ……保存処理だけ、逆の順番で取得していました。|À… chỉ có xử lý lưu là lấy theo thứ tự ngược lại.
A|それが原因かもしれません。取得順をそろえれば、デッドロックは防げるはずです。|Có thể đó là nguyên nhân. Nếu thống nhất thứ tự lấy khóa thì sẽ tránh được khóa chết.
B|わかりました。それと、画面側で非同期処理の結果を .Result で待っている箇所もあります。|Em hiểu. Ngoài ra, ở phía giao diện cũng có chỗ chờ kết quả xử lý bất đồng bộ bằng .Result.
A|それも危ないですね。UIスレッドが止まって、固まるおそれがあります。|Cái đó cũng nguy hiểm. Có nguy cơ luồng giao diện bị dừng và treo.
B|では、await を使うように書き直してみます。|Vậy em sẽ thử viết lại để dùng await.
A|そうしてください。修正したら、どうやって確認するつもりですか。|Em làm vậy đi. Sửa xong em định kiểm tra thế nào?
B|負荷をかけたテストを一晩流して、再現しないか確認します。|Em sẽ chạy thử nghiệm có tải suốt một đêm để kiểm tra xem có tái hiện không.
A|いいですね。修正前の再現率も記録しておくと、比較しやすいですよ。|Tốt đấy. Nếu ghi lại cả tỉ lệ tái hiện trước khi sửa thì dễ so sánh hơn.
B|はい。修正前は十回中三回固まりました。|Vâng. Trước khi sửa thì cứ 10 lần có 3 lần bị treo.
A|では、修正後の結果が出たら教えてください。|Vậy khi có kết quả sau khi sửa thì báo cho anh nhé.
B|承知しました。明日の朝、結果をご報告します。ありがとうございました。|Em hiểu. Sáng mai em sẽ báo cáo kết quả. Cảm ơn anh.
` },

{ id: 'k8-git', title: 'Xung đột khi merge trên Git', jp: 'Gitのコンフリクト対応', cat: 'IT & tự động hóa', level: 'N3–N2', roles: { A: 'Trưởng nhóm', B: 'Kỹ sư' },
  ctx: 'Kỹ sư gặp xung đột (conflict) khi gộp nhánh tính năng vào nhánh develop và hỏi trưởng nhóm cách xử lý, đồng thời thống nhất quy tắc làm việc với Git.',
  note: 'Không tự ý xóa thay đổi của người khác khi giải quyết xung đột: hãy hỏi người viết đoạn mã đó (〜さんに確認してから). Không force push lên nhánh dùng chung.',
  keys: [['ブランチ', 'ブランチ', 'Nhánh (branch)'], ['マージ', 'マージ', 'Gộp (merge)'], ['コンフリクト', 'コンフリクト', 'Xung đột'], ['取り込む', 'とりこむ', 'Đưa vào, lấy về'], ['差分', 'さぶん', 'Phần khác biệt (diff)'], ['プルリクエスト', 'プルリクエスト', 'Pull request'], ['強制プッシュ', 'きょうせいプッシュ', 'Force push'], ['共有ブランチ', 'きょうゆうブランチ', 'Nhánh dùng chung'], ['こまめに', 'こまめに', 'Thường xuyên, chăm chỉ'], ['ルール', 'ルール', 'Quy tắc']],
  pats: [['〜てしまいました', 'Lỡ … (kết quả không mong muốn)'], ['〜てから〜', 'Sau khi … thì …'], ['〜ないようにしてください', 'Hãy chú ý đừng …'], ['〜ほうが安全です', 'Làm … thì an toàn hơn']],
  vary: [['Bạn lỡ push nhầm lên nhánh develop. Hãy báo ngay cho trưởng nhóm và hỏi cách xử lý.', 'すみません、間違えてdevelopに直接プッシュしてしまいました。まだ誰もプルしていないと思いますが、取り消し方を相談させていただけますか。', 'Xin lỗi, tôi lỡ push thẳng lên develop. Tôi nghĩ chưa ai pull về, nhưng xin cho tôi hỏi cách hủy thay đổi đó.']],
  check: [['どのファイルでコンフリクトが出ましたか。', 'File cấu hình (設定ファイル): 設定ファイルです。'], ['コンフリクトを解消する前に、何をしますか。', 'Hỏi người đã sửa đoạn đó: その部分を修正した人に確認します。'], ['共有ブランチで禁止されていることは何ですか。', 'Force push: 強制プッシュです。']],
  lines: `
B|すみません、developブランチにマージしようとしたら、コンフリクトが出てしまいました。|Xin lỗi, khi em định merge vào nhánh develop thì bị xung đột.
A|どのファイルですか。|Ở file nào?
B|設定ファイルです。私とリンさんが同じ行を修正していました。|File cấu hình ạ. Em và chị Linh cùng sửa một dòng.
A|差分を見せてもらえますか。|Cho anh xem phần khác biệt được không?
B|はい、こちらです。リンさんはタイムアウトを三十秒に変更していて、私は接続先を追加しました。|Vâng, đây ạ. Chị Linh đổi timeout thành 30 giây, còn em thì thêm địa chỉ kết nối.
A|両方とも必要な変更ですね。どちらかを消すのではなく、両方残す必要があります。|Cả hai đều là thay đổi cần thiết. Không phải xóa một bên mà cần giữ cả hai.
B|わかりました。念のため、リンさんに確認してから解消します。|Em hiểu. Để chắc chắn, em sẽ hỏi chị Linh rồi mới giải quyết.
A|そうしてください。自分の判断だけで他の人の変更を消さないようにしてください。|Em làm vậy đi. Đừng tự ý xóa thay đổi của người khác chỉ theo phán đoán của mình.
B|はい。解消したら、ビルドとテストを流してからプッシュします。|Vâng. Giải quyết xong em sẽ chạy build và test rồi mới push.
A|それと、作業ブランチは長く放置しないで、developをこまめに取り込むといいですよ。|Thêm nữa, đừng để nhánh làm việc quá lâu, nên thường xuyên lấy develop về.
B|今回は一週間ぐらい取り込んでいませんでした。|Lần này em đã không lấy về khoảng một tuần.
A|そうすると、コンフリクトが大きくなりやすいんです。少なくとも毎朝一回は取り込んでください。|Như vậy xung đột dễ lớn lên. Ít nhất mỗi sáng hãy lấy về một lần.
B|承知しました。あの、プッシュするとき、強制プッシュを使ってもいいですか。|Em hiểu. À, khi push em có được dùng force push không ạ?
A|自分だけの作業ブランチならかまいません。でも、共有ブランチでは絶対に使わないでください。|Nếu là nhánh làm việc của riêng em thì không sao. Nhưng tuyệt đối đừng dùng trên nhánh dùng chung.
B|はい。ほかの人の変更が消えてしまうからですね。|Vâng. Vì thay đổi của người khác sẽ bị mất nhỉ.
A|そのとおりです。マージはプルリクエストを作って、レビューを受けてからにしましょう。|Đúng vậy. Merge thì hãy tạo pull request và được review rồi mới làm.
B|わかりました。今日中にプルリクエストを作成して、レビューをお願いします。|Em hiểu. Trong hôm nay em sẽ tạo pull request và nhờ anh review.
A|了解です。チームのルールは wiki にまとめてあるので、一度読んでおいてください。|Được. Quy tắc của nhóm có tổng hợp trên wiki, em đọc qua một lần nhé.
` },

{ id: 'k8-api', title: 'Kết nối API với công ty đối tác', jp: '外部APIの連携', cat: 'IT & tự động hóa', level: 'N2', roles: { A: 'Kỹ sư bên đối tác', B: 'Kỹ sư bên mình' },
  ctx: 'Họp trực tuyến với kỹ sư của công ty đối tác để xác nhận đặc tả API: phương thức xác thực, giới hạn số lần gọi, mã lỗi và lịch kiểm thử kết nối.',
  note: 'Khi xác nhận đặc tả với công ty khác, dùng kính ngữ (ご確認いただけますか, 〜でしょうか) và tóm tắt lại bằng văn bản sau cuộc họp (議事録). Các con số (giới hạn, thời gian chờ) nên nhắc lại để tránh hiểu nhầm.',
  keys: [['連携', 'れんけい', 'Liên kết, kết nối (hệ thống)'], ['仕様書', 'しようしょ', 'Tài liệu đặc tả'], ['認証', 'にんしょう', 'Xác thực'], ['発行', 'はっこう', 'Phát hành, cấp'], ['有効期限', 'ゆうこうきげん', 'Thời hạn hiệu lực'], ['上限', 'じょうげん', 'Giới hạn trên'], ['エラーコード', 'エラーコード', 'Mã lỗi'], ['再送', 'さいそう', 'Gửi lại'], ['疎通確認', 'そつうかくにん', 'Kiểm tra kết nối thông suốt'], ['議事録', 'ぎじろく', 'Biên bản họp']],
  pats: [['〜という理解でよろしいでしょうか', 'Tôi hiểu là … có đúng không ạ?'], ['〜を超えた場合', 'Trường hợp vượt quá …'], ['〜ていただけますか', 'Anh/chị có thể … giúp được không ạ?'], ['念のため、確認させてください', 'Để chắc chắn, cho tôi xác nhận lại']],
  vary: [['Môi trường test của đối tác trả lỗi 401 liên tục. Hãy liên lạc và nhờ họ kiểm tra.', 'お世話になっております。テスト環境でトークンを発行しようとすると、401エラーが返ってきます。IDとパスワードは仕様書のとおりです。お手数ですが、設定をご確認いただけますか。', 'Cảm ơn anh đã hỗ trợ. Khi tôi cấp token trên môi trường test thì bị trả về lỗi 401. ID và mật khẩu đúng như tài liệu đặc tả. Phiền anh kiểm tra giúp phần cài đặt được không ạ?']],
  check: [['認証には何を使いますか。', 'Token, hiệu lực 1 giờ: トークンを使います。有効期限は一時間です。'], ['呼び出し回数の上限は？', '60 lần mỗi phút: 一分間に六十回です。'], ['疎通確認はいつですか。', 'Thứ Hai tuần sau: 来週の月曜日です。']],
  lines: `
B|本日はお時間をいただき、ありがとうございます。APIの仕様について、いくつか確認させてください。|Cảm ơn anh đã dành thời gian hôm nay. Cho phép tôi xác nhận vài điểm về đặc tả API.
A|はい、よろしくお願いします。|Vâng, mong anh giúp đỡ.
B|まず認証についてですが、トークン方式という理解でよろしいでしょうか。|Trước tiên về xác thực, tôi hiểu là dùng phương thức token, có đúng không ạ?
A|はい。最初にIDとパスワードでトークンを発行して、それを毎回ヘッダーに付けてください。|Vâng. Đầu tiên dùng ID và mật khẩu để cấp token, sau đó mỗi lần gọi hãy gắn nó vào header.
B|トークンの有効期限はどのぐらいですか。|Thời hạn hiệu lực của token khoảng bao lâu?
A|一時間です。期限が切れたら、もう一度発行してください。|Một giờ. Hết hạn thì hãy cấp lại.
B|わかりました。呼び出し回数に上限はありますか。|Tôi hiểu. Số lần gọi có giới hạn không?
A|一分間に六十回までです。上限を超えた場合は、エラーコード429が返ります。|Tối đa 60 lần mỗi phút. Nếu vượt giới hạn sẽ trả về mã lỗi 429.
B|その場合は、少し待ってから再送すればよろしいですか。|Trong trường hợp đó, chờ một chút rồi gửi lại là được phải không ạ?
A|はい。ヘッダーに待ち時間が入っているので、その秒数だけ待ってください。|Vâng. Thời gian chờ có trong header, hãy chờ đúng số giây đó.
B|承知しました。サーバー側のエラー、たとえば500の場合はどうすればいいでしょうか。|Tôi hiểu. Còn lỗi phía máy chủ, ví dụ 500, thì nên làm thế nào ạ?
A|三回まで再送して、それでも失敗したらこちらに連絡をお願いします。|Hãy gửi lại tối đa ba lần, nếu vẫn thất bại thì liên lạc với chúng tôi.
B|念のため、確認させてください。429は待ってから再送、500は三回まで再送、ですね。|Để chắc chắn, cho tôi xác nhận lại. 429 thì chờ rồi gửi lại, 500 thì gửi lại tối đa ba lần, đúng không ạ?
A|はい、そのとおりです。|Vâng, đúng vậy.
B|テスト環境はいつから使えますか。|Môi trường kiểm thử dùng được từ khi nào ạ?
A|今週の金曜日に、接続情報をメールでお送りします。|Thứ Sáu tuần này tôi sẽ gửi thông tin kết nối qua email.
B|ありがとうございます。では、来週の月曜日に疎通確認を行ってもよろしいでしょうか。|Cảm ơn anh. Vậy thứ Hai tuần sau chúng tôi kiểm tra kết nối có được không ạ?
A|大丈夫です。当日は私も対応できるようにしておきます。|Được ạ. Hôm đó tôi cũng sẽ sắp xếp để hỗ trợ.
B|助かります。本日の内容は議事録にまとめて、明日までにお送りします。|Thật may quá. Nội dung hôm nay tôi sẽ tổng hợp thành biên bản và gửi trước ngày mai.
A|よろしくお願いします。仕様書も最新版に更新しておきますね。|Nhờ anh. Tôi cũng sẽ cập nhật tài liệu đặc tả lên bản mới nhất.
` },

{ id: 'k8-test', title: 'Báo cáo kết quả kiểm thử', jp: 'テスト結果の報告', cat: 'IT & tự động hóa', level: 'N3–N2', roles: { A: 'Trưởng nhóm', B: 'Kỹ sư kiểm thử' },
  ctx: 'Kỹ sư báo cáo kết quả kiểm thử kết hợp (結合テスト) cho trưởng nhóm: số hạng mục, số lỗi, mức độ nghiêm trọng và những gì chưa kiểm được.',
  note: 'Báo cáo kiểm thử nên có số liệu: tổng số hạng mục, đã chạy, đạt (OK), không đạt (NG), chưa chạy. Nói rõ lý do của hạng mục chưa chạy và ảnh hưởng tới lịch.',
  keys: [['結合テスト', 'けつごうテスト', 'Kiểm thử kết hợp'], ['テスト項目', 'テストこうもく', 'Hạng mục kiểm thử'], ['消化', 'しょうか', 'Hoàn thành (chạy xong hạng mục)'], ['合格', 'ごうかく', 'Đạt'], ['不合格', 'ふごうかく', 'Không đạt'], ['重大度', 'じゅうだいど', 'Mức độ nghiêm trọng'], ['未実施', 'みじっし', 'Chưa thực hiện'], ['環境', 'かんきょう', 'Môi trường'], ['再テスト', 'さいテスト', 'Kiểm thử lại'], ['影響範囲', 'えいきょうはんい', 'Phạm vi ảnh hưởng']],
  pats: [['〜のうち〜', 'Trong số … thì …'], ['〜ため、〜できませんでした', 'Vì … nên đã không thể …'], ['〜次第', 'Ngay sau khi …'], ['〜に影響はありません', 'Không ảnh hưởng đến …']],
  vary: [['Phát hiện lỗi nghiêm trọng một ngày trước phát hành. Hãy báo cáo ảnh hưởng và đề xuất bước tiếp theo.', '重大な不具合が一件見つかりました。注文の金額が正しく計算されない場合があります。明日のリリースまでに修正と再テストが終わるか分からないため、リリースの延期も含めてご判断をお願いします。', 'Đã phát hiện một lỗi nghiêm trọng: có trường hợp số tiền đơn hàng tính sai. Chưa chắc kịp sửa và test lại trước phát hành ngày mai, nên xin anh quyết định, kể cả việc hoãn phát hành.']],
  check: [['テスト項目は全部で何件ですか。', '200 hạng mục: 二百件です。'], ['重大な不具合は何件ありましたか。', 'Một: 一件です。'], ['未実施の項目がある理由は？', 'Thiết bị máy in chưa được chuẩn bị: プリンターの環境がまだ準備できていないためです。']],
  lines: `
A|結合テストの状況を教えてください。|Cho tôi biết tình hình kiểm thử kết hợp.
B|はい。テスト項目は全部で二百件で、そのうち百八十件を消化しました。|Vâng. Tổng cộng có 200 hạng mục, trong đó đã chạy xong 180.
A|結果はどうでしたか。|Kết quả thế nào?
B|百七十件が合格、十件が不合格です。|170 hạng mục đạt, 10 hạng mục không đạt.
A|不合格の内容は。|Nội dung không đạt là gì?
B|十件のうち、重大度が高いものは一件です。注文データが二重に登録されることがあります。|Trong 10 hạng mục, có 1 lỗi mức độ nghiêm trọng cao. Có khi dữ liệu đơn hàng bị đăng ký hai lần.
A|それは困りますね。原因は分かっていますか。|Cái đó thì phiền đấy. Đã biết nguyên nhân chưa?
B|登録ボタンを二回押すと、二回送信されてしまうようです。開発チームに修正を依頼しました。|Có vẻ nếu bấm nút đăng ký hai lần thì sẽ bị gửi hai lần. Tôi đã nhờ nhóm phát triển sửa.
A|ほかの九件は。|Còn 9 lỗi kia?
B|表示の崩れや、メッセージの誤字などです。業務には影響ありません。|Là lỗi vỡ bố cục hiển thị, lỗi chính tả trong thông báo… Không ảnh hưởng đến nghiệp vụ.
A|わかりました。残りの二十件はなぜ未実施なんですか。|Tôi hiểu. Vì sao 20 hạng mục còn lại chưa thực hiện?
B|帳票印刷のテストなんですが、プリンターの環境がまだ準備できていないため、実施できませんでした。|Đó là phần kiểm thử in báo cáo, nhưng vì môi trường máy in chưa chuẩn bị xong nên chưa thực hiện được.
A|環境はいつ準備できる予定ですか。|Môi trường dự kiến khi nào chuẩn bị xong?
B|インフラチームによると、木曜日の予定です。準備でき次第、すぐに実施します。|Theo nhóm hạ tầng thì dự kiến thứ Năm. Ngay khi chuẩn bị xong, tôi sẽ thực hiện ngay.
A|二重登録の修正が終わったら、再テストもお願いします。|Khi sửa xong lỗi đăng ký hai lần, nhờ anh kiểm thử lại nhé.
B|はい。修正の影響範囲も確認して、関連する項目も合わせてテストします。|Vâng. Tôi sẽ kiểm tra cả phạm vi ảnh hưởng của bản sửa và kiểm thử luôn các hạng mục liên quan.
A|全体のスケジュールに影響はありそうですか。|Có vẻ ảnh hưởng đến lịch tổng thể không?
B|金曜日までに全項目を完了できれば、リリース日に影響はありません。|Nếu hoàn thành toàn bộ hạng mục trước thứ Sáu thì không ảnh hưởng đến ngày phát hành.
A|わかりました。結果は毎日夕方に共有してください。|Tôi hiểu. Hãy chia sẻ kết quả vào mỗi buổi chiều.
B|承知しました。テスト結果の一覧も一緒にお送りします。|Tôi hiểu. Tôi sẽ gửi kèm cả danh sách kết quả kiểm thử.
` },

{ id: 'k8-release', title: 'Họp quyết định phát hành', jp: 'リリース判定会議', cat: 'IT & tự động hóa', level: 'N2', roles: { A: 'Trưởng dự án (PM)', B: 'Kỹ sư phụ trách phát hành' },
  ctx: 'Một ngày trước khi phát hành phiên bản mới, nhóm họp để quyết định có phát hành hay không: kiểm tra kết quả test, lỗi còn tồn, quy trình triển khai và phương án quay lại (rollback).',
  note: 'Trong họp quyết định phát hành, người phụ trách cần nêu rõ điều kiện “đi / không đi” (判定基準), thời gian dừng dịch vụ và kế hoạch rollback. Dùng 〜と判断します để đưa ra kết luận.',
  keys: [['リリース', 'リリース', 'Phát hành'], ['判定', 'はんてい', 'Phán định, quyết định'], ['残課題', 'ざんかだい', 'Vấn đề còn tồn'], ['手順書', 'てじゅんしょ', 'Tài liệu quy trình'], ['停止時間', 'ていしじかん', 'Thời gian dừng'], ['切り戻し', 'きりもどし', 'Quay lại bản cũ (rollback)'], ['本番環境', 'ほんばんかんきょう', 'Môi trường thật (production)'], ['監視', 'かんし', 'Giám sát'], ['周知', 'しゅうち', 'Thông báo rộng rãi'], ['見送り', 'みおくり', 'Hoãn lại']],
  pats: [['〜と判断します', 'Tôi phán đoán/kết luận là …'], ['〜場合に備えて', 'Để phòng trường hợp …'], ['〜を条件に', 'Với điều kiện …'], ['〜ことになっています', 'Theo quy định/kế hoạch là …']],
  vary: [['Sau khi phát hành, hệ thống chạy chậm bất thường. Bạn là người phụ trách, hãy báo cáo và đề xuất quay lại bản cũ.', 'リリース後、画面の表示に通常の三倍ぐらい時間がかかっています。原因はまだ分かっていません。業務への影響が大きいため、手順どおり元のバージョンに切り戻すことを提案します。', 'Sau khi phát hành, màn hình hiển thị chậm gấp khoảng ba lần bình thường. Chưa rõ nguyên nhân. Vì ảnh hưởng lớn tới nghiệp vụ, tôi đề xuất quay lại phiên bản cũ theo đúng quy trình.']],
  check: [['サービスの停止時間はどのぐらいですか。', 'Khoảng 30 phút, từ 2 giờ sáng: 午前二時から約三十分です。'], ['問題が起きたらどうしますか。', 'Quay lại bản cũ trong 15 phút: 十五分で切り戻します。'], ['リリースの結論は？', 'Phát hành với điều kiện sửa xong lỗi hiển thị: 表示の不具合の修正を条件にリリースします。']],
  lines: `
A|それでは、明日のリリースについて判定会議を始めます。テストの結果はいかがですか。|Vậy chúng ta bắt đầu họp quyết định phát hành cho ngày mai. Kết quả kiểm thử thế nào?
B|全項目を実施し、重大な不具合はすべて修正済みです。|Đã thực hiện toàn bộ hạng mục, các lỗi nghiêm trọng đều đã được sửa.
A|残課題はありますか。|Có vấn đề còn tồn không?
B|二件あります。一件は画面の表示がずれる問題で、今日中に修正できる見込みです。|Có hai vấn đề. Một là lỗi lệch hiển thị màn hình, dự kiến sửa được trong hôm nay.
A|もう一件は。|Còn vấn đề kia?
B|検索が少し遅い件です。業務に支障はないため、次回のリリースで対応する予定です。|Là việc tìm kiếm hơi chậm. Vì không gây trở ngại cho nghiệp vụ nên dự định xử lý ở lần phát hành sau.
A|お客様にはその件を伝えてありますか。|Đã báo việc đó cho khách hàng chưa?
B|はい。先週の定例会で説明して、了承をいただいています。|Vâng. Đã giải thích ở buổi họp định kỳ tuần trước và được khách hàng đồng ý.
A|わかりました。作業の手順書は準備できていますか。|Tôi hiểu. Tài liệu quy trình triển khai đã chuẩn bị xong chưa?
B|はい。昨日、検証環境で手順書どおりにリハーサルを行いました。|Vâng. Hôm qua đã diễn tập trên môi trường kiểm chứng đúng theo tài liệu quy trình.
A|サービスの停止時間はどのぐらいですか。|Thời gian dừng dịch vụ khoảng bao lâu?
B|午前二時から約三十分です。利用者への周知は先週メールで済ませています。|Từ 2 giờ sáng, khoảng 30 phút. Đã thông báo cho người dùng qua email tuần trước.
A|問題が起きた場合に備えて、切り戻しの手順は。|Để phòng trường hợp có sự cố, quy trình quay lại bản cũ thế nào?
B|バックアップから十五分で元のバージョンに戻せます。こちらもリハーサルで確認済みです。|Có thể quay về phiên bản cũ từ bản sao lưu trong 15 phút. Việc này cũng đã kiểm tra trong buổi diễn tập.
A|切り戻すかどうかは、誰が判断しますか。|Ai sẽ quyết định có quay lại bản cũ hay không?
B|作業開始から一時間以内に正常に動かない場合は、私が判断して切り戻すことになっています。|Theo kế hoạch, nếu sau một giờ từ lúc bắt đầu mà hệ thống không chạy bình thường, tôi sẽ quyết định và quay lại.
A|リリース後の監視体制は。|Chế độ giám sát sau phát hành thế nào?
B|当日は朝九時まで二名で監視し、その後は通常の体制に戻します。|Hôm đó hai người giám sát đến 9 giờ sáng, sau đó trở lại chế độ bình thường.
A|わかりました。では、表示の不具合の修正を条件に、明日リリースすると判断します。|Tôi hiểu. Vậy tôi quyết định phát hành ngày mai, với điều kiện sửa xong lỗi hiển thị.
B|承知しました。修正が終わらなければ、すぐにご連絡して見送りも検討します。|Tôi hiểu. Nếu sửa không kịp, tôi sẽ báo ngay và cân nhắc cả việc hoãn lại.
` },

{ id: 'k8-redelivery', title: 'Nhận lại hàng giao vắng nhà', jp: '再配達の依頼', cat: 'Đời sống', level: 'N4', roles: { A: 'Nhân viên giao hàng', B: 'Người nhận' },
  ctx: 'Đi làm về thấy giấy báo vắng nhà (不在票) trong hộp thư. Người nhận gọi điện cho công ty giao hàng để hẹn giao lại.',
  note: 'Khi gọi hẹn giao lại, hãy chuẩn bị số theo dõi (お問い合わせ番号) trên giấy báo. Có thể nhờ để hàng trước cửa (置き配) hoặc nhận ở cửa hàng tiện lợi nếu công ty hỗ trợ.',
  keys: [['不在票', 'ふざいひょう', 'Giấy báo vắng nhà'], ['再配達', 'さいはいたつ', 'Giao lại'], ['お問い合わせ番号', 'おといあわせばんごう', 'Số tra cứu (mã vận đơn)'], ['荷物', 'にもつ', 'Hành lý, bưu kiện'], ['時間帯', 'じかんたい', 'Khung giờ'], ['届ける', 'とどける', 'Giao đến'], ['置き配', 'おきはい', 'Giao để trước cửa'], ['代引き', 'だいびき', 'Thanh toán khi nhận hàng'], ['印鑑', 'いんかん', 'Con dấu'], ['サイン', 'サイン', 'Chữ ký']],
  pats: [['〜てほしいんですが', 'Tôi muốn (anh/chị) … giúp'], ['〜でもいいですか', '… cũng được chứ ạ?'], ['〜の間に', 'Trong khoảng …'], ['〜ので、〜', 'Vì … nên …']],
  vary: [['Bạn không có nhà vào ngày đã hẹn. Hãy gọi điện đổi sang ngày khác.', 'すみません、明日の夜に再配達をお願いしていたんですが、急に用事ができてしまって。あさっての午前中に変更してもらえますか。', 'Xin lỗi, tôi đã hẹn giao lại tối mai nhưng đột nhiên có việc. Có thể đổi sang buổi sáng ngày kia được không ạ?']],
  check: [['いつ届けてもらいますか。', 'Ngày mai, từ 7 đến 9 giờ tối: 明日の夜七時から九時の間です。'], ['置き配はできますか。', 'Không, vì là hàng thanh toán khi nhận: 代引きなので、できません。']],
  lines: `
A|お電話ありがとうございます。さくら運輸です。|Cảm ơn quý khách đã gọi. Công ty vận chuyển Sakura xin nghe.
B|すみません、ポストに不在票が入っていたので、再配達をお願いしたいんですが。|Xin lỗi, có giấy báo vắng nhà trong hộp thư nên tôi muốn nhờ giao lại.
A|かしこまりました。不在票のお問い合わせ番号を教えていただけますか。|Vâng ạ. Quý khách cho tôi biết số tra cứu trên giấy báo được không?
B|はい。1234の5678の9012です。|Vâng. 1234-5678-9012.
A|ありがとうございます。グエン様宛てのお荷物ですね。|Cảm ơn quý khách. Là bưu kiện gửi anh Nguyễn phải không ạ?
B|はい、そうです。|Vâng, đúng rồi.
A|ご希望の日にちと時間帯はございますか。|Quý khách muốn giao vào ngày và khung giờ nào ạ?
B|明日の夜に届けてほしいんですが、何時まで大丈夫ですか。|Tôi muốn giao vào tối mai, được đến mấy giờ ạ?
A|夜は十九時から二十一時の間が最後になります。|Buổi tối thì khung cuối là từ 19 giờ đến 21 giờ.
B|じゃ、その時間でお願いします。仕事が終わるのが六時半なので。|Vậy nhờ khung giờ đó ạ. Vì tôi tan làm lúc 6 giờ rưỡi.
A|承知しました。明日の十九時から二十一時の間にお届けします。|Vâng. Chúng tôi sẽ giao trong khoảng 19 đến 21 giờ ngày mai.
B|あの、もし間に合わなかったら、ドアの前に置いてもらってもいいですか。|À, nếu tôi về không kịp thì để trước cửa có được không ạ?
A|申し訳ございません。こちらのお荷物は代引きなので、置き配はできないんです。|Rất xin lỗi. Bưu kiện này là hàng thanh toán khi nhận nên không thể để trước cửa ạ.
B|あ、そうですか。いくらですか。|À, vậy à. Bao nhiêu tiền ạ?
A|三千二百円です。現金かカードでお支払いいただけます。|3.200 yên. Quý khách có thể trả bằng tiền mặt hoặc thẻ.
B|わかりました。用意しておきます。印鑑は必要ですか。|Tôi hiểu. Tôi sẽ chuẩn bị. Có cần con dấu không ạ?
A|サインでも大丈夫です。|Ký tên cũng được ạ.
B|よかった。じゃ、明日よろしくお願いします。|May quá. Vậy mai nhờ anh nhé.
A|かしこまりました。お電話ありがとうございました。|Vâng ạ. Cảm ơn quý khách đã gọi điện.
` },

{ id: 'k8-hospital', title: 'Khám ở bệnh viện lớn với giấy giới thiệu', jp: '紹介状で大きい病院へ', cat: 'Đời sống', level: 'N3', roles: { A: 'Nhân viên tiếp nhận', B: 'Bệnh nhân' },
  ctx: 'Sau khi khám ở phòng khám gần nhà, bệnh nhân được viết giấy giới thiệu (紹介状) để đến bệnh viện lớn kiểm tra kỹ hơn. Hội thoại ở quầy tiếp nhận lần đầu.',
  note: 'Bệnh viện lớn ở Nhật thường thu thêm phí nếu không có giấy giới thiệu (選定療養費). Mang theo thẻ bảo hiểm, giấy giới thiệu và sổ thuốc (お薬手帳). Nội dung hội thoại chỉ để luyện tiếng, không phải lời khuyên y tế.',
  keys: [['紹介状', 'しょうかいじょう', 'Giấy giới thiệu (chuyển viện)'], ['初診', 'しょしん', 'Khám lần đầu'], ['受付', 'うけつけ', 'Quầy tiếp nhận'], ['保険証', 'ほけんしょう', 'Thẻ bảo hiểm'], ['問診票', 'もんしんひょう', 'Phiếu khai thông tin bệnh'], ['お薬手帳', 'おくすりてちょう', 'Sổ ghi thuốc'], ['診察券', 'しんさつけん', 'Thẻ khám bệnh'], ['内科', 'ないか', 'Khoa nội'], ['検査', 'けんさ', 'Xét nghiệm, kiểm tra'], ['会計', 'かいけい', 'Quầy thanh toán']],
  pats: [['〜ように言われました', 'Tôi được dặn là hãy …'], ['〜にご記入ください', 'Xin hãy điền vào …'], ['〜てもかまいませんか', '… có được không ạ?'], ['〜までお待ちください', 'Xin chờ đến khi …']],
  vary: [['Bạn chờ đã lâu mà chưa được gọi. Hãy hỏi nhân viên một cách lịch sự.', 'すみません、九時半に受付をしたんですが、まだ呼ばれていなくて……。あとどのぐらいかかりますか。', 'Xin lỗi, tôi đã đăng ký lúc 9 giờ rưỡi nhưng vẫn chưa được gọi… Còn khoảng bao lâu nữa ạ?']],
  check: [['受付で何を出しますか。', 'Giấy giới thiệu và thẻ bảo hiểm: 紹介状と保険証です。'], ['問診票を書いたあと、どこへ行きますか。', 'Khoa nội, tầng 2: 二階の内科です。'], ['次回から何を持って来ますか。', 'Thẻ khám bệnh: 診察券です。']],
  lines: `
A|おはようございます。本日はどうされましたか。|Chào buổi sáng. Hôm nay anh/chị đến vì việc gì ạ?
B|近くのクリニックで、こちらの病院で詳しく検査を受けるように言われました。紹介状を持ってきました。|Ở phòng khám gần nhà, tôi được dặn đến bệnh viện này để kiểm tra kỹ hơn. Tôi có mang giấy giới thiệu.
A|ありがとうございます。こちらの病院は初めてですか。|Cảm ơn ạ. Đây là lần đầu anh/chị đến bệnh viện này phải không?
B|はい、初めてです。|Vâng, lần đầu.
A|では、紹介状と保険証をお預かりします。|Vậy tôi xin nhận giấy giới thiệu và thẻ bảo hiểm.
B|はい、お願いします。|Vâng, đây ạ.
A|こちらの問診票にご記入ください。分からないところがあれば、聞いてくださいね。|Xin hãy điền vào phiếu khai này. Có chỗ nào không hiểu thì cứ hỏi nhé.
B|すみません、「既往歴」というのは何ですか。|Xin lỗi, "既往歴" là gì ạ?
A|今までにかかった大きな病気や、手術のことです。なければ「なし」で大丈夫です。|Là những bệnh lớn hoặc phẫu thuật từng có từ trước đến nay. Nếu không có thì ghi "không" là được.
B|わかりました。今飲んでいる薬も書きますか。|Tôi hiểu. Có ghi cả thuốc đang uống không ạ?
A|はい。お薬手帳をお持ちでしたら、一緒に出してください。|Vâng. Nếu có sổ ghi thuốc thì xin nộp kèm.
B|持ってきました。これです。|Tôi có mang. Đây ạ.
A|ありがとうございます。日本語の説明で分かりにくいことはありますか。|Cảm ơn ạ. Có điều gì khó hiểu khi giải thích bằng tiếng Nhật không?
B|少しゆっくり話してもらえると助かります。|Nếu nói chậm một chút thì tôi đỡ hơn.
A|かしこまりました。書き終わったら、二階の内科の受付に出してください。|Vâng ạ. Điền xong thì xin nộp ở quầy khoa nội tầng 2.
B|二階の内科ですね。どのぐらい待ちますか。|Khoa nội tầng 2 nhỉ. Phải chờ khoảng bao lâu ạ?
A|今日は混んでいるので、一時間ぐらいかかるかもしれません。番号が表示されるまでお待ちください。|Hôm nay đông nên có thể mất khoảng một tiếng. Xin chờ đến khi số của anh/chị hiện lên.
B|わかりました。検査の結果は今日分かりますか。|Tôi hiểu. Kết quả xét nghiệm hôm nay có biết không ạ?
A|検査によって違いますので、先生に聞いてください。こちらが診察券です。次回からお持ちください。|Tùy loại xét nghiệm, xin hỏi bác sĩ. Đây là thẻ khám bệnh. Từ lần sau xin mang theo.
B|ありがとうございます。会計はどこですか。|Cảm ơn ạ. Quầy thanh toán ở đâu ạ?
A|一階の正面玄関の横です。診察が終わったら、お寄りください。|Ở tầng 1, cạnh cửa chính. Khám xong xin ghé qua.
` }
);
