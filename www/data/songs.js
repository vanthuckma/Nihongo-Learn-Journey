/* Nhạc tiếng Nhật — 50 bài dễ nghe, dễ hát.
 * - Đồng dao / bài hát xưa (童謡・唱歌): tác giả đã mất trên 50 năm (trước 1968) → lời thuộc phạm vi công cộng ở Nhật, nên có lời đầy đủ (lời 1).
 * - Nhạc phổ biến: lời có bản quyền → app KHÔNG chép lời; chỉ có giới thiệu, từ vựng chủ đề và liên kết tìm bài trên YouTube.
 * vocab: từ | cách đọc | nghĩa ; lyrics: câu tiếng Nhật | nghĩa tiếng Việt
 */
var V6_SONGS = [
/* ===== Đồng dao & ca khúc xưa — có lời ===== */
{ id: 's-sakura', t: 'さくらさくら', a: 'Dân ca Nhật Bản', y: 'thời Edo', kind: 'doyo', lv: 'Dễ', why: 'Bài dân ca biểu tượng của Nhật, giai điệu chậm, rất hợp luyện nguyên âm dài và nhịp mora.', vocab: `
桜|さくら|Hoa anh đào
弥生|やよい|Tháng 3 âm lịch
空|そら|Bầu trời
見渡す|みわたす|Nhìn khắp
霞|かすみ|Sương mù mỏng (mùa xuân)
雲|くも|Mây
匂う|におう|Tỏa hương`, lyrics: `
さくら さくら|Anh đào ơi, anh đào ơi
やよいの空は|Trên bầu trời tháng Ba
見わたす限り|Nhìn khắp nơi nơi
かすみか雲か|Là sương hay là mây
匂いぞ出ずる|Hương thơm tỏa ngát
いざや いざや|Nào đi, nào đi
見にゆかん|Cùng đi ngắm hoa thôi` },
{ id: 's-furusato', t: 'ふるさと（故郷）', a: '高野辰之 / 岡野貞一', y: 1914, kind: 'doyo', lv: 'Dễ', why: 'Bài hát về quê hương được người Nhật mọi lứa tuổi thuộc lòng — rất hợp với người xa quê.', vocab: `
故郷|ふるさと|Quê hương
兎|うさぎ|Con thỏ
追う|おう|Đuổi theo
小鮒|こぶな|Cá diếc nhỏ
釣る|つる|Câu (cá)
夢|ゆめ|Giấc mơ
忘れる|わすれる|Quên`, lyrics: `
兎追いし かの山|Ngọn núi ngày xưa đuổi bắt thỏ
小鮒釣りし かの川|Dòng sông ngày ấy câu cá diếc
夢は今も めぐりて|Đến nay vẫn trở về trong giấc mơ
忘れがたき ふるさと|Quê hương không thể nào quên` },
{ id: 's-harugakita', t: '春が来た', a: '高野辰之 / 岡野貞一', y: 1910, kind: 'doyo', lv: 'Dễ', why: 'Câu lặp lại nhiều, chỉ dùng động từ 来る và trợ từ に・も — tuyệt vời cho người mới.', vocab: `
春|はる|Mùa xuân
来る|くる|Đến
山|やま|Núi
里|さと|Làng quê
野|の|Cánh đồng
どこ|どこ|Ở đâu`, lyrics: `
春が来た 春が来た どこに来た|Xuân đến rồi, xuân đến rồi, xuân đến nơi đâu?
山に来た 里に来た|Đến trên núi, đến làng quê
野にも来た|Đến cả cánh đồng` },
{ id: 's-momiji', t: '紅葉（もみじ）', a: '高野辰之 / 岡野貞一', y: 1911, kind: 'doyo', lv: 'Vừa', why: 'Bài hát mùa thu kinh điển, học từ chỉ màu sắc và cảnh vật.', vocab: `
秋|あき|Mùa thu
夕日|ゆうひ|Nắng chiều
照る|てる|Chiếu sáng
紅葉|もみじ|Lá phong đỏ
濃い|こい|Đậm
薄い|うすい|Nhạt
松|まつ|Cây thông
麓|ふもと|Chân núi`, lyrics: `
秋の夕日に 照る山紅葉|Lá phong trên núi rực rỡ dưới nắng chiều thu
濃いも薄いも 数ある中に|Giữa bao sắc đậm nhạt
松をいろどる 楓や蔦は|Lá phong, dây thường xuân tô điểm cho rặng thông
山のふもとの 裾模様|Như hoa văn trên vạt áo chân núi` },
{ id: 's-oborozukiyo', t: '朧月夜', a: '高野辰之 / 岡野貞一', y: 1914, kind: 'doyo', lv: 'Vừa', why: 'Giai điệu êm, hình ảnh hoa cải và trăng mờ mùa xuân — luyện đọc chậm và rõ.', vocab: `
菜の花|なのはな|Hoa cải
畑|はたけ|Ruộng, vườn
入り日|いりひ|Mặt trời lặn
春風|はるかぜ|Gió xuân
夕月|ゆうづき|Trăng chiều
淡い|あわい|Nhạt, mờ`, lyrics: `
菜の花畠に 入り日薄れ|Trên ruộng hoa cải, nắng chiều nhạt dần
見わたす山の端 霞ふかし|Nhìn về rặng núi, sương giăng dày đặc
春風そよふく 空を見れば|Ngước nhìn trời khi gió xuân thổi nhẹ
夕月かかりて におい淡し|Trăng chiều treo cao, hương thoảng nhẹ nhàng` },
{ id: 's-nanatsunoko', t: '七つの子', a: '野口雨情 / 本居長世', y: 1921, kind: 'doyo', lv: 'Dễ', why: 'Bài đồng dao nổi tiếng, nhiều tỉnh ở Nhật phát loa lúc 5 giờ chiều. Câu hỏi なぜ〜の rất tự nhiên.', vocab: `
烏|からす|Con quạ
なぜ|なぜ|Tại sao
鳴く|なく|Kêu (chim)
可愛い|かわいい|Dễ thương
古巣|ふるす|Tổ cũ
丸い|まるい|Tròn
眼|め|Mắt`, lyrics: `
烏 なぜ啼くの|Quạ ơi, sao lại kêu?
烏は山に|Vì trên núi kia
可愛い七つの 子があるからよ|Quạ có bảy đứa con dễ thương
可愛 可愛と 烏は啼くの|"Thương lắm, thương lắm" quạ kêu
可愛 可愛と 啼くんだよ|Kêu "thương lắm, thương lắm" đấy
山の古巣に 行って見て御覧|Hãy thử đến tổ cũ trên núi mà xem
丸い眼をした いい子だよ|Là những đứa trẻ ngoan mắt tròn xoe` },
{ id: 's-akatombo', t: '赤とんぼ', a: '三木露風 / 山田耕筰', y: 1927, kind: 'doyo', lv: 'Vừa', why: 'Một trong những bài hát được người Nhật yêu thích nhất, hoài niệm tuổi thơ.', vocab: `
夕焼け|ゆうやけ|Ráng chiều
赤とんぼ|あかとんぼ|Chuồn chuồn đỏ
負う|おう|Cõng
いつ|いつ|Khi nào
日|ひ|Ngày`, lyrics: `
夕焼小焼の 赤とんぼ|Chuồn chuồn đỏ dưới ráng chiều
負われて見たのは いつの日か|Ngày nào được cõng trên lưng mà ngắm nhìn?` },
{ id: 's-katatsumuri', t: 'かたつむり', a: '文部省唱歌', y: 1911, kind: 'doyo', lv: 'Dễ', why: 'Bài thiếu nhi vui nhộn, học thể mệnh lệnh 〜だせ và từ chỉ bộ phận.', vocab: `
かたつむり|かたつむり|Con ốc sên
頭|あたま|Cái đầu
角|つの|Sừng
槍|やり|Cây giáo
出す|だす|Đưa ra, thò ra
お前|おまえ|Mày (thân mật)`, lyrics: `
でんでん むしむし かたつむり|Ốc sên ơi, ốc sên à
お前の あたまは どこにある|Đầu của mày ở đâu nào?
角だせ 槍だせ あたま出せ|Thò sừng ra, thò giáo ra, thò đầu ra nào` },
{ id: 's-momotaro', t: '桃太郎', a: '文部省唱歌', y: 1911, kind: 'doyo', lv: 'Dễ', why: 'Bài hát về cổ tích Momotarō, câu nhờ vả 〜下さいな rất dễ thương.', vocab: `
桃|もも|Quả đào
腰|こし|Thắt lưng, hông
付ける|つける|Đeo, gắn
黍団子|きびだんご|Bánh kê
一つ|ひとつ|Một cái
下さい|ください|Xin hãy cho`, lyrics: `
桃太郎さん 桃太郎さん|Anh Momotarō ơi, anh Momotarō
お腰につけた 黍団子|Bánh kê đeo bên hông anh
一つわたしに 下さいな|Cho tôi xin một cái nhé` },
{ id: 's-donguri', t: 'どんぐりころころ', a: '青木存義 / 梁田貞', y: 1921, kind: 'doyo', lv: 'Dễ', why: 'Từ tượng thanh ころころ, câu chào こんにちは và rủ rê 〜ましょう.', vocab: `
どんぐり|どんぐり|Quả sồi
ころころ|ころころ|Lăn lông lốc
池|いけ|Cái ao
大変|たいへん|Gay go
どじょう|どじょう|Cá chạch
一緒に|いっしょに|Cùng nhau
遊ぶ|あそぶ|Chơi`, lyrics: `
どんぐりころころ ドンブリコ|Quả sồi lăn lông lốc, tõm!
お池にはまって さあ大変|Rơi xuống ao rồi, gay go quá
どじょうが出て来て 今日は|Chú cá chạch ngoi lên: "Chào bạn"
坊ちゃん一緒に 遊びましょう|"Cậu bé ơi, cùng chơi nhé"` },
{ id: 's-shabondama', t: 'シャボン玉', a: '野口雨情 / 中山晋平', y: 1922, kind: 'doyo', lv: 'Dễ', why: 'Động từ 飛ぶ ở nhiều thể (飛んだ・飛んで・飛ばそ) — học chia động từ qua bài hát.', vocab: `
シャボン玉|しゃぼんだま|Bong bóng xà phòng
飛ぶ|とぶ|Bay
屋根|やね|Mái nhà
壊れる|こわれる|Vỡ
消える|きえる|Biến mất
風|かぜ|Gió
吹く|ふく|Thổi`, lyrics: `
シャボン玉飛んだ|Bong bóng bay rồi
屋根まで飛んだ|Bay lên tới mái nhà
屋根まで飛んで|Bay tới mái nhà
こわれて消えた|Rồi vỡ tan biến mất
風、風、吹くな|Gió ơi, gió đừng thổi
シャボン玉飛ばそ|Để ta thổi bong bóng bay` },
{ id: 's-kojonotsuki', t: '荒城の月', a: '土井晩翠 / 滝廉太郎', y: 1901, kind: 'doyo', lv: 'Khó', why: 'Ca khúc cổ điển nổi tiếng nhất của Nhật, văn phong cổ — dành cho người học N2 trở lên.', vocab: `
春|はる|Mùa xuân
高楼|こうろう|Lầu cao
宴|うたげ|Yến tiệc
盃|さかずき|Chén rượu
千代|ちよ|Ngàn đời
昔|むかし|Ngày xưa
光|ひかり|Ánh sáng`, lyrics: `
春高楼の 花の宴|Tiệc ngắm hoa mùa xuân trên lầu cao
めぐる盃 かげさして|Chén rượu chuyền tay in bóng trăng
千代の松が枝 わけいでし|Ánh trăng len qua cành thông ngàn năm
昔の光 いまいずこ|Ánh sáng ngày xưa giờ ở nơi đâu?` },
{ id: 's-hana', t: '花', a: '武島羽衣 / 滝廉太郎', y: 1900, kind: 'doyo', lv: 'Khó', why: 'Bài hát mùa xuân bên sông Sumida, giai điệu đẹp, văn cổ nhẹ.', vocab: `
うららか|うららか|Êm đềm, nắng ấm
隅田川|すみだがわ|Sông Sumida
船人|ふなびと|Người chèo thuyền
櫂|かい|Mái chèo
雫|しずく|Giọt nước
散る|ちる|Rơi, tàn
眺め|ながめ|Phong cảnh`, lyrics: `
春のうららの 隅田川|Sông Sumida mùa xuân êm ả
のぼりくだりの 船人が|Những người chèo thuyền ngược xuôi
櫂のしずくも 花と散る|Giọt nước từ mái chèo cũng rơi như cánh hoa
ながめを何に たとうべき|Cảnh đẹp này biết ví với gì đây` },
{ id: 's-yuki', t: '雪', a: '文部省唱歌', y: 1911, kind: 'doyo', lv: 'Dễ', why: 'Bài hát mùa đông vui tươi, học từ về tuyết và thời tiết.', vocab: `
雪|ゆき|Tuyết
霰|あられ|Mưa đá nhỏ
降る|ふる|Rơi (mưa, tuyết)
積もる|つもる|Chất đống
野原|のはら|Đồng cỏ
綿帽子|わたぼうし|Mũ bông
枯れ木|かれき|Cây khô`, lyrics: `
雪やこんこ 霰やこんこ|Tuyết rơi rơi, mưa đá rơi rơi
降っては降っては ずんずん積る|Rơi mãi rơi mãi, chất dày thêm
山も野原も 綿帽子かぶり|Núi và đồng đều đội mũ bông
枯木残らず 花が咲く|Mọi cành cây khô đều nở hoa (tuyết)` },
{ id: 's-fujisan', t: '富士山（ふじの山）', a: '巌谷小波', y: 1910, kind: 'doyo', lv: 'Dễ', why: 'Bài hát về núi Phú Sĩ, học cấu trúc 〜を〜に出し và từ chỉ phương hướng.', vocab: `
頭|あたま|Đầu
雲|くも|Mây
上|うえ|Trên
四方|しほう|Bốn phía
見下ろす|みおろす|Nhìn xuống
雷|かみなり|Sấm sét
日本一|にっぽんいち|Số một Nhật Bản`, lyrics: `
あたまを雲の 上に出し|Nhô đầu lên trên mây
四方の山を 見おろして|Nhìn xuống núi non bốn phía
かみなりさまを 下に聞く|Nghe tiếng sấm ở bên dưới
富士は日本一の山|Phú Sĩ là ngọn núi số một Nhật Bản` },
{ id: 's-usagitokame', t: 'うさぎとかめ', a: '石原和三郎 / 納所弁次郎', y: 1901, kind: 'doyo', lv: 'Dễ', why: 'Truyện thỏ và rùa dạng bài hát, câu hỏi どうして〜のか và もしもし.', vocab: `
うさぎ|うさぎ|Con thỏ
亀|かめ|Con rùa
世界|せかい|Thế giới
歩み|あゆみ|Bước đi
鈍い|のろい|Chậm chạp
どうして|どうして|Tại sao`, lyrics: `
もしもし かめよ かめさんよ|Này này rùa ơi, bác rùa ơi
せかいのうちに おまえほど|Trên đời này chẳng có ai
あゆみの のろい ものはない|Đi chậm chạp như mày
どうして そんなに のろいのか|Sao mà chậm thế hả?` },
/* ===== Nhạc phổ biến — không chép lời (bản quyền) ===== */
{ id: 's-ueomuite', t: '上を向いて歩こう', a: '坂本九', y: 1961, kind: 'pop', lv: 'Dễ', why: 'Bài hát Nhật nổi tiếng nhất thế giới ("Sukiyaki"). Nhịp chậm, câu ngắn, thể ý chí 〜よう.', vocab: `
上|うえ|Phía trên
向く|むく|Hướng về
歩く|あるく|Đi bộ
涙|なみだ|Nước mắt
こぼれる|こぼれる|Trào ra, rơi
星|ほし|Ngôi sao
一人ぼっち|ひとりぼっち|Một mình lẻ loi` },
{ id: 's-ito', t: '糸', a: '中島みゆき', y: 1992, kind: 'pop', lv: 'Vừa', why: 'Bài hát hay được hát ở đám cưới, ẩn dụ sợi dọc sợi ngang về duyên phận.', vocab: `
糸|いと|Sợi chỉ
縦|たて|Chiều dọc
横|よこ|Chiều ngang
織る|おる|Dệt
布|ぬの|Vải
出会う|であう|Gặp gỡ
温める|あたためる|Sưởi ấm` },
{ id: 's-nadasousou', t: '涙そうそう', a: '夏川りみ', y: 2001, kind: 'pop', lv: 'Vừa', why: 'Ca khúc Okinawa nhẹ nhàng, giọng hát rõ ràng, chủ đề nhớ người thân.', vocab: `
涙|なみだ|Nước mắt
写真|しゃしん|Bức ảnh
思い出|おもいで|Kỷ niệm
会いたい|あいたい|Muốn gặp
晴れる|はれる|Trời quang
雨|あめ|Mưa` },
{ id: 's-sekainihitotsu', t: '世界に一つだけの花', a: 'SMAP', y: 2003, kind: 'pop', lv: 'Dễ', why: 'Thông điệp "mỗi người là một bông hoa duy nhất", lời đơn giản, nhịp vui.', vocab: `
世界|せかい|Thế giới
一つ|ひとつ|Một
花|はな|Bông hoa
特別|とくべつ|Đặc biệt
種|たね|Hạt giống
咲く|さく|Nở
比べる|くらべる|So sánh` },
{ id: 's-eikounokakehashi', t: '栄光の架橋', a: 'ゆず', y: 2004, kind: 'pop', lv: 'Vừa', why: 'Bài hát cổ vũ nổi tiếng (Olympic Athens 2004), rất hợp lúc cần động lực.', vocab: `
栄光|えいこう|Vinh quang
架け橋|かけはし|Cây cầu nối
夢|ゆめ|Ước mơ
諦める|あきらめる|Từ bỏ
信じる|しんじる|Tin tưởng
道|みち|Con đường` },
{ id: 's-shimauta', t: '島唄', a: 'THE BOOM', y: 1992, kind: 'pop', lv: 'Vừa', why: 'Âm hưởng dân ca Okinawa, giai điệu dễ nhớ, có chút phương ngữ Okinawa.', vocab: `
島|しま|Hòn đảo
唄|うた|Bài hát
風|かぜ|Gió
海|うみ|Biển
届ける|とどける|Gửi tới
別れ|わかれ|Chia ly` },
{ id: 's-hanamizuki', t: 'ハナミズキ', a: '一青窈', y: 2004, kind: 'pop', lv: 'Vừa', why: 'Một trong những bài karaoke được hát nhiều nhất Nhật Bản, nhịp chậm, phát âm rõ.', vocab: `
空|そら|Bầu trời
押す|おす|Đẩy
待つ|まつ|Chờ đợi
百年|ひゃくねん|Trăm năm
続く|つづく|Tiếp diễn
君|きみ|Em, bạn` },
{ id: 's-miraie', t: '未来へ', a: 'Kiroro', y: 1998, kind: 'pop', lv: 'Dễ', why: 'Bài hát về mẹ và tương lai, giai điệu piano đơn giản, rất dễ hát.', vocab: `
未来|みらい|Tương lai
母|はは|Mẹ
歩く|あるく|Bước đi
道|みち|Con đường
ゆっくり|ゆっくり|Thong thả
信じる|しんじる|Tin` },
{ id: 's-shonenjidai', t: '少年時代', a: '井上陽水', y: 1990, kind: 'pop', lv: 'Vừa', why: 'Bài hát mùa hè hoài niệm, xuất hiện trong sách giáo khoa âm nhạc Nhật.', vocab: `
夏|なつ|Mùa hè
過ぎる|すぎる|Trôi qua
風|かぜ|Gió
夢|ゆめ|Giấc mơ
花火|はなび|Pháo hoa
思い出|おもいで|Kỷ niệm` },
{ id: 's-kawanonagare', t: '川の流れのように', a: '美空ひばり', y: 1989, kind: 'pop', lv: 'Vừa', why: 'Bài hát huyền thoại về đời người như dòng sông — từ vựng sâu sắc, hát chậm.', vocab: `
川|かわ|Dòng sông
流れ|ながれ|Dòng chảy
人生|じんせい|Cuộc đời
道|みち|Con đường
穏やか|おだやか|Êm đềm
季節|きせつ|Mùa` },
{ id: 's-tokinonagare', t: '時の流れに身をまかせ', a: 'テレサ・テン', y: 1986, kind: 'pop', lv: 'Vừa', why: 'Đặng Lệ Quân hát tiếng Nhật rất chuẩn và chậm — mẫu phát âm tốt cho người nước ngoài.', vocab: `
時|とき|Thời gian
流れ|ながれ|Dòng chảy
身|み|Bản thân
任せる|まかせる|Phó mặc
もしも|もしも|Giả sử
出会う|であう|Gặp gỡ` },
{ id: 's-sakura-naotaro', t: 'さくら（独唱）', a: '森山直太朗', y: 2003, kind: 'pop', lv: 'Vừa', why: 'Bài hát tốt nghiệp kinh điển, chủ đề chia tay và hoa anh đào.', vocab: `
桜|さくら|Hoa anh đào
舞う|まう|Bay lượn
友|とも|Bạn
別れ|わかれ|Chia tay
信じる|しんじる|Tin tưởng
旅立つ|たびだつ|Lên đường` },
{ id: 's-sangatsukokonoka', t: '3月9日', a: 'レミオロメン', y: 2004, kind: 'pop', lv: 'Vừa', why: 'Bài hát lễ tốt nghiệp được yêu thích, nhịp vừa phải.', vocab: `
流れる|ながれる|Trôi
季節|きせつ|Mùa
瞳|ひとみ|Đôi mắt
窓|まど|Cửa sổ
光|ひかり|Ánh sáng
旅立ち|たびだち|Lên đường` },
{ id: 's-konayuki', t: '粉雪', a: 'レミオロメン', y: 2005, kind: 'pop', lv: 'Vừa', why: 'Bài karaoke mùa đông kinh điển, điệp khúc mạnh dễ thuộc.', vocab: `
粉雪|こなゆき|Tuyết bột
心|こころ|Trái tim
染める|そめる|Nhuộm
分かり合う|わかりあう|Thấu hiểu nhau
冬|ふゆ|Mùa đông
寂しい|さびしい|Cô đơn` },
{ id: 's-yukinohana', t: '雪の華', a: '中島美嘉', y: 2003, kind: 'pop', lv: 'Vừa', why: 'Bản ballad mùa đông nổi tiếng, nhiều bản cover tiếng Việt và Hàn.', vocab: `
雪|ゆき|Tuyết
華|はな|Hoa (văn chương)
並ぶ|ならぶ|Xếp cạnh
歩く|あるく|Đi bộ
今年|ことし|Năm nay
最初|さいしょ|Đầu tiên` },
{ id: 's-yozoranomukou', t: '夜空ノムコウ', a: 'SMAP', y: 1998, kind: 'pop', lv: 'Vừa', why: 'Bài hát suy tư về tương lai, phát âm nhẹ nhàng, dễ hát.', vocab: `
夜空|よぞら|Bầu trời đêm
向こう|むこう|Phía bên kia
明日|あした|Ngày mai
答え|こたえ|Câu trả lời
探す|さがす|Tìm kiếm
希望|きぼう|Hy vọng` },
{ id: 's-lemon', t: 'Lemon', a: '米津玄師', y: 2018, kind: 'pop', lv: 'Vừa', why: 'Bài hát có lượt xem cao nhất Nhật Bản cuối thập niên 2010, cảm xúc sâu.', vocab: `
夢|ゆめ|Giấc mơ
忘れる|わすれる|Quên
悲しみ|かなしみ|Nỗi buồn
苦い|にがい|Đắng
光|ひかり|Ánh sáng
胸|むね|Lồng ngực` },
{ id: 's-paprika', t: 'パプリカ', a: 'Foorin', y: 2018, kind: 'pop', lv: 'Dễ', why: 'Bài thiếu nhi hiện đại cực phổ biến, nhịp vui, có điệu nhảy — học từ thiên nhiên.', vocab: `
曲がり角|まがりかど|Góc rẽ
花|はな|Hoa
咲く|さく|Nở
晴れる|はれる|Trời nắng
夏|なつ|Mùa hè
影|かげ|Bóng` },
{ id: 's-uchiagehanabi', t: '打上花火', a: 'DAOKO × 米津玄師', y: 2017, kind: 'pop', lv: 'Vừa', why: 'Bài hát mùa hè về pháo hoa, giai điệu nhẹ, nhịp vừa.', vocab: `
打ち上げる|うちあげる|Bắn lên
花火|はなび|Pháo hoa
夏|なつ|Mùa hè
砂|すな|Cát
波|なみ|Sóng
光る|ひかる|Phát sáng` },
{ id: 's-zenzenzense', t: '前前前世', a: 'RADWIMPS', y: 2016, kind: 'pop', lv: 'Khó', why: 'Nhạc phim "Your Name", nhịp nhanh — luyện nghe tốc độ cao.', vocab: `
前世|ぜんせ|Kiếp trước
探す|さがす|Tìm kiếm
声|こえ|Giọng nói
笑う|わらう|Cười
君|きみ|Em
やっと|やっと|Cuối cùng` },
{ id: 's-yorunikakeru', t: '夜に駆ける', a: 'YOASOBI', y: 2019, kind: 'pop', lv: 'Khó', why: 'Hit lớn nhất 2020 tại Nhật, nhịp rất nhanh — thử thách nghe hiểu.', vocab: `
夜|よる|Ban đêm
駆ける|かける|Chạy
沈む|しずむ|Chìm
世界|せかい|Thế giới
手|て|Bàn tay
離す|はなす|Buông ra` },
{ id: 's-marigold', t: 'マリーゴールド', a: 'あいみょん', y: 2018, kind: 'pop', lv: 'Vừa', why: 'Bài tình ca nhẹ nhàng, văn nói tự nhiên của giới trẻ.', vocab: `
風|かぜ|Gió
夏|なつ|Mùa hè
雲|くも|Mây
麦わら帽子|むぎわらぼうし|Mũ rơm
抱きしめる|だきしめる|Ôm chặt
愛|あい|Tình yêu` },
{ id: 's-pretender', t: 'Pretender', a: 'Official髭男dism', y: 2019, kind: 'pop', lv: 'Khó', why: 'Bài hát hiện đại rất nổi, giai điệu cao — học từ cảm xúc.', vocab: `
運命|うんめい|Định mệnh
相手|あいて|Đối phương
綺麗|きれい|Đẹp
さよなら|さよなら|Tạm biệt
恋人|こいびと|Người yêu
物語|ものがたり|Câu chuyện` },
{ id: 's-gurenge', t: '紅蓮華', a: 'LiSA', y: 2019, kind: 'pop', lv: 'Khó', why: 'Nhạc mở đầu anime Kimetsu no Yaiba, mạnh mẽ — từ vựng về ý chí.', vocab: `
強い|つよい|Mạnh mẽ
守る|まもる|Bảo vệ
弱さ|よわさ|Sự yếu đuối
夢|ゆめ|Ước mơ
運命|うんめい|Số phận
咲く|さく|Nở` },
{ id: 's-dryflower', t: 'ドライフラワー', a: '優里', y: 2020, kind: 'pop', lv: 'Vừa', why: 'Ballad nổi bật 2021, nhịp chậm, văn nói tự nhiên.', vocab: `
多分|たぶん|Có lẽ
色褪せる|いろあせる|Phai màu
花|はな|Hoa
声|こえ|Giọng nói
喧嘩|けんか|Cãi nhau
思い出|おもいで|Kỷ niệm` },
{ id: 's-arigatou', t: 'ありがとう', a: 'いきものがかり', y: 2010, kind: 'pop', lv: 'Dễ', why: 'Bài hát cảm ơn ấm áp, lời rõ ràng, rất hợp người mới học.', vocab: `
ありがとう|ありがとう|Cảm ơn
伝える|つたえる|Truyền đạt
笑顔|えがお|Nụ cười
出会う|であう|Gặp gỡ
一緒|いっしょ|Cùng nhau
未来|みらい|Tương lai` },
{ id: 's-hanataba', t: '愛をこめて花束を', a: 'Superfly', y: 2008, kind: 'pop', lv: 'Vừa', why: 'Bài hát tặng người thân yêu, giọng hát mạnh, điệp khúc dễ nhớ.', vocab: `
愛|あい|Tình yêu
込める|こめる|Gửi gắm
花束|はなたば|Bó hoa
理由|りゆう|Lý do
側|そば|Bên cạnh
約束|やくそく|Lời hứa` },
{ id: 's-kamihikouki', t: '365日の紙飛行機', a: 'AKB48', y: 2015, kind: 'pop', lv: 'Dễ', why: 'Lời đơn giản, giai điệu tươi sáng, nhiều trường học ở Nhật dùng để hát chung.', vocab: `
紙飛行機|かみひこうき|Máy bay giấy
飛ぶ|とぶ|Bay
人生|じんせい|Cuộc đời
毎日|まいにち|Mỗi ngày
風|かぜ|Gió
思い|おもい|Suy nghĩ, tâm tư` },
{ id: 's-koi', t: '恋', a: '星野源', y: 2016, kind: 'pop', lv: 'Vừa', why: 'Nhạc phim "Nigehaji" với điệu nhảy "Koi dance" nổi tiếng toàn Nhật.', vocab: `
恋|こい|Tình yêu đôi lứa
夫婦|ふうふ|Vợ chồng
営み|いとなみ|Cuộc sống, sinh hoạt
側|そば|Bên cạnh
帰る|かえる|Trở về
家|いえ|Ngôi nhà` },
{ id: 's-himawari', t: 'ひまわりの約束', a: '秦基博', y: 2014, kind: 'pop', lv: 'Dễ', why: 'Nhạc phim Doraemon "Stand by Me", ấm áp, giọng hát rõ, nhịp chậm.', vocab: `
向日葵|ひまわり|Hoa hướng dương
約束|やくそく|Lời hứa
優しい|やさしい|Dịu dàng
そば|そば|Bên cạnh
返す|かえす|Đáp lại
笑う|わらう|Cười` },
{ id: 's-uminokoe', t: '海の声', a: '浦島太郎（桐谷健太）', y: 2015, kind: 'pop', lv: 'Dễ', why: 'Bài hát quảng cáo nổi tiếng, nhịp chậm, lời giản dị về biển.', vocab: `
海|うみ|Biển
声|こえ|Giọng nói
空|そら|Bầu trời
届く|とどく|Đến được
会いたい|あいたい|Muốn gặp
想う|おもう|Nhớ thương` },
{ id: 's-tegami', t: '手紙 〜拝啓 十五の君へ〜', a: 'アンジェラ・アキ', y: 2008, kind: 'pop', lv: 'Vừa', why: 'Bức thư gửi bản thân tuổi 15 — lời rõ, ý nghĩa, mẫu câu viết thư 拝啓.', vocab: `
手紙|てがみ|Lá thư
拝啓|はいけい|Kính gửi (mở đầu thư)
未来|みらい|Tương lai
悩み|なやみ|Nỗi phiền muộn
自分|じぶん|Bản thân
大人|おとな|Người lớn` },
{ id: 's-haruyokoi', t: '春よ、来い', a: '松任谷由実', y: 1994, kind: 'pop', lv: 'Vừa', why: 'Ca khúc mùa xuân kinh điển của Yuming, văn phong đẹp.', vocab: `
春|はる|Mùa xuân
来い|こい|Hãy đến (mệnh lệnh)
淡い|あわい|Nhạt, mờ
光|ひかり|Ánh sáng
遠い|とおい|Xa xôi
夢|ゆめ|Giấc mơ` },
{ id: 's-yasashisa', t: 'やさしさに包まれたなら', a: '荒井由実', y: 1974, kind: 'pop', lv: 'Dễ', why: 'Nhạc phim "Kiki giao hàng" của Ghibli, nhịp vui, câu điều kiện 〜たなら.', vocab: `
優しさ|やさしさ|Sự dịu dàng
包む|つつむ|Bao bọc
小さい|ちいさい|Nhỏ bé
奇跡|きせき|Phép màu
目|め|Mắt
映る|うつる|Phản chiếu` }
];
