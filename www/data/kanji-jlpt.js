/* Kanji JLPT N5–N1 (2.211 chữ).
 * Danh sách & cấp độ: kanji-data (github.com/davidluzgouveia/kanji-data, MIT) dựa trên KANJIDIC2 (EDRDG, CC BY-SA) và danh sách JLPT của Jonathan Waller.
 * Âm Hán Việt: tham khảo KanjiDictVN (github.com/trungnt2910/KanjiDictVN, MIT). Nghĩa tiếng Việt: biên soạn cho AppNihongoPro.
 * Mỗi dòng: cấp|chữ|Hán Việt|nghĩa|âm on|âm kun|ví dụ (từ~cách đọc~nghĩa; ...)
 */
var V6_KANJI = `
N5|日|NHẬT|ngày, mặt trời, Nhật Bản|にち・じつ|ひ・び・か|一日~いちにち~Một ngày;五日~いつか~Năm ngày
N5|一|NHẤT|một|いち・いつ|ひと・ひとつ|一日~いちにち~Một ngày;一番~いちばん~Nhất, số một
N5|国|QUỐC|đất nước|こく|くに|外国~がいこく~Nước ngoài;外国人~がいこくじん~Người nước ngoài
N5|人|NHÂN|người|じん・にん|ひと・り・と|大人~おとな~Người lớn;～人~～じん~～ người
N5|年|NIÊN|năm|ねん|とし|～年~～ねん~～ năm;毎年~まいねん・まいとし~Mỗi năm
N5|大|ĐẠI|to, lớn|だい・たい|おお・おおきい・おおいに|大勢~おおぜい~Đông người;大人~おとな~Người lớn
N5|十|THẬP|mười|じゅう・じっ・じゅっ|とお・と|十日~とおか~Mười ngày;二十歳~はたち~20 tuổi
N5|二|NHỊ|hai|に・じ|ふた・ふたつ・ふたたび|二つ~ふたつ~Hai cái;二人~ふたり~Hai người
N5|本|BẢN|sách, gốc, chính|ほん|もと|～本~～ほん~～ cái (vật dài);本棚~ほんだな~Giá sách
N5|中|TRUNG|trong, giữa|ちゅう|なか・うち・あたる|～中~～じゅう~～ Trong lúc , đang;中々~なかなか~Khá
N5|長|TRƯỞNG|dài, trưởng|ちょう|ながい・おさ|校長~こうちょう~Hiệu trưởng;身長~しんちょう~Chiều cao
N5|出|XUẤT|ra, xuất|しゅつ・すい|でる・で・だす|出す~だす~Lấy ra;出口~でぐち~Lối ra
N5|三|TAM|ba|さん・ぞう|み・みつ・みっつ|三日~みっか~Ba ngày;三つ~みっつ~Ba cái
N5|時|THỜI|thời gian, giờ|じ|とき・どき|～時~～じ~～ giờ;時計~とけい~Đồng hồ
N5|行|HÀNH|đi, thực hiện|こう・ぎょう・あん|いく・ゆく・ゆき|旅行~りょこう~Du lịch;行う~おこなう~Tiến hành
N5|見|HIỆN|nhìn, xem|けん|みる・みえる・みせる|見せる~みせる~Cho xem;拝見~はいけんする~Xem (khiêm nhường)
N5|月|NGUYỆT|tháng, mặt trăng|げつ・がつ|つき|～月~～がつ~～ Tháng;今月~こんげつ~Tháng này
N5|後|HẬU|sau, phía sau|ご・こう|のち・うしろ|午後~ごご~Buổi chiều, PM;明後日~あさって~Ngày kia
N5|前|TIỀN|trước, phía trước|ぜん|まえ|午前~ごぜん~Buổi sáng, AM;～前~～まえ~～ Trước
N5|生|SINH|sống, sinh ra|せい・しょう|いきる・いかす・いける|学生~がくせい~Sinh viên, học sinh;生徒~せいと~Học sinh
N5|五|NGŨ|năm (số 5)|ご|いつ・いつつ|五日~いつか~Năm ngày;五つ~いつつ~Năm cái
N5|間|GIAN|khoảng, giữa|かん・けん|あいだ・ま・あい|～時間~～じかん~～ tiếng (giờ);～週間~～しゅうかん~～ tuần
N5|上|THƯỢNG|trên, lên|じょう・しょう・しゃん|うえ・うわ|上着~うわぎ~Áo khoác;上げる~あげる~Nâng lên
N5|東|ĐÔNG|phía đông|とう|ひがし|東洋~とうよう~Phương Đông;関東~かんとう~Vùng Kanto
N5|四|TỨ|bốn|し|よ・よつ・よっつ|四日~よっか~Bốn ngày;四つ~よっつ~Bốn cái
N5|今|KIM|bây giờ|こん・きん|いま|今朝~けさ~Sáng nay;今月~こんげつ~Tháng này
N5|金|KIM|vàng, tiền|きん・こん・ごん|かね・かな・がね|金曜日~きんようび~Thứ Sáu;お金持ち~かねもち・おかねもち~Người giàu
N5|九|CỬU|chín|きゅう・く|ここの・ここのつ|九日~ここのか~Chín ngày;九つ~ここのつ~Chín cái
N5|入|NHẬP|vào|にゅう・じゅ|いる・いり|入口~いりぐち~Lối vào;入れる~いれる~Cho vào, bỏ vào
N5|学|HỌC|học|がく|まなぶ|学生~がくせい~Sinh viên, học sinh;大学~だいがく~Đại học
N5|高|CAO|cao, đắt|こう|たかい・たか・だか|高校生~こうこうせい~Học sinh THPT;高校・高等学校~こうこう・こうとうがっこう~Trường THPT
N5|円|VIÊN|tròn, yên (tiền)|えん|まるい・まる・まど|～円~～えん~～ Yên;丸い・円い~まるい~Tròn
N5|子|TỬ|con, trẻ em|し・す・つ|こ・ね|椅子~いす~Ghế;子供~こども~Trẻ con
N5|外|NGOẠI|bên ngoài|がい・げ|そと・ほか・はずす|外国~がいこく~Nước ngoài;外国人~がいこくじん~Người nước ngoài
N5|八|BÁT|tám|はち|や・やつ・やっつ|八つ~やっつ~Tám cái;八日~ようか~Tám ngày
N5|六|LỤC|sáu|ろく・りく|む・むつ・むっつ|六日~むいか~Sáu ngày;六つ~むっつ~Sáu cái
N5|下|HẠ|dưới, xuống|か・げ|した・しも・もと|靴下~くつした~Tất;廊下~ろうか~Hành lang
N5|来|LAI|đến, tới|らい・たい|くる・きたる・きたす|来月~らいげつ~Tháng sau;来年~らいねん~Năm sau
N5|気|KHÍ|khí, tinh thần|き・け|いき|電気~でんき~Điện;病気~びょうき~Bệnh
N5|小|TIỂU|nhỏ|しょう|ちいさい・こ・お|小さな~ちいさな~Nhỏ;小説~しょうせつ~Tiểu thuyết
N5|七|THẤT|bảy|しち|なな・ななつ・なの|七つ~ななつ~Bảy cái;七日~なのか~Bảy ngày
N5|山|SAN|núi|さん・せん|やま|沢山~たくさん~Nhiều;登山~とざん~Leo núi
N5|話|THOẠI|nói chuyện, câu chuyện|わ|はなす・はなし|会話~かいわ~Hội thoại;世話~せわする~Chăm sóc
N5|女|NỮ|nữ, phụ nữ|じょ・にょ・にょう|おんな・め|女の子~おんなのこ~Bé gái;女性~じょせい~Nữ giới
N5|北|BẮC|phía bắc|ほく|きた|南北~なんぼく~Nam bắc;北極~ほっきょく~Bắc Cực
N5|午|NGỌ|trưa|ご|うま|午後~ごご~Buổi chiều, PM;午前~ごぜん~Buổi sáng, AM
N5|百|BÁCH|trăm|ひゃく・びゃく|もも|八百屋~やおや~Cửa hàng rau;百科事典~ひゃっかじてん~Bách khoa toàn thư
N5|書|THƯ|viết, sách|しょ|かく・がき|辞書~じしょ~Từ điển;葉書~はがき~Bưu thiếp
N5|先|TIÊN|trước, tiên|せん|さき・まず|先月~せんげつ~Tháng trước;先日~せんじつ~Hôm trước
N5|名|DANH|tên, nổi tiếng|めい・みょう|な|片仮名~かたかな~Katakana;平仮名~ひらがな~Hiragana
N5|川|XUYÊN|sông|せん|かわ|川・河~かわ~Sông
N5|千|THIÊN|nghìn|せん|ち|千~せん~Nghìn
N5|水|THUỶ|nước|すい|みず|水曜日~すいようび~Thứ Tư;水道~すいどう~Nước máy
N5|半|BÁN|một nửa|はん|なかば|半分~はんぶん~Một nửa;大半~たいはん~Phần lớn
N5|男|NAM|nam, đàn ông|だん・なん|おとこ・お|男の子~おとこのこ~Bé trai;男性~だんせい~Nam giới
N5|西|TÂY|phía tây|せい・さい・す|にし|西洋~せいよう~Phương Tây;関西~かんさい~Vùng Kansai
N5|電|ĐIỆN|điện|でん||電気~でんき~Điện;電灯~でんとう~Đèn điện
N5|校|HIỆU|trường học|こう・きょう||校長~こうちょう~Hiệu trưởng;中学校~ちゅうがっこう~Trường trung học cơ sở
N5|語|NGỮ|ngôn ngữ, từ|ご|かたる・かたらう|英語~えいご~Tiếng Anh;～語~～ご~～ Tiếng
N5|土|THỔ|đất|ど・と|つち|土曜日~どようび~Thứ Bảy;土産~みやげ~Quà
N5|木|MỘC|cây, gỗ|ぼく・もく|き・こ|木曜日~もくようび~Thứ Năm;木綿~もめん~Vải bông
N5|聞|VĂN|nghe, hỏi|ぶん・もん|きく・きこえる|新聞~しんぶん~Báo;新聞社~しんぶんしゃ~Tòa soạn báo
N5|食|THỰC|ăn, đồ ăn|しょく・じき|くう・くらう・たべる|食堂~しょくどう~Nhà ăn;食べ物~たべもの~Đồ ăn
N5|車|XA|xe|しゃ|くるま|自動車~じどうしゃ~Ô tô;汽車~きしゃ~Tàu hơi nước
N5|何|HÀ|cái gì|か|なに・なん|何～~なん～~～ gì, mấy;何か~なにか~Cái gì đó
N5|南|NAM|phía nam|なん・な|みなみ|南極~なんきょく~Nam Cực;南米~なんべい~Nam Mỹ
N5|万|VẠN|vạn (10.000)|まん・ばん|よろず|万年筆~まんねんひつ~Bút máy;万一~まんいち~Vạn nhất
N5|毎|MỖI|mỗi|まい|ごと・ごとに|毎朝~まいあさ~Mỗi sáng;毎月~まいげつ・まいつき~Mỗi tháng
N5|白|BẠCH|trắng|はく・びゃく|しろ・しら・しろい|白い~しろい~Trắng;面白い~おもしろい~Thú vị, hay
N5|天|THIÊN|trời|てん|あまつ・あめ・あま|天気予報~てんきよほう~Dự báo thời tiết;天候~てんこう~Thời tiết
N5|母|MẪU|mẹ|ぼ|はは・も|お母さん~おかあさん~Mẹ (người khác/gọi mẹ);伯母さん・叔母さん~おばさん~Cô, dì, bác gái
N5|火|HOẢ|lửa|か|ひ・び・ほ|火曜日~かようび~Thứ Ba;火事~かじ~Hỏa hoạn
N5|右|HỮU|bên phải|う・ゆう|みぎ|左右~さゆう~Trái phải
N5|読|ĐỘC|đọc|どく・とく・とう|よむ・よみ|読み~よみ~Cách đọc;読書~どくしょ~Đọc sách
N5|友|HỮU|bạn|ゆう|とも|親友~しんゆう~Bạn thân;友好~ゆうこう~Hữu nghị
N5|左|TẢ|bên trái|さ・しゃ|ひだり|左右~さゆう~Trái phải
N5|休|HƯU|nghỉ|きゅう|やすむ・やすまる・やすめる|休み~やすみ~Nghỉ;夏休み~なつやすみ~Nghỉ hè
N5|父|PHỤ|bố, cha|ふ|ちち|お父さん~おとうさん~Bố (người khác/gọi bố);伯父・叔父さん~おじさん~Chú, bác, cậu
N5|雨|VŨ|mưa|う|あめ・あま・さめ|梅雨~つゆ~Mùa mưa;雨戸~あまど~Cửa chớp chắn mưa
N4|会|HỘI|gặp, hội họp|かい・え|あう・あわせる・あつまる|～会~～かい~～ Hội , buổi;機会~きかい~Cơ hội
N4|同|ĐỒNG|giống, cùng|どう|おなじ|同じ~おなじ~Giống nhau;共同~きょうどう~Cộng đồng, chung
N4|事|SỰ|việc, sự việc|じ・ず|こと・つかう・つかえる|火事~かじ~Hỏa hoạn;食事~しょくじする~Bữa ăn
N4|自|TỰ|tự mình|じ・し|みずから・おのずから・おのずと|自分~じぶん~Bản thân;自動車~じどうしゃ~Ô tô
N4|社|XÃ|công ty, xã hội|しゃ|やしろ|神社~じんじゃ~Đền thần đạo;社会~しゃかい~Xã hội
N4|発|PHÁT|phát, xuất phát|はつ・ほつ|たつ・あばく・おこる|発音~はつおん~Phát âm;出発~しゅっぱつする~Xuất phát
N4|者|GIẢ|người (làm gì đó)|しゃ|もの|医者~いしゃ~Bác sĩ;学者~がくしゃ~Học giả
N4|地|ĐỊA|đất, địa|ち・じ||地図~ちず~Bản đồ;地下鉄~ちかてつ~Tàu điện ngầm
N4|業|NGHIỆP|nghề, nghiệp|ぎょう・ごう|わざ|授業~じゅぎょう~Giờ học;産業~さんぎょう~Công nghiệp
N4|方|PHƯƠNG|phương hướng, cách, vị|ほう|かた・がた|夕方~ゆうがた~Chiều tối;仕方~しかた~Cách làm
N4|新|TÂN|mới|しん|あたらしい・あらた・あら|新聞~しんぶん~Báo;新聞社~しんぶんしゃ~Tòa soạn báo
N4|場|TRƯỜNG|nơi, chỗ|じょう・ちょう|ば|場合~ばあい~Trường hợp;場所~ばしょ~Địa điểm
N4|員|VIÊN|nhân viên, thành viên|いん||～員~～いん~～ Nhân viên , thành viên;店員~てんいん~Nhân viên cửa hàng
N4|立|LẬP|đứng, lập|りつ・りゅう・りっとる|たつ・たち|立てる~たてる~Dựng lên;役に立つ~やくにたつ~Có ích
N4|開|KHAI|mở|かい|ひらく・ひらき・びらき|開く~あく~Mở;開始~かいし~Bắt đầu
N4|手|THỦ|tay|しゅ・ず|て|切手~きって~Tem thư;手紙~てがみ~Lá thư
N4|力|LỰC|sức lực|りょく・りき・りい|ちから|実力~じつりょく~Thực lực;強力~きょうりょく~Mạnh mẽ
N4|問|VẤN|hỏi, vấn đề|もん|とう・とい・とん|学問~がくもん~Học vấn;疑問~ぎもん~Nghi vấn
N4|代|ĐẠI|thay thế, thời đại, phí|だい・たい|かわる・かわり|時代~じだい~Thời đại;～代~～だい~～ Thế hệ
N4|明|MINH|sáng|めい・みょう・みん|あかり・あかるい・あかるむ|明るい~あかるい~Sáng sủa;明後日~あさって~Ngày kia
N4|動|ĐỘNG|chuyển động|どう|うごく・うごかす|動物~どうぶつ~Động vật;自動車~じどうしゃ~Ô tô
N4|京|KINH|kinh đô|きょう・けい・きん|みやこ|上京~じょうきょう~Lên Tokyo
N4|目|MỤC|mắt|もく・ぼく|め・ま|～目~～め~～ Thứ;真面目~まじめ~Nghiêm túc
N4|通|THÔNG|đi qua, thông|つう・つ|とおる・とおり|通る~とおる~Đi qua;通う~かよう~Đi lại (đi học, đi làm)
N4|言|NGÔN|nói, lời|げん・ごん|いう・こと|言葉~ことば~Từ ngữ;言語~げんご~Ngôn ngữ
N4|理|LÝ|lý lẽ, lý do|り|ことわり|料理~りょうり~Món ăn;地理~ちり~Địa lý
N4|体|THỂ|cơ thể|たい・てい|からだ・かたち|大体~だいたい~Đại khái;重体~じゅうたい~Tình trạng nguy kịch
N4|田|ĐIỀN|ruộng lúa|でん|た|田舎~いなか~Nông thôn, quê;田ぼ~たんぼ~Ruộng lúa
N4|主|CHỦ|chủ, chính|しゅ・す・しゅう|ぬし・おも・あるじ|ご主人~ごしゅじん~Chồng (người khác);主義~しゅぎ~Chủ nghĩa
N4|題|ĐỀ|đề tài, chủ đề|だい||宿題~しゅくだい~Bài tập về nhà;話題~わだい~Chủ đề câu chuyện
N4|意|Ý|ý, ý nghĩa|い||意味~いみ~Ý nghĩa;用意~ようい~Chuẩn bị
N4|不|BẤT|không, bất|ふ・ぶ||不便~ふべん~Bất tiện;不可~ふか~Không được
N4|作|TÁC|làm, chế tác|さく・さ|つくる・つくり・づくり|作文~さくぶん~Bài văn;作法~さほう~Phép tắc, lễ nghi
N4|用|DỤNG|dùng, việc|よう|もちいる|用意~ようい~Chuẩn bị;使用~しよう~Sử dụng
N4|度|ĐỘ|độ, lần|ど・と・たく|たび・たい|丁度~ちょうど~Vừa đúng;～度~～ど~～ lần
N4|強|CƯỜNG|mạnh|きょう・ごう|つよい・つよまる・つよめる|強い~つよい~Mạnh;勉強~べんきょう (する)~Học
N4|公|CÔNG|công cộng|こう・く|おおやけ|公園~こうえん~Công viên;公務員~こうむいん~Công chức
N4|持|TRÌ|cầm, có|じ|もつ・もち・もてる|気持ち~きもち~Cảm xúc;お金持ち~かねもち・おかねもち~Người giàu
N4|野|DÃ|cánh đồng, hoang dã|や・しょ|の|分野~ぶんや~Lĩnh vực;野党~やとう~Đảng đối lập
N4|以|DĨ|lấy, dĩ|い|もって|以下~いか~～ Dưới , sau đây;以内~いない~Trong vòng
N4|思|TƯ|nghĩ|し|おもう・おもえらく・おぼす|思う~おもう~Nghĩ;思い出す~おもいだす~Nhớ ra
N4|家|GIA|nhà, gia đình|か・け|いえ・や・うち|家庭~かてい~Gia đình;～家~～か~～ Nhà (chuyên gia)
N4|世|THẾ|đời, thế giới|せい・せ・そう|よ|世界~せかい~Thế giới;世話~せわする~Chăm sóc
N4|多|ĐA|nhiều|た|おおい・まさに・まさる|多分~たぶん~Có lẽ;多少~たしょう~Ít nhiều
N4|正|CHÍNH|đúng, chính|せい・しょう|ただしい・ただす・まさ|正月~しょうがつ~Tết, năm mới;正午~しょうご~Giữa trưa
N4|安|AN|yên, rẻ|あん|やすい・やすまる・やす|安定~あんてい~Ổn định;安易~あんい~Dễ dãi, dễ dàng
N4|院|VIỆN|viện|いん||退院~たいいんする~Ra viện;入院~にゅういんする~Nhập viện
N4|心|TÂM|tim, tâm|しん|こころ・ごころ|熱心~ねっしん~Nhiệt tình;心臓~しんぞう~Tim
N4|界|GIỚI|giới, thế giới|かい||世界~せかい~Thế giới;限界~げんかい~Giới hạn
N4|教|GIÁO|dạy|きょう|おしえる・おそわる|教室~きょうしつ~Phòng học;教会~きょうかい~Nhà thờ
N4|文|VĂN|văn, câu|ぶん・もん|ふみ・あや|作文~さくぶん~Bài văn;文章~ぶんしょう~Câu văn, bài văn
N4|元|NGUYÊN|gốc, nguyên|げん・がん|もと|足元~あしもと~Dưới chân;元日~がんじつ~Ngày mùng 1 Tết
N4|重|TRỌNG|nặng, quan trọng|じゅう・ちょう|え・おもい・おもり|重い~おもい~Nặng;重視~じゅうし~Coi trọng
N4|近|CẬN|gần|きん・こん|ちかい|近く~ちかく~Gần, chỗ gần;近代~きんだい~Cận đại
N4|考|KHẢO|suy nghĩ|こう|かんがえる・かんがえ|考える~かんがえる~Suy nghĩ;参考~さんこう~Tham khảo
N4|画|HOẠ|tranh, nét|が・かく・え|えがく・かくする・かぎる|映画~えいが~Phim;映画館~えいがかん~Rạp chiếu phim
N4|海|HẢI|biển|かい|うみ|海岸~かいがん~Bờ biển;海外~かいがい~Nước ngoài
N4|売|MẠI|bán|ばい|うる・うれる|売る~うる~Bán;売り場~うりば~Quầy bán
N4|知|TRÍ|biết|ち|しる・しらせる|知らせる~しらせる~Thông báo;知恵~ちえ~Trí tuệ
N4|道|ĐẠO|đường, đạo|どう・とう|みち・いう|柔道~じゅうどう~Nhu đạo;水道~すいどう~Nước máy
N4|集|TẬP|tập hợp|しゅう|あつまる・あつめる・つどう|集まる~あつまる~Tập trung;集団~しゅうだん~Tập thể
N4|別|BIỆT|khác, riêng|べつ|わかれる・わける|特別~とくべつ~Đặc biệt;別れる~わかれる~Chia tay
N4|物|VẬT|vật, đồ|ぶつ・もつ|もの|果物~くだもの~Hoa quả;建物~たてもの~Tòa nhà
N4|使|SỬ|sử dụng|し|つかう・つかい|大使館~たいしかん~Đại sứ quán;使用~しよう~Sử dụng
N4|品|PHẨM|hàng hóa, phẩm|ひん・ほん|しな|品物~しなもの~Hàng hóa;食料品~しょくりょうひん~Thực phẩm
N4|計|KẾ|kế, đo|けい|はかる・はからう|時計~とけい~Đồng hồ;設計~せっけい~Thiết kế
N4|死|TỬ|chết|し|しぬ・しに|死ぬ~しぬ~Chết;死亡~しぼう~Tử vong
N4|特|ĐẶC|đặc biệt|とく||特急~とっきゅう~Tàu tốc hành đặc biệt;特別~とくべつ~Đặc biệt
N4|私|TƯ|tôi, riêng tư|し|わたくし・わたし|私用~しよう~Việc riêng;私鉄~してつ~Đường sắt tư nhân
N4|始|THUỶ|bắt đầu|し|はじめる・はじまる|初め・始め~はじめ~Ban đầu;始める~はじめる~Bắt đầu
N4|朝|TRIỀU|buổi sáng|ちょう|あさ|今朝~けさ~Sáng nay;毎朝~まいあさ~Mỗi sáng
N4|運|VẬN|vận chuyển, vận may|うん|はこぶ|運動~うんどうする~Vận động, thể dục;運転手~うんてんしゅ~Tài xế
N4|終|CHUNG|kết thúc|しゅう|おわる|終る~おわる~Kết thúc;終わり~おわり~Kết thúc
N4|台|ĐÀI|cái bệ, đài|だい・たい|うてな・われ・つかさ|～台~～だい~～ chiếc (xe, máy);台所~だいどころ~Nhà bếp
N4|広|QUẢNG|rộng|こう|ひろい・ひろまる・ひろめる|背広~せびろ~Bộ com-lê;広い~ひろい~Rộng
N4|住|TRÚ|sống, cư trú|じゅう・ぢゅう・ちゅう|すむ・すまう・ずまい|住宅~じゅうたく~Nhà ở;住民~じゅうみん~Cư dân
N4|真|CHÂN|thật, chân|しん|ま・まこと|写真~しゃしん~Ảnh;真中~まんなか~Chính giữa
N4|有|HỮU|có, hữu|ゆう・う|ある|有る~ある~Có (sở hữu);有無~うむ~Có hay không
N4|口|KHẨU|miệng|こう・く|くち|入口~いりぐち~Lối vào;出口~でぐち~Lối ra
N4|少|THIẾU|ít|しょう|すくない・すこし|少し~すこし~Một chút;少女~しょうじょ~Thiếu nữ
N4|町|ĐINH|thị trấn, phố|ちょう|まち|～町~～ちょう~～ Thị trấn;下町~したまち~Phố cổ, khu bình dân
N4|料|LIỆU|phí, nguyên liệu|りょう||料理~りょうり~Món ăn;食料品~しょくりょうひん~Thực phẩm
N4|工|CÔNG|công, thợ|こう・く・ぐ||工業~こうぎょう~Công nghiệp;人工~じんこう~Nhân tạo
N4|建|KIẾN|xây dựng|けん・こん|たてる・たて・だて|建物~たてもの~Tòa nhà;建て~～だて~～ Nhà tầng
N4|空|KHÔNG|bầu trời, trống|くう|そら・あく・あき|空気~くうき~Không khí;空港~くうこう~Sân bay
N4|急|CẤP|gấp, khẩn|きゅう|いそぐ・いそぎ・せく|急行~きゅうこう~Tàu tốc hành;特急~とっきゅう~Tàu tốc hành đặc biệt
N4|止|CHI|dừng|し|とまる・どまり・とめる|止む~やむ~Tạnh, ngừng;止す~よす~Thôi, dừng
N4|送|TỐNG|gửi, tiễn|そう|おくる|放送~ほうそうする~Phát sóng;見送り~みおくり~Tiễn
N4|切|THIẾT|cắt|せつ・さい|きる・きり|切手~きって~Tem thư;切る~きる~Cắt
N4|転|CHUYỂN|quay, chuyển|てん|ころがる・ころげる・ころがす|運転手~うんてんしゅ~Tài xế;転ぶ~ころぶ~Ngã
N4|研|NGHIÊN|mài, nghiên cứu|けん|とぐ|研究~けんきゅう~Nghiên cứu;研究室~けんきゅうしつ~Phòng nghiên cứu
N4|足|TÚC|chân, đủ|そく|あし・たりる・たる|足・脚~あし~Chân;足す~たす~Cộng thêm
N4|究|CỨU|nghiên cứu|きゅう・く|きわめる|研究~けんきゅう~Nghiên cứu;研究室~けんきゅうしつ~Phòng nghiên cứu
N4|楽|LẠC|vui, nhạc, dễ|がく・らく・ごう|たのしい・たのしむ・このむ|音楽~おんがく~Âm nhạc;楽む~たのしむ~Tận hưởng
N4|起|KHỞI|dậy, xảy ra|き|おきる・おこる・おこす|起こす~おこす~Đánh thức;起源~きげん~Nguồn gốc
N4|着|TRƯỚC|mặc, đến nơi|ちゃく・じゃく|きる・ぎ・きせる|上着~うわぎ~Áo khoác;着る~きる~Mặc (áo)
N4|店|ĐIẾM|cửa hàng|てん|みせ・たな|喫茶店~きっさてん~Quán cà phê;店員~てんいん~Nhân viên cửa hàng
N4|病|BỆNH|bệnh|びょう・へい|やむ・やみ・やまい|病気~びょうき~Bệnh;～病~～びょう~～ Bệnh
N4|質|CHẤT|chất lượng, chất|しつ・しち・ち|たち・ただす・もと|性質~せいしつ~Tính chất;物質~ぶっしつ~Vật chất
N4|待|ĐÃI|chờ đợi|たい|まつ・まち|招待~しょうたいする~Mời;待合室~まちあいしつ~Phòng chờ
N4|試|THÍ|thử|し|こころみる・ためす|試合~しあい~Trận đấu;試し~ためし~Thử
N4|族|TỘC|tộc, gia đình|ぞく||家族~かぞく~Gia đình;貴族~きぞく~Quý tộc
N4|銀|NGÂN|bạc|ぎん|しろがね|銀行~ぎんこう~Ngân hàng;銀~ぎん~Bạc
N4|早|TẢO|sớm, nhanh|そう・さっ|はやい・はや|早速~さっそく~Ngay lập tức;早口~はやくち~Nói nhanh
N4|映|ÁNH|chiếu, phản chiếu|えい|うつる・うつす・はえる|映画~えいが~Phim;映画館~えいがかん~Rạp chiếu phim
N4|親|THÂN|bố mẹ, thân|しん|おや・したしい|両親~りょうしん~Bố mẹ;親切~しんせつ~Tử tế
N4|験|NGHIỆM|thí nghiệm, kiểm tra|けん・げん|あかし・しるし・ためす|実験~じっけん~Thí nghiệm;受験~じゅけん~Dự thi
N4|英|ANH|nước Anh, anh hùng|えい|はなぶさ|英語~えいご~Tiếng Anh;英文~えいぶん~Câu tiếng Anh, văn tiếng Anh
N4|医|Y|y, bác sĩ|い|いやす・いする・くすし|医者~いしゃ~Bác sĩ;医学~いがく~Y học
N4|仕|SĨ|phục vụ, làm việc|し・じ|つかえる|仕方~しかた~Cách làm;仕様~しよう~Đặc tả, quy cách
N4|去|KHỨ|đi qua, quá khứ|きょ・こ|さる|去る~さる~Rời đi;過去~かこ~Quá khứ
N4|味|VỊ|vị|み|あじ・あじわう|意味~いみ~Ý nghĩa;美味しい~おいしい~Ngon
N4|写|TẢ|chép, chụp|しゃ・じゃ|うつす・うつる・うつ|写真~しゃしん~Ảnh;写す~うつす~Chép
N4|字|TỰ|chữ|じ|あざ・あざな・な|漢字~かんじ~Chữ Hán;字引~じびき~Từ điển (cách nói cũ)
N4|答|ĐÁP|trả lời|とう|こたえる・こたえ|答案~とうあん~Bài thi;解答~かいとう~Lời giải, đáp án
N4|夜|DẠ|đêm|や|よ・よる|昨夜~ゆうべ~Tối qua;今夜~こんや~Tối nay
N4|音|ÂM|âm thanh|おん・いん・-のん|おと・ね|音楽~おんがく~Âm nhạc;発音~はつおん~Phát âm
N4|注|CHÚ|rót, chú ý|ちゅう|そそぐ・さす・つぐ|注射~ちゅうしゃ~Tiêm;注す~さす~Rót
N4|帰|QUY|về|き|かえる・かえす・おくる|帰り~かえり~Lúc về;帰す~かえす~Cho về
N4|古|CỔ|cũ|こ|ふるい・ふる・ふるす|中古~ちゅうこ~Đồ cũ;稽古~けいこ~Luyện tập
N4|歌|CA|bài hát, hát|か|うた・うたう|歌う~うたう~Hát;歌手~かしゅ~Ca sĩ
N4|買|MÃI|mua|ばい|かう|買い物~かいもの~Mua sắm;売買~ばいばい~Mua bán
N4|悪|ÁC|xấu, ác|あく・お|わるい・わる・あし|悪魔~あくま~Ác quỷ;悪口~わるくち~Nói xấu
N4|図|ĐỒ|bản đồ, sơ đồ|ず・と|え・はかる|地図~ちず~Bản đồ;図書館~としょかん~Thư viện
N4|週|CHU|tuần|しゅう||今週~こんしゅう~Tuần này;毎週~まいしゅう~Mỗi tuần
N4|室|THẤT|phòng|しつ|むろ|教室~きょうしつ~Phòng học;研究室~けんきゅうしつ~Phòng nghiên cứu
N4|歩|BỘ|đi bộ|ほ・ぶ・ふ|あるく・あゆむ|散歩~さんぽ (する)~Đi dạo;進歩~しんぽ~Tiến bộ
N4|風|PHONG|gió, phong cách|ふう・ふ|かぜ・かざ|お風呂~おふろ~Bồn tắm;風景~ふうけい~Phong cảnh
N4|紙|CHỈ|giấy|し|かみ|手紙~てがみ~Lá thư;～紙~～し~～ Báo , loại giấy
N4|黒|HẮC|đen|こく|くろ・くろずむ・くろい|黒い~くろい~Đen;黒板~こくばん~Bảng đen
N4|花|HOA|hoa|か・け|はな|花瓶~かびん~Bình hoa;花火~はなび~Pháo hoa
N4|春|XUÂN|mùa xuân|しゅん|はる|青春~せいしゅん~Tuổi thanh xuân;春~はる~Mùa xuân
N4|赤|XÍCH|đỏ|せき・しゃく|あか・あかい|赤い~あかい~Đỏ;赤ん坊~あかんぼう~Em bé
N4|青|THANH|xanh|せい・しょう|あお・あおい|青い~あおい~Xanh (dương);青年~せいねん~Thanh niên
N4|館|QUÁN|tòa nhà, quán|かん|やかた・たて|映画館~えいがかん~Rạp chiếu phim;大使館~たいしかん~Đại sứ quán
N4|屋|ỐC|nhà, cửa hàng|おく|や|～屋~～や~～ Cửa hàng;八百屋~やおや~Cửa hàng rau
N4|色|SẮC|màu sắc|しょく・しき|いろ|色々~いろいろ~Nhiều loại, đa dạng;黄色~きいろ~Màu vàng
N4|走|TẨU|chạy|そう|はしる|走る~はしる~Chạy;逃走~とうそう~Đào tẩu
N4|秋|THU|mùa thu|しゅう|あき・とき|秋~あき~Mùa thu
N4|夏|HẠ|mùa hè|か・が・げ|なつ|夏休み~なつやすみ~Nghỉ hè
N4|習|TẬP|học, tập|しゅう・じゅ|ならう・ならい|習慣~しゅうかん~Tập quán;学習~がくしゅう~Học tập
N4|駅|DỊCH|nhà ga|えき||駅~えき~Nhà ga
N4|洋|DƯƠNG|đại dương, phương Tây|よう||洋服~ようふく~Quần áo kiểu Âu;西洋~せいよう~Phương Tây
N4|旅|LỮ|du lịch|りょ|たび|旅行~りょこう~Du lịch;旅館~りょかん~Lữ quán kiểu Nhật
N4|服|PHỤC|quần áo|ふく||洋服~ようふく~Quần áo kiểu Âu;衣服~いふく~Quần áo
N4|夕|TỊCH|buổi chiều tối|せき|ゆう|夕方~ゆうがた~Chiều tối;夕飯~ゆうはん~Bữa tối
N4|借|TÁ|mượn|しゃく|かりる|借金~しゃっきん~Nợ;借り~かり~Món nợ
N4|曜|DIỆU|ngày trong tuần|よう||火曜日~かようび~Thứ Ba;金曜日~きんようび~Thứ Sáu
N4|飲|ẨM|uống|いん・おん|のむ・のみ|飲み物~のみもの~Đồ uống;湯飲~ゆのみ~Chén trà
N4|肉|NHỤC|thịt|にく|しし|牛肉~ぎゅうにく~Thịt bò;鶏肉~とりにく~Thịt gà
N4|貸|THẢI|cho mượn|たい|かす・かし|貸し~かし~Cho vay;貸間~かしま~Phòng cho thuê
N4|堂|ĐƯỜNG|hội trường|どう||食堂~しょくどう~Nhà ăn;講堂~こうどう~Giảng đường
N4|鳥|ĐIỂU|chim|ちょう|とり|小鳥~ことり~Chim nhỏ
N4|飯|PHÃN|cơm, bữa ăn|はん|めし|御飯~ごはん~Cơm;夕飯~ゆうはん~Bữa tối
N4|勉|MIỄN|cố gắng|べん|つとめる|勉強~べんきょう (する)~Học
N4|冬|ĐÔNG|mùa đông|とう|ふゆ|冬眠~とうみん~Ngủ đông;冬~ふゆ~Mùa đông
N4|昼|TRÚ|buổi trưa, ban ngày|ちゅう|ひる|昼御飯~ひるごはん~Bữa trưa;昼間~ひるま~Ban ngày
N4|茶|TRÀ|trà|ちゃ・さ||紅茶~こうちゃ~Trà đen;茶色~ちゃいろ~Màu nâu
N4|弟|ĐỆ|em trai|てい・だい・で|おとうと|兄弟~きょうだい~Anh chị em;従兄弟~いとこ~Anh em họ
N4|牛|NGƯU|bò|ぎゅう|うし|牛肉~ぎゅうにく~Thịt bò;牛乳~ぎゅうにゅう~Sữa bò
N4|魚|NGƯ|cá|ぎょ|うお・さかな・ざかな|金魚~きんぎょ~Cá vàng
N4|兄|HUYNH|anh trai|けい・きょう|あに|兄弟~きょうだい~Anh chị em;お兄さん~おにいさん~Anh trai (người khác/gọi anh)
N4|犬|KHUYỂN|chó|けん|いぬ|犬~いぬ~Con chó
N4|妹|MUỘI|em gái|まい|いもうと|姉妹~しまい~Chị em gái;従姉妹~いとこ~Chị em họ
N4|姉|TỶ|chị gái|し|あね・はは|お姉さん~おねえさん~Chị gái (người khác/gọi chị);姉妹~しまい~Chị em gái
N4|漢|HÁN|Hán, Trung Quốc|かん||漢字~かんじ~Chữ Hán;漢和~かんわ~Hán - Nhật (từ điển)
N3|政|CHÍNH|chính trị|せい・しょう|まつりごと・まん|政治~せいじ~Chính trị;政府~せいふ~Chính phủ
N3|議|NGHỊ|bàn bạc, nghị|ぎ||議員~ぎいん~Nghị sĩ;議会~ぎかい~Nghị viện
N3|民|DÂN|dân|みん|たみ|市民~しみん~Thị dân;住民~じゅうみん~Cư dân
N3|連|LIÊN|liên kết, dẫn theo|れん|つらなる・つらねる・つれる|連れる~つれる~Dẫn theo;関連~かんれん~Liên quan
N3|対|ĐỐI|đối, đối với|たい・つい|あいて・こたえる・そろい|反対~はんたい~Phản đối;絶対~ぜったい~Tuyệt đối
N3|部|BỘ|bộ phận|ぶ|べ|～学部~～がくぶ~～ Khoa;大部分~だいぶぶん~Phần lớn
N3|合|HỢP|hợp|ごう・がっ・かっ|あう・あい|場合~ばあい~Trường hợp;試合~しあい~Trận đấu
N3|市|THỊ|thành phố, chợ|し|いち|市民~しみん~Thị dân;市場~いちば~Chợ
N3|内|NỘI|bên trong|ない・だい|うち|以内~いない~Trong vòng;家内~かない~Vợ (của mình)
N3|相|TƯƠNG|tương, lẫn nhau|そう・しょう|あい|首相~しゅしょう~Thủ tướng;相続~そうぞく~Thừa kế
N3|定|ĐỊNH|định, quyết định|てい・じょう|さだめる・さだまる・さだか|安定~あんてい~Ổn định;仮定~かてい~Giả định
N3|回|HỒI|lần, vòng|かい・え|まわる・まわり|～回~～かい~～ lần;回る、回す~まわる、まわす~Quay, xoay
N3|選|TUYỂN|chọn|せん|えらぶ|選手~せんしゅ~Tuyển thủ;選択~せんたく~Lựa chọn
N3|米|MỄ|gạo, nước Mỹ|べい・まい・めえとる|こめ・よね|欧米~おうべい~Âu Mỹ;南米~なんべい~Nam Mỹ
N3|実|THỰC|thực, quả|じつ・しつ|み・みのる・まこと|事実~じじつ~Sự thật;実験~じっけん~Thí nghiệm
N3|関|QUAN|liên quan, cửa ải|かん|せき・ぜき・かかわる|玄関~げんかん~Lối vào nhà, sảnh;関心~かんしん~Quan tâm
N3|決|QUYẾT|quyết định|けつ|きめる・ぎめ・きまる|決して~けっして~Tuyệt đối không;決心~けっしん~Quyết tâm
N3|全|TOÀN|toàn bộ|ぜん|まったく・すべて|全然~ぜんぜん~Hoàn toàn (không);全て~すべて~Tất cả
N3|表|BIỂU|bề mặt, bảng, biểu|ひょう|おもて・あらわす|表す~あらわす~Biểu thị;代表~だいひょう~Đại diện
N3|戦|CHIẾN|chiến tranh|せん|いくさ・たたかう・おののく|戦争~せんそう~Chiến tranh;大戦~たいせん~Đại chiến
N3|経|KINH|kinh, trải qua|けい・きょう・きん|へる・たつ・たていと|経済~けいざい~Kinh tế;神経~しんけい~Thần kinh
N3|最|TỐI|nhất|さい・しゅ|もっとも・つま|最も~もっとも~Nhất;最後~さいご~Cuối cùng
N3|現|HIỆN|hiện tại, hiện|げん|あらわれる・あらわす・うつつ|実現~じつげん~Thực hiện được;現す~あらわす~Xuất hiện, hiện ra
N3|調|ĐIỀU|điều tra, điều chỉnh|ちょう|しらべる・しらべ・ととのう|順調~じゅんちょう~Thuận lợi;強調~きょうちょう~Nhấn mạnh
N3|化|HOÁ|hóa, biến đổi|か・け|ばける・ばかす・ふける|文化~ぶんか~Văn hóa;化学~かがく~Hóa học
N3|当|ĐƯƠNG|đúng, trúng, này|とう|あたる・あたり・あてる|本当~ほんとう~Thật;お弁当~おべんとう~Cơm hộp
N3|約|ƯỚC|hứa, khoảng|やく|つづまる・つづめる・つづまやか|婚約~こんやく~Đính hôn;節約~せつやく~Tiết kiệm
N3|首|THỦ|cổ, đầu|しゅ|くび|首相~しゅしょう~Thủ tướng;首都~しゅと~Thủ đô
N3|法|PHÁP|pháp luật, phương pháp|ほう・はっ・ほっ|のり|文法~ぶんぽう~Ngữ pháp;法律~ほうりつ~Pháp luật
N3|性|TÍNH|tính, giới tính|せい・しょう|さが|男性~だんせい~Nam giới;女性~じょせい~Nữ giới
N3|要|YẾU|cần, yếu điểm|よう|いる・かなめ|要る~いる~Cần;重要~じゅうよう~Quan trọng
N3|制|CHẾ|chế độ|せい||制限~せいげん~Hạn chế;制度~せいど~Chế độ
N3|治|TRỊ|trị, chữa|じ・ち|おさめる・おさまる・なおる|治る~なおる~Khỏi bệnh;政治~せいじ~Chính trị
N3|務|VỤ|nhiệm vụ|む|つとめる|事務所~じむしょ~Văn phòng;公務員~こうむいん~Công chức
N3|成|THÀNH|thành, trở thành|せい・じょう|なる・なす|賛成~さんせい~Tán thành;成人~せいじん~Người trưởng thành
N3|期|KỲ|kỳ, thời kỳ|き・ご||時期~じき~Thời kỳ;学期~がっき~Học kỳ
N3|取|THỦ|lấy|しゅ|とる・とり|取る~とる~Lấy;取り替える~とりかえる~Thay thế, đổi
N3|都|ĐÔ|thủ đô|と・つ|みやこ|首都~しゅと~Thủ đô;都会~とかい~Thành phố
N3|和|HOÀ|hòa, Nhật|わ・お・か|やわらぐ・やわらげる・なごむ|平和~へいわ~Hòa bình;英和~えいわ~Anh - Nhật (từ điển)
N3|機|CƠ|máy móc|き|はた|機会~きかい~Cơ hội;機関~きかん~Cơ quan
N3|平|BÌNH|bằng phẳng, bình|へい・びょう・ひょう|たいら・だいら・ひら|平仮名~ひらがな~Hiragana;公平~こうへい~Công bằng
N3|加|GIA|thêm|か|くわえる・くわわる|加減~かげん~Điều chỉnh;加味~かみ~Thêm vào, xem xét thêm
N3|受|THỤ|nhận|じゅ|うける・うけ・うかる|受ける~うける~Nhận;享受~きょうじゅ~Hưởng thụ
N3|続|TỤC|tiếp tục|ぞく・しょく・こう|つづく・つづける・つぐない|続く~つづく~Tiếp tục;～続ける~～つづける~～ Tiếp tục
N3|進|TIẾN|tiến|しん|すすむ・すすめる|進学~しんがく~Học lên;進歩~しんぽ~Tiến bộ
N3|数|SỐ|số|すう・す・さく|かず・かぞえる・しばしば|数学~すうがく~Toán học;数字~すうじ~Con số
N3|記|KÝ|ghi chép|き|しるす|日記~にっき~Nhật ký;暗記~あんき~Học thuộc
N3|初|SƠ|lần đầu|しょ|はじめ・はじめて・はつ|初めて~はじめて~Lần đầu tiên;初め・始め~はじめ~Ban đầu
N3|指|CHỈ|ngón tay, chỉ|し|ゆび・さす・さし|指輪~ゆびわ~Nhẫn;指導~しどう~Chỉ đạo, hướng dẫn
N3|権|QUYỀN|quyền|けん・ごん|おもり・かり・はかる|権利~けんり~Quyền lợi
N3|支|CHI|chi, hỗ trợ|し|ささえる・つかえる・かう|支度~したくする~Chuẩn bị;支給~しきゅう~Cấp phát, chi trả
N3|産|SẢN|sản xuất, sinh|さん|うむ・うまれる・うぶ|生産~せいさんする~Sản xuất;産業~さんぎょう~Công nghiệp
N3|点|ĐIỂM|điểm|てん|つける・つく・たてる|交差点~こうさてん~Ngã tư;点く~つく~Bật lên, sáng
N3|報|BÁO|báo cáo, tin|ほう|むくいる|電報~でんぽう~Điện báo;天気予報~てんきよほう~Dự báo thời tiết
N3|済|TẾ|xong, tế|さい・せい|すむ・ずみ|経済~けいざい~Kinh tế;済む~すむ~Xong
N3|活|HOẠT|hoạt động, sống|かつ|いきる・いかす・いける|生活~せいかつする~Cuộc sống;活気~かっき~Sinh khí, sôi nổi
N3|原|NGUYÊN|nguyên, cánh đồng|げん|はら|原稿~げんこう~Bản thảo;原産~げんさん~Nguyên sản, xuất xứ
N3|共|CỘNG|cùng nhau|きょう|とも・ともに・ども|共通~きょうつう~Chung;共同~きょうどう~Cộng đồng, chung
N3|得|ĐẮC|được, lợi|とく|える・うる|得る~える~Đạt được;得意~とくい~Sở trường
N3|解|GIẢI|giải, hiểu|かい・げ|とく・とかす・とける|解釈~かいしゃく~Giải thích, diễn giải;見解~けんかい~Quan điểm
N3|交|GIAO|giao, qua lại|こう|まじわる・まじえる・まじる|交差点~こうさてん~Ngã tư;交通~こうつう~Giao thông
N3|資|TƯ|tư bản, tài nguyên|し||資源~しげん~Tài nguyên;資本~しほん~Vốn
N3|予|DƯ|dự, trước|よ・しゃ|あらかじめ|天気予報~てんきよほう~Dự báo thời tiết;予期~よき~Dự đoán trước
N3|向|HƯỚNG|hướng|こう|むく・むい・むき|向こう~むこう~Phía bên kia;向かう~むかう~Hướng về
N3|際|TẾ|khi, tế|さい|きわ・ぎわ|国際~こくさい~Quốc tế;実際~じっさい~Thực tế
N3|勝|THẮNG|thắng|しょう|かつ・がち・まさる|勝つ~かつ~Thắng;勝ち~かち~Chiến thắng
N3|面|DIỆN|mặt|めん・べん|おも・おもて・つら|面白い~おもしろい~Thú vị, hay;真面目~まじめ~Nghiêm túc
N3|告|CÁO|báo, thông báo|こく|つげる|警告~けいこく~Cảnh báo;広告~こうこく~Quảng cáo
N3|反|PHẢN|phản, chống|はん・ほん・たん|そる・そらす・かえす|反対~はんたい~Phản đối;違反~いはん~Vi phạm
N3|判|PHÁN|phán đoán|はん・ばん|わかる|審判~しんぱん~Trọng tài;裁判~さいばん~Xét xử
N3|認|NHẬN|công nhận|にん|みとめる・したためる|確認~かくにん~Xác nhận;認める~みとめる~Thừa nhận
N3|参|THAM|tham gia, viếng|さん・しん|まいる・まい・まじわる|参る~まいる~Đi, đến (khiêm nhường);参考~さんこう~Tham khảo
N3|利|LỢI|lợi|り|きく|権利~けんり~Quyền lợi;有利~ゆうり~Có lợi
N3|組|TỔ|tổ, nhóm|そ|くむ・くみ・ぐみ|番組~ばんぐみ~Chương trình;組合~くみあい~Công đoàn, hiệp hội
N3|信|TÍN|tin|しん||信仰~しんこう~Tín ngưỡng;信号~しんごう~Đèn giao thông
N3|在|TẠI|ở, tồn tại|ざい|ある|在る~ある~Có, ở (đồ vật);現在~げんざい~Hiện tại
N3|件|KIỆN|vụ việc|けん|くだん|事件~じけん~Vụ việc
N3|側|TRẮC|phía, bên|そく|かわ・がわ・そば|～側~～がわ~～ Phía , bên;両側~りょうがわ~Hai bên
N3|任|NHIỆM|nhiệm vụ, giao phó|にん|まかせる・まかす|就任~しゅうにん~Nhậm chức
N3|引|DẪN|kéo|いん|ひく・ひき|字引~じびき~Từ điển (cách nói cũ);引く~ひく~Kéo
N3|求|CẦU|yêu cầu, tìm|きゅう・ぐ|もとめる|請求~せいきゅう~Yêu cầu (thanh toán);要求~ようきゅう~Yêu cầu
N3|所|SỞ|nơi, chỗ|しょ|ところ・どころ|台所~だいどころ~Nhà bếp;場所~ばしょ~Địa điểm
N3|次|THỨ|tiếp theo|じ・し|つぐ・つぎ|次第~しだい~Thứ tự;次々~つぎつぎ~Lần lượt
N3|昨|TẠC|hôm qua, trước|さく||昨夜~ゆうべ~Tối qua;一昨日~おととい~Hôm kia
N3|論|LUẬN|luận, bàn luận|ろん||議論~ぎろん~Tranh luận;結論~けつろん~Kết luận
N3|官|QUAN|quan chức|かん||警官~けいかん~Cảnh sát;官僚~かんりょう~Quan chức
N3|増|TĂNG|tăng|ぞう|ます・まし・ふえる|増加~ぞうか~Tăng;増す~ます~Tăng
N3|係|HỆ|phụ trách, liên quan|けい|かかる・かかり・がかり|係わる~かかわる~Liên quan
N3|感|CẢM|cảm giác|かん||感覚~かんかく~Cảm giác;感じ~かんじ~Cảm giác
N3|情|TÌNH|tình cảm|じょう・せい|なさけ|事情~じじょう~Hoàn cảnh, tình hình;愛情~あいじょう~Tình cảm
N3|投|ĐẦU|ném|とう|なげる・なげ|投げる~なげる~Ném;投票~とうひょう~Bỏ phiếu
N3|示|THỊ|chỉ ra, biểu thị|じ・し|しめす|掲示~けいじ~Thông báo dán;表示~ひょうじ~Hiển thị
N3|変|BIẾN|thay đổi, lạ|へん|かわる・かわり・かえる|大変~たいへん~Rất;変化~へんか~Thay đổi
N3|打|TÁ|đánh|だ・だあす|うつ・うち・ぶつ|打つ~うつ~Đánh;打合せ~うちあわせ~Họp bàn, trao đổi trước
N3|直|TRỰC|thẳng, sửa|ちょく・じき・じか|ただちに・なおす|直る~なおる~Được sửa;直に~じかに~Ngay, trực tiếp
N3|両|LƯỠNG|cả hai|りょう|てる・ふたつ|両親~りょうしん~Bố mẹ;両方~りょうほう~Cả hai
N3|式|THỨC|nghi thức, kiểu|しき||～式~～しき~～ Lễ;正式~せいしき~Chính thức
N3|確|XÁC|chắc chắn|かく・こう|たしか・たしかめる|確かめる~たしかめる~Xác nhận;確率~かくりつ~Xác suất
N3|果|QUẢ|quả, kết quả|か|はたす|果物~くだもの~Hoa quả;果実~かじつ~Quả, trái cây
N3|容|DUNG|dung, chứa|よう|いれる|容易~ようい~Dễ dàng;容器~ようき~Đồ đựng
N3|必|TẤT|tất yếu|ひつ|かならず|必死~ひっし~Liều mạng;必ずしも~かならずしも~Không hẳn
N3|演|DIỄN|diễn|えん||演技~えんぎ~Diễn xuất;演説~えんぜつ~Diễn thuyết
N3|歳|TUẾ|tuổi|さい・せい|とし・とせ・よわい|～歳~～さい~～ tuổi;二十歳~はたち~20 tuổi
N3|争|TRANH|tranh giành|そう|あらそう・いかでか|戦争~せんそう~Chiến tranh;競争~きょうそう~Cạnh tranh
N3|談|ĐÀM|đàm, nói chuyện|だん||冗談~じょうだん~Câu đùa
N3|能|NĂNG|năng lực|のう|よく|才能~さいのう~Tài năng;有能~ゆうのう~Có năng lực
N3|位|VỊ|vị trí, khoảng|い|くらい・ぐらい|位置~いち~Vị trí;単位~たんい~Đơn vị
N3|置|TRÍ|đặt|ち|おく・おき|位置~いち~Vị trí;装置~そうち~Thiết bị
N3|流|LƯU|chảy, lưu|りゅう・る|ながれる・ながれ・ながす|流行~りゅうこう~Thịnh hành;流す~ながす~Xả, cho chảy
N3|格|CÁCH|cách, tư cách|かく・こう・きゃく||格好~かっこう~Dáng vẻ;性格~せいかく~Tính cách
N3|疑|NGHI|nghi ngờ|ぎ|うたがう|疑う~うたがう~Nghi ngờ;疑問~ぎもん~Nghi vấn
N3|過|QUÁ|quá, vượt qua|か|すぎる・すぎ|過ぎる~すぎる~Quá, vượt qua;過去~かこ~Quá khứ
N3|局|CỤC|cục|きょく|つぼね|結局~けっきょく~Rốt cuộc
N3|放|PHÓNG|thả|ほう|はなす・っぱなし・はなつ|放送~ほうそうする~Phát sóng;放す~はなす~Thả
N3|常|THƯỜNG|thường|じょう|つね・とこ|非常に~ひじょうに~Vô cùng;常識~じょうしき~Lẽ thường
N3|状|TRẠNG|trạng thái|じょう||現状~げんじょう~Hiện trạng
N3|球|CẦU|quả cầu, bóng|きゅう|たま|地球~ちきゅう~Trái đất;電球~でんきゅう~Bóng đèn
N3|職|CHỨC|chức, công việc|しょく・そく||就職~しゅうしょく~Tìm được việc làm;職業~しょくぎょう~Nghề nghiệp
N3|与|DỮ|cho, tham dự|よ|あたえる・あずかる・くみする|与える~あたえる~Cho, gây ra;給与~きゅうよ~Tiền lương
N3|供|CUNG|cung cấp|きょう・く・くう|そなえる・とも・ども|子供~こども~Trẻ con;供給~きょうきゅう~Cung cấp
N3|役|DỊCH|vai trò, chức vụ|やく・えき||役に立つ~やくにたつ~Có ích;役割~やくわり~Vai trò
N3|構|CẤU|cấu trúc|こう|かまえる・かまう|結構~けっこう~Khá;構成~こうせい~Cấu thành
N3|割|CÁT|chia, tỷ lệ|かつ|わる・わり|割れる~われる~Bị vỡ;役割~やくわり~Vai trò
N3|費|PHÍ|chi phí|ひ|ついやす・ついえる|消費~しょうひ~Tiêu dùng;～費~～ひ~～ Phí
N3|付|PHỤ|gắn, kèm|ふ|つける・づける|寄付~きふ~Quyên góp;付く~つく~Dính
N3|由|DO|lý do|ゆ・ゆう・ゆい|よし・よる|自由~じゆう~Tự do;経由~けいゆ~Qua, quá cảnh
N3|説|THUYẾT|thuyết, giải thích|せつ・ぜい|とく|小説~しょうせつ~Tiểu thuyết;演説~えんぜつ~Diễn thuyết
N3|難|NẠN|khó|なん|かたい・がたい・むずかしい|困難~こんなん~Khó khăn;災難~さいなん~Tai họa
N3|優|ƯU|ưu tú, hiền|ゆう・う|やさしい・すぐれる・まさる|女優~じょゆう~Nữ diễn viên;優秀~ゆうしゅう~Ưu tú
N3|夫|PHU|chồng|ふ・ふう・ぶ|おっと・それ|丈夫~じょうぶ~Chắc chắn, khỏe;夫婦~ふうふ~Vợ chồng
N3|収|THÂU|thu|しゅう|おさめる・おさまる|収穫~しゅうかく~Thu hoạch;収入~しゅうにゅう~Thu nhập
N3|断|ĐOÁN|từ chối, cắt đứt|だん|たつ・ことわる・さだめる|横断~おうだん~Băng qua;断つ~たつ~Cắt đứt
N3|石|THẠCH|đá|せき・しゃく・こく|いし|石鹸~せっけん~Xà phòng;石炭~せきたん~Than đá
N3|違|VY|khác|い|ちがう・ちがい・ちがえる|違う~ちがう~Khác;違反~いはん~Vi phạm
N3|消|TIÊU|tắt, tiêu|しょう|きえる・けす|消える~きえる~Biến mất;消しゴム~けしゴム~Cục tẩy
N3|神|THẦN|thần|しん・じん|かみ・かん・こう|神社~じんじゃ~Đền thần đạo;神経~しんけい~Thần kinh
N3|番|PHIÊN|số thứ tự, lượt|ばん|つがい|一番~いちばん~Nhất, số một;～番~～ばん~～ Số , thứ
N3|規|QUY|quy tắc|き||規制~きせい~Quy chế;正規~せいき~Chính quy
N3|術|THUẬT|kỹ thuật|じゅつ|すべ|美術館~びじゅつかん~Bảo tàng mỹ thuật;手術~しゅじゅつ~Phẫu thuật
N3|備|BỊ|chuẩn bị|び|そなえる・そなわる・つぶさに|備える~そなえる~Chuẩn bị, trang bị;警備~けいび~Bảo vệ, an ninh
N3|宅|TRẠCH|nhà|たく||お宅~おたく~Nhà (người khác);住宅~じゅうたく~Nhà ở
N3|害|HẠI|hại|がい||損害~そんがい~Thiệt hại;被害~ひがい~Thiệt hại
N3|配|PHỐI|phân phối|はい|くばる|支配~しはい~Chi phối, cai trị;配達~はいたつ~Giao hàng
N3|警|CẢNH|cảnh báo|けい|いましめる|警官~けいかん~Cảnh sát;警察~けいさつ~Cảnh sát
N3|育|DỤC|nuôi dưỡng|いく|そだつ・そだち・そだてる|教育~きょういく~Giáo dục;育てる~そだてる~Nuôi dạy
N3|席|TỊCH|chỗ ngồi|せき|むしろ|出席~しゅっせきする~Có mặt, tham dự;座席~ざせき~Chỗ ngồi
N3|訪|PHÓNG|thăm|ほう|おとずれる・たずねる・とう|訪ねる~たずねる~Đến thăm;訪れる~おとずれる~Đến thăm
N3|乗|THẶNG|lên (xe)|じょう・しょう|のる・のり・のせる|乗り物~のりもの~Phương tiện;乗り換える~のりかえる~Đổi tàu, chuyển xe
N3|残|TÀN|còn lại|ざん・さん|のこる・のこす・そこなう|残す~のこす~Để lại;残り~のこり~Phần còn lại
N3|想|TƯỞNG|tưởng|そう・そ|おもう|思想~しそう~Tư tưởng;感想~かんそう~Cảm tưởng
N3|声|THANH|giọng|せい・しょう|こえ・こわ|歓声~かんせい~Tiếng reo hò;声明~せいめい~Tuyên bố
N3|念|NIỆM|niệm, ý nghĩ|ねん||記念~きねん~Kỷ niệm;観念~かんねん~Quan niệm, ý niệm
N3|助|TRỢ|giúp|じょ|たすける・たすかる・すける|助手~じょしゅ~Trợ lý;援助~えんじょ~Viện trợ
N3|労|LAO|lao động|ろう|ろうする・いたわる・いたずき|苦労~くろう~Vất vả;労働~ろうどう~Lao động
N3|例|LỆ|ví dụ|れい|たとえる|例えば~たとえば~Ví dụ;例え~たとえ~Ví dụ
N3|然|NHIÊN|nhiên|ぜん・ねん|しか・しかり・しかし|全然~ぜんぜん~Hoàn toàn (không);自然~しぜん~Tự nhiên
N3|限|HẠN|giới hạn|げん|かぎる・かぎり|制限~せいげん~Hạn chế;限る~かぎる~Giới hạn
N3|追|TRUY|đuổi theo|つい|おう|追う~おう~Đuổi theo;追い付く~おいつく~Đuổi kịp
N3|商|THƯƠNG|buôn bán|しょう|あきなう|商人~しょうにん~Thương nhân;商売~しょうばい~Buôn bán
N3|葉|DIỆP|lá|よう|は|言葉~ことば~Từ ngữ;葉書~はがき~Bưu thiếp
N3|伝|TRUYỀN|truyền đạt|でん・てん|つたわる・つたえる・つたう|宣伝~せんでん~Quảng cáo;伝統~でんとう~Truyền thống
N3|働|ĐỘNG|làm việc|どう|はたらく|労働~ろうどう~Lao động;働き~はたらき~Làm việc
N3|形|HÌNH|hình dạng|けい・ぎょう|かた・がた・かたち|人形~にんぎょう~Búp bê;形態~けいたい~Hình thái
N3|景|CẢNH|cảnh|けい||景色~けしき~Phong cảnh;景気~けいき~Tình hình kinh tế
N3|落|LẠC|rơi|らく|おちる・おち・おとす|落る~おちる~Rơi;落す~おとす~Đánh rơi
N3|好|HẢO|thích|こう|このむ・すく・よい|大好き~だいすき~Rất thích;格好~かっこう~Dáng vẻ
N3|退|THOÁI|lui, rút|たい|しりぞく・しりぞける・ひく|退院~たいいんする~Ra viện;引退~いんたい~Giải nghệ, nghỉ hưu
N3|頭|ĐẦU|đầu|とう・ず・と|あたま・かしら・がしら|頭痛~ずつう~Đau đầu;～頭~～とう~～ con (gia súc lớn)
N3|負|PHỤ|thua, gánh|ふ|まける・まかす・おう|負ける~まける~Thua;負う~おう~Gánh vác
N3|渡|ĐỘ|băng qua, đưa|と|わたる・わたす|渡す~わたす~Trao, đưa;渡る~わたる~Băng qua
N3|失|THẤT|mất|しつ|うしなう・うせる|失礼~しつれい~Thất lễ;失業~しつぎょう~Thất nghiệp
N3|差|SOA|chênh lệch|さ|さす・さし|差す~さす~Giương (ô);交差点~こうさてん~Ngã tư
N3|末|MẠT|cuối|まつ・ばつ|すえ|粗末~そまつ~Sơ sài;月末~げつまつ~Cuối tháng
N3|守|THỦ|bảo vệ, giữ|しゅ・す|まもる・まもり・もり|留守~るす~Vắng nhà;留守番~るすばん~Trông nhà
N3|若|NHƯỢC|trẻ|じゃく・にゃく・にゃ|わかい・わか・もしくわ|若い~わかい~Trẻ;若々しい~わかわかしい~Trẻ trung
N3|種|CHỦNG|loại, hạt giống|しゅ|たね・ぐさ|種類~しゅるい~Chủng loại;人種~じんしゅ~Chủng tộc
N3|美|MỸ|đẹp|び・み|うつくしい|美味しい~おいしい~Ngon;美しい~うつくしい~Đẹp
N3|命|MỆNH|mệnh, sinh mạng|めい・みょう|いのち|一生懸命~いっしょうけんめい~Hết sức mình;生命~せいめい~Sinh mệnh
N3|福|PHÚC|phúc|ふく||幸福~こうふく~Hạnh phúc
N3|望|VỌNG|mong muốn|ぼう・もう|のぞむ・もち|失望~しつぼう~Thất vọng;希望~きぼう~Hy vọng
N3|非|PHI|phi, không|ひ|あらず|非常に~ひじょうに~Vô cùng;非常~ひじょう~Khẩn cấp
N3|観|QUAN|quan sát|かん|みる・しめす|観客~かんきゃく~Khán giả;観光~かんこう~Du lịch tham quan
N3|察|SÁT|xét, sát|さつ||警察~けいさつ~Cảnh sát;観察~かんさつ~Quan sát
N3|段|ĐOẠN|bậc, giai đoạn|だん・たん||階段~かいだん~Cầu thang;段々~だんだん~Dần dần
N3|横|HOÀNH|ngang, bên cạnh|おう|よこ|横断~おうだん~Băng qua;横切る~よこぎる~Băng ngang
N3|深|THÂM|sâu|しん|ふかい・ぶかい・ふかまる|深い~ふかい~Sâu;深まる~ふかまる~Sâu thêm
N3|申|THÂN|nói (khiêm nhường)|しん|もうす・もうし・さる|申す~もうす~Nói (khiêm nhường);申し上げる~もうしあげる~Nói (khiêm nhường)
N3|様|DẠNG|ngài, dáng vẻ|よう・しょう|さま・さん|～様~～さま~～ Ngài , quý;様々~さまざま~Đa dạng
N3|財|TÀI|tài sản|ざい・さい・ぞく|たから|財布~さいふ~Ví;財産~ざいさん~Tài sản
N3|港|CẢNG|cảng|こう|みなと|空港~くうこう~Sân bay;～港~～こう~～ Cảng
N3|識|THỨC|thức, biết|しき|しる・しるす|常識~じょうしき~Lẽ thường;意識~いしき~Ý thức
N3|呼|HÔ|gọi|こ|よぶ|呼吸~こきゅう~Hô hấp;呼び出す~よびだす~Gọi ra, triệu tập
N3|達|ĐẠT|đạt, các|たつ・だ|たち|上達~じょうたつ~Tiến bộ;配達~はいたつ~Giao hàng
N3|良|LƯƠNG|tốt|りょう|よい・いい|良い~よい~Tốt;仲良し~なかよし~Bạn thân
N3|候|HẬU|khí hậu|こう|そうろう|気候~きこう~Khí hậu;候補~こうほ~Ứng cử viên
N3|程|TRÌNH|trình độ, mức|てい|ほど|過程~かてい~Quá trình;課程~かてい~Chương trình học
N3|満|MÃN|đầy|まん・ばん|みちる・みつ・みたす|満足~まんぞく~Hài lòng;不満~ふまん~Bất mãn
N3|敗|BẠI|thất bại|はい|やぶれる|～敗~はい~～ trận thua;勝敗~しょうはい~Thắng bại
N3|値|TRỊ|giá trị|ち|ね・あたい|値段~ねだん~Giá cả;価値~かち~Giá trị
N3|突|ĐỘT|đột ngột, đâm|とつ・か|つく|衝突~しょうとつ~Va chạm, xung đột;突く~つく~Chọc
N3|光|QUANG|ánh sáng|こう|ひかる・ひかり|光る~ひかる~Phát sáng;観光~かんこう~Du lịch tham quan
N3|路|LỘ|đường|ろ・る|じ・みち|道路~どうろ~Đường;針路~しんろ~Hướng đi
N3|科|KHOA|khoa|か||科学~かがく~Khoa học;科目~かもく~Môn học
N3|積|TÍCH|tích, chất đống|せき|つむ・づみ・つもる|積む~つむ~Chất đống;積もる~つもる~Chất đống
N3|他|THA|khác|た|ほか|他人~たにん~Người dưng;その他~そのほか~Ngoài ra, khác
N3|処|XỬ|xử lý|しょ|ところ・こ・おる|処置~しょち~Xử lý;処罰~しょばつ~Xử phạt
N3|太|THÁI|béo, to|たい・た|ふとい・ふとる|太い~ふとい~Béo;太る~ふとる~Béo lên
N3|客|KHÁCH|khách|きゃく・かく||乗客~じょうきゃく~Hành khách;観客~かんきゃく~Khán giả
N3|否|PHỦ|phủ định|ひ|いな・いや|否定~ひてい~Phủ định
N3|師|SƯ|thầy|し|いくさ|医師~いし~Bác sĩ;技師~ぎし~Kỹ sư
N3|登|ĐĂNG|leo|とう・と・どう|のぼる・あがる|登る~のぼる~Leo;登山~とざん~Leo núi
N3|易|DỊCH|dễ, dịch|えき・い|やさしい・やすい|貿易~ぼうえき~Mậu dịch;容易~ようい~Dễ dàng
N3|速|TỐC|nhanh|そく|はやい・はや・はやめる|急速~きゅうそく~Nhanh chóng;高速~こうそく~Cao tốc
N3|存|TỒN|tồn tại, biết|そん・ぞん|ながらえる・ある・たもつ|ご存じ~ごぞんじ~Biết (tôn kính);存在~そんざい~Tồn tại
N3|飛|PHI|bay|ひ|とぶ・とばす|飛ぶ~とぶ~Bay;飛行場~ひこうじょう~Sân bay
N3|殺|SÁT|giết|さつ・さい・せつ|ころす・ごろし・そぐ|自殺~じさつ~Tự sát;殺す~ころす~Giết
N3|号|HIỆU|số hiệu|ごう|さけぶ・よびな|信号~しんごう~Đèn giao thông;～号~～ごう~～ Số (tạp chí), tên tàu
N3|単|ĐƠN|đơn|たん|ひとえ|単位~たんい~Đơn vị;単語~たんご~Từ vựng
N3|座|TOẠ|ngồi, chỗ|ざ|すわる|座席~ざせき~Chỗ ngồi;座敷~ざしき~Phòng chiếu tatami
N3|破|PHÁ|phá|は|やぶる・やぶれる・われる|破る~やぶる~Xé;破産~はさん~Phá sản
N3|除|TRỪ|loại trừ|じょ・じ|のぞく・よけ|掃除~そうじ (する)~Dọn dẹp;除く~のぞく~Loại trừ
N3|完|HOÀN|hoàn thành|かん||完全~かんぜん~Hoàn toàn;完了~かんりょう~Hoàn thành
N3|降|GIÁNG|xuống, rơi|こう・ご|おりる・おろす・ふる|降る~ふる~Rơi (mưa, tuyết);降伏~こうふく~Đầu hàng
N3|責|TRÁCH|trách nhiệm|せき|せめる|責める~せめる~Đổ lỗi, trách
N3|捕|BỘ|bắt|ほ|とらえる・とらわれる・とる|捕まえる~つかまえる~Bắt;逮捕~たいほ~Bắt giữ
N3|危|NGUY|nguy hiểm|き|あぶない・あやうい・あやぶむ|危ない~あぶない~Nguy hiểm;危うい~あやうい~Nguy hiểm, nguy cấp
N3|給|CẤP|cấp, lương|きゅう|たまう・たもう・たまえ|支給~しきゅう~Cấp phát, chi trả;供給~きょうきゅう~Cung cấp
N3|苦|KHỔ|khổ, đắng|く|くるしい・ぐるしい・くるしむ|苦い~にがい~Đắng;苦痛~くつう~Đau đớn
N3|迎|NGHÊNH|đón|げい|むかえる|歓迎~かんげい~Hoan nghênh;迎え~むかえ~Đón
N3|園|VIÊN|vườn|えん|その|公園~こうえん~Công viên;動物園~どうぶつえん~Sở thú
N3|具|CỤ|dụng cụ|ぐ|そなえる・つぶさに|具合~ぐあい~Tình trạng;家具~かぐ~Đồ nội thất
N3|辞|TỪ|từ, từ chức|じ|やめる・いなむ|辞書~じしょ~Từ điển;辞典~じてん~Từ điển
N3|因|NHÂN|nguyên nhân|いん|よる・ちなむ|因る~よる~Do, bởi
N3|馬|MÃ|ngựa|ば|うま・ま|馬鹿~ばか~Ngốc;競馬~けいば~Đua ngựa
N3|愛|ÁI|yêu|あい|いとしい・かなしい・めでる|可愛い~かわいい~Dễ thương;愛情~あいじょう~Tình cảm
N3|富|PHÚ|giàu|ふ・ふう|とむ・とみ|豊富~ほうふ~Phong phú
N3|彼|BỈ|anh ấy|ひ|かれ・かの|彼ら~かれら~Họ;彼女~かのじょ~Cô ấy
N3|未|MÙI|chưa|み・び|いまだ・まだ・ひつじ|未来~みらい~Tương lai;未～~み～~～ Chưa
N3|舞|VŨ|múa|ぶ|まう・まい|お見舞い~おみまい~Thăm người ốm;舞台~ぶたい~Sân khấu
N3|亡|VONG|mất, chết|ぼう・もう|ない・なき・ほろびる|亡くなる~なくなる~Qua đời;死亡~しぼう~Tử vong
N3|冷|LÃNH|lạnh|れい|つめたい・ひえる・ひや|冷たい~つめたい~Lạnh (đồ vật);冷蔵庫~れいぞうこ~Tủ lạnh
N3|適|THÍCH|thích hợp|てき|かなう|快適~かいてき~Dễ chịu;適度~てきど~Vừa phải
N3|婦|PHỤ|phụ nữ, vợ|ふ|よめ|看護婦~かんごふ~Y tá;主婦~しゅふ~Nội trợ
N3|寄|KÝ|ghé|き|よる・より・よせる|寄る~よる~Ghé qua;寄付~きふ~Quyên góp
N3|込|VU|đông, cho vào||こむ・こみ|込む~こむ~Đông đúc;人込み~ひとごみ~Đám đông
N3|顔|NHAN|khuôn mặt|がん|かお|笑顔~えがお~Khuôn mặt tươi cười
N3|類|LOẠI|loại|るい|たぐい|種類~しゅるい~Chủng loại;人類~じんるい~Nhân loại
N3|余|DƯ|dư|よ|あまる・あまり・あます|余り~あまり~Không… lắm;余分~よぶん~Thừa
N3|王|VƯƠNG|vua|おう・-のう||女王~じょおう~Nữ hoàng;王様~おうさま~Nhà vua
N3|返|PHIÊN|trả lại|へん|かえす・かえる|裏返す~うらがえす~Lộn trái, lật ngược;引き返す~ひきかえす~Quay lại
N3|妻|THÊ|vợ|さい|つま|夫妻~ふさい~Vợ chồng
N3|背|BỐI|lưng, chiều cao|はい|せ・せい・そむく|背広~せびろ~Bộ com-lê;背中~せなか~Lưng
N3|熱|NHIỆT|nóng, sốt|ねつ|あつい|熱い~あつい~Nóng (đồ vật);熱心~ねっしん~Nhiệt tình
N3|宿|TÚC|trọ|しゅく|やど・やどる・やどす|宿題~しゅくだい~Bài tập về nhà;下宿~げしゅく~Nhà trọ
N3|薬|DƯỢC|thuốc|やく|くすり|薬指~くすりゆび~Ngón áp út;農薬~のうやく~Thuốc trừ sâu
N3|険|HIỂM|hiểm|けん|けわしい|冒険~ぼうけん~Mạo hiểm;険しい~けわしい~Dốc đứng
N3|頼|LẠI|nhờ, tin cậy|らい|たのむ・たのもしい・たよる|頼む~たのむ~Nhờ, yêu cầu;信頼~しんらい~Tin cậy
N3|覚|GIÁC|nhớ, tỉnh|かく|おぼえる・さます・さめる|覚悟~かくご~Sẵn sàng, quyết tâm;感覚~かんかく~Cảm giác
N3|船|THUYỀN|thuyền|せん|ふね・ふな|～船~～せん~～ Tàu;造船~ぞうせん~Đóng tàu
N3|途|ĐỒ|đường, giữa chừng|と|みち|途中~とちゅう~Giữa chừng;途端~とたん~Ngay khi
N3|許|HỨA|cho phép|きょ|ゆるす・もと|免許~めんきょ~Giấy phép;許す~ゆるす~Tha thứ
N3|抜|BẠT|rút ra|ばつ・はつ・はい|ぬく・ぬき|抜く~ぬく~Rút ra;抜ける~ぬける~Rụng, thoát ra
N3|便|TIỆN|tiện lợi, chuyến|べん・びん|たより|不便~ふべん~Bất tiện;郵便~ゆうびん~Bưu điện, thư
N3|留|LƯU|giữ lại|りゅう・る|とめる・とまる・とどめる|留学生~りゅうがくせい~Du học sinh;留守~るす~Vắng nhà
N3|罪|TỘI|tội|ざい|つみ|犯罪~はんざい~Tội phạm
N3|努|NỖ|nỗ lực|ど|つとめる|努める~つとめる~Nỗ lực
N3|精|TINH|tinh|せい・しょう|しらげる・くわしい|精神~せいしん~Tinh thần;精々~せいぜい~Nhiều nhất, cố hết sức
N3|散|TẢN|tản, rải rác|さん|ちる・ちらす|散歩~さんぽ (する)~Đi dạo;散る~ちる~Rơi rụng
N3|静|TĨNH|yên tĩnh|せい・じょう|しず・しずか・しずまる|冷静~れいせい~Bình tĩnh;静まる~しずまる~Lặng xuống
N3|婚|HÔN|hôn nhân|こん||結婚~けっこん (する)~Kết hôn;婚約~こんやく~Đính hôn
N3|喜|HÝ|vui mừng|き|よろこぶ・よろこばす|喜ぶ~よろこぶ~Vui mừng;喜び~よろこび~Niềm vui
N3|浮|PHÙ|nổi|ふ|うく・うかれる・うかぶ|浮ぶ~うかぶ~Nổi lên, hiện ra (trong đầu);浮く~うく~Nổi
N3|絶|TUYỆT|tuyệt, cắt đứt|ぜつ|たえる・たやす・たつ|絶対~ぜったい~Tuyệt đối;絶滅~ぜつめつ~Tuyệt chủng
N3|幸|HẠNH|hạnh phúc|こう|さいわい・さち・しあわせ|幸せ~しあわせ~Hạnh phúc;幸運~こううん~May mắn
N3|押|ÁP|ấn, đẩy|おう|おす・おし・おっ|押す~おす~Ấn, đẩy;押し入れ~おしいれ~Tủ âm tường
N3|倒|ĐẢO|đổ, ngã|とう|たおれる・だおれ・たおす|倒れる~たおれる~Đổ, ngã;面倒~めんどう~Phiền phức
N3|等|ĐẲNG|v.v., đẳng|とう|ひとしい・など・ら|高校・高等学校~こうこう・こうとうがっこう~Trường THPT;上等~じょうとう~Hảo hạng
N3|老|LÃO|già|ろう|おいる・ふける|老い~おい~Tuổi già;老人~ろうじん~Người già
N3|曲|KHÚC|bài nhạc, cong|きょく|まがる・まげる・くま|曲る~まがる~Rẽ;作曲~さっきょく~Sáng tác nhạc
N3|払|BẬT|trả tiền|ふつ・ひつ・ほつ|はらう・はらい・ばらい|払う~はらう~Trả tiền;支払~しはらい~Thanh toán
N3|庭|ĐÌNH|sân vườn|てい|にわ|家庭~かてい~Gia đình;校庭~こうてい~Sân trường
N3|徒|ĐỒ|đồ đệ, đi bộ|と|いたずら・あだ|生徒~せいと~Học sinh
N3|勤|CẦN|làm việc, cần|きん・ごん|つとめる・づとめ・つとまる|勤める~つとめる~Làm việc (cho công ty);通勤~つうきん~Đi làm
N3|遅|TRÌ|muộn, chậm|ち|おくれる・おくらす・おそい|遅れ~おくれ~Sự chậm trễ
N3|居|CƯ|ở|きょ・こ|いる・い・おる|居る~いる~Có, ở (người, động vật);芝居~しばい~Vở kịch
N3|雑|TẠP|tạp|ざつ・ぞう|まじえる・まじる|雑誌~ざっし~Tạp chí;混雑~こんざつ~Đông đúc
N3|招|CHIÊU|mời|しょう|まねく|招待~しょうたいする~Mời;招く~まねく~Mời
N3|困|KHỐN|khó khăn|こん|こまる|困難~こんなん~Khó khăn
N3|欠|KHIẾM|thiếu|けつ・けん|かける・かく|欠陥~けっかん~Khuyết tật, lỗi;欠点~けってん~Khuyết điểm
N3|更|CANH|thay, canh|こう|さら・さらに・ふける|更に~さらに~Hơn nữa;更ける~ふける~Về khuya
N3|刻|KHẮC|khắc|こく|きざむ・きざみ|時刻~じこく~Thời khắc, giờ;刻む~きざむ~Thái nhỏ, khắc
N3|賛|TÁN|tán thành|さん|たすける・たたえる|賛成~さんせい~Tán thành
N3|抱|BÃO|ôm|ほう|だく・いだく・かかえる|抱く~いだく~Ôm
N3|犯|PHẠM|phạm|はん・ぼん|おかす|犯罪~はんざい~Tội phạm;犯人~はんにん~Thủ phạm
N3|恐|KHỦNG|sợ|きょう|おそれる・おそる・おそろしい|恐怖~きょうふ~Sợ hãi;恐らく~おそらく~Có lẽ
N3|息|TỨC|hơi thở|そく|いき|息子~むすこ~Con trai (của mình);休息~きゅうそく~Nghỉ ngơi
N3|遠|VIỄN|xa|えん・おん|とおい|遠慮~えんりょする~Ngại, khách sáo;遠く~とおく~Nơi xa
N3|戻|LỆ|quay lại|れい|もどす・もどる|戻る~もどる~Quay lại;戻す~もどす~Trả về
N3|願|NGUYỆN|mong ước|がん|ねがう・ねがい|願い~ねがい~Mong ước;願う~ねがう~Mong
N3|絵|HỘI|tranh|かい・え||絵画~かいが~Hội họa;絵の具~えのぐ~Màu vẽ
N3|越|VIỆT|vượt qua|えつ・おつ|こす・ごし|引っ越す~ひっこす~Chuyển nhà;越す~こす~Vượt qua
N3|欲|DỤC|muốn|よく|ほっする・ほしい|欲しい~ほしい~Muốn có;食欲~しょくよく~Sự thèm ăn
N3|痛|THỐNG|đau|つう|いたい・いたむ・いたましい|痛い~いたい~Đau;頭痛~ずつう~Đau đầu
N3|笑|TIẾU|cười|しょう|わらう・えむ|笑う~わらう~Cười;笑顔~えがお~Khuôn mặt tươi cười
N3|互|HỖ|lẫn nhau|ご|たがい・かたみに|互い~たがい~Lẫn nhau;お互い~おたがい~Lẫn nhau
N3|束|THÚC|bó|そく|たば・たばねる・つか|拘束~こうそく~Ràng buộc
N3|似|TỰ|giống|じ|にる・ひる|似る~にる~Giống;真似~まね~Bắt chước
N3|列|LIỆT|hàng|れつ・れ||列車~れっしゃ~Đoàn tàu;行列~ぎょうれつ~Hàng người, đám rước
N3|探|THÁM|tìm|たん|さぐる・さがす|探す~さがす~Tìm;探る~さぐる~Dò tìm, điều tra
N3|逃|ĐÀO|chạy trốn|とう|にげる・にがす・のがす|逃げる~にげる~Chạy trốn;逃がす~にがす~Thả, để xổng
N3|遊|DU|chơi|ゆう・ゆ|あそぶ・あそばす|遊ぶ~あそぶ~Chơi;遊び~あそび~Trò chơi
N3|迷|MÊ|lạc, phân vân|めい|まよう|迷う~まよう~Lạc;迷子~まいご~Trẻ lạc
N3|夢|MỘNG|giấc mơ|む・ぼう|ゆめ・ゆめみる・くらい|夢中~むちゅう~Say mê
N3|君|QUÂN|cậu, bạn|くん|きみ・ぎみ|～君~～くん~～ Cậu
N3|閉|BẾ|đóng|へい|とじる・とざす・しめる|閉まる~しまる~Đóng (tự động từ);閉じる~とじる~Đóng (mắt, sách)
N3|緒|TỰ|cùng, đầu mối|しょ・ちょ|お・いとぐち|一緒~いっしょ~Cùng nhau
N3|折|CHIẾT|gấp, gãy|せつ・しゃく|おる・おり|折る~おる~Bẻ, gập;折れる~おれる~Bị gãy
N3|草|THẢO|cỏ|そう|くさ・ぐさ|草履~ぞうり~Dép zori
N3|暮|MỘ|chiều tối, sinh sống|ぼ|くれる・くらす|暮れる~くれる~Trời tối;暮れ~くれ~Cuối năm
N3|酒|TỬU|rượu|しゅ|さけ・さか|お酒~おさけ~Rượu;～酒~～しゅ~～ Rượu
N3|悲|BI|buồn|ひ|かなしい・かなしむ|悲しい~かなしい~Buồn;悲劇~ひげき~Bi kịch
N3|晴|TÌNH|trời nắng|せい|はれる・はれ|晴れ~はれ~Trời nắng đẹp;晴れる~はれる~Trời nắng
N3|掛|QUẢI|treo|かい・けい|かける・かけ|掛ける~かける~Treo;見掛ける~みかける~Bắt gặp
N3|到|ĐÁO|đến|とう|いたる|到着~とうちゃく~Đến nơi
N3|寝|TẨM|ngủ|しん|ねる・ねかす・いぬ|寝坊~ねぼう~Ngủ dậy muộn;寝台~しんだい~Giường
N3|暗|ÁM|tối|あん|くらい・くらむ・くれる|暗い~くらい~Tối;暗記~あんき~Học thuộc
N3|盗|ĐẠO|ăn trộm|とう|ぬすむ・ぬすみ|盗む~ぬすむ~Ăn trộm;強盗~ごうとう~Cướp
N3|吸|HẤP|hút|きゅう|すう|吸う~すう~Hút;吸収~きゅうしゅう~Hấp thụ
N3|陽|DƯƠNG|mặt trời|よう|ひ|陽気~ようき~Vui tươi;太陽~たいよう~Mặt trời
N3|御|NGỮ|ngự, kính ngữ|ぎょ・ご|おん・お・み|御飯~ごはん~Cơm;朝御飯~あさごはん~Bữa sáng
N3|歯|XỈ|răng|し|よわい・は|虫歯~むしば~Sâu răng;歯磨き~はみがき~Đánh răng, kem đánh răng
N3|忘|VONG|quên|ぼう|わすれる|忘れ物~わすれもの~Đồ để quên
N3|雪|TUYẾT|tuyết|せつ|ゆき|吹雪~ふぶき~Bão tuyết
N3|吹|XUY|thổi|すい|ふく|吹く~ふく~Thổi;吹雪~ふぶき~Bão tuyết
N3|娘|NƯƠNG|con gái|じょう|むすめ・こ|娘~むすめ~Con gái (của mình)
N3|誤|NGỘ|sai|ご|あやまる|誤り~あやまり~Lỗi sai;誤解~ごかい~Hiểu lầm
N3|洗|TẨY|rửa|せん|あらう|洗濯~せんたく~Giặt giũ;お手洗い~おてあらい~Nhà vệ sinh
N3|慣|QUÁN|quen|かん|なれる・ならす|習慣~しゅうかん~Tập quán;慣行~かんこう~Thông lệ
N3|礼|LỄ|lễ|れい・らい||失礼~しつれい~Thất lễ;お礼~おれい~Lời cảm ơn
N3|窓|SONG|cửa sổ|そう・す|まど・てんまど・けむだし|窓口~まどぐち~Quầy giao dịch
N3|昔|TÍCH|ngày xưa|せき・しゃく|むかし|昔~むかし~Ngày xưa
N3|貧|BẦN|nghèo|ひん・びん|まずしい|貧しい~まずしい~Nghèo
N3|怒|NỘ|giận|ど・ぬ|いかる・おこる|怒る~おこる~Giận;怒り~いかり~Cơn giận
N3|泳|VỊNH|bơi|えい|およぐ|泳ぐ~およぐ~Bơi;水泳~すいえい~Bơi lội
N3|祖|TỔ|tổ tiên|そ||祖母~そぼ~Bà (của mình);祖父~そふ~Ông (của mình)
N3|杯|BÔI|cốc, chén|はい|さかずき|～杯~～はい~～ cốc, chén;一杯~いっぱい~Đầy
N3|疲|BÌ|mệt|ひ|つかれる・づかれ・つからす|疲れる~つかれる~Mệt;疲れ~つかれ~Mệt mỏi
N3|皆|GIAI|mọi người|かい|みな・みんな|皆さん~みなさん~Mọi người
N3|鳴|MINH|kêu, hót|めい|なく・なる・ならす|鳴く~なく~Kêu (động vật);鳴る~なる~Kêu, reo
N3|腹|PHÚC|bụng|ふく|はら|お腹~おなか~Bụng
N3|煙|YÊN|khói|えん|けむる・けむり・けむい|禁煙~きんえん~Cấm hút thuốc;煙突~えんとつ~Ống khói
N3|眠|MIÊN|ngủ|みん|ねむる・ねむい|眠い~ねむい~Buồn ngủ;眠る~ねむる~Ngủ
N3|怖|BỐ|sợ hãi|ふ・ほ|こわい・こわがる・おじる|怖い~こわい~Sợ, đáng sợ;恐怖~きょうふ~Sợ hãi
N3|耳|NHĨ|tai|じ|みみ|初耳~はつみみ~Lần đầu nghe;耳鼻科~じびか~Khoa tai mũi
N3|頂|ĐỈNH|đỉnh, nhận|ちょう|いただく・いただき|頂上~ちょうじょう~Đỉnh;頂点~ちょうてん~Đỉnh
N3|箱|TƯƠNG|hộp|そう|はこ|箱~はこ~Hộp
N3|晩|VÃN|buổi tối|ばん||今晩~こんばん~Tối nay;毎晩~まいばん~Mỗi tối
N3|寒|HÀN|lạnh|かん|さむい|寒帯~かんたい~Hàn đới
N3|髪|PHÁT|tóc|はつ|かみ|髪の毛~かみのけ~Sợi tóc;白髪~しらが~Tóc bạc
N3|忙|MANG|bận|ぼう・もう|いそがしい・せわしい・おそれる|多忙~たぼう~Bận rộn;忙しい~いそがしい~Bận rộn
N3|才|TÀI|tài năng, tuổi|さい||才能~さいのう~Tài năng
N3|靴|NGOA|giày|か|くつ|靴下~くつした~Tất
N3|恥|SỈ|xấu hổ|ち|はじる・はじ・はじらう|恥ずかしい~はずかしい~Xấu hổ
N3|偶|NGẪU|ngẫu nhiên|ぐう|たま|偶然~ぐうぜん~Tình cờ;偶々~たまたま~Tình cờ
N3|偉|VĨ|vĩ đại|い|えらい|偉大~いだい~Vĩ đại;偉い~えらい~Vĩ đại, giỏi giang
N3|猫|MIÊU|mèo|びょう|ねこ|猫~ねこ~Con mèo
N3|幾|KY|bao nhiêu|き|いく・いくつ・いくら|幾～~いく～~～ Vài;幾分~いくぶん~Phần nào, hơi
N2|党|ĐẢNG|đảng|とう|なかま・むら|野党~やとう~Đảng đối lập;政党~せいとう~Đảng phái chính trị
N2|協|HIỆP|hiệp, hợp tác|きょう||協議~きょうぎ~Hiệp thương;協調~きょうちょう~Hợp tác
N2|総|TỔNG|tổng|そう|すべて・ふさ|総～~そう～~～ Tổng;総理大臣~そうりだいじん~Thủ tướng
N2|区|KHU|khu, quận|く・おう・こう||～区~～く~～ Quận;区別~くべつ~Phân biệt
N2|領|LÃNH|lãnh|りょう|えり|大統領~だいとうりょう~Tổng thống;～領~～りょう~～ Lãnh thổ
N2|県|HUYỆN|tỉnh|けん|かける|県庁~けんちょう~Văn phòng tỉnh
N2|設|THIẾT|thiết lập|せつ|もうける|設計~せっけい~Thiết kế;建設~けんせつ~Xây dựng
N2|改|CẢI|cải, sửa đổi|かい|あらためる・あらたまる|改正~かいせい~Sửa đổi (luật);改造~かいぞう~Cải tạo
N2|府|PHỦ|phủ|ふ||政府~せいふ~Chính phủ
N2|査|TRA|điều tra|さ||捜査~そうさ~Điều tra;巡査~じゅんさ~Cảnh sát tuần tra
N2|委|UỶ|ủy|い|ゆだねる|委員~いいん~Ủy viên
N2|軍|QUÂN|quân đội|ぐん|いくさ|軍隊~ぐんたい~Quân đội
N2|団|ĐOÀN|đoàn|だん・とん|かたまり・まるい|布団~ふとん~Chăn đệm futon;集団~しゅうだん~Tập thể
N2|各|CÁC|các, mỗi|かく|おのおの|各々~おのおの~Mỗi người, từng;各～~かく～~～ Mỗi , các
N2|島|ĐẢO|đảo|とう|しま|～島~～とう~～ Đảo;半島~はんとう~Bán đảo
N2|革|CÁCH|da, cách mạng|かく|かわ|改革~かいかく~Cải cách;革新~かくしん~Đổi mới
N2|村|THÔN|làng|そん|むら|農村~のうそん~Nông thôn
N2|勢|THẾ|thế, khí thế|せい・ぜい|いきおい・はずみ|大勢~おおぜい~Đông người;勢い~いきおい~Khí thế
N2|減|GIẢM|giảm|げん|へる・へらす|加減~かげん~Điều chỉnh;減少~げんしょう~Giảm
N2|再|TÁI|lại, tái|さい・さ|ふたたび|再来月~さらいげつ~Tháng sau nữa;再来週~さらいしゅう~Tuần sau nữa
N2|税|THUẾ|thuế|ぜい||課税~かぜい~Đánh thuế;税関~ぜいかん~Hải quan
N2|営|DOANH|kinh doanh|えい|いとなむ・いとなみ|営業~えいぎょう~Kinh doanh;経営~けいえい~Kinh doanh, quản lý
N2|比|BỈ|so sánh|ひ|くらべる|比較的~ひかくてき~Tương đối
N2|防|PHÒNG|phòng, ngăn|ぼう|ふせぐ|消防~しょうぼう~Cứu hỏa;防～~ぼう～~～ Phòng
N2|補|BỔ|bổ sung|ほ|おぎなう|候補~こうほ~Ứng cử viên;補償~ほしょう~Bồi thường
N2|境|CẢNH|ranh giới|きょう・けい|さかい|環境~かんきょう~Môi trường;国境~こっきょう~Biên giới
N2|導|ĐẠO|dẫn đường|どう|みちびく|指導~しどう~Chỉ đạo, hướng dẫn
N2|副|PHÓ|phó|ふく||副～~ふく～~～ Phó;副詞~ふくし~Phó từ
N2|算|TOÁN|tính toán|さん|そろ|計算~けいさん~Tính toán;精算~せいさん~Thanh toán chênh lệch
N2|輸|THÂU|vận chuyển|ゆ・しゅ||輸入~ゆにゅう~Nhập khẩu;輸出~ゆしゅつする~Xuất khẩu
N2|述|THUẬT|trình bày|じゅつ|のべる|述べる~のべる~Trình bày;述語~じゅつご~Vị ngữ
N2|線|TUYẾN|đường kẻ, tuyến|せん|すじ|地平線~ちへいせん~Đường chân trời;下線~かせん~Gạch chân
N2|農|NÔNG|nông nghiệp|のう||農家~のうか~Nông dân;農業~のうぎょう~Nông nghiệp
N2|州|CHÂU|châu, bang|しゅう・す|す|州~しゅう~Bang
N2|武|VÕ|võ|ぶ・む|たけ・たけし|武器~ぶき~Vũ khí;武士~ぶし~Võ sĩ, samurai
N2|象|TƯỢNG|voi, hình tượng|しょう・ぞう|かたどる|印象~いんしょう~Ấn tượng;現象~げんしょう~Hiện tượng
N2|域|VỰC|vùng|いき||地域~ちいき~Khu vực;区域~くいき~Khu vực
N2|額|NGẠCH|trán, số tiền|がく|ひたい|金額~きんがく~Số tiền
N2|欧|ÂU|châu Âu|おう|うたう・はく|欧米~おうべい~Âu Mỹ
N2|担|ĐẢM|đảm nhận|たん|かつぐ・になう|担ぐ~かつぐ~Vác trên vai
N2|準|CHUẨN|chuẩn|じゅん|じゅんじる・じゅんずる・なぞらえる|水準~すいじゅん~Tiêu chuẩn, mức;規準~きじゅん~Tiêu chuẩn
N2|賞|THƯỞNG|giải thưởng|しょう|ほめる|賞品~しょうひん~Phần thưởng;鑑賞~かんしょう~Thưởng thức (nghệ thuật)
N2|辺|BIÊN|vùng lân cận|へん|あたり・ほとり・べ|辺り~あたり~Quanh đây;周辺~しゅうへん~Xung quanh
N2|造|TẠO|chế tạo|ぞう|つくる・つくり・づくり|製造~せいぞう~Chế tạo;創造~そうぞう~Sáng tạo
N2|被|BỊ|bị|ひ|こうむる・おおう・かぶる|被る~かぶる~Đội;被害~ひがい~Thiệt hại
N2|技|KỸ|kỹ thuật|ぎ|わざ|演技~えんぎ~Diễn xuất;技師~ぎし~Kỹ sư
N2|低|ĐÊ|thấp|てい|ひくい・ひくめる・ひくまる|低い~ひくい~Thấp;最低~さいてい~Thấp nhất
N2|復|PHỤC|phục hồi|ふく|また|回復~かいふく~Hồi phục;往復~おうふく~Khứ hồi
N2|移|DI|di chuyển|い|うつる・うつす|移る~うつる~Chuyển (chỗ);移動~いどう~Di chuyển
N2|個|CÁ|cái, cá nhân|こ・か||～個~～こ~～ cái (đồ nhỏ);個人~こじん~Cá nhân
N2|門|MÔN|cổng|もん|かど・と|専門~せんもん~Chuyên môn;正門~せいもん~Cổng chính
N2|課|KHOÁ|bài, phòng ban|か||課程~かてい~Chương trình học;課税~かぜい~Đánh thuế
N2|脳|NÃO|não|のう・どう|のうずる|頭脳~ずのう~Đầu óc, trí tuệ
N2|極|CỰC|cực|きょく・ごく|きわめる・きわまる・きわまり|南極~なんきょく~Nam Cực;北極~ほっきょく~Bắc Cực
N2|含|HÀM|bao gồm|がん|ふくむ・ふくめる|含める~ふくめる~Bao gồm
N2|蔵|TÀNG|kho|ぞう・そう|くら・おさめる・かくれる|冷蔵庫~れいぞうこ~Tủ lạnh;貯蔵~ちょぞう~Tích trữ, bảo quản
N2|量|LƯỢNG|lượng|りょう|はかる|量る~はかる~Cân, đo (lượng);重量~じゅうりょう~Trọng lượng
N2|型|HÌNH|khuôn, kiểu|けい|かた・がた|典型~てんけい~Điển hình
N2|況|HUỐNG|tình hình|きょう|まして・いわんや・おもむき|状況~じょうきょう~Tình hình;好況~こうきょう~Kinh tế khởi sắc
N2|針|CHÂM|kim|しん|はり|針路~しんろ~Hướng đi;針金~はりがね~Dây kẽm
N2|専|CHUYÊN|chuyên|せん|もっぱら|専門~せんもん~Chuyên môn;専攻~せんこう~Chuyên ngành
N2|谷|CỐC|thung lũng|こく|たに・きわまる|谷~たに~Thung lũng
N2|史|SỬ|lịch sử|し||歴史~れきし~Lịch sử;女史~じょし~Bà (tôn xưng)
N2|階|GIAI|tầng|かい|きざはし|～階~～かい~～ Tầng;階段~かいだん~Cầu thang
N2|管|QUẢN|ống, quản lý|かん|くだ|血管~けっかん~Mạch máu
N2|兵|BINH|lính|へい・ひょう|つわもの|兵隊~へいたい~Binh lính
N2|接|TIẾP|tiếp xúc|せつ・しょう|つぐ|接ぐ~つぐ~Nối, ghép;応接~おうせつ~Tiếp khách
N2|細|TẾ|nhỏ, mảnh|さい|ほそい・ほそる・こまか|細い~ほそい~Thon, mảnh;細かい~こまかい~Nhỏ, chi tiết
N2|効|HIỆU|hiệu quả|こう|きく・ききめ・ならう|効く~きく~Có hiệu quả;有効~ゆうこう~Có hiệu lực
N2|丸|HOÀN|tròn|がん|まる・まるめる・まるい|丸い・円い~まるい~Tròn
N2|湾|LOAN|vịnh|わん|いりえ|湾~わん~Vịnh
N2|録|LỤC|ghi lại|ろく|しるす・とる|録音~ろくおん~Ghi âm
N2|省|TỈNH|bộ, tiết kiệm|せい・しょう|かえりみる・はぶく|省略~しょうりゃく~Lược bỏ;省く~はぶく~Lược bỏ
N2|旧|CỰU|cũ|きゅう|ふるい・もと|復旧~ふっきゅう~Khôi phục;旧知~きゅうち~Người quen cũ
N2|橋|KIỀU|cầu|きょう|はし|鉄橋~てっきょう~Cầu sắt
N2|岸|NGẠN|bờ|がん|きし|海岸~かいがん~Bờ biển
N2|周|CHU|chu vi, xung quanh|しゅう|まわり|周り~まわり~Xung quanh;周囲~しゅうい~Xung quanh, chu vi
N2|材|TÀI|vật liệu|ざい||材木~ざいもく~Gỗ xây dựng;木材~もくざい~Gỗ
N2|戸|HỘ|cửa|こ|と|雨戸~あまど~Cửa chớp chắn mưa;井戸~いど~Giếng nước
N2|央|ƯƠNG|trung tâm|おう||中央~ちゅうおう~Trung tâm
N2|券|KHOÁN|vé|けん||回数券~かいすうけん~Vé nhiều lượt
N2|編|BIÊN|biên soạn, đan|へん|あむ・あみ|編む~あむ~Đan;短編~たんぺん~Truyện ngắn, phim ngắn
N2|捜|SẢO|tìm kiếm|そう・しゅ・しゅう|さがす|捜査~そうさ~Điều tra;捜す~さがす~Tìm kiếm
N2|竹|TRÚC|tre|ちく|たけ|竹~たけ~Tre
N2|超|SIÊU|siêu, vượt|ちょう|こえる・こす|超す~こす~Vượt quá;超える~こえる~Vượt quá
N2|並|TINH|xếp hàng|へい・ほう|なみ・ならべる|並ぶ~ならぶ~Xếp hàng;並木~なみき~Hàng cây
N2|療|LIỆU|trị liệu|りょう||医療~いりょう~Y tế;治療~ちりょう~Điều trị
N2|採|THÁI|hái, tuyển|さい|とる|採集~さいしゅう~Thu thập;採点~さいてん~Chấm điểm
N2|森|SÂM|rừng|しん|もり|森林~しんりん~Rừng
N2|競|CẠNH|cạnh tranh|きょう・けい|きそう・せる・くらべる|競争~きょうそう~Cạnh tranh;競技~きょうぎ~Thi đấu
N2|介|GIỚI|giới thiệu|かい||厄介~やっかい~Phiền toái
N2|根|CĂN|rễ|こん|ね|屋根~やね~Mái nhà;羽根~はね~Lông vũ
N2|販|PHIẾN|bán|はん||販売~はんばい~Bán hàng
N2|歴|LỊCH|lịch sử, trải qua|れき・れっき||歴史~れきし~Lịch sử;学歴~がくれき~Học vấn
N2|将|TƯƠNG|tướng, sắp|しょう・そう|まさに・はた・まさ|将来~しょうらい~Tương lai;将棋~しょうぎ~Cờ shogi
N2|幅|BỨC|bề rộng|ふく|はば|大幅~おおはば~Mạnh;幅~はば~Chiều rộng
N2|般|BÀN|chung, bàn|はん||一般~いっぱん~Thông thường;全般~ぜんぱん~Toàn bộ, nói chung
N2|貿|MẬU|mậu dịch|ぼう||貿易~ぼうえき~Mậu dịch
N2|講|GIẢNG|giảng|こう||講堂~こうどう~Giảng đường;講義~こうぎ~Bài giảng
N2|林|LÂM|rừng thưa|りん|はやし|山林~さんりん~Rừng núi;森林~しんりん~Rừng
N2|装|TRANG|trang phục, lắp|そう・しょう|よそおう・よそおい|装置~そうち~Thiết bị;服装~ふくそう~Trang phục
N2|諸|CHƯ|các, nhiều|しょ|もろ|諸～~しょ～~～ Các
N2|劇|KỊCH|kịch|げき||劇場~げきじょう~Nhà hát;悲劇~ひげき~Bi kịch
N2|河|HÀ|sông|か|かわ|川・河~かわ~Sông;運河~うんが~Kênh đào
N2|航|HÀNG|hàng hải|こう||航空~こうくう~Hàng không;航海~こうかい~Hàng hải
N2|鉄|THIẾT|sắt|てつ|くろがね|地下鉄~ちかてつ~Tàu điện ngầm;鉄道~てつどう~Đường sắt
N2|児|NHI|nhi đồng|じ・に・げい|こ・っこ|児童~じどう~Nhi đồng;育児~いくじ~Nuôi dạy con
N2|禁|CẤM|cấm|きん||禁煙~きんえん~Cấm hút thuốc
N2|印|ẤN|dấu|いん|しるし・じるし・しるす|印刷~いんさつ~In ấn;印象~いんしょう~Ấn tượng
N2|逆|NGHỊCH|ngược|ぎゃく・げき|さか・さかさ・さからう|逆らう~さからう~Chống lại;逆さ~さかさ~Ngược, lộn ngược
N2|換|HOÁN|đổi|かん|かえる・かわる|乗り換える~のりかえる~Đổi tàu, chuyển xe;換える~かえる~Đổi
N2|久|CỬU|lâu|きゅう・く|ひさしい|久しぶり~ひさしぶり~Lâu rồi mới;永久~えいきゅう~Vĩnh viễn
N2|短|ĐOẢN|ngắn|たん|みじかい|短～~たん～~～ Ngắn;短期~たんき~Ngắn hạn
N2|油|DU|dầu|ゆ・ゆう|あぶら|醤油~しょうゆ~Xì dầu;石油~せきゆ~Dầu mỏ
N2|暴|BẠO|bạo lực|ぼう・ばく|あばく・あばれる|乱暴~らんぼう~Thô bạo;暴れる~あばれる~Quậy phá, hung hăng
N2|輪|LUÂN|bánh xe, vòng|りん|わ|指輪~ゆびわ~Nhẫn;車輪~しゃりん~Bánh xe
N2|占|CHIẾM|chiếm, bói|せん|しめる・うらなう|占める~しめる~Chiếm;占う~うらなう~Bói toán
N2|植|THỰC|trồng|しょく|うえる・うわる|植える~うえる~Trồng;植物~しょくぶつ~Thực vật
N2|清|THANH|trong sạch|せい・しょう・しん|きよい・きよまる・きよめる|清む~すむ~Trong sạch;清潔~せいけつ~Sạch sẽ
N2|倍|BỘI|gấp đôi|ばい||倍率~ばいりつ~Tỷ lệ chọi;倍~ばい~Gấp đôi
N2|均|QUÂN|đều|きん|ならす|平均~へいきん~Trung bình
N2|億|ỨC|trăm triệu|おく||億~おく~Trăm triệu
N2|圧|ÁP|áp lực|あつ・えん・おう|おす・へす・おさえる|圧縮~あっしゅく~Nén, ép;気圧~きあつ~Khí áp
N2|芸|VÂN|nghệ thuật|げい・うん|うえる・のり・わざ|芸術~げいじゅつ~Nghệ thuật;園芸~えんげい~Làm vườn
N2|署|THỬ|cơ quan, ký tên|しょ||署名~しょめい~Chữ ký;消防署~しょうぼうしょ~Trạm cứu hỏa
N2|伸|THÂN|duỗi, kéo dài|しん|のびる・のばす・のべる|伸ばす~のばす~Kéo dài;伸びる~のびる~Dài ra
N2|停|ĐÌNH|dừng|てい|とめる・とまる|停留所~ていりゅうじょ~Điểm dừng xe buýt;停車~ていしゃ~Dừng xe
N2|爆|BỘC|nổ|ばく|はぜる|爆発~ばくはつ~Nổ
N2|陸|LỤC|lục địa|りく・ろく|おか|大陸~たいりく~Lục địa
N2|玉|NGỌC|ngọc, viên|ぎょく|たま・だま|玉掛け~たまかけ~Móc cẩu;玉~たま~Quả cầu
N2|波|BA|sóng|は|なみ|電波~でんぱ~Sóng điện
N2|帯|ĐỚI|đai, vùng|たい|おびる・おび|一帯~いったい~Cả vùng;熱帯~ねったい~Nhiệt đới
N2|延|DIÊN|kéo dài, hoãn|えん|のびる・のべる・のべ|延ばす~のばす~Kéo dài;延びる~のびる~Bị kéo dài
N2|羽|VŨ|lông vũ|う|は・わ・はね|羽根~はね~Lông vũ;～羽~～わ~～ con (chim, thỏ)
N2|固|CỐ|cứng|こ|かためる・かたまる・かたまり|堅・硬・固い~かたい~Cứng;固まる~かたまる~Đông cứng, cứng lại
N2|則|TẮC|quy tắc|そく|のっとる|法則~ほうそく~Định luật;不規則~ふきそく~Không đều đặn
N2|乱|LOẠN|loạn|らん・ろん|みだれる・みだる・みだす|混乱~こんらん~Hỗn loạn;乱暴~らんぼう~Thô bạo
N2|普|PHỔ|phổ biến|ふ|あまねく・あまねし|普通~ふつう~Bình thường;普段~ふだん~Thường ngày
N2|測|TRẮC|đo|そく|はかる|予測~よそく~Dự đoán;観測~かんそく~Quan sát, đo đạc
N2|豊|PHONG|phong phú|ほう・ぶ|ゆたか・とよ|豊か~ゆたか~Phong phú, giàu;豊富~ほうふ~Phong phú
N2|厚|HẬU|dày|こう|あつい・あか|厚い~あつい~Dày;厚かましい~あつかましい~Trơ trẽn, mặt dày
N2|齢|LINH|tuổi tác|れい|よわい・とし|年齢~ねんれい~Tuổi tác
N2|囲|VY|bao quanh|い|かこむ・かこう・かこい|周囲~しゅうい~Xung quanh, chu vi;囲む~かこむ~Bao quanh
N2|卒|TỐT|tốt nghiệp|そつ・しゅつ|そっする・おえる・おわる|卒業~そつぎょう~Tốt nghiệp;卒直~そっちょく~Thẳng thắn
N2|略|LƯỢC|lược bớt|りゃく|ほぼ・はぶく・おかす|省略~しょうりゃく~Lược bỏ;略す~りゃくす~Viết tắt, lược bỏ
N2|承|THỪA|đồng ý, tiếp nhận|しょう・じょう|うけたまわる・うける|承る~うけたまわる~(khiêm) nghe, nhận (yêu cầu)
N2|順|THUẬN|thứ tự|じゅん||順調~じゅんちょう~Thuận lợi;順番~じゅんばん~Lượt, thứ tự
N2|岩|NHAM|đá tảng|がん|いわ|溶岩~ようがん~Dung nham
N2|練|LUYỆN|luyện tập|れん|ねる・ねり|訓練~くんれん~Huấn luyện
N2|軽|CHÍ|nhẹ|けい・きょう・きん|かるい・かろやか・かろんじる|軽い~かるい~Nhẹ
N2|了|LIỄU|xong|りょう||完了~かんりょう~Hoàn thành
N2|庁|SẢNH|sảnh, cơ quan|ちょう・てい|やくしょ|～庁~～ちょう~～ Cục , sở;官庁~かんちょう~Cơ quan nhà nước
N2|城|THÀNH|lâu đài|じょう・せい|しろ|城下~じょうか~Vùng quanh thành;城~しろ~Lâu đài
N2|患|HOẠN|bệnh nhân|かん|わずらう|患者~かんじゃ~Bệnh nhân
N2|層|TẰNG|tầng lớp|そう||一層~いっそう~Càng thêm;高層~こうそう~Cao tầng
N2|版|BẢN|bản in|はん||出版~しゅっぱん~Xuất bản
N2|令|LỆNH|lệnh|れい||命令~めいれい~Mệnh lệnh;指令~しれい~Chỉ lệnh
N2|角|GIÁC|góc, sừng|かく|かど・つの|四角~しかく~Hình vuông;角度~かくど~Góc độ
N2|絡|LẠC|liên lạc|らく|からむ・からまる|絡む~からむ~Quấn vào;連絡~れんらく~Liên lạc
N2|損|TỔN|tổn thất|そん|そこなう|損害~そんがい~Thiệt hại;損得~そんとく~Lời lỗ
N2|募|MỘ|tuyển, quyên|ぼ|つのる|募集~ぼしゅう~Tuyển
N2|裏|LÝ|mặt sau|り|うら|裏切る~うらぎる~Phản bội;裏口~うらぐち~Cửa sau
N2|仏|PHẬT|Phật, nước Pháp|ぶつ・ふつ|ほとけ|仏像~ぶつぞう~Tượng Phật;仏~ほとけ~Phật
N2|績|TÍCH|thành tích|せき||成績~せいせき~Thành tích;功績~こうせき~Công lao
N2|築|TRÚC|xây đắp|ちく|きずく|建築~けんちく~Kiến trúc;築く~きずく~Xây dựng
N2|貨|HOÁ|hàng hóa|か|たから|硬貨~こうか~Đồng xu;通貨~つうか~Tiền tệ
N2|混|HỖN|trộn, đông|こん|まじる・まじり・まざる|混雑~こんざつ~Đông đúc;混乱~こんらん~Hỗn loạn
N2|昇|THĂNG|lên, thăng|しょう|のぼる|昇る~のぼる~Mọc, lên
N2|池|TRÌ|ao|ち|いけ|電池~でんち~Pin;乾電池~かんでんち~Pin khô
N2|血|HUYẾT|máu|けつ|ち|血液~けつえき~Máu;血管~けっかん~Mạch máu
N2|温|ÔN|ấm|おん|あたたか・あたたかい・あたたまる|温い~ぬるい~Âm ấm, nguội;温暖~おんだん~Ấm áp
N2|季|QUÝ|mùa|き||季節~きせつ~Mùa;四季~しき~Bốn mùa
N2|星|TINH|ngôi sao|せい・しょう|ほし・ぼし|衛星~えいせい~Vệ tinh
N2|永|VĨNH|vĩnh viễn|えい|ながい|永遠~えいえん~Vĩnh cửu;永久~えいきゅう~Vĩnh viễn
N2|著|TRƯỚC|tác giả, rõ rệt|ちょ・ちゃく|あらわす・いちじるしい|著す~あらわす~Viết (sách);著者~ちょしゃ~Tác giả
N2|誌|CHÍ|tạp chí|し||雑誌~ざっし~Tạp chí
N2|庫|KHỐ|kho|こ・く|くら|冷蔵庫~れいぞうこ~Tủ lạnh;金庫~きんこ~Két sắt
N2|刊|SAN|xuất bản|かん||刊行~かんこう~Phát hành;季刊~きかん~Ra theo quý
N2|像|TƯỢNG|tượng, hình ảnh|ぞう||想像~そうぞう~Tưởng tượng
N2|香|HƯƠNG|hương|こう・きょう|か・かおり・かおる|香り~かおり~Hương thơm;香水~こうすい~Nước hoa
N2|坂|PHẢN|dốc|はん|さか|坂~さか~Con dốc
N2|底|ĐỂ|đáy|てい|そこ|徹底~てってい~Triệt để;根底~こんてい~Nền tảng
N2|布|BỐ|vải|ふ|ぬの|財布~さいふ~Ví;布団~ふとん~Chăn đệm futon
N2|寺|TỰ|chùa|じ|てら|～寺~～じ~～ Chùa;寺院~じいん~Chùa chiền
N2|宇|VŨ|vũ trụ|う||宇宙~うちゅう~Vũ trụ
N2|巨|CỰ|khổng lồ|きょ||巨大~きょだい~Khổng lồ
N2|震|CHẤN|rung, động đất|しん|ふるう・ふるえる|震える~ふるえる~Run
N2|希|HY|hy vọng|き・け|まれ|希望~きぼう~Hy vọng
N2|触|XÚC|chạm|しょく|ふれる・さわる・さわ|触る~さわる~Sờ, chạm;触れる~ふれる~Chạm
N2|依|Y|dựa vào|い・え|よる|依然~いぜん~Vẫn như cũ
N2|籍|TỊCH|hộ tịch|せき||国籍~こくせき~Quốc tịch;書籍~しょせき~Sách vở
N2|汚|Ô|bẩn|お|けがす・けがれる・けがらわしい|汚い~きたない~Bẩn;汚れる~よごれる~Bị bẩn
N2|枚|MAI|tờ, tấm|まい・ばい||～枚~～まい~～ tờ, tấm;枚数~まいすう~Số tờ
N2|複|PHỨC|phức, kép|ふく||複写~ふくしゃ~Sao chép;複数~ふくすう~Số nhiều
N2|郵|BƯU|bưu điện|ゆう||郵便~ゆうびん~Bưu điện, thư;郵送~ゆうそう~Gửi bưu điện
N2|仲|TRỌNG|quan hệ, giữa|ちゅう|なか|仲間~なかま~Bạn bè, đồng đội;仲直り~なかなおり~Làm lành
N2|栄|VINH|vinh|えい・よう|さかえる・はえ・ばえ|栄養~えいよう~Dinh dưỡng
N2|札|TRÁT|thẻ, tiền giấy|さつ|ふだ|名札~なふだ~Bảng tên;改札~かいさつ~Cổng soát vé
N2|板|BẢN|tấm ván|はん・ばん|いた|黒板~こくばん~Bảng đen;看板~かんばん~Biển hiệu
N2|骨|CỐT|xương|こつ|ほね|骨折~こっせつ~Gãy xương
N2|傾|KHUYNH|nghiêng|けい|かたむく・かたむける・かたぶく|傾く~かたむく~Nghiêng;傾らか~なだらか~Thoai thoải
N2|届|GIỚI|gửi đến|かい|とどける・とどけ・とどく|届く~とどく~Được gửi tới;届ける~とどける~Chuyển tới
N2|巻|QUYỂN|cuộn, tập|かん・けん|まく・まき|巻く~まく~Cuộn;～巻~～かん~～ Tập (sách)
N2|燃|NHIÊN|cháy|ねん|もえる・もやす・もす|燃える~もえる~Cháy;燃やす~もやす~Đốt
N2|跡|TÍCH|dấu vết|せき|あと|足跡~あしあと~Dấu chân
N2|包|BAO|gói|ほう|つつむ・くるむ|包む~つつむ~Gói, bọc;小包~こづつみ~Bưu kiện
N2|駐|TRÚ|đóng quân, đỗ|ちゅう||駐車場~ちゅうしゃじょう~Bãi đỗ xe;駐車~ちゅうしゃ~Đỗ xe
N2|弱|NHƯỢC|yếu|じゃく|よわい・よわる・よわまる|弱い~よわい~Yếu;弱まる~よわまる~Yếu đi
N2|紹|THIỆU|giới thiệu|しょう||紹介~しょうかい~Giới thiệu
N2|雇|CỐ|thuê|こ|やとう|雇う~やとう~Thuê (người)
N2|替|THẾ|thay|たい|かえる・かえ・かわる|取り替える~とりかえる~Thay thế, đổi;替える~かえる~Thay, đổi
N2|預|DỰ|gửi, ký thác|よ|あずける・あずかる|預かる~あずかる~Giữ hộ
N2|焼|THIÊU|nướng, đốt|しょう|やく・やき|焼く~やく~Nướng;焼ける~やける~Bị cháy
N2|簡|GIẢN|đơn giản|かん・けん|えらぶ・ふだ|簡易~かんい~Đơn giản;簡潔~かんけつ~Ngắn gọn
N2|章|CHƯƠNG|chương|しょう||文章~ぶんしょう~Câu văn, bài văn
N2|臓|TẠNG|nội tạng|ぞう|はらわた|心臓~しんぞう~Tim
N2|律|LUẬT|luật|りつ・りち・れつ||法律~ほうりつ~Pháp luật;規律~きりつ~Kỷ luật
N2|贈|TẶNG|tặng|ぞう・そう|おくる|贈り物~おくりもの~Quà tặng;贈る~おくる~Tặng
N2|照|CHIẾU|chiếu sáng|しょう|てる・てらす・てれる|対照~たいしょう~Đối chiếu;照る~てる~Chiếu (nắng)
N2|薄|BẠC|mỏng, nhạt|はく|うすい・うす|薄い~うすい~Mỏng;薄暗い~うすぐらい~Mờ tối
N2|群|QUẦN|bầy, nhóm|ぐん|むれる・むれ・むら|群れ~むれ~Đàn, bầy
N2|秒|MIỂU|giây|びょう||秒~びょう~Giây
N2|奥|ÁO|sâu bên trong|おう|おく・おくまる・くま|奥さん~おくさん~Vợ (người khác)
N2|詰|CẬT|nhồi, nhét|きつ・きち|つめる・つめ・づめ|詰める~つめる~Nhồi;缶詰~かんづめ~Đồ hộp
N2|双|SONG|đôi|そう|ふた・たぐい・ならぶ|双子~ふたご~Sinh đôi
N2|刺|THÍCH|đâm|し|さす・ささる・さし|刺激~しげき~Kích thích;刺す~さす~Đâm
N2|純|THUẦN|thuần khiết|じゅん||純情~じゅんじょう~Ngây thơ, trong sáng;純粋~じゅんすい~Thuần khiết
N2|翌|DỰC|hôm sau|よく||翌～~よく～~～ tiếp theo
N2|快|KHOÁI|vui, sảng khoái|かい|こころよい|快適~かいてき~Dễ chịu;愉快~ゆかい~Vui vẻ
N2|片|PHIẾN|mảnh, một bên|へん|かた|片仮名~かたかな~Katakana;片道~かたみち~Một chiều
N2|敬|KÍNH|kính|けい・きょう|うやまう|敬意~けいい~Kính trọng;尊敬~そんけい~Kính trọng
N2|悩|NÃO|phiền não|のう|なやむ・なやます・なやましい|悩む~なやむ~Phiền não
N2|泉|TUYỀN|suối|せん|いずみ|温泉~おんせん~Suối nước nóng
N2|皮|BÌ|da|ひ|かわ|毛皮~けがわ~Lông thú;皮肉~ひにく~Mỉa mai
N2|漁|NGƯ|đánh cá|ぎょ・りょう|あさる|漁業~ぎょぎょう~Ngư nghiệp;漁師~りょうし~Ngư dân
N2|荒|HOANG|hoang|こう|あらい・あら・あれる|荒廃~こうはい~Hoang tàn;荒い~あらい~Thô bạo, dữ dội
N2|貯|TRỮ|tích trữ|ちょ|ためる・たくわえる|貯金~ちょきん~Tiền tiết kiệm;貯蔵~ちょぞう~Tích trữ, bảo quản
N2|硬|NGẠNH|cứng|こう|かたい|堅・硬・固い~かたい~Cứng;硬い~かたい~Cứng
N2|埋|MAI|chôn|まい|うめる・うまる・うもれる|埋める~うめる~Chôn;埋まる~うまる~Bị chôn
N2|柱|TRỤ|cột|ちゅう|はしら|電柱~でんちゅう~Cột điện
N2|祭|SÁI|lễ hội|さい|まつる・まつり|お祭り~おまつり~Lễ hội;祭日~さいじつ~Ngày lễ
N2|袋|ĐẠI|túi|たい・だい|ふくろ|手袋~てぶくろ~Găng tay;足袋~たび~Tất tabi
N2|筆|BÚT|bút|ひつ|ふで|鉛筆~えんぴつ~Bút chì;万年筆~まんねんひつ~Bút máy
N2|訓|HUẤN|huấn luyện|くん・きん|おしえる・よむ・くんずる|訓練~くんれん~Huấn luyện
N2|浴|DỤC|tắm|よく|あびる・あびせる|浴衣~ゆかた~Áo yukata;海水浴~かいすいよく~Tắm biển
N2|童|ĐỒNG|trẻ em|どう|わらべ|児童~じどう~Nhi đồng;童謡~どうよう~Đồng dao
N2|宝|BẢO|báu vật|ほう|たから|宝石~ほうせき~Đá quý
N2|封|PHONG|phong bì, niêm phong|ふう・ほう||封筒~ふうとう~Phong bì
N2|胸|HUNG|ngực|きょう|むね・むな|胸~むね~Ngực
N2|砂|SA|cát|さ・しゃ|すな|砂糖~さとう~Đường;砂漠~さばく~Sa mạc
N2|塩|DIÊM|muối|えん|しお|塩辛~しおから~Mắm muối, mặn;食塩~しょくえん~Muối ăn
N2|賢|HIỀN|hiền, khôn|けん|かしこい|賢い~かしこい~Thông minh
N2|腕|OẢN|cánh tay|わん|うで|腕前~うでまえ~Tay nghề;腕~うで~Cánh tay
N2|兆|TRIỆU|nghìn tỷ, điềm|ちょう|きざす・きざし|～兆~～ちょう~～ nghìn tỷ
N2|床|SÀNG|sàn|しょう|とこ・ゆか|床屋~とこや~Tiệm cắt tóc;起床~きしょう~Thức dậy
N2|毛|MAO|lông|もう|け|毛布~もうふ~Chăn lông;髪の毛~かみのけ~Sợi tóc
N2|緑|LỤC|xanh lá|りょく・ろく|みどり|緑~みどり~Màu xanh lá
N2|尊|TÔN|tôn kính|そん|たっとい・とうとい・たっとぶ|尊敬~そんけい~Kính trọng;尊重~そんちょう~Tôn trọng
N2|祝|CHÚC|chúc mừng|しゅく・しゅう|いわう|お祝い~おいわい~Chúc mừng;祝い~いわい~Sự chúc mừng
N2|柔|NHU|mềm|じゅう・にゅう|やわらか・やわらかい・やわ|柔道~じゅうどう~Nhu đạo;柔らかい~やわらかい~Mềm
N2|殿|ĐIỆN|điện, ngài|でん・てん|との・どの|殿様~とのさま~Lãnh chúa;宮殿~きゅうでん~Cung điện
N2|濃|NÙNG|đậm|のう|こい|濃い~こい~Đậm;濃度~のうど~Nồng độ
N2|液|DỊCH|chất lỏng|えき||血液~けつえき~Máu;液体~えきたい~Chất lỏng
N2|衣|Y|y phục|い・え|ころも・きぬ・ぎ|衣服~いふく~Quần áo;衣料~いりょう~Quần áo
N2|肩|KHIÊN|vai|けん|かた|肩~かた~Vai
N2|零|LINH|số không|れい|ぜろ・こぼす・こぼれる|零点~れいてん~Điểm không
N2|幼|ẤU|ấu thơ|よう|おさない|幼い~おさない~Ấu thơ;幼児~ようじ~Trẻ nhỏ
N2|荷|HÀ|hành lý|か|に|荷物~にもつ~Hành lý
N2|泊|BẠC|trọ lại|はく|とまる・とめる|泊まる~とまる~Trọ lại;宿泊~しゅくはく~Lưu trú
N2|黄|HOÀNG|vàng (màu)|こう・おう|き・こ|黄色~きいろ~Màu vàng;黄色い~きいろい~Vàng
N2|甘|CAM|ngọt|かん|あまい・あまえる・あまやかす|甘い~あまい~Ngọt;甘やかす~あまやかす~Nuông chiều
N2|臣|THẦN|bề tôi|しん・じん||大臣~だいじん~Bộ trưởng;総理大臣~そうりだいじん~Thủ tướng
N2|浅|THIỂN|nông, cạn|せん|あさい|浅い~あさい~Nông, cạn
N2|掃|TẢO|quét|そう・しゅ|はく|掃除~そうじ (する)~Dọn dẹp;掃く~はく~Quét
N2|雲|VÂN|mây|うん|くも・ぐも|雲~くも~Mây
N2|掘|QUẬT|đào|くつ|ほる|掘る~ほる~Đào
N2|捨|XẢ|vứt|しゃ|すてる|四捨五入~ししゃごにゅう~Làm tròn số
N2|軟|NHUYỄN|mềm|なん|やわらか・やわらかい|軟らかい~やわらかい~Mềm
N2|沈|THẨM|chìm|ちん・じん|しずむ・しずめる|沈む~しずむ~Chìm
N2|凍|ĐÔNG|đông lạnh|とう|こおる・こごえる・こごる|凍る~こおる~Đóng băng;冷凍~れいとう~Đông lạnh
N2|乳|NHŨ|sữa|にゅう|ちち・ち|牛乳~ぎゅうにゅう~Sữa bò
N2|恋|LUYẾN|yêu đương|れん|こう・こい・こいしい|恋人~こいびと~Người yêu;失恋~しつれん~Thất tình
N2|紅|HỒNG|đỏ thẫm|こう・く|べに・くれない・あかい|紅茶~こうちゃ~Trà đen;口紅~くちべに~Son môi
N2|郊|GIAO|ngoại ô|こう||郊外~こうがい~Ngoại ô
N2|腰|YÊU|hông, eo|よう|こし|腰掛~こしかけ~Ghế ngồi;腰掛け~こしかけ~Ghế ngồi
N2|炭|THÁN|than|たん|すみ|石炭~せきたん~Than đá;炭鉱~たんこう~Mỏ than
N2|踊|DŨNG|nhảy múa|よう|おどる|踊る~おどる~Nhảy múa;踊り~おどり~Điệu nhảy
N2|冊|SÁCH|quyển|さつ・さく|ふみ|～冊~～さつ~～ quyển
N2|勇|DŨNG|dũng cảm|ゆう|いさむ|勇気~ゆうき~Dũng khí;勇ましい~いさましい~Dũng cảm
N2|械|GIỚI|máy móc|かい|かせ|器械~きかい~Dụng cụ, khí cụ
N2|菜|THÁI|rau|さい|な|野菜~やさい~Rau
N2|珍|TRÂN|hiếm|ちん|めずらしい・たから|珍しい~めずらしい~Hiếm
N2|卵|NOÃN|trứng|らん|たまご|卵~たまご~Trứng
N2|湖|HỒ|hồ|こ|みずうみ|湖~みずうみ~Hồ
N2|喫|KHIẾT|ăn uống, hút|きつ|のむ|喫茶店~きっさてん~Quán cà phê
N2|干|CAN|khô, phơi|かん|ほす・ほし・ぼし|干す~ほす~Phơi
N2|虫|TRÙNG|côn trùng|ちゅう・き|むし|虫歯~むしば~Sâu răng
N2|刷|LOÁT|in|さつ|する・ずり|刷る~する~In;印刷~いんさつ~In ấn
N2|湯|THANG|nước nóng|とう|ゆ|湯気~ゆげ~Hơi nước nóng;湯飲~ゆのみ~Chén trà
N2|溶|DUNG|tan chảy|よう|とける・とかす・とく|溶く~とく~Hòa tan;溶ける~とける~Tan chảy
N2|鉱|KHOÁNG|khoáng sản|こう|あらがね|鉱物~こうぶつ~Khoáng vật;炭鉱~たんこう~Mỏ than
N2|涙|LỆ|nước mắt|るい・れい|なみだ|涙~なみだ~Nước mắt
N2|匹|THẤT|con (đếm thú)|ひつ|ひき|～匹~～ひき~～ con (động vật nhỏ)
N2|孫|TÔN|cháu|そん|まご|子孫~しそん~Con cháu
N2|鋭|NHUỆ|sắc bén|えい|するどい|鋭い~するどい~Sắc bén
N2|枝|CHI|cành|し|えだ|枝~えだ~Cành cây
N2|塗|ĐỒ|sơn, bôi|と|ぬる・ぬり・まみれる|塗る~ぬる~Sơn, bôi
N2|軒|HIÊN|mái hiên, căn|けん|のき|～軒~～けん~～ căn nhà
N2|毒|ĐỘC|độc|どく||気の毒~きのどく~Tội nghiệp;消毒~しょうどく~Khử trùng
N2|叫|KHIẾU|hét|きょう|さけぶ|叫ぶ~さけぶ~Hét
N2|拝|BÁI|bái, lạy|はい|おがむ・おろがむ|拝見~はいけんする~Xem (khiêm nhường);拝む~おがむ~Cúi lạy, cầu nguyện
N2|氷|BĂNG|băng, đá|ひょう|こおり・ひ・こおる|氷~こおり~Đá (nước đá)
N2|乾|CAN|khô|かん・けん|かわく・かわかす・ほす|乾く~かわく~Khô;乾燥~かんそう~Khô
N2|棒|BỔNG|gậy|ぼう||泥棒~どろぼう~Kẻ trộm
N2|祈|KỲ|cầu nguyện|き|いのる|祈る~いのる~Cầu nguyện
N2|拾|THẬP|nhặt|しゅう・じゅう|ひろう|拾う~ひろう~Nhặt
N2|粉|PHẤN|bột|ふん|デシメートル・こ・こな|粉々~こなごな~Vỡ vụn;花粉~かふん~Phấn hoa
N2|糸|MỊCH|sợi chỉ|し|いと|毛糸~けいと~Sợi len
N2|綿|MIÊN|bông|めん|わた|木綿~もめん~Vải bông
N2|汗|HÃN|mồ hôi|かん|あせ|汗~あせ~Mồ hôi
N2|銅|ĐỒNG|đồng|どう|あかがね|銅貨~どうか~Đồng xu
N2|湿|THẤP|ẩm|しつ・しゅう|しめる・しめす・うるおう|湿気~しっけ~Hơi ẩm;湿度~しつど~Độ ẩm
N2|瓶|BÌNH|chai, lọ|びん|かめ|花瓶~かびん~Bình hoa;瓶詰~びんづめ~Đóng chai
N2|咲|TIẾU|nở|しょう|さく・ざき|咲く~さく~Nở (hoa)
N2|召|TRIỆU|gọi, triệu|しょう|めす|召し上がる~めしあがる~Ăn, uống (tôn kính)
N2|缶|PHŨ|lon|かん|かま|缶詰~かんづめ~Đồ hộp
N2|隻|CHÍCH|chiếc (thuyền)|せき||一隻~いっせき~Một chiếc (tàu);隻眼~せきがん~Một mắt, con mắt tinh đời
N2|脂|CHI|mỡ|し|あぶら|脂肪~しぼう~Mỡ
N2|蒸|CHƯNG|hấp, hơi|じょう・せい|むす・むれる・むらす|蒸す~むす~Hấp;蒸し暑い~むしあつい~Oi bức
N2|肌|CƠ|da|き|はだ|肌着~はだぎ~Đồ lót
N2|耕|CANH|cày|こう|たがやす|耕地~こうち~Đất canh tác;耕す~たがやす~Cày xới
N2|鈍|ĐỘN|cùn, chậm|どん|にぶい・にぶる・にぶ|鈍い~にぶい~Cùn, chậm chạp
N2|泥|NỄ|bùn|でい・ない・で|どろ・なずむ|泥棒~どろぼう~Kẻ trộm
N2|隅|NGUNG|góc|ぐう|すみ|隅~すみ~Góc
N2|灯|ĐĂNG|đèn|とう|ひ・ほ・ともしび|電灯~でんとう~Đèn điện;灯台~とうだい~Hải đăng
N2|辛|TÂN|cay|しん|からい・つらい・づらい|辛い~からい~Cay;塩辛~しおから~Mắm muối, mặn
N2|磨|MA|mài, đánh bóng|ま|みがく・する|磨く~みがく~Đánh (răng);歯磨き~はみがき~Đánh răng, kem đánh răng
N2|麦|MẠCH|lúa mì|ばく|むぎ|小麦~こむぎ~Lúa mì;蕎麦~そば~Mì soba
N2|姓|TÍNH|họ|せい・しょう||姓名~せいめい~Họ tên
N2|筒|ĐỒNG|ống|とう|つつ|封筒~ふうとう~Phong bì;水筒~すいとう~Bình nước
N2|鼻|TỴ|mũi|び|はな|耳鼻科~じびか~Khoa tai mũi;鼻~はな~Mũi
N2|粒|LẠP|hạt|りゅう|つぶ|粒~つぶ~Hạt
N2|詞|TỪ|từ ngữ|し|ことば|名詞~めいし~Danh từ;動詞~どうし~Động từ
N2|胃|VỊ|dạ dày|い||胃~い~Dạ dày
N2|畳|ĐIỆP|chiếu tatami|じょう・ちょう|たたむ・たたみ・かさなる|畳む~たたむ~Gấp;～畳~～じょう~～ chiếu tatami
N2|机|CƠ|bàn|き|つくえ|机~つくえ~Bàn
N2|膚|PHU|da|ふ|はだ|皮膚~ひふ~Da
N2|濯|TRẠC|giặt|たく|すすぐ・ゆすぐ|洗濯~せんたく~Giặt giũ
N2|塔|THÁP|tháp|とう||塔~とう~Tháp
N2|沸|PHÍ|sôi|ふつ|わく・わかす|沸く~わく~Sôi;沸かす~わかす~Đun sôi
N2|灰|HÔI|tro|かい|はい|灰皿~はいざら~Gạt tàn;灰色~はいいろ~Màu xám
N2|菓|QUẢ|bánh kẹo|か||お菓子~おかし~Bánh kẹo;菓子~かし~Bánh kẹo
N2|帽|MẠO|mũ|ぼう・もう|ずきん・おおう|帽子~ぼうし~Mũ
N2|枯|KHÔ|khô héo|こ|かれる・からす|枯れる~かれる~Khô héo
N2|涼|LƯƠNG|mát|りょう|すずしい・すずむ・すずやか|涼む~すずむ~Hóng mát
N2|舟|CHU|thuyền nhỏ|しゅう|ふね・ふな・ぶね|舟~ふね~Thuyền
N2|貝|BỐI|vỏ sò|ばい|かい|貝殻~かいがら~Vỏ sò;貝~かい~Sò
N2|符|BỒ|ký hiệu, vé|ふ||符号~ふごう~Ký hiệu, dấu
N2|憎|TĂNG|ghét|ぞう|にくむ・にくい・にくらしい|憎い~にくい~Đáng ghét;憎む~にくむ~Căm ghét
N2|皿|MÃNH|đĩa|べい|さら|お皿~おさら~Đĩa;灰皿~はいざら~Gạt tàn
N2|肯|KHẲNG|đồng ý|こう|がえんじる|肯定~こうてい~Khẳng định
N2|燥|TÁO|khô|そう|はしゃぐ|乾燥~かんそう~Khô
N2|畜|SÚC|gia súc|ちく||牧畜~ぼくちく~Chăn nuôi
N2|挟|HIỆP|kẹp|きょう・しょう|はさむ・はさまる・わきばさむ|挟む~はさむ~Kẹp;挟まる~はさまる~Bị kẹp
N2|曇|ĐÀM|trời âm u|どん|くもる|曇り~くもり~Trời nhiều mây;曇る~くもる~Trời nhiều mây
N2|滴|CHÍCH|giọt|てき|しずく・したたる|～滴~～てき~～ giọt;水滴~すいてき~Giọt nước
N2|伺|TÝ|hỏi thăm (khiêm nhường)|し|うかがう|伺う~うかがう~Hỏi
N1|氏|THỊ|ông, họ|し|うじ|氏名~しめい~Họ tên
N1|統|THỐNG|thống nhất|とう|すべる・ほびる|伝統~でんとう~Truyền thống;大統領~だいとうりょう~Tổng thống
N1|保|BẢO|bảo vệ, giữ|ほ・ほう|たもつ|保証~ほしょう~Bảo hành, bảo đảm;保護~ほご~Bảo vệ
N1|第|ĐỆ|thứ (thứ tự)|だい・てい||次第~しだい~Thứ tự;第～~だい～~～ Thứ
N1|結|KẾT|kết, buộc|けつ・けち|むすぶ・ゆう・ゆわえる|結構~けっこう~Khá;結婚~けっこん (する)~Kết hôn
N1|派|PHÁI|phái|は||派手~はで~Lòe loẹt
N1|案|ÁN|phương án|あん|つくえ|案外~あんがい~Không ngờ;答案~とうあん~Bài thi
N1|策|SÁCH|sách lược|さく||施策~しさく~Chính sách;政策~せいさく~Chính sách
N1|基|CƠ|nền tảng|き|もと・もとい|基づく~もとづく~Dựa trên;基地~きち~Căn cứ
N1|価|GIÁ|giá|か・け|あたい|価格~かかく~Giá cả;価値~かち~Giá trị
N1|提|ĐỀ|đưa ra|てい・ちょう・だい|さげる|提供~ていきょう~Cung cấp;提携~ていけい~Hợp tác
N1|挙|CỬ|cử, nêu|きょ|あげる・あがる・こぞる|選挙~せんきょ~Bầu cử;挙げる~あげる~Đưa ra (ví dụ)
N1|応|ƯNG|ứng, đáp|おう・よう・-のう|あたる・まさに・こたえる|応援~おうえん~Cổ vũ, hỗ trợ;応じる~おうじる~Đáp ứng
N1|企|XÍ|kế hoạch, xí nghiệp|き|くわだてる・たくらむ|企業~きぎょう~Doanh nghiệp
N1|検|KIỂM|kiểm tra|けん|しらべる|検事~けんじ~Kiểm sát viên;探検~たんけん~Thám hiểm
N1|藤|ĐẰNG|cây tử đằng|とう・どう|ふじ|藤~ふじ~Cây tử đằng;葛藤~かっとう~Mâu thuẫn, giằng xé
N1|沢|DỊCH|đầm lầy|たく|さわ・うるおい・うるおす|沢山~たくさん~Nhiều;贅沢~ぜいたく~Xa xỉ
N1|裁|TÀI|xét xử, cắt|さい|たつ・さばく|裁判~さいばん~Xét xử;裁く~さばく~Xét xử
N1|証|CHỨNG|chứng|しょう|あかし|証明~しょうめい~Chứng minh;保証~ほしょう~Bảo hành, bảo đảm
N1|援|VIỆN|viện trợ|えん||援助~えんじょ~Viện trợ;応援~おうえん~Cổ vũ, hỗ trợ
N1|施|THI|thi hành|し・せ|ほどこす|施策~しさく~Chính sách;施行~しこう~Thi hành
N1|井|TĨNH|giếng|せい・しょう|い|井戸~いど~Giếng nước
N1|護|HỘ|bảo vệ|ご|まもる|看護婦~かんごふ~Y tá;保護~ほご~Bảo vệ
N1|展|TRIỂN|triển lãm|てん||展覧会~てんらんかい~Triển lãm;発展~はってん~Phát triển
N1|態|THÁI|thái độ, trạng thái|たい|わざと|形態~けいたい~Hình thái;態度~たいど~Thái độ
N1|鮮|TIÊN|tươi|せん|あざやか|新鮮~しんせん~Tươi
N1|視|THỊ|nhìn|し|みる|重視~じゅうし~Coi trọng;無視~むし~Phớt lờ
N1|条|ĐIỀU|điều khoản|じょう・ちょう・でき|えだ・すじ|～条~～じょう~～ Điều (khoản)
N1|幹|CÁN|thân cây, cán bộ|かん|みき|新幹線~しんかんせん~Tàu Shinkansen
N1|独|ĐỘC|độc lập, một mình|どく・とく|ひとり|独身~どくしん~Độc thân;独特~どくとく~Độc đáo
N1|宮|CUNG|cung điện|きゅう・ぐう・く|みや|お宮~おみや~Đền Thần đạo;宮殿~きゅうでん~Cung điện
N1|率|SUẤT|tỷ lệ|そつ・りつ・しゅつ|ひきいる|確率~かくりつ~Xác suất;率直~そっちょく~Thẳng thắn
N1|衛|VỆ|bảo vệ|えい・え||衛星~えいせい~Vệ tinh;自衛~じえい~Tự vệ
N1|張|TRƯƠNG|căng, kéo|ちょう|はる・はり・ばり|主張~しゅちょう~Chủ trương, khẳng định;引っ張る~ひっぱる~Kéo
N1|監|GIÁM|giám sát|かん||監督~かんとく~Giám sát
N1|環|HOÀN|vòng, môi trường|かん|わ|環境~かんきょう~Môi trường;循環~じゅんかん~Tuần hoàn
N1|審|THẨM|thẩm tra|しん|つまびらか・つぶさに|審判~しんぱん~Trọng tài
N1|義|NGHĨA|nghĩa|ぎ||講義~こうぎ~Bài giảng;主義~しゅぎ~Chủ nghĩa
N1|訴|TỐ|kiện|そ|うったえる|訴える~うったえる~Kiện
N1|株|CHÂU|cổ phiếu|しゅ|かぶ|株式~かぶしき~Cổ phần;株~かぶ~Cổ phiếu
N1|姿|TƯ|dáng|し|すがた|姿勢~しせい~Tư thế
N1|閣|CÁC|nội các|かく||内閣~ないかく~Nội các
N1|衆|CHÚNG|quần chúng|しゅう・しゅ|おおい|公衆~こうしゅう~Công chúng
N1|評|BÌNH|đánh giá|ひょう||批評~ひひょう~Phê bình;評判~ひょうばん~Tiếng tăm
N1|影|ẢNH|bóng|えい|かげ|撮影~さつえい~Chụp ảnh, quay phim
N1|松|TÙNG|cây thông|しょう|まつ|松~まつ~Cây thông
N1|撃|KÍCH|tấn công, bắn|げき|うつ|撃つ~うつ~Bắn;攻撃~こうげき~Tấn công
N1|佐|TÁ|trợ giúp|さ||補佐~ほさ~Trợ lý, phụ tá;大佐~たいさ~Đại tá
N1|核|HẠT|hạt nhân|かく||結核~けっかく~Bệnh lao;核~かく~Hạt nhân
N1|整|CHỈNH|chỉnh đốn|せい|ととのえる・ととのう|整数~せいすう~Số nguyên;整う~ととのう~Được chuẩn bị xong, ngăn nắp
N1|融|DUNG|dung hòa, tan|ゆう|とける・とかす|金融~きんゆう~Tài chính
N1|製|CHẾ|chế tạo|せい||～製~～せい~～ Sản xuất tại , làm bằng;製造~せいぞう~Chế tạo
N1|票|PHIẾU|phiếu|ひょう||投票~とうひょう~Bỏ phiếu
N1|渉|THIỆP|giao thiệp|しょう|わたる|交渉~こうしょう~Đàm phán;干渉~かんしょう~Va chạm
N1|響|HƯỞNG|vang|きょう|ひびく|響き~ひびき~Tiếng vang;響く~ひびく~Vang
N1|推|SUY|đẩy, suy|すい|おす|推薦~すいせん~Tiến cử;推定~すいてい~Ước tính, suy đoán
N1|請|THỈNH|thỉnh cầu|せい・しん・しょう|こう・うける|請求~せいきゅう~Yêu cầu (thanh toán)
N1|器|KHÍ|dụng cụ|き|うつわ|楽器~がっき~Nhạc cụ;器械~きかい~Dụng cụ, khí cụ
N1|士|SĨ|sĩ|し|さむらい|博士~はかせ~Tiến sĩ;同士~どうし~Cùng loại, bạn
N1|討|THẢO|thảo luận|とう|うつ|討つ~うつ~Đánh, báo thù
N1|攻|CÔNG|tấn công|こう|せめる|攻撃~こうげき~Tấn công;専攻~せんこう~Chuyên ngành
N1|崎|KHI|mũi đất|き|さき・さい・みさき|長崎~ながさき~Nagasaki;宮崎~みやざき~Miyazaki
N1|督|ĐỐC|đốc thúc|とく||監督~かんとく~Giám sát
N1|授|THỤ|truyền thụ|じゅ|さずける・さずかる|授業~じゅぎょう~Giờ học;教授~きょうじゅ~Giáo sư
N1|催|THÔI|tổ chức|さい|もようす・もよおす|催促~さいそく~Thúc giục;催し~もよおし~Sự kiện
N1|及|CẬP|đạt tới, và|きゅう|およぶ・および|及ぼす~およぼす~Gây ra (ảnh hưởng);普及~ふきゅう~Phổ cập
N1|憲|HIẾN|hiến pháp|けん||憲法~けんぽう~Hiến pháp
N1|離|LY|rời xa|り|はなれる・はなす|離婚~りこん~Ly hôn;離す~はなす~Tách ra
N1|激|KÍCH|kịch liệt|げき|はげしい|刺激~しげき~Kích thích;急激~きゅうげき~Đột ngột
N1|摘|TRÍCH|hái, chỉ ra|てき|つむ|摘む~つむ~Hái
N1|系|HỆ|hệ|けい||～系~～けい~～ Hệ , dòng;系統~けいとう~Hệ thống
N1|批|PHÊ|phê bình|ひ||批判~ひはん~Phê phán;批評~ひひょう~Phê bình
N1|郎|LANG|chàng trai|ろう・りょう|おとこ|新郎~しんろう~Chú rể;太郎~たろう~Tarō (tên nam)
N1|健|KIỆN|khỏe mạnh|けん|すこやか|健康~けんこう~Sức khỏe;保健~ほけん~Bảo vệ sức khỏe
N1|盟|MINH|đồng minh|めい||同盟~どうめい~Đồng minh;連盟~れんめい~Liên minh
N1|従|TÒNG|tuân theo|じゅう・しょう・じゅ|したがう・したがえる・より|従う~したがう~Tuân theo;従兄弟~いとこ~Anh em họ
N1|修|TU|sửa, tu|しゅう・しゅ|おさめる・おさまる|修飾~しゅうしょく~Bổ nghĩa;修繕~しゅうぜん~Sửa chữa
N1|隊|ĐỘI|đội|たい||軍隊~ぐんたい~Quân đội;兵隊~へいたい~Binh lính
N1|織|CHỨC|dệt|しょく・しき|おる・おり|織る~おる~Dệt;組織~そしき~Tổ chức
N1|拡|KHOÁC|mở rộng|かく・こう|ひろがる・ひろげる・ひろめる|拡大~かくだい~Mở rộng, phóng to;拡充~かくじゅう~Mở rộng, tăng cường
N1|故|CỐ|cố, lý do|こ|ゆえ・ふるい・もと|故郷~こきょう~Quê hương;故人~こじん~Người quá cố
N1|振|CHẤN|vung, lắc|しん|ふる・ぶる・ふり|振る~ふる~Vẫy;振興~しんこう~Chấn hưng
N1|弁|BIỆN|biện luận, cơm hộp|べん・へん|かんむり・わきまえる・わける|お弁当~おべんとう~Cơm hộp;弁当~べんとう~Cơm hộp
N1|就|TỰU|đảm nhận|しゅう・じゅ|つく・つける|就職~しゅうしょく~Tìm được việc làm;就く~つく~Nhận (chức)
N1|異|DỊ|khác|い|こと・ことなる・け|異動~いどう~Thuyên chuyển;異なる~ことなる~Khác
N1|献|HIẾN|cống hiến|けん・こん|たてまつる|貢献~こうけん~Cống hiến;献立~こんだて~Thực đơn
N1|厳|NGHIÊM|nghiêm|げん・ごん|おごそか・きびしい・いかめしい|厳しい~きびしい~Nghiêm khắc;厳重~げんじゅう~Nghiêm ngặt
N1|維|DUY|duy trì|い||繊維~せんい~Sợi;維持管理~いじかんり~Duy trì quản lý
N1|浜|BANH|bãi biển|ひん|はま|浜~はま~Bãi biển;浜辺~はまべ~Bờ biển
N1|遺|DI|di sản, để lại|い・ゆい|のこす|遺跡~いせき~Di tích
N1|塁|LỖI|lũy|るい・らい・すい|とりで|本塁~ほんるい~Gôn chủ (bóng chày);土塁~どるい~Lũy đất
N1|邦|BANG|nước, bang|ほう|くに|連邦~れんぽう~Liên bang
N1|素|TỐ|tố, nguyên chất|そ・す|もと|素晴らしい~すばらしい~Tuyệt vời;酸素~さんそ~Ôxy
N1|遣|KHIỂN|phái đi|けん|つかう・つかい・づかい|～遣い~～づかい~～ Cách dùng;小遣い~こづかい~Tiền tiêu vặt
N1|抗|KHÁNG|kháng|こう|あらがう|反抗~はんこう~Phản kháng
N1|模|MÔ|mô phỏng|も・ぼ||模様~もよう~Hoa văn
N1|雄|HÙNG|giống đực, hùng|ゆう|お・おす・おん|雄~おす~Con đực;英雄~えいゆう~Anh hùng
N1|益|ÍCH|lợi ích|えき・やく|ます|収益~しゅうえき~Lợi nhuận;有益~ゆうえき~Có ích
N1|緊|KHẨN|khẩn|きん|しめる・しまる|緊急~きんきゅう~Khẩn cấp;緊張~きんちょう~Căng thẳng
N1|標|TIÊU|tiêu chuẩn, mốc|ひょう|しるべ・しるし|標識~ひょうしき~Biển báo;標準~ひょうじゅん~Tiêu chuẩn
N1|宣|TUYÊN|tuyên bố|せん|のたまう|宣伝~せんでん~Quảng cáo
N1|昭|CHIÊU|sáng (niên hiệu)|しょう||昭和~しょうわ~Thời Shōwa
N1|廃|PHẾ|bãi bỏ|はい|すたれる・すたる|荒廃~こうはい~Hoang tàn
N1|伊|Y|Y (tên riêng)|い|かれ|伊達~だて~Phô trương, ra vẻ;伊勢~いせ~Ise
N1|江|GIANG|sông lớn|こう|え|江戸~えど~Edo (Tokyo xưa);入り江~いりえ~Vịnh nhỏ
N1|僚|LIÊU|đồng nghiệp|りょう||官僚~かんりょう~Quan chức
N1|吉|CÁT|tốt lành|きち・きつ|よし|不吉~ふきつ~Điềm gở
N1|盛|THỊNH|thịnh, đầy|せい・じょう|もる・さかる・さかん|盛ん~さかん~Thịnh vượng, sôi nổi;盛り~さかり~Đỉnh cao
N1|皇|HOÀNG|hoàng|こう・おう||天皇~てんのう~Thiên hoàng
N1|臨|LÂM|lâm thời|りん|のぞむ|臨む~のぞむ~Đối mặt;臨時~りんじ~Tạm thời, bất thường
N1|踏|ĐẠP|giẫm|とう|ふむ・ふまえる|踏む~ふむ~Giẫm, đạp;踏切~ふみきり~Chỗ chắn tàu
N1|壊|BÔI|hỏng|かい・え|こわす・こわれる・やぶる|破壊~はかい~Phá hủy;崩壊~ほうかい~Sụp đổ
N1|債|TRÁI|nợ|さい||負債~ふさい~Nợ
N1|興|HƯNG|hưng, hứng|こう・きょう|おこる・おこす|興味~きょうみ~Hứng thú;興奮~こうふん~Hưng phấn
N1|源|NGUYÊN|nguồn|げん|みなもと|資源~しげん~Tài nguyên;起源~きげん~Nguồn gốc
N1|儀|NGHI|nghi lễ|ぎ||行儀~ぎょうぎ~Cách cư xử;礼儀~れいぎ~Lễ nghi
N1|創|SÁNG|sáng tạo|そう・しょう|つくる・はじめる・きず|創造~そうぞう~Sáng tạo;創作~そうさく~Sáng tác
N1|障|CHƯỚNG|chướng ngại|しょう|さわる|保障~ほしょう~Bảo đảm;障子~しょうじ~Cửa giấy shoji
N1|継|KẾ|kế tục|けい|つぐ・まま|継ぐ~つぐ~Kế thừa;継続~けいぞく~Tiếp tục, duy trì
N1|筋|CÂN|cơ bắp, mạch|きん|すじ|筋肉~きんにく~Cơ bắp;粗筋~あらすじ~Tóm tắt nội dung
N1|闘|ĐẤU|đấu|とう|たたかう・あらそう|戦闘~せんとう~Chiến đấu;奮闘~ふんとう~Phấn đấu
N1|葬|TÁNG|tang lễ|そう|ほうむる|葬式~そうしき~Đám tang
N1|避|TỴ|tránh|ひ|さける・よける|避ける~よける~Tránh;避難~ひなん~Sơ tán
N1|司|TY|ty, quản lý|し|つかさどる|司会~しかい~Người dẫn chương trình
N1|康|KHANG|khỏe|こう||健康~けんこう~Sức khỏe
N1|善|THIỆN|thiện|ぜん|よい・いい・よく|最善~さいぜん~Tốt nhất;親善~しんぜん~Hữu nghị
N1|逮|ĐÃI|bắt|たい||逮捕~たいほ~Bắt giữ
N1|迫|BÁCH|ép, gần|はく|せまる|迫る~せまる~Đến gần, ép buộc
N1|惑|HOẶC|mê hoặc, phiền|わく|まどう|疑惑~ぎわく~Nghi ngờ;惑星~わくせい~Hành tinh
N1|崩|BĂNG|sụp đổ|ほう|くずれる・くずれ・くずす|崩す~くずす~Phá đổ;崩れる~くずれる~Sụp đổ
N1|紀|KỶ|kỷ|き||世紀~せいき~Thế kỷ
N1|聴|THÍNH|nghe|ちょう・てい|きく・ゆるす|聴覚~ちょうかく~Thính giác;聴講~ちょうこう~Dự thính
N1|脱|THOÁT|cởi, thoát|だつ|ぬぐ・ぬげる|脱ぐ~ぬぐ~Cởi (quần áo);脱線~だっせん~Trật bánh
N1|級|CẤP|cấp|きゅう||学級~がっきゅう~Lớp học;高級~こうきゅう~Cao cấp
N1|博|BÁC|bác học, triển lãm|はく・ばく||博士~はかせ~Tiến sĩ;博物館~はくぶつかん~Bảo tàng
N1|締|ĐẾ|thắt, ký kết|てい|しまる・しまり・しめる|締める~しめる~Thắt, siết chặt;締切~しめきり~Hạn chót
N1|救|CỨU|cứu|きゅう|すくう|救う~すくう~Cứu;救助~きゅうじょ~Cứu hộ
N1|執|CHẤP|chấp hành|しつ・しゅう|とる|執筆~しっぴつ~Viết (bài, sách)
N1|房|PHÒNG|phòng, chùm|ぼう|ふさ|冷房~れいぼう~Điều hòa (làm lạnh);暖房~だんぼう~Máy sưởi
N1|撤|TRIỆT|rút|てつ||撤退~てったい~Rút lui;撤回~てっかい~Rút lại
N1|削|TƯỚC|gọt, cắt giảm|さく|けずる・はつる・そぐ|削る~けずる~Gọt, cắt giảm
N1|密|MẬT|mật|みつ|ひそか|秘密~ひみつ~Bí mật
N1|措|THỐ|xử lý|そ|おく|措置~そち~Biện pháp
N1|志|CHÍ|chí|し|シリング・こころざす・こころざし|意志~いし~Ý chí;志望~しぼう~Nguyện vọng
N1|載|TÁI|đăng, chở|さい|のせる・のる|載る~のる~Được đăng;載せる~のせる~Đặt lên
N1|陣|TRẬN|trận|じん||陣営~じんえい~Phe, doanh trại;陣地~じんち~Trận địa
N1|我|NGÃ|ta|が|われ・わ・わが|我々~われわれ~Chúng tôi;我～~わが～~～ Chúng ta
N1|為|VỊ|vì, làm|い|ため・なる・なす|為る~する~Làm;所為~せい~Lỗi, tại
N1|抑|ỨC|ức chế|よく|おさえる|抑圧~よくあつ~Đàn áp;抑制~よくせい~Kiềm chế
N1|幕|MÁN|màn|まく・ばく|とばり|幕~まく~Màn
N1|染|NHIỄM|nhuộm|せん|そめる・ぞめ|汚染~おせん~Ô nhiễm;伝染~でんせん~Lây nhiễm
N1|奈|NẠI|Nại (tên riêng)|な・ない・だい|いかん・からなし|奈良~なら~Nara;奈落~ならく~Vực thẳm
N1|傷|THƯƠNG|vết thương|しょう|きず・いたむ・いためる|傷める~いためる~Làm tổn thương;火傷~やけど~Bỏng
N1|択|TRẠCH|lựa chọn|たく|えらぶ|選択~せんたく~Lựa chọn
N1|秀|TÚ|ưu tú|しゅう|ひいでる|優秀~ゆうしゅう~Ưu tú
N1|徴|TRƯNG|trưng|ちょう・ち|しるし|象徴~しょうちょう~Biểu tượng;徴収~ちょうしゅう~Thu (thuế
N1|弾|ĐÀN|đạn, đàn|だん・たん|ひく・ひき・はずむ|弾く~ひく~Chơi (đàn)
N1|償|THƯỜNG|bồi thường|しょう|つぐなう|補償~ほしょう~Bồi thường
N1|功|CÔNG|công lao|こう・く|いさお|功績~こうせき~Công lao
N1|拠|CỨ|căn cứ|きょ・こ|よる|証拠~しょうこ~Bằng chứng;根拠~こんきょ~Căn cứ
N1|秘|BÍ|bí mật|ひ|ひめる・ひそか・かくす|秘密~ひみつ~Bí mật
N1|拒|CỰ|từ chối|きょ・ご|こばむ|拒絶~きょぜつ~Cự tuyệt;拒否~きょひ~Từ chối
N1|刑|HÌNH|hình phạt|けい||刑事~けいじ~Cảnh sát hình sự
N1|塚|TRŨNG|gò đất|ちょう|つか・づか|貝塚~かいづか~Gò vỏ sò;一里塚~いちりづか~Cột mốc dặm
N1|致|TRÍ|gây ra, trí|ち|いたす|致す~いたす~Làm (khiêm nhường);一致~いっち~Nhất trí
N1|繰|SÀO|lặp lại|そう|くる|引っ繰り返す~ひっくりかえす~Lật ngược;引っ繰り返る~ひっくりかえる~Bị lật
N1|尾|VĨ|đuôi|び|お|尾~お~Đuôi
N1|描|MIÊU|vẽ|びょう|えがく・かく|描く~えがく~Vẽ, miêu tả
N1|鈴|LINH|chuông|れい・りん|すず|鈴~すず~Chuông nhỏ
N1|盤|BÀN|bàn, đĩa|ばん||基盤~きばん~Nền tảng;地盤~じばん~Nền đất
N1|項|HẠNG|hạng mục|こう|うなじ|項目~こうもく~Hạng mục
N1|喪|TANG|tang|そう|も|喪失~そうしつ~Đánh mất;喪服~もふく~Đồ tang
N1|伴|BẠN|đi cùng|はん・ばん|ともなう|伴う~ともなう~Kèm theo
N1|養|DƯỠNG|nuôi dưỡng|よう・りょう|やしなう|栄養~えいよう~Dinh dưỡng;休養~きゅうよう~Nghỉ ngơi, tĩnh dưỡng
N1|懸|HUYỀN|treo|けん・け|かける・かかる|一生懸命~いっしょうけんめい~Hết sức mình;懸命~けんめい~Hết sức, chăm chỉ
N1|街|NHAI|phố|がい・かい|まち|街角~まちかど~Góc phố
N1|契|KHẾ|khế ước|けい|ちぎる|契機~けいき~Cơ hội, bước ngoặt
N1|掲|KHẾ|đăng, treo|けい|かかげる|掲示~けいじ~Thông báo dán
N1|躍|DƯỢC|nhảy|やく|おどる|活躍~かつやく~Hoạt động tích cực, tỏa sáng
N1|棄|KHÍ|vứt bỏ|き|すてる|廃棄~はいき~Hủy bỏ;棄権~きけん~Bỏ phiếu trắng
N1|邸|ĐỂ|dinh thự|てい|やしき|邸宅~ていたく~Dinh thự
N1|縮|SÚC|co lại|しゅく|ちぢむ・ちぢまる・ちぢめる|圧縮~あっしゅく~Nén, ép;縮小~しゅくしょう~Thu nhỏ, cắt giảm
N1|還|HOÀN|hoàn trả|かん|かえる|還元~かんげん~Hoàn lại;還暦~かんれき~Sinh nhật 60 tuổi
N1|属|THUỘC|thuộc|ぞく・しょく|さかん・つく・やから|金属~きんぞく~Kim loại;附属~ふぞく~Trực thuộc
N1|慮|LỰ|lo lắng, cân nhắc|りょ|おもんぱくる・おもんぱかる|遠慮~えんりょする~Ngại, khách sáo
N1|枠|HOA|khung||わく|枠~わく~Khung;型枠~かたわく~Cốp pha
N1|恵|HUỆ|ân huệ|けい・え|めぐむ・めぐみ|知恵~ちえ~Trí tuệ;恩恵~おんけい~Ân huệ, lợi ích
N1|露|LỘ|sương, lộ|ろ・ろう|つゆ|露骨~ろこつ~Lộ liễu;暴露~ばくろ~Phơi bày
N1|沖|TRÙNG|ngoài khơi|ちゅう|おき・おきつ・ちゅうする|沖~おき~Ngoài khơi
N1|緩|HOÃN|chậm, lỏng|かん|ゆるい・ゆるやか・ゆるむ|緩い~ゆるい~Lỏng, chậm, dễ dãi
N1|節|TIẾT|tiết, đốt|せつ・せち|ふし・ぶし・のっと|季節~きせつ~Mùa;節約~せつやく~Tiết kiệm
N1|需|NHU|nhu cầu|じゅ||需要~じゅよう~Nhu cầu;必需品~ひつじゅひん~Đồ thiết yếu
N1|射|XẠ|bắn|しゃ|いる・さす・うつ|注射~ちゅうしゃ~Tiêm;射す~さす~Chiếu (ánh sáng)
N1|購|CẤU|mua|こう||購読~こうどく~Đặt mua (báo;購入~こうにゅう~Mua
N1|揮|HUY|vung, chỉ huy|き|ふるう|指揮~しき~Chỉ huy;発揮~はっき~Phát huy
N1|充|SUNG|đầy đủ|じゅう|あてる・みたす|拡充~かくじゅう~Mở rộng, tăng cường
N1|貢|CỐNG|cống hiến|こう・く|みつぐ|貢献~こうけん~Cống hiến
N1|鹿|LỘC|hươu|ろく|しか・か|馬鹿~ばか~Ngốc
N1|却|KHƯỚC|lùi, trái lại|きゃく|かえって・しりぞく・しりぞける|却って~かえって~Ngược lại, trái lại
N1|端|ĐOAN|đầu mút|たん|はし・は・はた|途端~とたん~Ngay khi;先端~せんたん~Đầu mút
N1|賃|NHẪM|tiền thuê|ちん||運賃~うんちん~Cước phí;賃金~ちんぎん~Tiền lương
N1|獲|HOẠCH|thu được|かく|える|獲物~えもの~Con mồi;獲得~かくとく~Giành được
N1|郡|QUẬN|quận, huyện|ぐん|こおり|郡~ぐん~Quận
N1|併|TÍNH|gộp|へい|あわせる|合併~がっぺい~Sáp nhập
N1|徹|TRIỆT|triệt để|てつ||徹夜~てつや~Thức trắng đêm
N1|貴|QUÝ|quý|き|たっとい・とうとい・たっとぶ|貴い~とうとい~Quý giá;貴族~きぞく~Quý tộc
N1|衝|XUNG|xung đột|しょう|つく|衝突~しょうとつ~Va chạm, xung đột
N1|焦|TIÊU|cháy xém, sốt ruột|しょう|こげる・こがす・こがれる|焦点~しょうてん~Tiêu điểm;焦がす~こがす~Làm cháy, làm khét
N1|奪|ĐOẠT|cướp|だつ|うばう|奪う~うばう~Cướp
N1|災|TAI|tai họa|さい|わざわい|火災~かさい~Hỏa hoạn;災難~さいなん~Tai họa
N1|浦|PHỐ|vịnh nhỏ|ほ|うら|浦~うら~Vịnh, bờ biển;津々浦々~つつうらうら~Khắp nơi
N1|析|TÍCH|phân tích|せき||分析~ぶんせき~Phân tích
N1|譲|NHƯỢNG|nhường|じょう|ゆずる|譲る~ゆずる~Nhường
N1|称|XƯNG|gọi, xưng|しょう|たたえる・となえる・あげる|名称~めいしょう~Tên gọi;称する~しょうする~Gọi là
N1|納|NẠP|nộp|のう・なっ・な|おさめる・おさまる|納得~なっとく~Thấu hiểu, chấp nhận;納める~おさめる~Nộp
N1|樹|THỤ|cây|じゅ|き|樹木~じゅもく~Cây cối;樹立~じゅりつ~Thiết lập
N1|挑|KHIÊU|thách thức|ちょう|いどむ|挑戦~ちょうせん~Thử thách
N1|誘|DỤ|mời, dụ|ゆう|さそう・いざなう|誘う~さそう~Rủ, mời
N1|紛|PHÂN|rối|ふん|まぎれる・まぎれ・まぎらす|紛失~ふんしつ~Đánh mất;紛争~ふんそう~Xung đột
N1|至|CHÍ|đến, cực|し|いたる|至急~しきゅう~Khẩn cấp;至る~いたる~Đến
N1|宗|TÔNG|tông giáo|しゅう・そう|むね|宗教~しゅうきょう~Tôn giáo
N1|促|XÚC|thúc giục|そく|うながす|催促~さいそく~Thúc giục
N1|慎|THẬN|thận trọng|しん|つつしむ・つつましい・つつし|慎重~しんちょう~Thận trọng
N1|控|KHỐNG|kiềm chế, ghi chú|こう|ひかえる・ひかえ|控除~こうじょ~Khấu trừ;控室~ひかえしつ~Phòng chờ
N1|智|TRÍ|trí tuệ|ち||機智~きち~Cơ trí;叡智~えいち~Trí tuệ
N1|握|ÁC|nắm|あく|にぎる|握手~あくしゅ~Bắt tay;握る~にぎる~Nắm
N1|宙|TRỤ|không trung|ちゅう||宇宙~うちゅう~Vũ trụ
N1|俊|TUẤN|tuấn tú|しゅん||俊敏~しゅんびん~Nhanh nhạy;俊足~しゅんそく~Chân chạy nhanh
N1|銭|TIỀN|tiền xu|せん・ぜん|ぜに・すき|金銭~きんせん~Tiền bạc;小銭~こぜに~Tiền lẻ
N1|渋|SÁP|chát, tắc nghẽn|じゅう・しゅう|しぶ・しぶい・しぶる|渋滞~じゅうたい~Tắc đường
N1|銃|SÚNG|súng|じゅう|つつ|銃~じゅう~Súng
N1|操|THAO|thao tác|そう・さん|みさお・あやつる|操縦~そうじゅう~Điều khiển;体操~たいそう~Thể dục
N1|携|HUỀ|mang theo|けい|たずさえる・たずさわる|提携~ていけい~Hợp tác;携わる~たずさわる~Tham gia
N1|診|CHẨN|khám bệnh|しん|みる|診る~みる~Khám (bệnh);診断~しんだん~Chẩn đoán
N1|託|THÁC|ủy thác|たく|かこつける・かこつ|委託~いたく~Ủy thác
N1|撮|TOÁT|chụp ảnh|さつ|とる・つまむ・どり|撮影~さつえい~Chụp ảnh, quay phim
N1|誕|ĐẢN|sinh ra|たん||誕生日~たんじょうび~Sinh nhật;誕生~たんじょう~Ra đời
N1|侵|XÂM|xâm phạm|しん|おかす|侵入~しんにゅう~Xâm nhập
N1|括|QUÁT|gộp lại|かつ|くくる|括弧~かっこ~Dấu ngoặc
N1|謝|TẠ|cảm ơn, xin lỗi|しゃ|あやまる|謝る~あやまる~Xin lỗi
N1|駆|KHU|chạy, lùa|く|かける・かる|駆ける~かける~Chạy
N1|透|THẤU|trong suốt|とう|すく・すかす・すける|透明~とうめい~Trong suốt;透き通る~すきとおる~Trong suốt
N1|津|TÂN|bến|しん|つ|津波~つなみ~Sóng thần
N1|壁|BÍCH|tường|へき|かべ|壁~かべ~Tường
N1|稲|ĐẠO|cây lúa|とう・て|いね・いな|稲光~いなびかり~Tia chớp;稲~いね~Cây lúa
N1|仮|GIẢ|tạm thời|か・け|かり|片仮名~かたかな~Katakana;平仮名~ひらがな~Hiragana
N1|裂|LIỆT|xé rách|れつ|さく・さける・ぎれ|裂く~さく~Xé;裂ける~さける~Bị rách
N1|敏|MẪN|nhanh nhẹn|びん|さとい|敏感~びんかん~Nhạy cảm
N1|是|THỊ|đúng, này|ぜ・し|これ・この・ここ|是正~ぜせい~Chấn chỉnh;是非~ぜひ~Đúng sai
N1|排|BÀI|bài trừ|はい||排除~はいじょ~Loại trừ;排水~はいすい~Thoát nước
N1|裕|DỤ|dư dả|ゆう||余裕~よゆう~Dư dả
N1|堅|KIÊN|kiên cố|けん|かたい・がたい|堅・硬・固い~かたい~Cứng;堅い~かたい~Cứng, vững
N1|訳|DỊCH|dịch, lý do|やく|わけ|翻訳~ほんやく~Dịch thuật;訳す~やくす~Dịch
N1|芝|CHI|cỏ|し|しば|芝居~しばい~Vở kịch;芝生~しばふ~Bãi cỏ
N1|綱|CƯƠNG|dây thừng, cương lĩnh|こう|つな|横綱~よこづな~Yokozuna (đại kiện tướng sumo);綱~つな~Dây thừng
N1|典|ĐIỂN|điển|てん・でん||辞典~じてん~Từ điển;典型~てんけい~Điển hình
N1|賀|HẠ|chúc mừng|が||年賀~ねんが~Chúc Tết;祝賀~しゅくが~Chúc mừng
N1|扱|TRÁP|xử lý, đối xử|そう・きゅう|あつかい・あつかう・あつかる|扱う~あつかう~Xử lý, đối xử
N1|顧|CỐ|nhìn lại|こ|かえりみる|顧みる~かえりみる~Nhìn lại
N1|弘|HOẰNG|rộng|こう・ぐ|ひろい|弘法~こうぼう~Hoằng pháp (Kōbō Daishi)
N1|看|KHAN|trông nom|かん|みる|看護婦~かんごふ~Y tá;看板~かんばん~Biển hiệu
N1|訟|TỤNG|kiện tụng|しょう||訴訟~そしょう~Kiện tụng
N1|戒|GIỚI|răn|かい|いましめる|警戒~けいかい~Cảnh giác
N1|祉|CHỈ|phúc lợi|し||福祉~ふくし~Phúc lợi
N1|誉|DỰ|danh dự|よ|ほまれ・ほめる|名誉~めいよ~Danh dự
N1|歓|HOAN|hoan nghênh|かん|よろこぶ|歓迎~かんげい~Hoan nghênh;歓声~かんせい~Tiếng reo hò
N1|奏|TẤU|tấu nhạc|そう|かなでる|演奏~えんそう~Biểu diễn (nhạc)
N1|勧|CẦN|khuyên|かん・けん|すすめる|勧める~すすめる~Khuyên, mời
N1|騒|TAO|ồn ào|そう|さわぐ・うれい・さわがしい|騒ぐ~さわぐ~Làm ồn;騒ぎ~さわぎ~Sự ồn ào, náo loạn
N1|閥|PHIỆT|phiệt|ばつ||派閥~はばつ~Phe phái;財閥~ざいばつ~Tập đoàn tài phiệt
N1|甲|GIÁP|giáp, mai|こう・かん|きのえ|甲~こう~Giáp;生き甲斐~いきがい~Lẽ sống
N1|縄|MẪN|dây thừng|じょう|なわ・ただす|縄~なわ~Dây thừng
N1|郷|HƯƠNG|quê hương|きょう・ごう|さと|故郷~こきょう~Quê hương
N1|揺|DAO|rung lắc|よう|ゆれる・ゆる・ゆらぐ|揺れる~ゆれる~Rung, lắc;動揺~どうよう~Dao động
N1|免|MIỄN|miễn|めん|まぬかれる・まぬがれる|免許~めんきょ~Giấy phép;御免~ごめん~Xin lỗi
N1|既|KÝ|đã|き|すでに|既に~すでに~Đã (rồi)
N1|薦|TIẾN|tiến cử|せん|すすめる|推薦~すいせん~Tiến cử
N1|隣|LÂN|bên cạnh|りん|となる・となり|隣~となり~Bên cạnh
N1|華|HOA|hoa lệ|か・け|はな|豪華~ごうか~Xa hoa
N1|範|PHẠM|phạm vi|はん||規範~きはん~Quy phạm;模範~もはん~Gương mẫu
N1|隠|ẨN|che giấu|いん・おん|かくす・かくし・かくれる|隠す~かくす~Giấu;隠れる~かくれる~Trốn
N1|徳|ĐỨC|đức|とく||道徳~どうとく~Đạo đức
N1|哲|TRIẾT|triết|てつ|さとい・あきらか|哲学~てつがく~Triết học
N1|杉|SAM|cây tuyết tùng|さん|すぎ|杉~すぎ~Cây tuyết tùng
N1|釈|THÍCH|giải thích|しゃく・せき|とく・すてる・ゆるす|解釈~かいしゃく~Giải thích, diễn giải
N1|己|KỶ|bản thân|こ・き|おのれ・つちのと・な|自己~じこ~Bản thân
N1|妥|THOẢ|thỏa đáng|だ||妥結~だけつ~Đạt thỏa thuận;妥当~だとう~Hợp lý
N1|威|UY|uy|い|おどす・おどし・おどかす|威張る~いばる~Kiêu ngạo, lên mặt
N1|豪|HÀO|hào|ごう|えらい|豪華~ごうか~Xa hoa
N1|熊|HÙNG|gấu|ゆう|くま|熊~くま~Con gấu;熊本~くまもと~Kumamoto
N1|滞|TRỆ|trì trệ, lưu lại|たい・てい|とどこおる|渋滞~じゅうたい~Tắc đường;滞在~たいざい~Lưu trú
N1|微|VI|vi, nhỏ|び|かすか|微妙~びみょう~Tinh tế;微笑む~ほほえむ~Mỉm cười
N1|隆|LONG|thịnh vượng|りゅう||隆盛~りゅうせい~Hưng thịnh;隆起~りゅうき~Nhô lên
N1|症|CHỨNG|chứng bệnh|しょう||症状~しょうじょう~Triệu chứng;熱中症~ねっちゅうしょう~Say nắng
N1|暫|TẠM|tạm|ざん|しばらく|暫定~ざんてい~Tạm thời;暫定対策~ざんていたいさく~Biện pháp tạm thời
N1|忠|TRUNG|trung thành|ちゅう||忠告~ちゅうこく~Khuyên bảo
N1|倉|THƯƠNG|kho|そう|くら|倉庫~そうこ~Kho
N1|彦|NGẠN|chàng trai (tên)|げん|ひこ|彦星~ひこぼし~Sao Ngưu Lang
N1|肝|CAN|gan|かん|きも|肝心~かんじん~Quan trọng cốt yếu;肝腎~かんじん~Quan trọng cốt yếu
N1|喚|HOÁN|gọi|かん|わめく|喚起~かんき~Khơi gợi, thức tỉnh;召喚~しょうかん~Triệu tập
N1|沿|DIÊN|dọc theo|えん|そう・ぞい|沿う~そう~Dọc theo;～沿い~～そい~～ Dọc theo
N1|妙|DIỆU|kỳ diệu, lạ|みょう・びょう|たえ|奇妙~きみょう~Kỳ lạ;微妙~びみょう~Tinh tế
N1|唱|XƯỚNG|hát, đề xướng|しょう|となえる|合唱~がっしょう~Hợp xướng;唱える~となえる~Đọc tụng
N1|阿|A|A (phiên âm)|あ・お|おもねる・くま|阿弥陀~あみだ~Phật A Di Đà;阿吽~あうん~Ăn ý không cần nói
N1|索|SÁCH|tìm kiếm, dây|さく||索引~さくいん~Mục lục tra cứu
N1|誠|THÀNH|thành thật|せい|まこと|誠~まこと~Chân thành;誠実~せいじつ~Thành thật
N1|襲|TẬP|tấn công|しゅう|おそう・かさね|踏襲~とうしゅう~Kế thừa;襲う~おそう~Tấn công
N1|懇|KHẨN|thân mật|こん|ねんごろ|懇談~こんだん~Trò chuyện thân mật;懇親会~こんしんかい~Tiệc giao lưu
N1|俳|BÀI|diễn viên, haiku|はい||俳優~はいゆう~Diễn viên;俳句~はいく~Thơ haiku
N1|柄|BÍNH|cán, hoa văn|へい|がら・え・つか|小柄~こがら~Nhỏ người;事柄~ことがら~Sự việc
N1|驚|KINH|ngạc nhiên|きょう|おどろく・おどろかす|驚く~おどろく~Ngạc nhiên;驚き~おどろき~Ngạc nhiên
N1|麻|MA|gai, tê|ま・まあ|あさ|麻~あさ~Cây gai;麻酔~ますい~Gây mê
N1|李|LÝ|mận|り|すもも|李~すもも~Quả mận
N1|浩|HẠO|rộng lớn|こう|おおきい・ひろい|浩然~こうぜん~Hạo nhiên, rộng lớn
N1|剤|TỄ|thuốc (dược phẩm)|ざい・すい・せい|かる・けずる|洗剤~せんざい~Bột giặt
N1|瀬|LAI|ghềnh|らい|せ|瀬戸物~せともの~Đồ gốm sứ
N1|趣|THÚ|thú vị, ý vị|しゅ|おもむき・おもむく|趣味~しゅみ~Sở thích
N1|陥|HÃM|rơi vào|かん|おちいる・おとしいれる|欠陥~けっかん~Khuyết tật, lỗi
N1|斎|TRAI|trai giới|さい|とき・つつしむ・ものいみ|書斎~しょさい~Phòng đọc sách
N1|貫|QUÁN|xuyên qua|かん|つらぬく・ぬく・ぬき|貫禄~かんろく~Phong thái;貫く~つらぬく~Xuyên qua
N1|仙|TIÊN|tiên|せん・せんと||仙人~せんにん~Tiên nhân;仙台~せんだい~Sendai
N1|慰|UÝ|an ủi|い|なぐさめる・なぐさむ|慰める~なぐさめる~An ủi
N1|序|TỰ|thứ tự, mở đầu|じょ|ついで|順序~じゅんじょ~Thứ tự, trình tự
N1|旬|TUẦN|tuần (10 ngày), mùa|じゅん・しゅん||下旬~げじゅん~Hạ tuần (cuối tháng);上旬~じょうじゅん~Thượng tuần (đầu tháng)
N1|兼|KIÊM|kiêm|けん|かねる|兼ねる~かねる~Kiêm
N1|聖|THÁNH|thánh|せい・しょう|ひじり|神聖~しんせい~Thiêng liêng;聖書~せいしょ~Kinh Thánh
N1|旨|CHỈ|ý chỉ|し|むね・うまい|要旨~ようし~Ý chính
N1|即|TỨC|ngay lập tức|そく|つく・つける・すなわち|即座に~そくざに~Ngay lập tức;即する~そくする~Phù hợp với
N1|柳|LIỄU|cây liễu|りゅう|やなぎ|柳~やなぎ~Cây liễu;川柳~せんりゅう~Thơ senryū
N1|舎|XÁ|nhà, quán|しゃ・せき|やどる|田舎~いなか~Nông thôn, quê;校舎~こうしゃ~Tòa nhà trường học
N1|偽|NGUỴ|giả|ぎ・か|いつわる・にせ・いつわり|偽造~ぎぞう~Giả mạo
N1|較|GIÁC|so sánh|かく・こう|くらべる|比較的~ひかくてき~Tương đối
N1|覇|BÁ|bá chủ|は・はく|はたがしら|制覇~せいは~Chinh phục, vô địch;覇権~はけん~Bá quyền
N1|詳|TƯỜNG|chi tiết|しょう|くわしい・つまびらか|詳しい~くわしい~Chi tiết
N1|抵|ĐỂ|chống lại|てい||大抵~たいてい~Thường thì, đại khái
N1|脅|HIẾP|đe dọa|きょう|おびやかす・おどす・おどかす|脅かす~おどかす~Đe dọa
N1|茂|MẬU|rậm rạp|も|しげる|茂る~しげる~Um tùm
N1|犠|HY|hy sinh|ぎ・き|いけにえ|犠牲~ぎせい~Hy sinh
N1|旗|KỲ|cờ|き|はた|旗~はた~Lá cờ
N1|距|CỰ|khoảng cách|きょ|へだたる・けづめ|距離~きょり~Khoảng cách
N1|雅|NHÃ|tao nhã|が|みやび|優雅~ゆうが~Tao nhã;雅楽~ががく~Nhã nhạc
N1|飾|SỨC|trang trí|しょく|かざる・かざり|飾る~かざる~Trang trí;飾り~かざり~Đồ trang trí
N1|網|VÕNG|lưới|もう|あみ|網~あみ~Lưới;網羅~もうら~Bao quát
N1|竜|LONG|rồng|りゅう・りょう・ろう|たつ・いせ|竜~りゅう~Rồng;竜巻~たつまき~Vòi rồng, lốc xoáy
N1|詩|THI|thơ|し|うた|詩人~しじん~Nhà thơ
N1|繁|PHỒN|phồn thịnh|はん|しげる・しげく|頻繁~ひんぱん~Thường xuyên;繁栄~はんえい~Phồn vinh
N1|翼|DỰC|cánh|よく|つばさ|翼~つばさ~Cánh
N1|潟|TÍCH|phá, đầm|せき|かた・がた|新潟~にいがた~Niigata;干潟~ひがた~Bãi triều
N1|敵|ĐỊCH|kẻ thù|てき|かたき・あだ・かなう|匹敵~ひってき~Sánh ngang;敵~てき~Kẻ thù
N1|魅|MỊ|mê hoặc|み||魅力~みりょく~Sức hút
N1|嫌|HIỀM|ghét|けん・げん|きらう・きらい・いや|機嫌~きげん~Tâm trạng;嫌う~きらう~Ghét
N1|斉|TỀ|đồng loạt|せい・さい|そろう・ひとしい・ひとしく|一斉~いっせい~Đồng loạt
N1|敷|PHU|trải|ふ|しく・しき|座敷~ざしき~Phòng chiếu tatami;敷地~しきち~Khu đất
N1|擁|ỦNG|ôm, ủng hộ|よう||擁護~ようご~Bảo vệ, ủng hộ;抱擁~ほうよう~Ôm ấp
N1|圏|KHUYÊN|vùng|けん|かこい|～圏~～けん~～ Vùng , khu vực
N1|酸|TOAN|axit, chua|さん|すい|酸性~さんせい~Tính axit;酸素~さんそ~Ôxy
N1|罰|PHẠT|phạt|ばつ・ばち・はつ|ばっする|罰する~ばっする~Phạt
N1|滅|DIỆT|diệt|めつ|ほろびる・ほろぶ・ほろぼす|絶滅~ぜつめつ~Tuyệt chủng;滅多に~めったに~Hiếm khi
N1|礎|SỞ|nền móng|そ|いしずえ|基礎~きそ~Móng
N1|腐|HỦ|thối|ふ|くさる・くされる|腐る~くさる~Thối, hỏng
N1|脚|CƯỚC|chân|きゃく・きゃ・かく|あし|足・脚~あし~Chân
N1|潮|TRIỀU|thủy triều|ちょう|しお・うしお|潮~しお~Thủy triều
N1|梅|MAI|mơ|ばい|うめ|梅雨~つゆ~Mùa mưa
N1|尽|TẬN|hết, tận|じん・さん|つくす・づくし|尽きる~つきる~Cạn kiệt;尽くす~つくす~Dốc hết
N1|僕|BỘC|tôi (nam)|ぼく|しもべ|僕~ぼく~Tôi (nam)
N1|桜|ANH|hoa anh đào|おう・よう|さくら|桜~さくら~Hoa anh đào
N1|滑|HOẠT|trơn|かつ・こつ|すべる・なめらか|滑る~すべる~Trượt
N1|孤|CÔ|cô độc|こ||孤児~こじ~Trẻ mồ côi;孤独~こどく~Cô độc
N1|炎|VIÊM|ngọn lửa, viêm|えん|ほのお|炎~ほのお~Ngọn lửa
N1|賠|BỒI|bồi thường|ばい||賠償~ばいしょう~Bồi thường
N1|句|CÂU|câu, cú|く||文句~もんく~Lời phàn nàn;語句~ごく~Từ ngữ
N1|鋼|CƯƠNG|thép|こう|はがね|鉄鋼~てっこう~Gang thép
N1|頑|NGOAN|cứng đầu|がん|かたく|頑固~がんこ~Ngoan cố;頑丈~がんじょう~Chắc chắn
N1|鎖|TOẢ|xích|さ|くさり・とざす|封鎖~ふうさ~Phong tỏa;閉鎖~へいさ~Đóng cửa
N1|彩|THÁI|màu sắc|さい|いろどる|色彩~しきさい~Màu sắc
N1|摩|MA|cọ xát|ま|まする・さする・する|摩擦~まさつ~Ma sát
N1|励|LỆ|khích lệ|れい|はげむ・はげます|激励~げきれい~Khích lệ;奨励~しょうれい~Khuyến khích
N1|縦|TÚNG|dọc|じゅう|たて|操縦~そうじゅう~Điều khiển
N1|輝|HUY|tỏa sáng|き|かがやく|輝く~かがやく~Tỏa sáng
N1|蓄|SÚC|tích trữ|ちく|たくわえる|蓄える~たくわえる~Tích trữ
N1|軸|TRỤC|trục|じく||光軸~こうじく~Quang trục;軸受~じくうけ~Ổ trục
N1|巡|TUẦN|tuần tra|じゅん|めぐる・めぐり|巡査~じゅんさ~Cảnh sát tuần tra;巡る~めぐる~Đi quanh
N1|稼|GIÁ|kiếm tiền|か|かせぐ|稼ぐ~かせぐ~Kiếm tiền
N1|瞬|THUẤN|chớp mắt|しゅん|またたく・まじろぐ|瞬間~しゅんかん~Khoảnh khắc;一瞬~いっしゅん~Một khoảnh khắc
N1|砲|PHÁO|pháo|ほう||鉄砲~てっぽう~Súng
N1|噴|PHÚN|phun|ふん|ふく|噴火~ふんか~Phun trào;噴水~ふんすい~Đài phun nước
N1|誇|KHOA|tự hào|こ|ほこる|誇り~ほこり~Niềm tự hào
N1|祥|TƯỜNG|điềm lành|しょう|さいわい・きざし・よい|不祥事~ふしょうじ~Bê bối;発祥~はっしょう~Khởi nguồn
N1|牲|SINH|hy sinh|せい||犠牲~ぎせい~Hy sinh
N1|秩|TRẬT|trật tự|ちつ||秩序~ちつじょ~Trật tự
N1|帝|ĐẾ|đế|てい|みかど|皇帝~こうてい~Hoàng đế;帝国~ていこく~Đế quốc
N1|宏|HOÀNH|rộng lớn|こう|ひろい|宏大~こうだい~Rộng lớn
N1|唆|TOA|xúi giục|さ|そそる・そそのかす|示唆~しさ~Gợi ý
N1|阻|TRỞ|ngăn cản|そ|はばむ|阻止~そし~Ngăn chặn;阻む~はばむ~Ngăn cản
N1|泰|THÁI|yên bình|たい||泰然~たいぜん~Điềm tĩnh;安泰~あんたい~Yên ổn
N1|賄|HỐI|hối lộ|わい|まかなう|賄う~まかなう~Trang trải
N1|撲|PHÁC|đánh|ぼく||相撲~すもう~Sumo
N1|堀|QUẬT|hào|くつ|ほり|堀~ほり~Hào
N1|菊|CÚC|hoa cúc|きく||菊~きく~Hoa cúc
N1|絞|GIẢO|vắt, thắt|こう|しぼる・しめる・しまる|絞る~しぼる~Vắt, siết
N1|縁|DUYÊN|duyên, mép|えん・-ねん|ふち・ふちどる・ゆかり|縁~へり~Mép;縁側~えんがわ~Hiên nhà
N1|唯|DUY|duy nhất|ゆい・い|ただ|唯一~ゆいいつ~Duy nhất
N1|膨|BÀNH|phình|ぼう|ふくらむ・ふくれる|膨大~ぼうだい~Khổng lồ;膨らむ~ふくらむ~Phồng lên
N1|矢|THI|mũi tên|し|や|矢印~やじるし~Mũi tên chỉ hướng
N1|耐|NẠI|chịu đựng|たい|たえる|耐える~たえる~Chịu đựng
N1|塾|THỤC|trường tư|じゅく||塾~じゅく~Lớp học thêm;私塾~しじゅく~Trường tư thục
N1|漏|LẬU|rò rỉ|ろう|もる・もれる・もらす|漏る~もる~Rò;漏らす~もらす~Làm rò rỉ
N1|慶|KHÁNH|mừng|けい|よろこび|慶ぶ~よろこぶ~Vui mừng
N1|猛|MÃNH|mãnh liệt|もう||猛烈~もうれつ~Dữ dội
N1|芳|PHƯƠNG|thơm|ほう|かんばしい|芳香~ほうこう~Hương thơm;芳しい~かんばしい~Thơm, tốt
N1|懲|TRỪNG|trừng phạt|ちょう|こりる・こらす・こらしめる|懲りる~こりる~Chừa
N1|剣|KIẾM|kiếm|けん|つるぎ|真剣~しんけん~Nghiêm túc
N1|彰|CHƯƠNG|biểu dương|しょう||表彰~ひょうしょう~Khen thưởng;顕彰~けんしょう~Tuyên dương
N1|棋|KỲ|cờ|き|ご|将棋~しょうぎ~Cờ shogi
N1|丁|ĐINH|đinh, khu phố|ちょう・てい・ちん|ひのと|丁度~ちょうど~Vừa đúng;包丁~ほうちょう~Dao làm bếp
N1|恒|HẰNG|hằng|こう|つね・つねに|恒久対策~こうきゅうたいさく~Biện pháp lâu dài
N1|揚|DƯƠNG|giơ, rán|よう|あげる・あげ・あがる|揚げる~あげる~Rán
N1|冒|MẠO|mạo hiểm|ぼう|おかす|冒険~ぼうけん~Mạo hiểm
N1|之|CHI|chi (của)|し|の・これ・ゆく|之~これ~Cái này (văn cổ)
N1|倫|LUÂN|luân lý|りん||倫理~りんり~Đạo đức;不倫~ふりん~Ngoại tình
N1|陳|TRẦN|trình bày|ちん|ひねる|陳列~ちんれつ~Trưng bày
N1|憶|ỨC|nhớ|おく||記憶~きおく~Trí nhớ
N1|潜|TIỀM|lặn, ẩn|せん|ひそむ・もぐる・かくれる|潜る~もぐる~Lặn
N1|梨|LÊ|lê|り|なし|梨~なし~Quả lê Nhật;山梨~やまなし~Yamanashi
N1|仁|NHÂN|nhân|じん・に・にん||仁義~じんぎ~Nhân nghĩa;仁愛~じんあい~Lòng nhân ái
N1|克|KHẮC|khắc phục|こく|かつ|克服~こくふく~Khắc phục
N1|岳|NHẠC|núi cao|がく|たけ|山岳~さんがく~Núi non
N1|概|KHÁI|khái quát|がい|おおむね|概論~がいろん~Khái luận, nhập môn
N1|拘|CÂU|câu thúc|こう|かかわる|拘束~こうそく~Ràng buộc
N1|墓|MỘ|mộ|ぼ|はか|墓地~ぼち~Nghĩa trang;墓~はか~Mộ
N1|黙|MẶC|im lặng|もく・ぼく|だまる・もだす|黙る~だまる~Im lặng
N1|須|TU|cần thiết|す・しゅ|すべからく・すべし・ひげ|必須~ひっす~Bắt buộc, thiết yếu
N1|偏|THIÊN|lệch|へん|かたよる|偏見~へんけん~Thành kiến
N1|雰|PHÂN|bầu không khí|ふん||雰囲気~ふんいき~Bầu không khí
N1|遇|NGỘ|gặp, đãi ngộ|ぐう|あう|境遇~きょうぐう~Hoàn cảnh;待遇~たいぐう~Đãi ngộ
N1|諮|TƯ|hỏi ý kiến|し|はかる|諮る~はかる~Hỏi ý kiến
N1|狭|HIỆP|hẹp|きょう・こう|せまい・せばめる・せばまる|狭い~せまい~Chật, hẹp
N1|卓|TRÁC|bàn, xuất sắc|たく||食卓~しょくたく~Bàn ăn
N1|亀|QUY|rùa|き・きゅう・きん|かめ|亀~かめ~Con rùa;亀裂~きれつ~Vết nứt
N1|糧|LƯƠNG|lương thực|りょう・ろう|かて|食糧~しょくりょう~Lương thực
N1|簿|BẠ|sổ|ぼ||名簿~めいぼ~Danh sách
N1|炉|LÔ|lò|ろ|いろり|原子炉~げんしろ~Lò phản ứng hạt nhân;暖炉~だんろ~Lò sưởi
N1|牧|MỤC|chăn nuôi|ぼく|まき|牧場~ぼくじょう~Trang trại;牧畜~ぼくちく~Chăn nuôi
N1|殊|THÙ|đặc biệt|しゅ|こと|特殊~とくしゅ~Đặc thù
N1|殖|THỰC|sinh sôi|しょく|ふえる・ふやす|殖やす~ふやす~Sinh sôi
N1|艦|HẠM|chiến hạm|かん||軍艦~ぐんかん~Tàu chiến
N1|輩|BỐI|bối, lứa|はい|ばら・やから・やかい|先輩~せんぱい~Tiền bối;後輩~こうはい~Hậu bối
N1|穴|HUYỆT|lỗ|けつ|あな|穴~あな~Lỗ;穴あけ~あなあけ~Khoan lỗ
N1|奇|KỲ|kỳ lạ|き|くしき・あやしい・くし|奇妙~きみょう~Kỳ lạ
N1|慢|MẠN|chậm, kiêu ngạo|まん||自慢~じまん~Khoe khoang, tự hào
N1|鶴|HẠC|hạc|かく|つる|鶴~つる~Con hạc;折り鶴~おりづる~Hạc giấy
N1|謀|MƯU|mưu|ぼう・む|はかる・たばかる・はかりごと|陰謀~いんぼう~Âm mưu;無謀~むぼう~Liều lĩnh
N1|暖|NOÃN|ấm áp|だん・のん|あたたか・あたたかい・あたたまる|暖房~だんぼう~Máy sưởi;温暖~おんだん~Ấm áp
N1|昌|XƯƠNG|thịnh vượng|しょう|さかん|繁昌~はんじょう~Thịnh vượng
N1|拍|PHÁCH|vỗ tay, nhịp|はく・ひょう||拍手~はくしゅ~Vỗ tay
N1|朗|LÃNG|sáng sủa|ろう|ほがらか・あきらか|朗らか~ほがらか~Vui vẻ;朗らか(な)~ほがらか(な)~Vui tươi, quang đãng
N1|寛|KHOAN|khoan dung|かん|くつろぐ・ひろい・ゆるやか|寛容~かんよう~Khoan dung
N1|覆|PHÚC|che phủ|ふく|おおう・くつがえす・くつがえる|覆う~おおう~Che phủ
N1|胞|BÀO|bào|ほう||細胞~さいぼう~Tế bào
N1|泣|KHẤP|khóc|きゅう|なく|泣く~なく~Khóc
N1|隔|CÁCH|cách|かく|へだてる・へだたる|間隔~かんかく~Khoảng cách;隔てる~へだてる~Ngăn cách
N1|浄|TỊNH|sạch|じょう・せい|きよめる・きよい|浄化~じょうか~Thanh lọc;清浄~せいじょう~Trong sạch
N1|没|MỘT|chìm, mất|ぼつ・もつ|おぼれる・しずむ・ない|沈没~ちんぼつ~Chìm;没収~ぼっしゅう~Tịch thu
N1|暇|HẠ|rảnh rỗi|か|ひま・いとま|休暇~きゅうか~Kỳ nghỉ
N1|肺|PHẾ|phổi|はい||肺~はい~Phổi
N1|貞|TRINH|trinh|てい|さだ|貞淑~ていしゅく~Đoan trang;貞操~ていそう~Trinh tiết
N1|靖|TĨNH|yên ổn|せい・じょう|やすんじる|靖国~やすくに~Yasukuni
N1|鑑|GIÁM|giám định|かん|かんがみる・かがみ|年鑑~ねんかん~Niên giám;鑑賞~かんしょう~Thưởng thức (nghệ thuật)
N1|飼|TỰ|nuôi|し|かう|飼う~かう~Nuôi
N1|陰|ÂM|bóng râm, âm|いん|かげ・かげる|お陰~おかげ~Nhờ có;日陰~ひかげ~Bóng râm
N1|銘|MINH|khắc ghi|めい||銘々~めいめい~Mỗi người
N1|随|TUỲ|theo|ずい|まにまに・したがう|随分~ずいぶん~Khá là, rất;随筆~ずいひつ~Tùy bút
N1|烈|LIỆT|mãnh liệt|れつ|はげしい|強烈~きょうれつ~Mãnh liệt;猛烈~もうれつ~Dữ dội
N1|尋|TẦM|hỏi|じん|たずねる・ひろ|尋ねる~たずねる~Hỏi
N1|稿|CẢO|bản thảo|こう|わら・したがき|原稿~げんこう~Bản thảo
N1|丹|ĐAN|đỏ, son|たん|に|丹念~たんねん~Tỉ mỉ;丹精~たんせい~Dồn tâm huyết
N1|啓|KHẢI|mở ra|けい|ひらく・さとす|啓発~けいはつ~Khai sáng, nâng cao nhận thức;拝啓~はいけい~Kính gửi (đầu thư)
N1|也|DÃ|dã|や・え|なり・か・また|也~なり~Là (văn cổ)
N1|丘|KHÂU|đồi|きゅう|おか|丘陵~きゅうりょう~Đồi núi
N1|棟|ĐỐNG|tòa nhà|とう|むね・むな|棟~とう~Tòa nhà
N1|壌|NHƯỠNG|thổ nhưỡng|じょう|つち|土壌~どじょう~Thổ nhưỡng
N1|漫|MẠN|mạn, truyện tranh|まん|みだりに・そぞろ|漫画~まんが~Truyện tranh
N1|玄|HUYỀN|huyền|げん|くろ・くろい|玄関~げんかん~Lối vào nhà, sảnh
N1|粘|NIÊM|dính|ねん|ねばる|粘り~ねばり~Độ dính;粘る~ねばる~Dính
N1|悟|NGỘ|ngộ|ご|さとる|覚悟~かくご~Sẵn sàng, quyết tâm
N1|舗|PHÔ|cửa hàng, lát|ほ||舗装~ほそう~Lát đường
N1|妊|NHÂM|mang thai|にん・じん|はらむ・みごもる|妊娠~にんしん~Mang thai
N1|熟|THỤC|chín|じゅく|うれる|熟語~じゅくご~Từ ghép, thành ngữ
N1|旭|HÚC|mặt trời mọc|きょく|あさひ|旭日~きょくじつ~Mặt trời mọc
N1|恩|ÂN|ơn|おん||恩恵~おんけい~Ân huệ, lợi ích
N1|騰|ĐẰNG|tăng vọt|とう|あがる・のぼる|沸騰~ふっとう~Sôi
N1|往|VÃNG|đi|おう|いく・いにしえ・さきに|往復~おうふく~Khứ hồi
N1|豆|ĐẬU|đậu|とう・ず|まめ|豆~まめ~Đậu
N1|遂|TOẠI|cuối cùng, đạt được|すい|とげる・ついに|遂に~ついに~Cuối cùng
N1|狂|CUỒNG|điên|きょう|くるう・くるおしい|狂う~くるう~Điên
N1|岐|KỲ|ngã rẽ|き・ぎ||分岐~ぶんき~Phân nhánh;岐阜~ぎふ~Gifu
N1|陛|BỆ|bệ hạ|へい||陛下~へいか~Bệ hạ
N1|緯|VĨ|vĩ độ|い|よこいと・ぬき|経緯~けいい~Ngọn ngành, diễn biến;緯度~いど~Vĩ độ
N1|培|BỒI|bồi dưỡng|ばい|つちかう|培う~つちかう~Bồi dưỡng;栽培~さいばい~Trồng trọt
N1|衰|SUY|suy yếu|すい|おとろえる|老衰~ろうすい~Già yếu;衰える~おとろえる~Suy yếu
N1|艇|ĐĨNH|thuyền nhỏ|てい||艦艇~かんてい~Hạm đội, tàu chiến;競艇~きょうてい~Đua thuyền máy
N1|屈|KHUẤT|khuất phục|くつ|かがむ・かがめる|退屈~たいくつ~Chán
N1|径|KÍNH|đường kính|けい|みち・こみち・さしわたし|直径~ちょっけい~Đường kính;半径~はんけい~Bán kính
N1|淡|ĐẠM|nhạt|たん|あわい|淡水~たんすい~Nước ngọt
N1|抽|TRỪU|rút ra|ちゅう|ひき|抽象~ちゅうしょう~Trừu tượng
N1|披|PHI|mở ra|ひ||披露~ひろう~Công bố, ra mắt;披露宴~ひろうえん~Tiệc cưới
N1|廷|ĐÌNH|triều đình|てい||法廷~ほうてい~Tòa án
N1|錦|CẨM|gấm|きん|にしき|錦~にしき~Gấm
N1|准|CHUẨN|chuẩn|じゅん||批准~ひじゅん~Phê chuẩn;准教授~じゅんきょうじゅ~Phó giáo sư
N1|暑|THỬ|nóng|しょ|あつい|蒸し暑い~むしあつい~Oi bức
N1|磯|KY|bờ đá|き|いそ|磯~いそ~Bờ đá ven biển
N1|奨|TƯỞNG|khuyến khích|しょう・そう|すすめる|奨学金~しょうがくきん~Học bổng
N1|浸|TẨM|ngâm|しん|ひたす・ひたる・つかる|浸す~ひたす~Ngâm
N1|剰|THẶNG|thặng dư|じょう|あまつさえ・あまり・あまる|過剰~かじょう~Quá mức
N1|胆|ĐẢM|mật, can đảm|たん|きも|大胆~だいたん~Táo bạo
N1|繊|TIÊM|sợi|せん||化繊~かせん~Sợi tổng hợp;繊維~せんい~Sợi
N1|駒|CÂU|ngựa con, quân cờ|く|こま|駒~こま~Quân cờ
N1|虚|HƯ|hư không|きょ・こ|むなしい・うつろ|謙虚~けんきょ~Khiêm tốn
N1|霊|LINH|linh hồn|れい・りょう|たま|幽霊~ゆうれい~Ma
N1|帳|TRƯỚNG|sổ|ちょう|とばり|～帳~～ちょう~～ Sổ;通帳~つうちょう~Sổ tài khoản ngân hàng
N1|悔|HỐI|hối hận|かい|くいる・くやむ・くやしい|後悔~こうかい~Hối hận;悔しい~くやしい~Cay cú, tiếc
N1|諭|DỤ|khuyên bảo|ゆ|さとす|諭す~さとす~Khuyên bảo;教諭~きょうゆ~Giáo viên
N1|惨|THẢM|thảm|さん・ざん|みじめ・いたむ・むごい|惨めな~みじめな~Khốn khổ
N1|虐|NGƯỢC|ngược đãi|ぎゃく|しいたげる|虐待~ぎゃくたい~Ngược đãi;残虐~ざんぎゃく~Tàn ác
N1|翻|PHIÊN|lật, dịch|ほん・はん|ひるがえる・ひるがえす|翻訳~ほんやく~Dịch thuật
N1|墜|TRUỴ|rơi|つい|おちる・おつ|墜落~ついらく~Rơi ngã (từ trên cao)
N1|沼|CHIỂU|đầm lầy|しょう|ぬま|沼~ぬま~Đầm lầy
N1|据|CỨ|đặt, lắp|きょ|すえる・すわる|据える~すえる~Đặt;据え付ける~すえつける~Lắp đặt cố định
N1|肥|PHÌ|béo, phân bón|ひ|こえる・こえ・こやす|肥料~ひりょう~Phân bón;肥満~ひまん~Béo phì
N1|徐|TỪ|từ từ|じょ|おもむろに|徐々に~じょじょに~Dần dần
N1|糖|ĐƯỜNG|đường|とう||砂糖~さとう~Đường
N1|搭|ĐÁP|chất lên|とう||搭載~とうさい~Gắn, trang bị;搭乗~とうじょう~Lên máy bay
N1|盾|THUẪN|khiên|じゅん|たて|矛盾~むじゅん~Mâu thuẫn
N1|脈|MẠCH|mạch|みゃく|すじ|文脈~ぶんみゃく~Văn cảnh, ngữ cảnh
N1|滝|LONG|thác nước|ろう・そう|たき|滝~たき~Thác nước
N1|軌|QUỸ|quỹ đạo|き||軌道~きどう~Quỹ đạo
N1|俵|BIỂU|bao rơm|ひょう|たわら|土俵~どひょう~Võ đài sumo
N1|妨|PHƯƠNG|cản trở|ぼう|さまたげる|妨害~ぼうがい~Cản trở;妨げる~さまたげる~Cản trở
N1|擦|SÁT|cọ xát|さつ|する・すれる・ずれ|擦る~する~Cọ xát;摩擦~まさつ~Ma sát
N1|鯨|KÌNH|cá voi|げい|くじら|捕鯨~ほげい~Săn cá voi
N1|荘|TRANG|biệt thự, trang trọng|そう・しょう・ちゃん|ほうき・おごそか|別荘~べっそう~Biệt thự
N1|諾|NẶC|đồng ý|だく||承諾~しょうだく~Chấp thuận
N1|雷|LÔI|sấm|らい|かみなり・いかずち・いかづち|雷~かみなり~Sấm sét
N1|漂|PHIẾU|trôi nổi|ひょう|ただよう|漂う~ただよう~Trôi nổi
N1|懐|HOÀI|hoài niệm|かい・え|ふところ・なつかしい・なつかしむ|懐かしい~なつかしい~Nhớ nhung, hoài niệm
N1|勘|KHÁM|trực giác|かん||勘定~かんじょう~Tính tiền;勘違い~かんちがい~Hiểu lầm, nhầm
N1|栽|TÀI|trồng|さい||栽培~さいばい~Trồng trọt
N1|拐|QUẢI|bắt cóc|かい||誘拐~ゆうかい~Bắt cóc
N1|駄|ĐÀ|vô dụng|だ・た||無駄~むだ~Lãng phí, vô ích;下駄~げた~Guốc gỗ
N1|添|THIÊM|thêm vào|てん|そえる・そう|添う~そう~Đi kèm
N1|冠|QUAN|vương miện|かん|かんむり|冠~かんむり~Vương miện
N1|斜|TÀ|nghiêng|しゃ|ななめ・はす|斜め~ななめ~Xiên, chéo
N1|鏡|KÍNH|gương|きょう・けい|かがみ|眼鏡~めがね~Kính mắt;顕微鏡~けんびきょう~Kính hiển vi
N1|聡|THÔNG|thông minh|そう|さとい・みみざとい|聡明~そうめい~Thông minh
N1|浪|LÃNG|sóng, lãng phí|ろう||浪費~ろうひ~Lãng phí
N1|亜|Á|á, châu Á|あ|つぐ|亜熱帯~あねったい~Cận nhiệt đới;亜鉛~あえん~Kẽm
N1|覧|LÃM|xem|らん|みる|展覧会~てんらんかい~Triển lãm;御覧~ごらん~(kính ngữ) xem
N1|詐|TRÁ|lừa đảo|さ|いつわる|詐欺~さぎ~Lừa đảo
N1|壇|ĐÀN|bục|だん・たん||花壇~かだん~Bồn hoa
N1|勲|HUÂN|huân chương|くん|いさお|勲章~くんしょう~Huân chương
N1|魔|MA|ma|ま||邪魔~じゃま~Làm phiền;悪魔~あくま~Ác quỷ
N1|酬|THÙ|thù lao|しゅう・しゅ・とう|むくいる|報酬~ほうしゅう~Thù lao
N1|紫|TỬ|tím|し|むらさき|紫~むらさき~Màu tím
N1|曙|THỰ|bình minh|しょ|あけぼの|曙~あけぼの~Rạng đông
N1|紋|VĂN|hoa văn|もん||指紋~しもん~Vân tay;波紋~はもん~Gợn sóng, ảnh hưởng
N1|卸|TÁ|bán sỉ|しゃ|おろす・おろし|卸す~おろす~Bán buôn
N1|奮|PHẤN|phấn chấn|ふん|ふるう|興奮~こうふん~Hưng phấn
N1|欄|LAN|cột, mục|らん|てすり|欄~らん~Cột
N1|逸|DẬT|lạc, thoát|いつ|それる・そらす・はぐれる|逸れる~それる~Lệch, đi chệch
N1|涯|NHAI|bờ, cuộc đời|がい|はて|生涯~しょうがい~Cả đời
N1|拓|THÁC|khai thác|たく|ひらく|開拓~かいたく~Khai hoang
N1|眼|NHÃN|mắt|がん・げん|まなこ・め|眼鏡~めがね~Kính mắt
N1|獄|NGỤC|ngục|ごく||地獄~じごく~Địa ngục
N1|尚|THƯỢNG|hơn nữa|しょう|なお|高尚~こうしょう~Cao thượng
N1|彫|ĐIÊU|khắc|ちょう|ほる・ぼり|彫刻~ちょうこく~Điêu khắc;彫る~ほる~Khắc, chạm
N1|穏|ỔN|ôn hòa|おん|おだやか|穏やか~おだやか~Ôn hòa
N1|顕|HIỂN|hiển hiện|けん|あきらか・あらわれる|顕微鏡~けんびきょう~Kính hiển vi
N1|巧|XẢO|khéo|こう|たくみ・たくむ・うまい|精巧~せいこう~Tinh xảo
N1|矛|MÂU|giáo, mâu|む・ぼう|ほこ|矛盾~むじゅん~Mâu thuẫn
N1|垣|VIÊN|hàng rào|えん|かき|垣根~かきね~Hàng rào
N1|欺|KHI|lừa|ぎ|あざむく|詐欺~さぎ~Lừa đảo;欺く~あざむく~Lừa dối
N1|釣|ĐIẾU|câu cá|ちょう|つる・つり|釣る~つる~Câu cá;釣り合う~つりあう~Cân bằng
N1|萩|THU|cỏ ba lá (hagi)|しゅう|はぎ|萩~はぎ~Cỏ ba lá hagi
N1|粛|TÚC|nghiêm túc|しゅく・すく|つつしむ|粛々と~しゅくしゅくと~Nghiêm túc, lặng lẽ;自粛~じしゅく~Tự kiềm chế
N1|栗|LẬT|hạt dẻ|りつ・り|くり・おののく|栗~くり~Hạt dẻ
N1|愚|NGU|ngu|ぐ|おろか|愚か~おろか~Ngu ngốc;愚痴~ぐち~Than phiền
N1|嘉|GIA|tốt đẹp|か|よみする・よい|嘉納~かのう~Vui lòng nhận
N1|遭|TAO|gặp (nạn)|そう|あう・あわせる|遭う~あう~Gặp (chuyện không hay)
N1|架|GIÁ|giá đỡ|か|かける・かかる|架空~かくう~Hư cấu, tưởng tượng
N1|鬼|QUỶ|quỷ|き|おに|鬼~おに~Quỷ
N1|庶|THỨ|thứ dân|しょ||庶民~しょみん~Thường dân;庶務~しょむ~Hành chính tổng hợp
N1|稚|TRĨ|non nớt|ち・じ|いとけない・おさない・おくて|幼稚~ようち~Ấu trĩ;幼稚園~ようちえん~Mẫu giáo
N1|滋|TƯ|bổ dưỡng|じ・し||滋養~じよう~Bổ dưỡng;滋賀~しが~Shiga
N1|幻|ẢO|ảo|げん|まぼろし|幻想~げんそう~Ảo tưởng;幻~まぼろし~Ảo ảnh
N1|煮|CHỬ|nấu|しゃ|にる・に・にえる|煮る~にる~Ninh, nấu;煮える~にえる~Được nấu chín
N1|姫|CƠ|công chúa|き|ひめ|姫~ひめ~Công chúa
N1|誓|THỆ|thề|せい|ちかう|誓う~ちかう~Thề
N1|把|BẢ|nắm, bó|は・わ||把握~はあく~Nắm bắt
N1|践|TIỄN|thực hiện|せん|ふむ|実践~じっせん~Thực tiễn
N1|呈|TRÌNH|trình|てい||進呈~しんてい~Biếu tặng
N1|疎|SƠ|thưa, xa lánh|そ・しょ|うとい・うとむ・まばら|過疎~かそ~Thưa dân
N1|仰|NGƯỠNG|ngửa, ngưỡng mộ|ぎょう・こう|あおぐ・おおせ・おっしゃる|信仰~しんこう~Tín ngưỡng
N1|剛|CƯƠNG|cứng rắn|ごう||剛健~ごうけん~Cương kiện, mạnh mẽ;金剛~こんごう~Kim cương
N1|疾|TẬT|bệnh, nhanh|しつ|はやい|疾患~しっかん~Bệnh tật;疾走~しっそう~Phóng nhanh
N1|征|CHINH|chinh phạt|せい||征服~せいふく~Chinh phục
N1|砕|TOÁI|vỡ vụn|さい|くだく・くだける|砕く~くだく~Đập vỡ;砕ける~くだける~Bị vỡ
N1|謡|DAO|bài hát|よう|うたい・うたう|歌謡~かよう~Bài hát dân gian, ca khúc;童謡~どうよう~Đồng dao
N1|嫁|GIÁ|cô dâu|か|よめ・とつぐ・いく|花嫁~はなよめ~Cô dâu
N1|謙|KHIÊM|khiêm tốn|けん|へりくだる|謙虚~けんきょ~Khiêm tốn;謙遜~けんそん~Khiêm nhường
N1|后|HẬU|hoàng hậu|こう・ご|きさき|皇后~こうごう~Hoàng hậu
N1|嘆|THÁN|than thở|たん|なげく・なげかわしい|嘆く~なげく~Than thở
N1|菌|KHUẨN|vi khuẩn|きん||細菌~さいきん~Vi khuẩn;ばい菌~ばいきん~Vi khuẩn
N1|鎌|LIÊM|liềm|れん・けん|かま|鎌~かま~Cái liềm;鎌倉~かまくら~Kamakura
N1|巣|SÀO|tổ|そう|す・すくう|巣~す~Tổ
N1|頻|TẦN|thường xuyên|ひん|しきりに|頻繁~ひんぱん~Thường xuyên
N1|琴|CẦM|đàn koto|きん・ごん|こと|琴~こと~Đàn koto
N1|班|BAN|nhóm, ban|はん||班~はん~Tổ
N1|棚|BẰNG|kệ|ほう|たな・だな|本棚~ほんだな~Giá sách;戸棚~とだな~Tủ
N1|潔|KHIẾT|trong sạch|けつ|いさぎよい|清潔~せいけつ~Sạch sẽ;不潔~ふけつ~Bẩn thỉu
N1|酷|KHỐC|khốc liệt|こく|ひどい|残酷~ざんこく~Tàn khốc;冷酷~れいこく~Tàn nhẫn
N1|宰|TỂ|cai quản|さい||宰相~さいしょう~Tể tướng;主宰~しゅさい~Chủ trì
N1|廊|LANG|hành lang|ろう||廊下~ろうか~Hành lang
N1|寂|TỊCH|cô đơn|じゃく・せき|さび・さびしい・さびれる|寂しい~さびしい~Cô đơn
N1|辰|THÌN|thìn|しん・じん|たつ|辰~たつ~Thìn (con rồng)
N1|霞|HÀ|sương mù|か・げ|かすみ・かすむ|霞む~かすむ~Mờ sương
N1|伏|PHỤC|nằm úp|ふく|ふせる・ふす|降伏~こうふく~Đầu hàng
N1|碁|KỲ|cờ vây|ご||碁盤~ごばん~Bàn cờ vây;碁~ご~Cờ vây
N1|俗|TỤC|tục|ぞく||風俗~ふうぞく~Phong tục;民俗~みんぞく~Dân gian
N1|漠|MẠC|mênh mông|ばく||砂漠~さばく~Sa mạc
N1|邪|TÀ|tà|じゃ|よこしま|邪魔~じゃま~Làm phiền;お邪魔します~おじゃまします~Xin phép làm phiền
N1|晶|TINH|tinh thể|しょう||結晶~けっしょう~Tinh thể
N1|墨|MẶC|mực|ぼく|すみ|墨~すみ~Mực tàu;墨出し~すみだし~Lấy dấu
N1|鎮|TRẤN|trấn|ちん|しずめる・しずまる・おさえ|鎮静~ちんせい~An thần, lắng dịu;鎮火~ちんか~Dập tắt lửa
N1|洞|ĐỘNG|hang động|どう|ほら|洞窟~どうくつ~Hang động;洞察~どうさつ~Thấu suốt
N1|履|LÝ|mang (giày), lý lịch|り|はく|草履~ぞうり~Dép zori
N1|劣|LIỆT|kém|れつ|おとる|劣る~おとる~Kém hơn
N1|那|NA|na|な・だ|なに・なんぞ・いかん|旦那~だんな~Chồng
N1|殴|ẨU|đánh|おう|なぐる|殴る~なぐる~Đấm
N1|娠|THẦN|mang thai|しん||妊娠~にんしん~Mang thai
N1|奉|PHỤNG|phụng|ほう・ぶ|たてまつる・まつる・ほうずる|奉る~たてまつる~Dâng;奉仕~ほうし~Phục vụ
N1|憂|ƯU|lo âu|ゆう|うれえる・うれい・うい|憂鬱~ゆううつ~U uất
N1|朴|PHÁC|mộc mạc|ぼく|ほう・ほお・えのき|素朴~そぼく~Mộc mạc
N1|亭|ĐÌNH|đình|てい・ちん||料亭~りょうてい~Nhà hàng Nhật cao cấp;亭主~ていしゅ~Chồng, chủ nhà
N1|淳|THUẦN|chân thật|じゅん・しゅん|あつい|淳朴~じゅんぼく~Chất phác
N1|怪|QUÁI|quái lạ|かい・け|あやしい・あやしむ|怪しい~あやしい~Đáng ngờ, khả nghi
N1|鳩|CƯU|bồ câu|きゅう・く|はと・あつめる|鳩~はと~Chim bồ câu
N1|酔|TUÝ|say|すい|よう・よい・よ|酔う~よう~Say;酔っ払い~よっぱらい~Người say rượu
N1|惜|TÍCH|tiếc|せき|おしい・おしむ|惜しい~おしい~Tiếc
N1|穫|HOẠCH|thu hoạch|かく||収穫~しゅうかく~Thu hoạch
N1|佳|GIAI|đẹp|か||佳作~かさく~Tác phẩm hay;絶佳~ぜっか~Tuyệt đẹp
N1|潤|NHUẬN|nhuận, ẩm|じゅん|うるおう・うるおす・うるむ|潤う~うるおう~Ẩm;利潤~りじゅん~Lợi nhuận
N1|悼|ĐIỆU|thương tiếc|とう|いたむ|追悼~ついとう~Tưởng niệm;哀悼~あいとう~Thương tiếc
N1|乏|PHẠP|thiếu thốn|ぼう|とぼしい・ともしい|欠乏~けつぼう~Thiếu hụt;窮乏~きゅうぼう~Nghèo khó
N1|該|CAI|tương ứng|がい||該当~がいとう~Thuộc
N1|赴|PHÓ|đi tới|ふ|おもむく|赴く~おもむく~Đi đến;赴任~ふにん~Đi nhận nhiệm sở
N1|桑|TANG|cây dâu|そう|くわ|桑~くわ~Cây dâu tằm
N1|桂|QUẾ|cây quế|けい|かつら|桂~かつら~Cây quế
N1|髄|TUỶ|tủy|ずい||骨髄~こつずい~Tủy xương;真髄~しんずい~Tinh túy
N1|虎|HỔ|hổ|こ|とら|虎~とら~Con hổ
N1|盆|BỒN|khay, lễ Obon|ぼん||盆地~ぼんち~Lòng chảo
N1|晋|TẤN|tiến|しん|すすむ|晋~しん~Nhà Tấn
N1|穂|TOẠI|bông lúa|すい|ほ|穂~ほ~Bông (lúa)
N1|壮|TRÁNG|tráng|そう|さかん|壮大~そうだい~Hùng vĩ
N1|堤|ĐÊ|đê|てい|つつみ|堤防~ていぼう~Đê
N1|飢|CƠ|đói|き|うえる|飢饉~ききん~Nạn đói;飢える~うえる~Đói khát
N1|傍|BÀNG|bên cạnh|ぼう|かたわら・わき・おか|傍ら~かたわら~Bên cạnh
N1|疫|DỊCH|dịch bệnh|えき・やく||免疫~めんえき~Miễn dịch;疫病~えきびょう~Dịch bệnh
N1|累|LUY|tích lũy|るい||累計~るいけい~Lũy kế;累積~るいせき~Tích lũy
N1|痴|SI|si|ち|しれる・おろか|愚痴~ぐち~Than phiền
N1|搬|BAN|vận chuyển|はん||運搬~うんぱん~Vận chuyển;搬入~はんにゅう~Mang vào
N1|晃|HOẢNG|sáng chói|こう|あきらか|晃々~こうこう~Sáng rực
N1|癒|DŨ|chữa lành|ゆ|いえる・いやす|癒す~いやす~Chữa lành, xoa dịu;治癒~ちゆ~Chữa khỏi
N1|桐|ĐỒNG|cây ngô đồng|とう・どう|きり|桐~きり~Cây ngô đồng
N1|寸|THỐN|tấc|すん||寸法~すんぽう~Kích thước
N1|郭|QUÁCH|thành quách|かく|くるわ|輪郭~りんかく~Đường nét, đường viền
N1|尿|NIỆU|nước tiểu|にょう|ゆばり・いばり・しと|尿~にょう~Nước tiểu;屎尿~しにょう~Chất thải người
N1|凶|HUNG|hung|きょう||凶作~きょうさく~Mất mùa
N1|吐|THỔ|nôn, nhổ|と|はく・つく|吐く~はく~Nôn;吐き気~はきけ~Buồn nôn
N1|宴|YẾN|tiệc|えん|うたげ|宴会~えんかい~Tiệc
N1|鷹|ƯNG|chim ưng|よう・おう|たか|鷹~たか~Chim ưng
N1|賓|TÂN|khách quý|ひん||来賓~らいひん~Khách mời;国賓~こくひん~Quốc khách
N1|虜|LỖ|tù binh|りょ・ろ|とりこ・とりく|捕虜~ほりょ~Tù binh
N1|陶|ĐÀO|gốm|とう|すえ|陶器~とうき~Đồ gốm
N1|鐘|CHUNG|chuông|しょう|かね|釣り鐘~つりがね~Chuông chùa;鐘~かね~Chuông
N1|憾|HÁM|hối tiếc|かん|うらむ|遺憾~いかん~Đáng tiếc
N1|猪|TRƯ|lợn rừng|ちょ|い・いのしし|猪~いのしし~Lợn rừng
N1|紘|HOÀNH|dây|こう|おおづな・つな・つなぐ|八紘~はっこう~Bát phương (khắp thế gian)
N1|磁|TỪ|từ tính|じ||磁気~じき~Từ tính;磁器~じき~Đồ sứ
N1|弥|DI|di, càng|み・び|や・いや・いよいよ|弥生~やよい~Tháng ba âm lịch, thời Yayoi
N1|昆|CÔN|côn trùng|こん||昆虫~こんちゅう~Côn trùng
N1|粗|THÔ|thô|そ|あらい・あら|粗末~そまつ~Sơ sài;粗い~あらい~Thô, sần sùi
N1|訂|ĐÍNH|đính chính|てい|ただす|改訂~かいてい~Hiệu đính (sách);訂正~ていせい~Đính chính
N1|芽|NHA|mầm|が|め|発芽~はつが~Nảy mầm;芽~め~Mầm
N1|庄|TRANG|trang trại|しょう・そ・そう||庄屋~しょうや~Trưởng làng
N1|傘|TẢN|ô|さん|かさ|傘~かさ~Ô
N1|敦|ĐÔN|đôn hậu|とん・たい・だん|あつい|敦厚~とんこう~Đôn hậu
N1|騎|KỴ|cưỡi|き||騎手~きしゅ~Nài ngựa;騎馬~きば~Cưỡi ngựa
N1|寧|NINH|an ninh|ねい|むしろ|寧ろ~むしろ~Thà rằng
N1|循|TUẦN|tuần hoàn|じゅん||循環~じゅんかん~Tuần hoàn
N1|忍|NHẪN|nhẫn nại|にん|しのぶ・しのばせる|忍耐~にんたい~Nhẫn nại;忍者~にんじゃ~Ninja
N1|怠|ĐÃI|lười|たい|おこたる・なまける|怠ける~なまける~Lười biếng
N1|如|NHƯ|như|じょ・にょ|ごとし|突如~とつじょ~Đột nhiên
N1|寮|LIÊU|ký túc xá|りょう||寮~りょう~Ký túc xá
N1|祐|HỮU|giúp đỡ|ゆう・う|たすける|天祐~てんゆう~Trời giúp
N1|鵬|BẰNG|chim bằng|ほう|おおとり|鵬~おおとり~Chim bằng
N1|鉛|DUYÊN|chì|えん|なまり|鉛筆~えんぴつ~Bút chì
N1|珠|CHÂU|ngọc trai|しゅ|たま|真珠~しんじゅ~Ngọc trai
N1|凝|NGƯNG|đông đặc|ぎょう|こる・こらす・こごらす|凝る~こる~Đam mê;凝らす~こらす~Tập trung
N1|苗|MIÊU|cây non|びょう・みょう|なえ・なわ|苗~なえ~Cây giống
N1|獣|THÚ|thú|じゅう|けもの・けだもの|獣~けだもの~Thú vật;怪獣~かいじゅう~Quái vật
N1|哀|AI|bi ai|あい|あわれ・あわれむ・かなしい|哀れ~あわれ~Đáng thương
N1|跳|KHIÊU|nhảy|ちょう|はねる・とぶ・とび|跳ねる~はねる~Nhảy, bắn tung tóe
N1|匠|TƯỢNG|thợ thủ công|しょう|たくみ|巨匠~きょしょう~Bậc thầy;匠~たくみ~Nghệ nhân
N1|垂|THUỲ|rủ xuống|すい|たれる・たらす・たれ|垂れる~たれる~Rủ xuống;垂直~すいちょく~Thẳng đứng
N1|蛇|XÀ|rắn|じゃ・だ・い|へび|蛇口~じゃぐち~Vòi nước
N1|澄|TRỪNG|trong|ちょう|すむ・すます|澄む~すむ~Trong (nước, trời)
N1|縫|PHÙNG|may|ほう|ぬう|裁縫~さいほう~May vá;縫う~ぬう~May
N1|僧|TĂNG|nhà sư|そう||僧~そう~Nhà sư
N1|眺|DIỂU|ngắm|ちょう|ながめる|眺め~ながめ~Quang cảnh;眺める~ながめる~Ngắm nhìn
N1|亘|TUYÊN|kéo dài|こう・かん・せん|わたる・もとめる|亘る~わたる~Kéo dài, trải qua
N1|呉|NGÔ|Ngô|ご|くれる・くれ|呉服~ごふく~Vải kimono
N1|凡|PHÀM|bình thường|ぼん・はん|およそ・おうよそ・すべて|大凡~おおよそ~Khoảng, đại khái;平凡~へいぼん~Bình thường
N1|憩|KHẾ|nghỉ ngơi|けい|いこい・いこう|休憩~きゅうけい~Nghỉ giải lao;休憩所~きゅうけいじょ~Chỗ nghỉ
N1|媛|VIÊN|mỹ nữ|えん|ひめ|愛媛~えひめ~Ehime
N1|溝|CÂU|rãnh|こう|みぞ|溝~どぶ~Rãnh
N1|恭|CUNG|cung kính|きょう|うやうやしい|恭しい~うやうやしい~Cung kính
N1|刈|NGẢI|cắt (cỏ)|がい・かい|かる|刈る~かる~Cắt (cỏ, tóc)
N1|睡|THUỴ|ngủ|すい|ねむる・ねむい|睡眠~すいみん~Giấc ngủ
N1|錯|THÁC|lẫn lộn|さく・しゃく||錯誤~さくご~Sai lầm
N1|伯|BÁ|bác|はく||伯父・叔父さん~おじさん~Chú, bác, cậu;伯母さん・叔母さん~おばさん~Cô, dì, bác gái
N1|笹|THẾ|lá tre||ささ|笹~ささ~Tre lá nhỏ
N1|穀|CỐC|ngũ cốc|こく||穀物~こくもつ~Ngũ cốc
N1|陵|LĂNG|lăng|りょう|みささぎ|丘陵~きゅうりょう~Đồi núi
N1|霧|VỤ|sương mù|む・ぼう・ぶ|きり|霧~きり~Sương mù
N1|魂|HỒN|linh hồn|こん|たましい・たま|魂~たましい~Linh hồn
N1|弊|TỆ|tệ hại|へい||弊害~へいがい~Tác hại;弊社~へいしゃ~Công ty chúng tôi (khiêm nhường)
N1|妃|PHI|phi|ひ|きさき|王妃~おうひ~Hoàng phi
N1|舶|BẠC|tàu|はく||船舶~せんぱく~Tàu thuyền
N1|餓|NGÃ|đói|が|うえる|飢餓~きが~Nạn đói;餓死~がし~Chết đói
N1|窮|CÙNG|cùng cực|きゅう・きょう|きわめる・きわまる・きわまり|窮屈~きゅうくつ~Chật chội;窮乏~きゅうぼう~Nghèo khó
N1|掌|CHƯỞNG|lòng bàn tay|しょう|てのひら・たなごころ|車掌~しゃしょう~Nhân viên soát vé
N1|麗|LỆ|đẹp|れい|うるわしい・うららか|綺麗~きれい~Đẹp
N1|綾|LĂNG|lụa hoa|りん|あや|綾~あや~Hoa văn
N1|臭|XÚ|mùi hôi|しゅう|くさい・におう|臭い~くさい~Hôi;面倒臭い~めんどうくさい~Phiền phức
N1|悦|DUYỆT|vui|えつ|よろこぶ・よろこばす|喜悦~きえつ~Vui mừng;悦楽~えつらく~Khoái lạc
N1|刃|NHẪN|lưỡi dao|じん・にん|は・やいば・きる|刃~は~Lưỡi dao
N1|縛|PHƯỢC|trói|ばく|しばる|縛る~しばる~Trói, buộc
N1|暦|LỊCH|lịch|れき・りゃく|こよみ|西暦~せいれき~Dương lịch
N1|宜|NGHI|thích hợp|ぎ|よろしい・よろしく|適宜~てきぎ~Tùy lúc thích hợp;便宜~べんぎ~Tiện lợi
N1|盲|MANH|mù|もう|めくら|盲点~もうてん~Điểm mù
N1|粋|TUÝ|tinh túy|すい|いき|純粋~じゅんすい~Thuần khiết
N1|辱|NHỤC|nhục|じょく|はずかしめる|侮辱~ぶじょく~Lăng mạ
N1|毅|NGHỊ|kiên nghị|き・ぎ|つよい|毅然~きぜん~Cương nghị
N1|轄|HẠT|quản hạt|かつ|くさび|管轄~かんかつ~Quản lý, thẩm quyền;所轄~しょかつ~Thuộc quyền quản lý
N1|猿|VIÊN|khỉ|えん|さる|猿~さる~Con khỉ
N1|弦|HUYỀN|dây cung|げん|つる|弦~つる~Dây cung;管弦楽~かんげんがく~Dàn nhạc
N1|稔|NHẪM|chín (lúa)|ねん・じん・にん|みのる・みのり|稔る~みのる~Kết trái, chín
N1|窒|TRẤT|ngạt|ちつ||窒息~ちっそく~Ngạt thở
N1|炊|XUY|nấu cơm|すい|たく・だき|炊く~たく~Nấu (cơm);炊事~すいじ~Nấu nướng
N1|洪|HỒNG|lũ lụt|こう||洪水~こうずい~Lũ lụt
N1|摂|NHIẾP|nhiếp, hấp thụ|せつ・しょう|おさめる・かねる・とる|摂取~せっしゅ~Hấp thụ;摂氏~せっし~Độ C
N1|飽|BÃO|chán, no|ほう|あきる・あかす・あく|飽きる~あきる~Chán;飽くまで~あくまで~Đến cùng, kiên quyết
N1|冗|NHŨNG|thừa|じょう||冗談~じょうだん~Câu đùa
N1|桃|ĐÀO|đào|とう|もも|桃~もも~Quả đào
N1|狩|THÚ|săn|しゅ|かる・かり・がり|狩り~かり~Săn bắn
N1|朱|CHU|đỏ son|しゅ|あけ|朱色~しゅいろ~Màu son đỏ
N1|渦|OA|xoáy nước|か|うず|渦~うず~Xoáy nước
N1|紳|THÂN|thân sĩ|しん||紳士~しんし~Quý ông
N1|枢|XU|then chốt|すう・しゅ|とぼそ・からくり|中枢~ちゅうすう~Trung tâm
N1|碑|BI|bia|ひ|いしぶみ|碑~ひ~Bia đá
N1|鍛|ĐOÀN|rèn|たん|きたえる|鍛える~きたえる~Rèn luyện
N1|刀|ĐAO|dao, kiếm|とう|かたな・そり|剃刀~かみそり~Dao cạo
N1|鼓|CỔ|trống|こ|つづみ|太鼓~たいこ~Trống
N1|裸|KHOẢ|trần truồng|ら|はだか|裸足~はだし~Chân trần;裸~はだか~Khỏa thân
N1|猶|DO|còn, hoãn|ゆう・ゆ|なお|猶予~ゆうよ~Gia hạn, hoãn
N1|塊|KHỐI|khối|かい・け|かたまり・つちくれ|塊~かたまり~Khối
N1|旋|TOÀN|xoay|せん|めぐる・いばり|斡旋~あっせん~Môi giới;旋盤~せんばん~Máy tiện
N1|弓|CUNG|cung|きゅう|ゆみ|弓~ゆみ~Cung
N1|幣|TỆ|tiền tệ|へい|ぬさ|紙幣~しへい~Tiền giấy
N1|膜|MÔ|màng|まく||膜~まく~Màng
N1|扇|PHIẾN|quạt|せん|おうぎ|扇ぐ~あおぐ~Quạt;扇子~せんす~Quạt xếp
N1|腸|TRÀNG|ruột|ちょう|はらわた・わた|腸~ちょう~Ruột
N1|槽|TÀO|bể chứa|そう|ふね|水槽~すいそう~Bể nước;浴槽~よくそう~Bồn tắm
N1|慈|TỪ|từ bi|じ|いつくしむ|慈善~じぜん~Từ thiện;慈悲~じひ~Từ bi
N1|楊|DƯƠNG|cây dương|よう|やなぎ|楊枝~ようじ~Tăm xỉa răng
N1|伐|PHẠT|chặt|ばつ・はつ・か|きる・そむく・うつ|伐採~ばっさい~Chặt hạ cây;殺伐~さつばつ~Tàn nhẫn, khô khốc
N1|駿|TUẤN|tuấn mã|しゅん・すん|すぐれる|駿馬~しゅんめ~Ngựa tốt
N1|漬|TÝ|ngâm, muối|し|つける・つかる・づけ|漬ける~つける~Ngâm
N1|糾|CỦ|rối, kiểm tra|きゅう|ただす|糾弾~きゅうだん~Lên án;紛糾~ふんきゅう~Rối ren
N1|亮|LƯỢNG|sáng|りょう|あきらか|亮~りょう~Sáng (tên người)
N1|墳|PHẦN|mộ|ふん||古墳~こふん~Gò mộ cổ
N1|坪|BÌNH|tsubo (đơn vị đo)|へい|つぼ|坪~つぼ~Tsubo (≈3,3 m²)
N1|紺|CÁM|xanh đậm|こん||紺~こん~Xanh đậm (navy)
N1|娯|NGU|giải trí|ご||娯楽~ごらく~Giải trí
N1|椿|XUÂN|hoa trà|ちん・ちゅん|つばき|椿~つばき~Hoa trà
N1|舌|THIỆT|lưỡi|ぜつ|した|舌~した~Lưỡi
N1|羅|LA|la, lưới|ら|うすもの|網羅~もうら~Bao quát
N1|峡|GIÁP|eo, hẻm núi|きょう・こう|はざま|海峡~かいきょう~Eo biển
N1|俸|BỔNG|bổng lộc|ほう||年俸~ねんぽう~Lương năm;俸給~ほうきゅう~Lương bổng
N1|厘|LY|li|りん||一厘~いちりん~Một ly (1/1000)
N1|峰|PHONG|đỉnh núi|ほう|みね・ね|峰~みね~Đỉnh núi
N1|圭|KHUÊ|ngọc khuê|けい・け||圭角~けいかく~Góc cạnh
N1|醸|NHƯỠNG|ủ|じょう|かもす|醸造~じょうぞう~Ủ (rượu, nước tương);醸成~じょうせい~Tạo nên (bầu không khí)
N1|蓮|LIÊN|sen|れん|はす・はちす|蓮~はす~Hoa sen
N1|弔|ĐIẾU|viếng|ちょう|とむらう・とぶらう|弔問~ちょうもん~Viếng tang;弔う~とむらう~Cúng viếng
N1|乙|ẤT|ất, thứ hai|おつ・いつ|おと・きのと|乙~おつ~Ất
N1|汁|HIỆP|nước canh|じゅう|しる・つゆ|汁~しる~Nước canh
N1|尼|NI|ni cô|に|あま|尼~あま~Ni cô
N1|遍|BIẾN|khắp|へん|あまねく|～遍~～へん~～ lần
N1|衡|HÀNH|cân bằng|こう||均衡~きんこう~Cân bằng
N1|薫|HUÂN|hương thơm|くん|かおる|薫る~かおる~Tỏa hương;薫陶~くんとう~Hun đúc, dạy dỗ
N1|猟|LIỆP|săn bắn|りょう|かり・かる|狩猟~しゅりょう~Săn bắn;猟師~りょうし~Thợ săn
N1|羊|DƯƠNG|cừu|よう|ひつじ|羊毛~ようもう~Lông cừu
N1|款|KHOẢN|khoản|かん||約款~やっかん~Điều khoản hợp đồng;定款~ていかん~Điều lệ công ty
N1|閲|DUYỆT|duyệt|えつ|けみする|閲覧~えつらん~Xem
N1|偵|TRINH|trinh thám|てい||探偵~たんてい~Thám tử;偵察~ていさつ~Trinh sát
N1|喝|HÁT|quát|かつ||喝采~かっさい~Hoan hô;恐喝~きょうかつ~Tống tiền
N1|敢|CẢM|dám|かん|あえて・あえない・あえず|勇敢~ゆうかん~Dũng cảm;敢えて~あえて~Dám
N1|胎|THAI|thai|たい||胎児~たいじ~Thai nhi;母胎~ぼたい~Bụng mẹ
N1|酵|DIẾU|men|こう||発酵~はっこう~Lên men;酵素~こうそ~Enzyme
N1|憤|PHẪN|phẫn nộ|ふん|いきどおる|憤慨~ふんがい~Phẫn nộ
N1|豚|ĐỒN|lợn|とん|ぶた|豚肉~ぶたにく~Thịt lợn
N1|遮|GIÀ|che chắn|しゃ|さえぎる|遮る~さえぎる~Che chắn;遮断器~しゃだんき~Thiết bị ngắt mạch
N1|扉|PHI|cánh cửa|ひ|とびら|扉~とびら~Cánh cửa
N1|硫|LƯU|lưu huỳnh|りゅう||硫酸~りゅうさん~Axit sunfuric;硫黄~いおう~Lưu huỳnh
N1|赦|XÁ|tha thứ|しゃ||恩赦~おんしゃ~Ân xá;容赦~ようしゃ~Nương tay
N1|窃|THIẾT|trộm cắp|せつ|ぬすむ・ひそか|窃盗~せっとう~Trộm cắp
N1|泡|BÀO|bọt|ほう|あわ|泡~あわ~Bọt
N1|瑞|THUỴ|điềm lành|ずい・すい|みず・しるし|瑞々しい~みずみずしい~Tươi tắn
N1|又|HỰU|lại, hơn nữa|ゆう|また・またの|又~また~Lại, nữa
N1|慨|KHÁI|cảm khái|がい||憤慨~ふんがい~Phẫn nộ
N1|紡|PHƯỞNG|kéo sợi|ぼう|つむぐ|紡績~ぼうせき~Kéo sợi
N1|恨|HẬN|hận|こん|うらむ・うらめしい|恨み~うらみ~Mối hận;恨む~うらむ~Oán hận
N1|肪|PHƯƠNG|mỡ|ぼう||脂肪~しぼう~Mỡ
N1|扶|PHÙ|nâng đỡ|ふ|たすける|扶養~ふよう~Phụng dưỡng
N1|戯|HÍ|đùa giỡn|ぎ・げ|たわむれる・ざれる・じゃれる|戯曲~ぎきょく~Kịch bản
N1|伍|NGŨ|hàng ngũ|ご|いつつ|落伍~らくご~Tụt lại phía sau
N1|忌|KỴ|kiêng kỵ|き|いむ・いみ・いまわしい|忌引~きびき~Nghỉ tang;禁忌~きんき~Điều cấm kỵ
N1|濁|TRỌC|đục|だく・じょく|にごる・にごす|濁る~にごる~Đục
N1|奔|BÔN|chạy|ほん|はしる|奔走~ほんそう~Chạy vạy;奔放~ほんぽう~Phóng khoáng
N1|斗|ĐẤU|đấu (đơn vị)|と・とう||北斗七星~ほくとしちせい~Chòm Bắc Đẩu;漏斗~ろうと~Cái phễu
N1|蘭|LAN|lan|らん・ら||蘭~らん~Hoa lan
N1|迅|TẤN|nhanh chóng|じん||迅速~じんそく~Nhanh chóng
N1|肖|TIÊU|giống|しょう|あやかる|肖像~しょうぞう~Chân dung
N1|鉢|BÁT|bát, chậu|はち・はつ||鉢~はち~Chậu
N1|朽|HỦ|mục nát|きゅう|くちる|朽ちる~くちる~Mục nát
N1|殻|XÁC|vỏ|かく・こく・ばい|から・がら|貝殻~かいがら~Vỏ sò;殻~から~Vỏ
N1|享|HƯỞNG|hưởng|きょう・こう|うける|享受~きょうじゅ~Hưởng thụ
N1|秦|TẦN|Tần|しん|はた|秦~しん~Nhà Tần
N1|茅|MAO|cỏ tranh|ぼう・みょう|かや・ちがや|茅~かや~Cỏ tranh
N1|藩|PHIÊN|lãnh địa (han)|はん||藩~はん~Phiên (lãnh địa thời Edo)
N1|沙|SA|cát|さ・しゃ|すな・よなげる|無沙汰~ぶさた~Lâu không liên lạc;御無沙汰~ごぶさた~Lâu không liên lạc
N1|輔|PHỤ|phụ giúp|ほ・ふ|たすける|輔佐~ほさ~Phò tá
N1|媒|MÔI|môi giới|ばい|なこうど|媒体~ばいたい~Phương tiện truyền thông;触媒~しょくばい~Chất xúc tác
N1|鶏|KÊ|gà|けい|にわとり・とり|鶏肉~とりにく~Thịt gà
N1|禅|THIỀN|thiền|ぜん・せん|しずか・ゆずる|禅~ぜん~Thiền
N1|嘱|CHÚC|ủy thác|しょく|しょくする・たのむ|嘱託~しょくたく~Nhân viên hợp đồng;委嘱~いしょく~Ủy thác
N1|胴|ĐỖNG|thân mình|どう||胴体~どうたい~Thân mình
N1|迭|ĐIỆT|thay phiên|てつ||更迭~こうてつ~Cách chức, thay thế
N1|挿|SÁP|cắm vào|そう|さす・はさむ|挿す~さす~Cắm vào
N1|嵐|LAM|bão|らん|あらし|嵐~あらし~Bão
N1|椎|TRUỲ|cột sống|つい・すい|つち・うつ|脊椎~せきつい~Cột sống;椎茸~しいたけ~Nấm hương
N1|絹|QUYÊN|lụa|けん|きぬ|絹~きぬ~Lụa
N1|陪|BỒI|đi kèm|ばい||陪審~ばいしん~Bồi thẩm
N1|剖|PHẪU|mổ xẻ|ぼう||解剖~かいぼう~Giải phẫu
N1|譜|PHỔ|phổ nhạc|ふ||楽譜~がくふ~Bản nhạc
N1|郁|UẤT|thơm nồng|いく||郁々~いくいく~Ngào ngạt
N1|悠|DU|thong thả|ゆう||悠々~ゆうゆう~Thong thả
N1|淑|THỤC|thục nữ|しゅく|しとやか|淑やか~しとやか~Duyên dáng
N1|帆|PHÀM|buồm|はん|ほ|帆~ほ~Cánh buồm;帆船~はんせん~Thuyền buồm
N1|暁|HIỂU|bình minh|ぎょう・きょう|あかつき・さとる|暁~あかつき~Bình minh, khi đã
N1|傑|KIỆT|kiệt xuất|けつ|すぐれる|傑作~けっさく~Kiệt tác
N1|楠|NAM|cây long não|なん・だん・ぜん|くす・くすのき|楠~くすのき~Cây long não
N1|笛|ĐỊCH|sáo|てき|ふえ|笛~ふえ~Sáo
N1|玲|LINH|tiếng ngọc|れい||玲瓏~れいろう~Trong trẻo
N1|奴|NÔ|nô lệ, gã|ど|やつ・やっこ|奴~やつ~Thằng
N1|錠|ĐĨNH|ổ khóa, viên thuốc|じょう||手錠~てじょう~Còng tay
N1|拳|QUYỀN|nắm đấm|けん・げん|こぶし|拳~こぶし~Nắm đấm;拳銃~けんじゅう~Súng lục
N1|翔|TƯỜNG|bay lượn|しょう|かける・とぶ|飛翔~ひしょう~Bay lượn
N1|遷|THIÊN|dời đi|せん|うつる・うつす・みやこがえ|変遷~へんせん~Biến đổi qua thời gian
N1|拙|CHUYẾT|vụng về|せつ|つたない|拙速~せっそく~Vội vàng thiếu kỹ lưỡng
N1|侍|THỊ|samurai|じ・し|さむらい・はべる|侍~さむらい~Võ sĩ samurai
N1|尺|XÍCH|thước|しゃく||尺度~しゃくど~Thước đo, tiêu chuẩn;縮尺~しゅくしゃく~Tỷ lệ thu nhỏ
N1|峠|CA|đèo||とうげ|峠~とうげ~Đèo
N1|篤|ĐỐC|chân thành|とく|あつい|危篤~きとく~Nguy kịch;篤志家~とくしか~Nhà hảo tâm
N1|肇|TRIỆU|khởi đầu|ちょう・じょう・とう|はじめる・はじめ|肇国~ちょうこく~Lập quốc
N1|渇|KHÁT|khát|かつ|かわく|渇く~かわく~Khát
N1|叔|THÚC|chú, cô|しゅく||伯父・叔父さん~おじさん~Chú, bác, cậu;伯母さん・叔母さん~おばさん~Cô, dì, bác gái
N1|雌|THƯ|giống cái|し|め・めす・めん|雌~めす~Con cái
N1|亨|HANH|hanh thông|こう・きょう・ほう|とおる|亨通~こうつう~Hanh thông
N1|堪|KHAM|chịu đựng|かん・たん|たえる・たまる・こらえる|堪える~こらえる~Chịu đựng
N1|叙|TỰ|tự thuật|じょ|ついず・ついで|叙述~じょじゅつ~Tường thuật;叙情~じょじょう~Trữ tình
N1|酢|TẠC|giấm|さく|す|酢~す~Giấm
N1|吟|NGÂM|ngâm thơ|ぎん||吟味~ぎんみ~Xem xét kỹ;口吟む~くちずさむ~Ngâm nga
N1|逓|ĐÁI|lần lượt|てい|かわる・たがいに|逓減~ていげん~Giảm dần;逓信~ていしん~Bưu chính
N1|嶺|LĨNH|đỉnh núi|れい・りょう|みね|分水嶺~ぶんすいれい~Đường phân thủy
N1|甚|THẬM|rất|じん|はなはだ・はなはだしい|甚だしい~はなはだしい~Quá mức, nghiêm trọng
N1|喬|KIỀU|cao|きょう|たかい|喬木~きょうぼく~Cây thân gỗ cao
N1|崇|SÙNG|sùng bái|すう|あがめる|崇拝~すうはい~Sùng bái
N1|漆|TẤT|sơn mài|しつ|うるし|漆~うるし~Sơn mài;漆黒~しっこく~Đen nhánh
N1|岬|GIÁP|mũi đất|こう|みさき|岬~みさき~Mũi đất
N1|癖|TÍCH|tật, thói quen|へき|くせ・くせに|癖~くせ~Thói quen (xấu)
N1|愉|DU|vui vẻ|ゆ|たのしい・たのしむ|愉快~ゆかい~Vui vẻ
N1|寅|DẦN|dần (hổ)|いん|とら|寅~とら~Dần (con hổ)
N1|礁|TIÊU|đá ngầm|しょう||暗礁~あんしょう~Đá ngầm, bế tắc;岩礁~がんしょう~Rạn đá
N1|乃|NÃI|là, bèn|ない・だい・の|の・すなわち・なんじ|乃至~ないし~Từ … đến …, hoặc
N1|洲|CHÂU|châu, cồn|しゅう・す|しま|三角洲~さんかくす~Châu thổ
N1|屯|ĐỒN|đồn trú|とん|たむろ|駐屯~ちゅうとん~Đồn trú
N1|樺|HOA|cây bạch dương|か|かば・かんば|白樺~しらかば~Cây bạch dương
N1|槙|ĐIÊN|cây thông la hán|てん・しん|まき・こずえ|槙~まき~Cây thông la hán
N1|姻|NHÂN|hôn nhân|いん||婚姻~こんいん~Hôn nhân;姻戚~いんせき~Thông gia
N1|巌|NHAM|đá lớn|がん|いわ・いわお・けわしい|巌~いわお~Tảng đá lớn
N1|擬|NGHĨ|mô phỏng|ぎ|まがい・もどき|模擬~もぎ~Mô phỏng, thi thử;擬音~ぎおん~Âm thanh mô phỏng
N1|塀|BÍNH|tường rào|へい・べい||塀~へい~Hàng rào
N1|唇|THẦN|môi|しん|くちびる|唇~くちびる~Môi
N1|睦|MỤC|hòa thuận|ぼく・もく|むつまじい・むつむ・むつぶ|親睦~しんぼく~Thân thiện, giao lưu;和睦~わぼく~Hòa giải
N1|閑|NHÀN|nhàn|かん||閑静~かんせい~Yên tĩnh;閑散~かんさん~Vắng vẻ, ế ẩm
N1|胡|HỒ|Hồ, ngoại lai|う・こ・ご|なんぞ|胡椒~こしょう~Hạt tiêu
N1|幽|U|u tối|ゆう|ふかい・かすか・くらい|幽霊~ゆうれい~Ma
N1|峻|TUẤN|hiểm trở|しゅん|けわしい・たかい|峻烈~しゅんれつ~Nghiêm khắc;急峻~きゅうしゅん~Dốc đứng
N1|曹|TÀO|quan lại|そう・ぞう||法曹~ほうそう~Giới luật sư
N1|詠|VỊNH|ngâm vịnh|えい|よむ・うたう|詠む~よむ~Làm thơ;朗詠~ろうえい~Ngâm thơ
N1|卑|TY|hèn|ひ|いやしい・いやしむ・いやしめる|卑怯~ひきょう~Hèn nhát
N1|侮|VŨ|khinh thường|ぶ|あなどる・あなずる|侮辱~ぶじょく~Lăng mạ
N1|鋳|CHÚ|đúc|ちゅう・い・しゅ|いる|鋳造~ちゅうぞう~Đúc;鋳物~いもの~Đồ đúc
N1|抹|MẠT|xóa, bột|まつ||抹茶~まっちゃ~Trà xanh bột;抹消~まっしょう~Xóa bỏ
N1|尉|UÝ|úy (quân hàm)|い・じょう||大尉~たいい~Đại úy
N1|槻|QUY|cây du|き|つき|槻~つき~Cây zelkova (cổ)
N1|隷|LỆ|nô lệ|れい|したがう・しもべ|奴隷~どれい~Nô lệ;隷属~れいぞく~Lệ thuộc
N1|禍|HOẠ|tai họa|か|わざわい|災禍~さいか~Tai họa;コロナ禍~コロナか~Thời dịch Covid
N1|蝶|ĐIỆP|bướm|ちょう||蝶~ちょう~Con bướm
N1|酪|LẠC|sữa đặc|らく||酪農~らくのう~Chăn nuôi bò sữa
N1|茎|HÀNH|thân cây|けい・きょう|くき|茎~くき~Thân cây
N1|帥|SOÁI|soái|すい||元帥~げんすい~Nguyên soái;統帥~とうすい~Thống soái
N1|逝|THỆ|qua đời|せい|ゆく・いく|逝去~せいきょ~Từ trần;逝く~ゆく~Qua đời
N1|汽|KHÍ|hơi nước|き||汽車~きしゃ~Tàu hơi nước
N1|琢|TRÁC|mài giũa|たく|みがく|切磋琢磨~せっさたくま~Cùng nhau mài giũa
N1|匿|NẶC|giấu|とく|かくまう|匿名~とくめい~Nặc danh;隠匿~いんとく~Che giấu
N1|襟|KHÂM|cổ áo|きん|えり|襟~えり~Cổ áo
N1|蛍|HUỲNH|đom đóm|けい|ほたる|蛍光灯~けいこうとう~Đèn huỳnh quang
N1|蕉|TIÊU|chuối|しょう||芭蕉~ばしょう~Cây chuối, Bashō
N1|寡|QUẢ|góa, ít|か||寡黙~かもく~Ít nói;寡占~かせん~Độc quyền nhóm
N1|琉|LƯU|ngọc lưu ly|りゅう・る||琉球~りゅうきゅう~Lưu Cầu (Okinawa)
N1|痢|LỊ|kiết lỵ|り||下痢~げり~Tiêu chảy
N1|庸|DONG|tầm thường|よう||中庸~ちゅうよう~Trung dung;凡庸~ぼんよう~Tầm thường
N1|朋|BẰNG|bạn|ほう|とも|朋友~ほうゆう~Bằng hữu
N1|坑|KHANH|hầm mỏ|こう||炭坑~たんこう~Mỏ than;坑道~こうどう~Đường hầm mỏ
N1|藍|LAM|chàm|らん|あい|藍色~あいいろ~Màu chàm
N1|賊|TẶC|giặc|ぞく||盗賊~とうぞく~Kẻ cướp;海賊~かいぞく~Cướp biển
N1|搾|TRÁ|vắt|さく|しぼる|搾取~さくしゅ~Bóc lột;搾る~しぼる~Vắt, ép
N1|畔|BẠN|bờ|はん|あぜ・くろ・ほとり|湖畔~こはん~Bờ hồ
N1|遼|LIÊU|xa xôi|りょう||遼遠~りょうえん~Xa xôi
N1|唄|BÁI|bài ca dân gian|ばい|うた・うたう|長唄~ながうた~Trường ca Nhật;小唄~こうた~Khúc hát ngắn
N1|孔|KHỔNG|lỗ|こう・く|あな|孔子~こうし~Khổng Tử;気孔~きこう~Lỗ khí
N1|橘|QUẤT|quýt|きつ|たちばな|橘~たちばな~Cây quýt dại
N1|漱|SẤU|súc miệng|そう・しゅう・す|くちすすぐ・くちそそぐ・うがい|含漱~がんそう~Súc miệng
N1|呂|LỮ|lữ|ろ・りょ|せぼね|お風呂~おふろ~Bồn tắm;風呂敷~ふろしき~Khăn gói furoshiki
N1|拷|KHẢO|tra tấn|ごう||拷問~ごうもん~Tra tấn
N1|嬢|NƯƠNG|cô gái|じょう|むすめ|お嬢さん~おじょうさん~Con gái (người khác)
N1|苑|UYỂN|vườn|えん・おん|その・うつ|苑~その~Khu vườn;御苑~ぎょえん~Ngự uyển
N1|巽|TỐN|tốn (hướng ĐN)|そん|たつみ|巽~たつみ~Hướng đông nam
N1|杜|ĐỖ|rừng|と・とう・ず|もり・ふさぐ・やまなし|杜撰~ずさん~Cẩu thả
N1|渓|HOÁT|khe suối|けい|たに・たにがわ|渓谷~けいこく~Khe núi;渓流~けいりゅう~Suối núi
N1|翁|ÔNG|ông lão|おう|おきな|翁~おきな~Ông lão
N1|廉|LIÊM|liêm, rẻ|れん||廉価~れんか~Giá rẻ;清廉~せいれん~Thanh liêm
N1|謹|CẨN|kính cẩn|きん|つつしむ|謹む~つつしむ~Thận trọng
N1|瞳|ĐỒNG|đồng tử|どう・とう|ひとみ|瞳~ひとみ~Con ngươi
N1|湧|DŨNG|trào ra|ゆう・よう・ゆ|わく|湧く~わく~Phun trào
N1|欣|HÂN|hân hoan|きん・ごん・こん|よろこぶ・よろこび|欣喜~きんき~Vui mừng
N1|窯|DIÊU|lò nung|よう|かま|窯~かま~Lò nung;窯業~ようぎょう~Ngành gốm sứ
N1|褒|BAO|khen ngợi|ほう|ほめる|褒める~ほめる~Khen
N1|醜|XÚ|xấu xí|しゅう|みにくい・しこ|醜い~みにくい~Xấu xí
N1|升|THĂNG|thăng (đơn vị)|しょう|ます|升~ます~Đấu (đong)
N1|殉|TUẪN|tuẫn tiết|じゅん||殉職~じゅんしょく~Hy sinh khi làm nhiệm vụ;殉教~じゅんきょう~Tử vì đạo
N1|煩|PHIỀN|phiền|はん・ぼん|わずらう・わずらわす・うるさがる|煩雑~はんざつ~Rườm rà;煩わしい~わずらわしい~Phiền phức
N1|巴|BA|xoáy|は|ともえ・うずまき|巴~ともえ~Hình dấu phẩy xoáy
N1|禎|TRINH|điềm lành|てい|さいわい|禎祥~ていしょう~Điềm lành
N1|劾|HẶC|đàn hặc|がい||弾劾~だんがい~Luận tội
N1|堕|ĐOẠ|sa đọa|だ|おちる・くずす・くずれる|堕落~だらく~Sa đọa
N1|租|TÔ|thuế|そ||租税~そぜい~Thuế khóa;租借~そしゃく~Thuê đất
N1|稜|LĂNG|góc cạnh|りょう・ろう|いつ・かど|稜線~りょうせん~Sống núi
N1|桟|CHĂN|giàn, cầu tàu|さん・せん|かけはし|桟橋~さんばし~Cầu tàu
N1|倭|OA|Oa (Nhật cổ)|わ・い|やまと・したがう|倭~わ~Nước Oa (Nhật cổ)
N1|婿|TẾ|con rể|せい|むこ|婿~むこ~Con rể
N1|慕|MỘ|ngưỡng mộ|ぼ|したう|慕う~したう~Ngưỡng mộ
N1|斐|PHỈ|văn vẻ|ひ・い||生き甲斐~いきがい~Lẽ sống
N1|罷|BÃI|bãi|ひ|まかり・やめる|罷免~ひめん~Bãi nhiệm
N1|矯|KIỂU|uốn nắn|きょう|ためる|矯正~きょうせい~Chỉnh sửa (răng, hành vi)
N1|某|MỖ|nào đó|ぼう|それがし・なにがし|某~ぼう~Mỗ, một (người/nơi) nào đó;某所~ぼうしょ~Một nơi nào đó
N1|囚|TÙ|tù|しゅう|とらわれる|囚人~しゅうじん~Tù nhân
N1|魁|KHÔI|khôi|かい|さきがけ・かしら|魁~さきがけ~Người tiên phong
N1|虹|HỒNG|cầu vồng|こう|にじ|虹~にじ~Cầu vồng
N1|鴻|HỒNG|chim hồng|こう・ごう|おおとり・ひしくい・おおがり|鴻~おおとり~Chim hồng
N1|泌|BÍ|tiết ra|ひつ・ひ||分泌~ぶんぴつ~Tiết (dịch);泌尿器~ひにょうき~Cơ quan tiết niệu
N1|於|Ư|ở, tại|お・よ|おいて・おける・ああ|於いて~おいて~Tại
N1|赳|CỦ|mạnh mẽ|きゅう||赳々~きゅうきゅう~Dũng mãnh
N1|漸|TIỀM|dần dần|ぜん|ようやく・やや・ようよう|漸く~ようやく~Cuối cùng thì
N1|蚊|VĂN|muỗi|ぶん|か|蚊~か~Con muỗi
N1|葵|QUỲ|cây quỳ|き|あおい|葵~あおい~Cây thục quỳ
N1|厄|ÁCH|tai ách|やく||厄介~やっかい~Phiền toái
N1|藻|TẢO|tảo|そう|も|海藻~かいそう~Rong biển;藻~も~Tảo
N1|禄|LỘC|lộc|ろく|さいわい・ふち|貫禄~かんろく~Phong thái
N1|孟|MẠNH|mạnh, đầu|もう・ぼう・みょう|かしら|孟子~もうし~Mạnh Tử
N1|嫡|ĐÍCH|đích (con chính)|ちゃく・てき||嫡子~ちゃくし~Con trưởng
N1|尭|NGHIÊU|Nghiêu|ぎょう|たかい|尭~ぎょう~Vua Nghiêu
N1|嚇|HÁCH|dọa|かく|おどす|威嚇~いかく~Đe dọa
N1|巳|TỴ|tỵ (rắn)|し|み|巳~み~Tỵ (con rắn)
N1|凸|ĐỘT|lồi|とつ|でこ|凸凹~でこぼこ~Lồi lõm, gồ ghề
N1|暢|SƯỚNG|thông suốt|ちょう|のびる|流暢~りゅうちょう~Lưu loát
N1|韻|VẬN|vần|いん||余韻~よいん~Dư âm;韻~いん~Vần
N1|霜|SƯƠNG|sương giá|そう|しも|霜~しも~Sương giá
N1|硝|TIÊU|nitrat|しょう||硝子~ガラス~Kính, thủy tinh;硝酸~しょうさん~Axit nitric
N1|勅|SẮC|chiếu chỉ|ちょく|いましめる・みことのり|勅語~ちょくご~Chiếu chỉ
N1|芹|CẦN|rau cần|きん|せり|芹~せり~Rau cần
N1|杏|HẠNH|mơ|きょう・あん・こう|あんず|杏~あんず~Quả mơ
N1|棺|QUAN|quan tài|かん||棺~ひつぎ~Quan tài
N1|儒|NHO|nho|じゅ||儒教~じゅきょう~Nho giáo
N1|鳳|PHƯỢNG|phượng|ほう・ふう||鳳凰~ほうおう~Phượng hoàng
N1|馨|HINH|hương thơm|けい・きょう|かおる・かおり|馨しい~かぐわしい~Thơm ngát
N1|慧|TUỆ|tuệ|けい・え|さとい|知慧~ちえ~Trí tuệ
N1|愁|SẦU|sầu|しゅう|うれえる・うれい|郷愁~きょうしゅう~Nỗi nhớ quê
N1|楼|LÂU|lầu|ろう|たかどの|楼閣~ろうかく~Lầu các;鐘楼~しょうろう~Gác chuông
N1|彬|BÂN|văn nhã|ひん・ふん|うるわしい・あきらか|彬々~ひんぴん~Văn chất hài hòa
N1|匡|KHUÔNG|sửa|きょう・おう|すくう|匡正~きょうせい~Sửa cho ngay
N1|眉|MY|lông mày|び・み|まゆ|眉~まゆ~Lông mày
N1|欽|KHÂM|kính|きん・こん|つつしむ|欽定~きんてい~Do vua ban
N1|薪|TÂN|củi|しん|たきぎ・まき|薪~まき~Củi
N1|褐|CÁT|nâu|かつ||褐色~かっしょく~Màu nâu
N1|賜|TỨ|ban tặng|し|たまわる・たまう・たもう|賜る~たまわる~Được ban
N1|嵯|THA|cao chót vót|さ・し||嵯峨~さが~Saga (Kyoto)
N1|綜|TỔNG|tổng hợp|そう|おさめる・すべる|綜合~そうごう~Tổng hợp
N1|繕|THIỆN|sửa chữa|ぜん|つくろう|修繕~しゅうぜん~Sửa chữa
N1|栓|XUYÊN|nút|せん||栓~せん~Nút chai
N1|翠|THUÝ|xanh ngọc|すい|かわせみ・みどり|翡翠~ひすい~Ngọc bích
N1|鮎|NIÊM|cá ayu|でん・ねん|あゆ・なまず|鮎~あゆ~Cá ayu
N1|榛|TRĂN|cây phỉ|しん・はん|はしばみ・はり|榛~はしばみ~Cây phỉ
N1|凹|AO|lõm|おう|くぼむ・へこむ・ぼこ|凸凹~でこぼこ~Lồi lõm, gồ ghề;凹む~へこむ~Lõm, móp
N1|艶|DIỄM|bóng, quyến rũ|えん|つや・なまめかしい・あでやか|艶~つや~Độ bóng
N1|惣|TỔNG|tất cả|そう|すべて|惣菜~そうざい~Món ăn kèm làm sẵn
N1|蔦|ĐIỂU|dây thường xuân|ちょう|つた|蔦~つた~Dây thường xuân
N1|錬|LUYỆN|luyện|れん|ねる|錬金術~れんきんじゅつ~Thuật giả kim;鍛錬~たんれん~Rèn luyện
N1|隼|CHUẨN|chim cắt|しゅん・じゅん|はやぶさ|隼~はやぶさ~Chim cắt
N1|渚|CHỬ|bãi nước|しょ|なぎさ|渚~なぎさ~Bờ nước
N1|衷|TRUNG|lòng|ちゅう||折衷~せっちゅう~Chiết trung
N1|逐|TRỤC|đuổi theo, lần lượt|ちく||逐次~ちくじ~Lần lượt
N1|斥|XÍCH|bài xích|せき|しりぞける|排斥~はいせき~Bài trừ;斥候~せっこう~Trinh sát
N1|稀|HY|hiếm|き・け|まれ・まばら|稀~まれ~Hiếm
N1|芙|PHÙ|phù dung|ふ||芙蓉~ふよう~Hoa phù dung
N1|詔|CHIẾU|chiếu thư|しょう|みことのり|詔~みことのり~Chiếu chỉ
N1|皐|CAO|đầm|こう|さつき|皐月~さつき~Tháng năm âm lịch
N1|雛|SỒ|gà con, búp bê|すう・す・じゅ|ひな・ひよこ|雛~ひな~Chim non;雛祭~ひなまつり~Lễ hội búp bê
N1|惟|DUY|suy nghĩ|い・ゆい|おもんみる・これ・おもうに|思惟~しい~Tư duy
N1|佑|HỮU|giúp đỡ|ゆう・う|たすける|佑助~ゆうじょ~Phù trợ
N1|耀|DIỆU|rực rỡ|よう|かがやく・ひかり|栄耀~えいよう~Vinh hoa
N1|黛|ĐẠI|mực kẻ mày|たい|まゆずみ|黛~まゆずみ~Chì kẻ mày
N1|渥|ÁC|ân cần|あく|あつい・うるおう|渥美~あつみ~Atsumi (địa danh)
N1|憧|SUNG|khao khát|しょう・とう・どう|あこがれる|憧れる~あこがれる~Ngưỡng mộ, khao khát
N1|宵|TIÊU|tối sớm|しょう|よい|今宵~こよい~Đêm nay;宵~よい~Chập tối
N1|妄|VỌNG|vọng|もう・ぼう|みだりに|妄想~もうそう~Ảo tưởng;妄言~もうげん~Lời nói càn
N1|惇|ĐÔN|chân thành|しゅん・じゅん・とん|あつい|惇~じゅん~Chân thành (tên người)
N1|脩|TU|dài, thịt khô|しゅう|おさめる・ながい・ほじし|束脩~そくしゅう~Lễ nhập học (xưa)
N1|甫|PHỦ|mới|ほ・ふ|はじめて|甫~はじめ~Bắt đầu (tên người)
N1|酌|CHƯỚC|rót rượu|しゃく|くむ|酌む~くむ~Rót (rượu)
N1|蚕|TẰM|tằm|さん・てん|かいこ・こ|蚕~かいこ~Con tằm;養蚕~ようさん~Nghề nuôi tằm
N1|嬉|HY|vui chơi|き|うれしい・たのしむ|嬉しい~うれしい~Vui
N1|蒼|THƯƠNG|xanh thẫm|そう|あおい|蒼白~そうはく~Tái mét
N1|暉|HUY|ánh sáng|き|かがやく|暉~き~Ánh sáng (tên người)
N1|頒|BAN|ban phát|はん|わかつ|頒布~はんぷ~Phân phát
N1|只|CHỈ|chỉ|し|ただ|只~ただ~Chỉ
N1|肢|CHI|chi (tay chân)|し||選択肢~せんたくし~Phương án lựa chọn;下肢~かし~Chi dưới
N1|檀|ĐÀN|đàn hương|だん・たん|まゆみ|檀家~だんか~Gia đình bảo trợ chùa;栴檀~せんだん~Cây đàn hương
N1|凱|KHẢI|khải hoàn|がい・かい|かちどき・やわらぐ|凱旋~がいせん~Khải hoàn
N1|彗|TUỆ|sao chổi|すい・え・けい|ほうき|彗星~すいせい~Sao chổi
N1|謄|ĐẰNG|sao chép|とう||謄本~とうほん~Bản sao (hộ tịch)
N1|梓|TỬ|cây tử|し|あずさ|上梓~じょうし~Xuất bản
N1|丑|SỬU|sửu (trâu)|ちゅう|うし|丑~うし~Sửu (con trâu)
N1|嗣|TỰ|nối dõi|し||後嗣~こうし~Người nối dõi
N1|叶|DIỆP|thành hiện thực|きょう|かなえる・かなう|叶う~かなう~Thành hiện thực;叶える~かなえる~Đáp ứng (mong ước)
N1|汐|TỊCH|nước triều|せき|しお・うしお・せい|潮汐~ちょうせき~Thủy triều
N1|絢|HUYẾN|lộng lẫy|けん||絢爛~けんらん~Lộng lẫy
N1|朔|SÓC|mùng một|さく|ついたち|朔日~ついたち~Ngày mồng một
N1|伽|GIÀ|già (phiên âm)|か・が・きゃ|とぎ|御伽話~おとぎばなし~Truyện cổ tích
N1|畝|MẪU|luống|ぼう・ほ・も|せ・うね|畝~うね~Luống đất
N1|抄|SAO|trích|しょう||抄録~しょうろく~Trích yếu;抄本~しょうほん~Bản trích
N1|爽|SẢNG|sảng khoái|そう|あきらか・さわやか・たがう|爽快~そうかい~Sảng khoái;爽やか~さわやか~Tươi mát
N1|黎|LÊ|lê, bình minh|れい・り|くろい|黎明~れいめい~Bình minh, buổi đầu
N1|惰|NOẠ|lười biếng|だ||怠惰~たいだ~Lười biếng;惰性~だせい~Quán tính
N1|蛮|MAN|man rợ|ばん|えびす|野蛮~やばん~Dã man
N1|冴|NHẠ|trong trẻo|ご・こ|さえる・こおる・ひえる|冴える~さえる~Trong trẻo
N1|旺|VƯỢNG|vượng|おう・きょう・ごう|かがやき・うつくしい・さかん|旺盛~おうせい~Dồi dào, sung sức
N1|萌|MANH|nảy mầm|ほう|もえる・きざす・めばえ|萌芽~ほうが~Mầm mống;萌える~もえる~Nảy mầm
N1|偲|TY|tưởng nhớ|さい・し|しのぶ|偲ぶ~しのぶ~Nhớ về, tưởng nhớ
N1|壱|NHẤT|một (văn bản)|いち・いつ|ひとつ|壱~いち~Một (viết trong chứng từ)
N1|瑠|LƯU|ngọc lưu ly|る・りゅう||瑠璃~るり~Ngọc lưu ly
N1|允|DUẪN|cho phép|いん|じょう・まことに・ゆるす|允許~いんきょ~Cho phép
N1|侯|HẦU|hầu tước|こう||諸侯~しょこう~Chư hầu;侯爵~こうしゃく~Hầu tước
N1|蒔|THÌ|gieo|し・じ|うえる・まく|蒔く~まく~Gieo
N1|鯉|LÝ|cá chép|り|こい|鯉~こい~Cá chép;鯉のぼり~こいのぼり~Cờ cá chép
N1|弧|HỒ|vòng cung|こ||括弧~かっこ~Dấu ngoặc
N1|遥|DAO|xa xăm|よう|はるか|遥か~はるか~Xa xôi
N1|舜|THUẤN|Thuấn|しゅん||舜~しゅん~Vua Thuấn
N1|瑛|ANH|ánh ngọc|えい||瑛~えい~Ánh ngọc (tên người)
N1|附|PHỤ|đính kèm|ふ|つける・つく|附属~ふぞく~Trực thuộc
N1|彪|BƯU|vằn hổ|ひょう・ひゅう|あや|彪~ひょう~Vằn hổ (tên người)
N1|卯|MÃO|mão (mèo/thỏ)|ぼう・もう|う|卯~う~Mão (con mèo/thỏ)
N1|但|ĐÁN|tuy nhiên|たん|ただし|但し~ただし~Tuy nhiên
N1|綺|Ỷ|lụa đẹp|き|あや|綺麗~きれい~Đẹp
N1|芋|DỤ|khoai|う|いも|芋~いも~Khoai;里芋~さといも~Khoai môn
N1|茜|THIẾN|cây thiến thảo, đỏ|せん|あかね|茜色~あかねいろ~Màu đỏ thẫm
N1|凌|LĂNG|vượt qua|りょう|しのぐ|凌ぐ~しのぐ~Vượt qua
N1|皓|HẠO|trắng sáng|こう|しろい・ひかる|皓々~こうこう~Trắng sáng
N1|洸|QUANG|nước lấp lánh|こう||洸~こう~Nước lấp lánh (tên người)
N1|毬|CẦU|quả cầu|きゅう|いが・まり|毬~まり~Quả bóng
N1|婆|BÀ|bà già|ば|ばば・ばあ|老婆~ろうば~Bà lão
N1|緋|PHI|đỏ tươi|ひ|あけ・あか|緋色~ひいろ~Màu đỏ tươi
N1|鯛|ĐIÊU|cá tráp|ちょう|たい|鯛~たい~Cá tráp
N1|怜|LIÊN|thông minh|れい・れん・りょう|あわれむ・さとい|怜悧~れいり~Thông minh lanh lợi
N1|邑|ẤP|ấp, làng|ゆう|むら|邑~むら~Làng ấp
N1|倣|PHỎNG|bắt chước|ほう|ならう|倣う~ならう~Bắt chước
N1|碧|BÍCH|xanh biếc|へき・ひゃく||碧~みどり~Xanh biếc;紺碧~こんぺき~Xanh thẳm
N1|啄|TRÁC|mổ|たく・つく・とく|ついばむ・つつく|啄木鳥~きつつき~Chim gõ kiến
N1|穣|NHƯƠNG|bội thu|じょう|わら・ゆたか|豊穣~ほうじょう~Mùa màng bội thu
N1|酉|DẬU|dậu (gà)|ゆう|とり|酉~とり~Dậu (con gà)
N1|悌|ĐỄ|kính anh|てい・だい||孝悌~こうてい~Hiếu đễ
N1|倹|KIỆM|tiết kiệm|けん|つましい・つづまやか|倹約~けんやく~Tiết kiệm
N1|柚|DỮU|quả yuzu|ゆ・ゆう・じく|ゆず|柚子~ゆず~Quả yuzu
N1|繭|KIỂN|kén|けん|まゆ・きぬ|繭~まゆ~Kén tằm
N1|伎|KỸ|kỹ (nghệ)|ぎ・き|わざ・わざおぎ|歌舞伎~かぶき~Kịch Kabuki
N1|瞭|LIỄU|rõ ràng|りょう|あきらか|明瞭~めいりょう~Rõ ràng
N1|颯|TÁP|vi vu|さつ・そう|さっと|颯爽~さっそう~Hiên ngang
N1|諒|LƯỢNG|lượng thứ|りょう|あきらか・まことに|諒承~りょうしょう~Thông cảm, chấp thuận
N1|莉|LỊ|hoa nhài|り・らい・れい||茉莉花~まつりか~Hoa nhài
N1|且|THẢ|và, hơn nữa|しょ・そ・しょう|かつ|且つ~かつ~Và
N1|栞|SAN|thẻ đánh dấu sách|かん|しおり|栞~しおり~Thẻ đánh dấu sách
N1|旦|ĐÁN|buổi sáng|たん・だん|あきらか・あきら・ただし|一旦~いったん~Một khi, tạm thời
N1|楓|PHONG|cây phong|ふう|かえで|楓~かえで~Cây phong
N1|哉|TAI|thay (cảm thán)|さい|かな・や|快哉~かいさい~Hả hê
N1|璃|LY|ngọc lưu ly|り||瑠璃~るり~Ngọc lưu ly
N1|汰|THẢI|đào thải|た・たい|おごる・にごる・よなげる|無沙汰~ぶさた~Lâu không liên lạc;御無沙汰~ごぶさた~Lâu không liên lạc
N1|亥|HỢI|hợi (lợn)|がい・かい|い|亥~い~Hợi (con lợn)
N1|胤|DẬN|dòng dõi|いん|たね|落胤~らくいん~Con rơi
N1|叡|DUỆ|sáng suốt|えい|あきらか|叡智~えいち~Trí tuệ sâu sắc
N1|謁|YẾT|yết kiến|えつ||謁見~えっけん~Yết kiến
N1|箇|CÁ|cái, chiếc|か・こ||箇所~かしょ~Chỗ, điểm, phần
N1|茄|CÀ|cà|か||茄子~なす~Cà tím
N1|侃|KHẢN|cương trực|かん|つよい|侃々諤々~かんかんがくがく~Tranh luận thẳng thắn
N1|莞|HOÀN|mỉm cười|かん|い|莞爾~かんじ~Mỉm cười
N1|誼|NGHỊ|tình nghĩa|ぎ|よしみ・よい|好誼~こうぎ~Tình hữu nghị
N1|鞠|CÚC|quả bóng|きく・きゅう|まり|鞠~まり~Quả bóng
N1|斤|CÂN|cân|きん||一斤~いっきん~Một ổ (bánh mì)
N1|衿|KHÂM|cổ áo|きん・こん|えり|衿~えり~Cổ áo
N1|玖|CỬU|chín (văn bản)|きゅう・く||玖~きゅう~Chín (chứng từ)
N1|虞|NGU|lo ngại|ぐ|おそれ・おもんぱかる・はかる|虞~おそれ~Nguy cơ
N1|袈|CÀ|áo cà sa|け・か||袈裟~けさ~Áo cà sa
N1|絃|HUYỀN|dây đàn|げん|いと|管絃~かんげん~Nhạc cụ hơi và dây
N1|梧|NGÔ|cây ngô đồng|ご|あおぎり|梧桐~あおぎり~Cây ngô đồng
N1|瑚|HÔ|san hô|こ・ご||珊瑚~さんご~San hô
N1|倖|HÃNH|may mắn|こう|しあわせ・さいわい|僥倖~ぎょうこう~May mắn bất ngờ
N1|昂|NGANG|ngẩng cao|こう・ごう|あがる・たかい・たかぶる|昂奮~こうふん~Hưng phấn
N1|墾|KHẨN|khai khẩn|こん|はる・ひらく|開墾~かいこん~Khai hoang
N1|瑳|THA|bóng loáng|さ|みがく|切瑳~せっさ~Mài giũa
N1|裟|SA|áo cà sa|さ・しゃ||袈裟~けさ~Áo cà sa
N1|采|THÁI|hái, dáng vẻ|さい|とる・いろどり|喝采~かっさい~Hoan hô;采配~さいはい~Chỉ huy
N1|燦|XÁN|rực rỡ|さん|さんたる・あきらか・きらめく|燦然~さんぜん~Rực rỡ
N1|爾|NHĨ|ngươi, vậy|じ・に|なんじ・しかり・その|爾来~じらい~Từ đó đến nay
N1|紗|SA|vải sa|さ・しゃ|うすぎぬ|更紗~さらさ~Vải hoa sarasa
N1|勺|CHƯỚC|thược (đơn vị)|しゃく||一勺~いっしゃく~Một thược (≈18 ml)
N1|爵|TƯỚC|tước|しゃく||爵位~しゃくい~Tước vị;伯爵~はくしゃく~Bá tước
N1|竣|THUÂN|hoàn thành|どう・しゅん|わらわ・わらべ・おわる|竣工~しゅんこう~Hoàn công
N1|遵|TUÂN|tuân thủ|じゅん||遵守~じゅんしゅ~Tuân thủ
N1|恕|THỨ|tha thứ|じょ・しょ|ゆるす|寛恕~かんじょ~Khoan thứ
N1|捷|TIỆP|nhanh nhẹn, thắng|しょう・そう|はやい|敏捷~びんしょう~Nhanh nhẹn
N1|梢|SAO|ngọn cây|しょう|こずえ・くすのき|梢~こずえ~Ngọn cây
N1|菖|XƯƠNG|xương bồ|しょう||菖蒲~しょうぶ~Cây xương bồ
N1|丞|THỪA|thừa (phó)|じょう・しょう|すくう・たすける|丞相~じょうしょう~Thừa tướng
N1|錘|CHUÝ|quả cân|すい|つむ・おもり|紡錘~ぼうすい~Con suốt
N1|嵩|TUNG|cao, lớn|すう・しゅう|かさ・かさむ・たかい|嵩む~かさむ~Tăng lên, chồng chất
N1|碩|THẠC|to lớn, thạc|せき|おおきい|碩学~せきがく~Học giả uyên bác
N1|銑|TIỂN|gang|せん||銑鉄~せんてつ~Gang
N1|塑|TỐ|nặn|そ|でく|彫塑~ちょうそ~Điêu khắc nặn;可塑性~かそせい~Tính dẻo
N1|脹|TRƯỚNG|sưng|ちょう|はれる・ふくらむ・ふくれる|膨脹~ぼうちょう~Giãn nở
N1|朕|TRẪM|trẫm|ちん||朕~ちん~Trẫm
N1|紬|TRỪU|lụa tsumugi|ちゅう|つむぎ・つむぐ|紬~つむぎ~Lụa tsumugi
N1|痘|ĐẬU|đậu mùa|とう||天然痘~てんねんとう~Bệnh đậu mùa;水痘~すいとう~Thủy đậu
N1|凪||lặng gió||なぎ・なぐ|凪~なぎ~Lặng gió
N1|捺|NẠI|ấn, đóng dấu|なつ・だつ|さす・おす|捺印~なついん~Đóng dấu
N1|弐|NHỊ|hai (văn bản)|に・じ|ふたつ・そえ|弐~に~Hai (chứng từ)
N1|柊|CHUNG|cây ô rô|しゅ・しゅう|ひいらぎ|柊~ひいらぎ~Cây ô rô
N1|賦|PHÚ|phú, trả góp|ふ・ぶ||月賦~げっぷ~Trả góp hàng tháng
N1|蕗||cây fuki|ろ・る|ふき|蕗~ふき~Cây cải lá voi
N1|丙|BÍNH|bính, thứ ba|へい|ひのえ|丙~へい~Bính (hạng ba)
N1|柾|CỮU|thớ gỗ thẳng||まさ・まさめ・まさき|柾目~まさめ~Vân gỗ thẳng
N1|亦|DIỆC|cũng|えき・やく|また|亦~また~Cũng
N1|麿|MI|ta (cổ)||まろ|麿~まろ~Ta (cổ)
N1|椋||chim sáo|りょう|むく|椋鳥~むくどり~Chim sáo
N1|耗|HAO|hao mòn|もう・こう||消耗~しょうもう~Tiêu hao
N1|匁|LẠNG|momme (đơn vị)||もんめ・め|匁~もんめ~Monme (≈3,75 g)
N1|冶|DÃ|luyện kim|や|いる|冶金~やきん~Luyện kim
N1|耶|DA|da (phiên âm)|や・じゃ|か|有耶無耶~うやむや~Mập mờ, lấp lửng
N1|宥|HỰU|tha thứ|ゆう|なだめる・ゆるす|宥める~なだめる~Dỗ dành
N1|蓉|DUNG|phù dung|よう||芙蓉~ふよう~Hoa phù dung
N1|濫|LẠM|lạm|らん|みだりに・みだりがましい|濫用~らんよう~Lạm dụng;氾濫~はんらん~Lũ tràn
N1|吏|LẠI|quan lại|り||官吏~かんり~Quan lại;吏員~りいん~Viên chức
N1|琳|LÂM|ngọc đẹp|りん||琳派~りんぱ~Trường phái Rinpa
N1|麟|LÂN|kỳ lân|りん||麒麟~きりん~Kỳ lân, hươu cao cổ
N1|伶|LINH|nghệ nhân|れい・りょう|わざおぎ|伶人~れいじん~Nhạc công
N1|侑|HỰU|mời mọc|ゆう・う|すすめる・たすける|侑~ゆう~Mời (rượu, tên người)
N1|勁|KÌNH|mạnh mẽ|けい|つよい|勁草~けいそう~Cỏ cứng (người kiên cường)
N1|奎|KHUÊ|sao Khuê|けい・き||奎~けい~Sao Khuê
N1|崚|LĂNG|núi cao|りょう||崚~りょう~Núi cao (tên người)
N1|昴|MÃO|chòm sao Tua Rua|こう・ぼう|すばる|昴~すばる~Chòm sao Thất Nữ
N1|晏|YẾN|muộn, yên|あん|おそい|晏~あん~Yên ổn (tên người)
N1|晨|THẦN|sớm mai|しん|あした・とき・あさ|晨~しん~Buổi sớm
N1|晟|THẠNH|sáng sủa|せい・じょう|あきらか|晟~せい~Sáng rõ (tên người)
N1|椰|DA|dừa|や|やし|椰子~やし~Cây dừa
N1|洵|TUÂN|thật sự|じゅん・しゅん|のぶ・まことに|洵~まこと~Thật sự
N1|滉|HOẢNG|nước mênh mông|こう|ひろい|滉~こう~Nước mênh mông (tên người)
N1|澪|LINH|lạch nước|れい|みお|澪~みお~Luồng lạch
N1|燎|LIỆU|lửa lớn|りょう|かがりび|燎原~りょうげん~Lửa cháy đồng
N1|燿|DIỆU|chói sáng|よう|かがやく・ひかり|燿~よう~Rực sáng (tên người)
N1|瑶|DAO|ngọc quý|よう|たま|瑶~よう~Ngọc đẹp (tên người)
N1|眸|MÂU|con ngươi|ぼう・む|ひとみ|双眸~そうぼう~Đôi mắt
N1|笙|SANH|kèn sênh|しょう・そう|ふえ|笙~しょう~Kèn sênh
N1|綸|LUÂN|sợi tơ|りん・かん|いと|綸言~りんげん~Lời vua
N1|茉|MẠT|hoa nhài|まつ・ばつ・ま||茉莉花~まつりか~Hoa nhài
N1|菫|CẬN|hoa violet|きん|すみれ|菫~すみれ~Hoa violet
N1|詢|TUÂN|hỏi ý|じゅん・しゅん|はかる・まこと|詢~じゅん~Hỏi han (tên người)
N1|諄|TRUÂN|ân cần|しゅん|ひちくどい・くどい・くどくど|諄々~じゅんじゅん~Ân cần khuyên bảo
N1|迪|ĐỊCH|dẫn dắt|てき|みち・みちびく・すすむ|迪~てき~Dẫn đường (tên người)
N1|頌|TỤNG|ca tụng|しょう・じゅ・よう|かたち・たたえる・ほめる|頌歌~しょうか~Bài tụng ca
N1|凜|LẪM|lạnh, nghiêm nghị|りん|きびしい|凜々しい~りりしい~Hiên ngang, oai vệ
N1|熙|HY|sáng sủa|き|たのしむ・ひかる・ひろい|熙~き~Sáng sủa (tên người)
`;
