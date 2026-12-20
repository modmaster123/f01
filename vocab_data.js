window.QUICKTALK_DATA = {
  "categories": [
    {
      "id": "daily",
      "name": "日常生理需求",
      "emoji": "💧",
      "subtitle": "居家照護與基本生活協助",
      "slotLabels": {
        "subject": "① 起手／主詞",
        "state": "② 目前狀態",
        "need": "③ 具體需求（可多選）"
      }
    },
    {
      "id": "medical",
      "name": "身體不適／醫療溝通",
      "emoji": "🏥",
      "subtitle": "診間失聲看診與疼痛表達",
      "slotLabels": {
        "subject": "① 身分／開場",
        "state": "② 不適症狀與部位",
        "need": "③ 疼痛程度／醫療需求（可多選）"
      }
    },
    {
      "id": "dining",
      "name": "外食點餐客製",
      "emoji": "🍜",
      "subtitle": "台灣在地餐飲與客製化需求",
      "slotLabels": {
        "subject": "① 用餐方式",
        "state": "② 點餐品項",
        "need": "③ 客製備註／付款（可多選）"
      }
    },
    {
      "id": "response",
      "name": "情緒與簡易對答",
      "emoji": "💬",
      "subtitle": "雙向互動確認與禮貌回應",
      "slotLabels": {
        "subject": "① 回應態度",
        "state": "② 溝通狀況說明",
        "need": "③ 請求對方協助（可多選）"
      }
    }
  ],
  "cards": [
    {
      "id": "d_s1",
      "category": "daily",
      "slot": "subject",
      "emoji": "🙋",
      "zh": "我現在",
      "en": "Right now I",
      "ja": "今、私は"
    },
    {
      "id": "d_s2",
      "category": "daily",
      "slot": "subject",
      "emoji": "🙏",
      "zh": "不好意思，請問可以",
      "en": "Excuse me, could you help me",
      "ja": "すみませんが、"
    },
    {
      "id": "d_s3",
      "category": "daily",
      "slot": "subject",
      "emoji": "🛌",
      "zh": "我等一下",
      "en": "In a moment I",
      "ja": "あとで"
    },
    {
      "id": "d_s4",
      "category": "daily",
      "slot": "subject",
      "emoji": "🤝",
      "zh": "麻煩家人或照護者",
      "en": "Please help me",
      "ja": "お手数ですが"
    },
    {
      "id": "d_st1",
      "category": "daily",
      "slot": "state",
      "emoji": "💧",
      "zh": "口很渴",
      "en": "feel very thirsty",
      "ja": "喉がとても渇いています"
    },
    {
      "id": "d_st2",
      "category": "daily",
      "slot": "state",
      "emoji": "🚻",
      "zh": "想要上廁所",
      "en": "need to use the restroom",
      "ja": "トイレに行きたいです"
    },
    {
      "id": "d_st3",
      "category": "daily",
      "slot": "state",
      "emoji": "🥶",
      "zh": "覺得有點冷",
      "en": "feel a bit cold",
      "ja": "少し寒いです"
    },
    {
      "id": "d_st4",
      "category": "daily",
      "slot": "state",
      "emoji": "😴",
      "zh": "身體非常疲倦",
      "en": "feel very tired",
      "ja": "体がとても疲れています"
    },
    {
      "id": "d_st5",
      "category": "daily",
      "slot": "state",
      "emoji": "🔋",
      "zh": "手機快沒電了",
      "en": "my phone battery is low",
      "ja": "スマホの充電が切れそうです"
    },
    {
      "id": "d_st6",
      "category": "daily",
      "slot": "state",
      "emoji": "🌡️",
      "zh": "覺得室溫太悶熱",
      "en": "feel the room is too warm",
      "ja": "部屋が少し暑いです"
    },
    {
      "id": "d_n1",
      "category": "daily",
      "slot": "need",
      "emoji": "🍵",
      "zh": "想要一杯溫開水",
      "en": "get a cup of warm water",
      "ja": "白湯を一杯いただけますか"
    },
    {
      "id": "d_n2",
      "category": "daily",
      "slot": "need",
      "emoji": "📍",
      "zh": "請問洗手間在哪裡",
      "en": "know where the restroom is",
      "ja": "トイレはどこですか"
    },
    {
      "id": "d_n3",
      "category": "daily",
      "slot": "need",
      "emoji": "🧥",
      "zh": "拿一件外套或毯子給我",
      "en": "get a jacket or blanket",
      "ja": "上着か毛布を持ってきてください"
    },
    {
      "id": "d_n4",
      "category": "daily",
      "slot": "need",
      "emoji": "🛏️",
      "zh": "想先躺下休息一下",
      "en": "lie down and rest for a bit",
      "ja": "少し横になって休みたいです"
    },
    {
      "id": "d_n5",
      "category": "daily",
      "slot": "need",
      "emoji": "🔌",
      "zh": "借用插座充一下電",
      "en": "borrow a power outlet to charge",
      "ja": "コンセントを借りてもいいですか"
    },
    {
      "id": "d_n6",
      "category": "daily",
      "slot": "need",
      "emoji": "🧻",
      "zh": "需要衛生紙或濕紙巾",
      "en": "need some tissues or wet wipes",
      "ja": "ティッシュをもらえますか"
    },
    {
      "id": "m_s1",
      "category": "medical",
      "slot": "subject",
      "emoji": "😷",
      "zh": "我目前失聲無法說話",
      "en": "I currently lost my voice and cannot speak",
      "ja": "今、声が出なくて話せません"
    },
    {
      "id": "m_s2",
      "category": "medical",
      "slot": "subject",
      "emoji": "👨‍⚕️",
      "zh": "醫師／護理師您好",
      "en": "Hello Doctor / Nurse",
      "ja": "先生・看護師さん、こんにちは"
    },
    {
      "id": "m_s3",
      "category": "medical",
      "slot": "subject",
      "emoji": "💊",
      "zh": "我有藥物過敏史",
      "en": "I have a history of drug allergies",
      "ja": "薬のアレルギーがあります"
    },
    {
      "id": "m_s4",
      "category": "medical",
      "slot": "subject",
      "emoji": "🏥",
      "zh": "我是來掛號看診的",
      "en": "I am here for a medical consultation",
      "ja": "診察を受けに来ました"
    },
    {
      "id": "m_st1",
      "category": "medical",
      "slot": "state",
      "emoji": "🗣️",
      "zh": "喉嚨劇烈疼痛",
      "en": "I have severe throat pain",
      "ja": "喉がひどく痛みます"
    },
    {
      "id": "m_st2",
      "category": "medical",
      "slot": "state",
      "emoji": "🤕",
      "zh": "頭暈而且頭痛",
      "en": "I feel dizzy and have a headache",
      "ja": "めまいと頭痛がします"
    },
    {
      "id": "m_st3",
      "category": "medical",
      "slot": "state",
      "emoji": "🤢",
      "zh": "胃痛而且想吐",
      "en": "I have a stomachache and feel nauseous",
      "ja": "胃が痛くて吐き気がします"
    },
    {
      "id": "m_st4",
      "category": "medical",
      "slot": "state",
      "emoji": "🫁",
      "zh": "胸悶且呼吸不順",
      "en": "I feel chest tightness and shortness of breath",
      "ja": "胸が苦しくて息がしにくいです"
    },
    {
      "id": "m_st5",
      "category": "medical",
      "slot": "state",
      "emoji": "🦷",
      "zh": "牙齒／傷口非常痛",
      "en": "my tooth / wound hurts a lot",
      "ja": "歯または傷口がとても痛みます"
    },
    {
      "id": "m_st6",
      "category": "medical",
      "slot": "state",
      "emoji": "🤒",
      "zh": "發燒而且全身無力",
      "en": "I have a fever and feel weak",
      "ja": "熱があって全身がだるいです"
    },
    {
      "id": "m_n1",
      "category": "medical",
      "slot": "need",
      "emoji": "📈",
      "zh": "疼痛程度約 7～8 分",
      "en": "the pain level is around 7-8 out of 10",
      "ja": "痛みのレベルは10段階中7〜8です"
    },
    {
      "id": "m_n2",
      "category": "medical",
      "slot": "need",
      "emoji": "📊",
      "zh": "稍微不舒服（約 3～4 分）",
      "en": "mild discomfort (about 3-4 out of 10)",
      "ja": "少し不快です（10段階中3〜4程度）"
    },
    {
      "id": "m_n3",
      "category": "medical",
      "slot": "need",
      "emoji": "✍️",
      "zh": "請用寫的或指給我看",
      "en": "please write it down or point it out",
      "ja": "紙に書くか指で示してください"
    },
    {
      "id": "m_n4",
      "category": "medical",
      "slot": "need",
      "emoji": "📄",
      "zh": "需要開立診斷證明",
      "en": "I need a medical certificate",
      "ja": "診断書を発行してください"
    },
    {
      "id": "m_n5",
      "category": "medical",
      "slot": "need",
      "emoji": "📞",
      "zh": "請幫我聯絡緊急家人",
      "en": "please help contact my family",
      "ja": "家族に連絡していただけますか"
    },
    {
      "id": "m_n6",
      "category": "medical",
      "slot": "need",
      "emoji": "💊",
      "zh": "請問藥物飯前還是飯後吃",
      "en": "should I take the medicine before or after meals",
      "ja": "薬は食前と食後のどちらですか"
    },
    {
      "id": "f_s1",
      "category": "dining",
      "slot": "subject",
      "emoji": "🍽️",
      "zh": "老闆您好，我要點餐",
      "en": "Hello, I would like to order",
      "ja": "すみません、注文をお願いします"
    },
    {
      "id": "f_s2",
      "category": "dining",
      "slot": "subject",
      "emoji": "🥡",
      "zh": "不好意思，我要外帶",
      "en": "Excuse me, I would like takeout",
      "ja": "テイクアウトでお願いします"
    },
    {
      "id": "f_s3",
      "category": "dining",
      "slot": "subject",
      "emoji": "🪑",
      "zh": "請問內用還有位子嗎",
      "en": "Do you have a table for dine-in",
      "ja": "店内で食べる席はありますか"
    },
    {
      "id": "f_s4",
      "category": "dining",
      "slot": "subject",
      "emoji": "🧾",
      "zh": "麻煩幫我結帳",
      "en": "Check please",
      "ja": "お会計をお願いします"
    },
    {
      "id": "f_st1",
      "category": "dining",
      "slot": "state",
      "emoji": "🍜",
      "zh": "一份招牌主餐",
      "en": "one signature main dish",
      "ja": "おすすめのメイン料理を一つ"
    },
    {
      "id": "f_st2",
      "category": "dining",
      "slot": "state",
      "emoji": "🧋",
      "zh": "一杯無咖啡因飲品",
      "en": "one caffeine-free drink",
      "ja": "ノンカフェインの飲み物を一杯"
    },
    {
      "id": "f_st3",
      "category": "dining",
      "slot": "state",
      "emoji": "🥣",
      "zh": "清淡好吞嚥的湯品或粥",
      "en": "light, easy-to-swallow soup or porridge",
      "ja": "あっさりしたスープかお粥"
    },
    {
      "id": "f_st4",
      "category": "dining",
      "slot": "state",
      "emoji": "👆",
      "zh": "我手指的這個品項",
      "en": "this item I am pointing at",
      "ja": "今指さしているこのメニュー"
    },
    {
      "id": "f_st5",
      "category": "dining",
      "slot": "state",
      "emoji": "🥬",
      "zh": "一份燙青菜或蔬食餐",
      "en": "a plate of blanched vegetables / vegetarian meal",
      "ja": "温野菜またはベジタリアンメニュー"
    },
    {
      "id": "f_st6",
      "category": "dining",
      "slot": "state",
      "emoji": "🍱",
      "zh": "一份外帶便當",
      "en": "one bento box to go",
      "ja": "お弁当を一つ"
    },
    {
      "id": "f_n1",
      "category": "dining",
      "slot": "need",
      "emoji": "🌿",
      "zh": "不要加香菜與蔥花",
      "en": "no cilantro or green onions",
      "ja": "パクチーとネギ抜きで"
    },
    {
      "id": "f_n2",
      "category": "dining",
      "slot": "need",
      "emoji": "🧊",
      "zh": "去冰微糖",
      "en": "no ice and low sugar",
      "ja": "氷なし・微糖で"
    },
    {
      "id": "f_n3",
      "category": "dining",
      "slot": "need",
      "emoji": "🌶️",
      "zh": "完全不要辣",
      "en": "no spice at all",
      "ja": "辛さなしでお願いします"
    },
    {
      "id": "f_n4",
      "category": "dining",
      "slot": "need",
      "emoji": "🔥",
      "zh": "做小辣就好",
      "en": "mildly spicy only",
      "ja": "少しだけ辛くしてください"
    },
    {
      "id": "f_n5",
      "category": "dining",
      "slot": "need",
      "emoji": "🥢",
      "zh": "不用免洗餐具和袋子",
      "en": "no disposable utensils or bag needed",
      "ja": "割り箸と袋は不要です"
    },
    {
      "id": "f_n6",
      "category": "dining",
      "slot": "need",
      "emoji": "💳",
      "zh": "請問可以刷卡或行動支付嗎",
      "en": "can I pay by card or mobile payment",
      "ja": "カードや電子マネーは使えますか"
    },
    {
      "id": "r_s1",
      "category": "response",
      "slot": "subject",
      "emoji": "✅",
      "zh": "好的，沒問題",
      "en": "Okay, no problem",
      "ja": "はい、大丈夫です"
    },
    {
      "id": "r_s2",
      "category": "response",
      "slot": "subject",
      "emoji": "🙅",
      "zh": "不好意思，不用了",
      "en": "No thank you, I am fine",
      "ja": "すみません、結構です"
    },
    {
      "id": "r_s3",
      "category": "response",
      "slot": "subject",
      "emoji": "⏳",
      "zh": "麻煩請等我一下",
      "en": "Please wait a moment",
      "ja": "少々お待ちください"
    },
    {
      "id": "r_s4",
      "category": "response",
      "slot": "subject",
      "emoji": "🙏",
      "zh": "非常謝謝您的幫忙",
      "en": "Thank you very much for your help",
      "ja": "助かりました、ありがとうございます"
    },
    {
      "id": "r_st1",
      "category": "response",
      "slot": "state",
      "emoji": "👂",
      "zh": "我聽得懂您說的話",
      "en": "I can hear and understand you",
      "ja": "お話は聞こえて理解できます"
    },
    {
      "id": "r_st2",
      "category": "response",
      "slot": "state",
      "emoji": "🤫",
      "zh": "只是喉嚨暫時發不出聲音",
      "en": "I just lost my voice temporarily",
      "ja": "一時的に声が出ないだけです"
    },
    {
      "id": "r_st3",
      "category": "response",
      "slot": "state",
      "emoji": "⌨️",
      "zh": "我打字比較慢",
      "en": "I type a bit slowly",
      "ja": "文字を打つのが少し遅いです"
    },
    {
      "id": "r_st4",
      "category": "response",
      "slot": "state",
      "emoji": "❓",
      "zh": "我不太明白剛剛的意思",
      "en": "I did not quite understand just now",
      "ja": "さきほどの意味がよく分かりません"
    },
    {
      "id": "r_st5",
      "category": "response",
      "slot": "state",
      "emoji": "🌏",
      "zh": "我的中文／外語不太流利",
      "en": "I am not fluent in the local language",
      "ja": "言葉があまり得意ではありません"
    },
    {
      "id": "r_st6",
      "category": "response",
      "slot": "state",
      "emoji": "👍",
      "zh": "我現在感覺好多了",
      "en": "I feel much better now",
      "ja": "今はだいぶ良くなりました"
    },
    {
      "id": "r_n1",
      "category": "response",
      "slot": "need",
      "emoji": "📱",
      "zh": "請直接看我的螢幕字卡",
      "en": "please read the card on my screen",
      "ja": "スマホの画面を見てください"
    },
    {
      "id": "r_n2",
      "category": "response",
      "slot": "need",
      "emoji": "🐢",
      "zh": "可以請您再說慢一點嗎",
      "en": "could you please speak a little slower",
      "ja": "もう少しゆっくり話していただけますか"
    },
    {
      "id": "r_n3",
      "category": "response",
      "slot": "need",
      "emoji": "🔁",
      "zh": "可以再重複一次嗎",
      "en": "could you repeat that please",
      "ja": "もう一度言っていただけますか"
    },
    {
      "id": "r_n4",
      "category": "response",
      "slot": "need",
      "emoji": "👌",
      "zh": "這樣就可以了，謝謝您",
      "en": "that is all, thank you",
      "ja": "これで大丈夫です、ありがとうございます"
    },
    {
      "id": "r_n5",
      "category": "response",
      "slot": "need",
      "emoji": "📝",
      "zh": "可以在下方點擊按鈕回覆我",
      "en": "you can tap a quick reply button below",
      "ja": "下のボタンで返信していただけますか"
    },
    {
      "id": "r_n6",
      "category": "response",
      "slot": "need",
      "emoji": "🤝",
      "zh": "感謝您的體諒與耐心",
      "en": "thank you for your patience and kindness",
      "ja": "ご配慮とご親切に感謝します"
    }
  ],
  "quickPhrases": [
    {
      "id": "qp1",
      "emoji": "📱",
      "zh": "我現在喉嚨不方便說話，請看我的螢幕，謝謝！",
      "en": "I cannot speak right now due to my throat. Please read my screen, thank you!",
      "ja": "今、喉の調子が悪く話せません。画面をご覧ください、ありがとうございます。"
    },
    {
      "id": "qp2",
      "emoji": "🆘",
      "zh": "請幫幫我，我目前需要緊急協助！",
      "en": "Please help me, I need urgent assistance!",
      "ja": "助けてください、至急サポートが必要です！"
    },
    {
      "id": "qp3",
      "emoji": "👂",
      "zh": "我聽力正常，只是暫時失聲，您可以直接對我說話。",
      "en": "My hearing is fine, I only lost my voice temporarily. You may speak to me normally.",
      "ja": "耳は聞こえます。一時的に声が出ないだけですので、普通に話しかけてください。"
    },
    {
      "id": "qp4",
      "emoji": "💧",
      "zh": "不好意思，請問可以給我一杯溫開水嗎？",
      "en": "Excuse me, could I have a cup of warm water please?",
      "ja": "すみません、白湯を一杯いただけますか？"
    },
    {
      "id": "qp5",
      "emoji": "🏥",
      "zh": "我有健保卡與身分證件，請指引我報到流程。",
      "en": "I have my NHI card and ID ready. Please show me how to check in.",
      "ja": "保険証と身分証明書を持っています。受付の手順を教えてください。"
    },
    {
      "id": "qp6",
      "emoji": "🍜",
      "zh": "點餐備註：請不要加香菜、不要辣，謝謝！",
      "en": "Order note: No cilantro and no spice please, thank you!",
      "ja": "注文メモ：パクチー抜き・辛さなしでお願いします！"
    },
    {
      "id": "qp7",
      "emoji": "🚻",
      "zh": "請問最近的洗手間在哪個方向？",
      "en": "Excuse me, which way is the nearest restroom?",
      "ja": "すみません、一番近いトイレはどちらですか？"
    },
    {
      "id": "qp8",
      "emoji": "🙏",
      "zh": "非常感謝您的幫忙與耐心！",
      "en": "Thank you very much for your help and patience!",
      "ja": "ご親切にご対応いただき、本当にありがとうございます！"
    }
  ],
  "partnerReplies": [
    {
      "id": "pr1",
      "emoji": "👍",
      "zh": "好的，馬上幫您處理",
      "en": "Sure, right away!",
      "ja": "はい、すぐに対応します"
    },
    {
      "id": "pr2",
      "emoji": "⏳",
      "zh": "請稍等一下喔",
      "en": "Please wait a moment.",
      "ja": "少々お待ちください"
    },
    {
      "id": "pr3",
      "emoji": "👌",
      "zh": "我完全明白了",
      "en": "I completely understand.",
      "ja": "よく分かりました"
    },
    {
      "id": "pr4",
      "emoji": "❓",
      "zh": "請問疼痛程度 1～10 分？",
      "en": "Pain level from 1 to 10?",
      "ja": "痛みは10段階でいくつですか？"
    },
    {
      "id": "pr5",
      "emoji": "✍️",
      "zh": "我寫下來給您看",
      "en": "Let me write it down for you.",
      "ja": "書いてお見せしますね"
    }
  ]
};
