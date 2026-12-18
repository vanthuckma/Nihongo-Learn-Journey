/* Original draft lessons; native review pending. */
window.V6_DIALOGS.push(...[
  {
    "id": "k9-it-timeout",
    "title": "Điều tra timeout khi giao tiếp thiết bị",
    "jp": "通信タイムアウトの切り分け",
    "cat": "IT & tự động hóa",
    "level": "N2",
    "roles": {
      "A": "Kỹ sư",
      "B": "Trưởng nhóm"
    },
    "ctx": "PC nhận phản hồi chậm từ thiết bị thử nghiệm. Mục tiêu: phân biệt hiện tượng và nguyên nhân, thống nhất kế hoạch kiểm tra.",
    "note": "Nội dung biên soạn mới; cần kiểm duyệt bản ngữ trước khi phát hành.",
    "keys": [
      [
        "断続的",
        "だんぞくてき",
        "Gián đoạn"
      ],
      [
        "集計",
        "しゅうけい",
        "Thống kê"
      ],
      [
        "特定",
        "とくてい",
        "Xác định"
      ],
      [
        "検証環境",
        "けんしょうかんきょう",
        "Môi trường kiểm chứng"
      ]
    ],
    "pats": [
      [
        "〜場合があります",
        "Có trường hợp…"
      ],
      [
        "〜が必要な場合は",
        "Nếu cần…"
      ]
    ],
    "check": [
      [
        "原因は確定していますか。",
        "Chưa xác định."
      ]
    ],
    "vary": [
      [
        "Log chưa đủ, hãy xin thêm thời gian.",
        "ログが不足しているため、もう少し調査時間をいただけますか。",
        "Vì thiếu log, cho tôi thêm thời gian điều tra được không?"
      ]
    ],
    "lines": "A|通信タイムアウトが断続的に発生しています。|Timeout truyền thông xảy ra không liên tục.\nB|発生する条件は分かっていますか。|Đã biết điều kiện phát sinh chưa?\nA|連続運転中に発生しますが、周期は一定ではありません。|Xảy ra khi chạy liên tục nhưng chu kỳ không cố định.\nB|送信時刻と受信時刻は記録していますか。|Có ghi thời điểm gửi và nhận không?\nA|はい。ログ上では応答が遅れる場合と、応答がない場合があります。|Có. Log cho thấy có lúc phản hồi chậm, có lúc không phản hồi.\nB|まず、その二つを分けて集計しましょう。|Trước tiên hãy thống kê riêng hai trường hợp đó.\nA|ネットワーク側の問題も考えられますが、まだ特定できていません。|Có thể do mạng nhưng chưa xác định được.\nB|アプリ側の受信処理も確認してください。|Hãy kiểm tra cả xử lý nhận phía ứng dụng.\nA|承知しました。検証環境で同じ条件を再現します。|Tôi hiểu. Tôi sẽ tái hiện điều kiện tương tự trong môi trường kiểm chứng.\nB|実機の設定は無断で変更しないでください。|Không tự ý thay đổi cài đặt thiết bị thực tế.\nA|はい。変更が必要な場合は事前に相談します。|Vâng. Nếu cần thay đổi tôi sẽ trao đổi trước.\nB|今日の終業までに途中経過を共有してください。|Hãy chia sẻ tiến độ trước khi kết thúc giờ làm hôm nay.\nA|原因が確定していなくても、確認済みの事実をまとめます。|Dù chưa xác định nguyên nhân, tôi sẽ tổng hợp các sự kiện đã xác nhận.\nB|お願いします。次の対応はその結果を見て決めましょう。|Nhờ anh. Hãy quyết định bước tiếp theo dựa trên kết quả đó."
  },
  {
    "id": "k9-it-handover",
    "title": "Bàn giao phần mềm cho bảo trì",
    "jp": "保守担当への引き継ぎ",
    "cat": "IT & tự động hóa",
    "level": "N2",
    "roles": {
      "A": "Người bàn giao",
      "B": "Người bảo trì"
    },
    "ctx": "Bàn giao phiên bản phần mềm đã kiểm thử, tài liệu và quy trình khôi phục.",
    "note": "Nội dung biên soạn mới; cần kiểm duyệt bản ngữ trước khi phát hành.",
    "keys": [
      [
        "引き継ぎ",
        "ひきつぎ",
        "Bàn giao"
      ],
      [
        "承認済み",
        "しょうにんずみ",
        "Đã phê duyệt"
      ],
      [
        "復元",
        "ふくげん",
        "Phục hồi"
      ],
      [
        "切り戻し",
        "きりもどし",
        "Quay về bản cũ"
      ]
    ],
    "pats": [
      [
        "〜した上で",
        "Sau khi…"
      ],
      [
        "〜ということですね",
        "Tức là… đúng không?"
      ]
    ],
    "check": [
      [
        "更新前に何をしますか。",
        "Sao lưu và kiểm tra quy trình phục hồi."
      ]
    ],
    "vary": [
      [
        "Hỏi nơi lưu tài liệu.",
        "手順書はどこに保存されていますか。",
        "Tài liệu quy trình được lưu ở đâu?"
      ]
    ],
    "lines": "A|今回のリリースに関する引き継ぎを始めます。|Tôi bắt đầu bàn giao bản phát hành lần này.\nB|まず、対象のバージョンを教えてください。|Trước tiên hãy cho biết phiên bản cần bàn giao.\nA|こちらが承認済みのビルドです。変更履歴も添付しています。|Đây là bản dựng đã được phê duyệt. Có kèm lịch sử thay đổi.\nB|設定ファイルは環境ごとに異なりますか。|File cấu hình có khác nhau theo môi trường không?\nA|はい。環境別の一覧を用意しました。|Có. Tôi đã chuẩn bị danh sách theo môi trường.\nB|既存データのバックアップは必要ですか。|Có cần sao lưu dữ liệu hiện có không?\nA|必要です。更新前にバックアップを取得し、復元手順も確認してください。|Có. Hãy sao lưu trước khi cập nhật và kiểm tra quy trình phục hồi.\nB|更新後に確認する項目はどこにありますか。|Các mục kiểm tra sau cập nhật ở đâu?\nA|チェックリストの二ページ目に記載しています。|Được ghi ở trang hai của checklist.\nB|異常が発生した場合はどうしますか。|Nếu phát sinh bất thường thì sao?\nA|作業を中断し、ログを保存した上で責任者に連絡してください。|Hãy dừng công việc, lưu log rồi liên hệ người chịu trách nhiệm.\nB|旧版への切り戻しは承認を得てから行うということですね。|Tức là chỉ quay về bản cũ sau khi được phê duyệt đúng không?\nA|そのとおりです。データの互換性も確認が必要です。|Đúng vậy. Cũng cần kiểm tra tính tương thích dữ liệu.\nB|分かりました。手順を確認して、不明点をまとめます。|Tôi hiểu. Tôi sẽ kiểm tra quy trình và tổng hợp điểm chưa rõ."
  },
  {
    "id": "k9-daily-pharmacy",
    "title": "Nhận thuốc tại nhà thuốc",
    "jp": "薬局での薬の受け取り",
    "cat": "Đời sống",
    "level": "N4–N3",
    "roles": {
      "A": "Dược sĩ",
      "B": "Khách"
    },
    "ctx": "Nhận thuốc theo đơn, hỏi cách dùng và báo thuốc đang sử dụng. Không thay thế tư vấn y tế.",
    "note": "Nội dung biên soạn mới; cần kiểm duyệt bản ngữ trước khi phát hành.",
    "keys": [
      [
        "処方箋",
        "しょほうせん",
        "Đơn thuốc"
      ],
      [
        "問診票",
        "もんしんひょう",
        "Phiếu hỏi bệnh"
      ],
      [
        "服用",
        "ふくよう",
        "Dùng thuốc"
      ],
      [
        "飲み忘れ",
        "のみわすれ",
        "Quên uống"
      ]
    ],
    "pats": [
      [
        "〜たほうがいいですか",
        "Có nên… không?"
      ],
      [
        "〜によって異なります",
        "Khác nhau tùy…"
      ]
    ],
    "check": [
      [
        "薬の飲み方は誰に確認しますか。",
        "Dược sĩ."
      ]
    ],
    "vary": [
      [
        "Hỏi cách bảo quản thuốc.",
        "この薬はどのように保管すればいいですか。",
        "Nên bảo quản thuốc này thế nào?"
      ]
    ],
    "lines": "A|こんにちは。処方箋をお預かりします。|Xin chào. Tôi xin nhận đơn thuốc.\nB|お願いします。こちらの薬局は初めてです。|Nhờ anh chị. Đây là lần đầu tôi đến nhà thuốc này.\nA|では、こちらの問診票にご記入ください。|Vậy xin điền phiếu hỏi bệnh này.\nB|今飲んでいる薬も書いたほうがいいですか。|Tôi có nên ghi cả thuốc đang uống không?\nA|はい。お薬手帳があれば、一緒に確認します。|Vâng. Nếu có sổ thuốc, chúng tôi sẽ kiểm tra cùng.\nB|スマートフォンに記録があります。|Tôi có ghi chép trên điện thoại.\nA|ありがとうございます。アレルギーはありますか。|Cảm ơn. Anh có dị ứng không?\nB|分かっているものはありません。|Tôi không biết mình có dị ứng gì.\nA|では、薬を準備しますので、少々お待ちください。|Vậy xin chờ một chút để chúng tôi chuẩn bị thuốc.\nB|はい。飲み方も説明していただけますか。|Vâng. Anh chị giải thích cách uống giúp tôi được không?\nA|もちろんです。薬ごとに服用方法をご説明します。|Tất nhiên. Tôi sẽ giải thích cách dùng từng loại.\nB|飲み忘れた場合はどうすればいいですか。|Nếu quên uống thì nên làm gì?\nA|薬によって対応が異なりますので、個別に確認しましょう。|Cách xử lý tùy loại thuốc, chúng ta hãy kiểm tra từng loại.\nB|分かりました。よろしくお願いします。|Tôi hiểu. Nhờ anh chị giúp đỡ."
  },
  {
    "id": "k9-daily-repair",
    "title": "Liên hệ quản lý khi rò nước",
    "jp": "管理会社への水漏れの連絡",
    "cat": "Đời sống",
    "level": "N3",
    "roles": {
      "A": "Người thuê",
      "B": "Quản lý"
    },
    "ctx": "Gọi báo rò nước, xác nhận tình trạng và lịch kiểm tra.",
    "note": "Nội dung biên soạn mới; cần kiểm duyệt bản ngữ trước khi phát hành.",
    "keys": [
      [
        "水漏れ",
        "みずもれ",
        "Rò nước"
      ],
      [
        "控える",
        "ひかえる",
        "Hạn chế"
      ],
      [
        "業者",
        "ぎょうしゃ",
        "Đơn vị dịch vụ"
      ],
      [
        "在宅",
        "ざいたく",
        "Có ở nhà"
      ]
    ],
    "pats": [
      [
        "〜ていただけると助かります",
        "Sẽ rất hữu ích nếu…"
      ],
      [
        "〜なら",
        "Nếu là…"
      ]
    ],
    "check": [
      [
        "いつ在宅していますか。",
        "Chiều mai."
      ]
    ],
    "vary": [
      [
        "Xin đổi lịch kiểm tra.",
        "明日は都合が悪いので、別の日に変更できますか。",
        "Ngày mai tôi không tiện, có thể đổi ngày khác không?"
      ]
    ],
    "lines": "A|お世話になっております。三〇二号室のグエンです。|Xin chào. Tôi là Nguyễn ở phòng 302.\nB|お世話になっております。どうされましたか。|Xin chào. Anh gặp vấn đề gì vậy?\nA|台所の流しの下から水が漏れています。|Nước đang rò từ bên dưới bồn rửa bếp.\nB|いつ頃から気づかれましたか。|Anh phát hiện từ khi nào?\nA|今朝です。水を使うと床がぬれます。|Sáng nay. Khi dùng nước thì sàn bị ướt.\nB|今は流しの使用を控えていただけますか。|Hiện tại anh có thể hạn chế sử dụng bồn rửa không?\nA|はい。写真も撮ってあります。|Vâng. Tôi cũng đã chụp ảnh.\nB|写真を送っていただけると助かります。|Nếu anh gửi ảnh thì sẽ rất hữu ích.\nA|修理の方はいつ来られますか。|Khi nào người sửa chữa có thể đến?\nB|業者に確認して、折り返しご連絡します。|Tôi sẽ hỏi đơn vị sửa chữa rồi gọi lại.\nA|明日の午後なら在宅しています。|Chiều mai tôi có ở nhà.\nB|承知しました。費用についても確認しておきます。|Tôi hiểu. Tôi cũng sẽ kiểm tra về chi phí.\nA|ありがとうございます。連絡をお待ちしています。|Cảm ơn. Tôi sẽ chờ liên lạc.\nB|状況が悪化した場合は、すぐにご連絡ください。|Nếu tình trạng xấu đi, xin liên hệ ngay."
  }
]);
