const LANGS=[['zh','简体中文'],['cs','Čeština'],['en','English'],['fr','Français'],['de','Deutsch'],['it','Italiano'],['ja','日本語'],['ko','한국어'],['pl','Polski'],['pt','Português'],['es','Español'],['uk','Українська']];

I18N.fr={
play:"Jouer les niveaux créés",rand:"Jouer des niveaux aléatoires",tut:"Tutoriel",opt:"Options",awd:"Récompenses",back:"Retour",
created:"Niveaux créés",randTitle:"Niveaux aléatoires",create:"Créer le niveau",
bitsLbl:"Nombre de bits\nMinimum = 4\nMaximum = 10",wordsLbl:"Nombre de mots\nMinimum = 1\nMaximum = 10",
eBitsNo:"Nombre de bits non renseigné.",eWordsNo:"\nNombre de mots non renseigné.",eBitsLo:"Le nombre de bits est trop petit.",eBitsHi:"Le nombre de bits est trop grand.",eWordsLo:"\nLe nombre de mots est trop petit.",eWordsHi:"\nLe nombre de mots est trop grand.",
nameCreated:(b,n)=>`Niveau ${b} bits ${n}`,nameRandom:(w,b)=>`Niveau aléatoire : ${b} bits, mots : ${w}`,
lang:"Choisir la langue",clear:"Effacer toutes les données enregistrées",sure:"Voulez-vous vraiment supprimer toutes les données enregistrées ?",yes:"OUI",no:"NON",
tutTitle:"Tutoriel du jeu",p1:"Informations de base",p2:"Modes de jeu",p3:"Gagner des récompenses",p4:"À propos du jeu",
info:"Activez les boutons pour former l'écriture binaire du nombre affiché à droite. Au-dessus des boutons, des indices donnent la valeur décimale de chaque bit. Lorsqu'une ligne est correcte, son nombre passe du blanc au vert. Le niveau est terminé quand toutes les lignes sont correctes.",
modes:"Il y a deux modes de jeu : niveaux créés et niveaux aléatoires.\n\nLes niveaux créés comptent 120 niveaux prêts à jouer, de quatre types : 4, 6, 8 et 10 bits. Chaque niveau peut contenir plusieurs nombres à convertir en binaire.\n\nDans les niveaux aléatoires, vous choisissez la longueur du mot (de 4 à 10 bits) et le nombre de mots (de 1 à 10). Le jeu génère alors un nouveau niveau avec des nombres tirés au hasard.",
award:"Chaque niveau créé terminé vous rapporte un point. Vous pouvez l'échanger contre une case découverte d'une photo. Chaque photo est recouverte de 20 cases : il faut donc terminer assez de niveaux pour la révéler entièrement. Une fois la photo entièrement découverte, sa description s'affiche.",
credits:"Jeu créé par\nBartłomiej Grywalski\n\nVersion HTML/JS : conversion du projet Unity\n\nSources des images :\nwww.flickr.com/photos/pawelbobowski (récompenses)",
awTitle:"Récompenses",pic:"Photo ",full:"Photo en plein écran",canUncover:(n)=>`Points disponibles : ${n}`,
done:"Niveau terminé !",ok:"OK",page:"Page "};

I18N.pt={
play:"Jogar níveis criados",rand:"Jogar níveis aleatórios",tut:"Tutorial",opt:"Opções",awd:"Prémios",back:"Voltar",
created:"Níveis criados",randTitle:"Níveis aleatórios",create:"Criar nível",
bitsLbl:"Número de bits\nMínimo = 4\nMáximo = 10",wordsLbl:"Número de palavras\nMínimo = 1\nMáximo = 10",
eBitsNo:"Número de bits não indicado.",eWordsNo:"\nNúmero de palavras não indicado.",eBitsLo:"O número de bits é demasiado pequeno.",eBitsHi:"O número de bits é demasiado grande.",eWordsLo:"\nO número de palavras é demasiado pequeno.",eWordsHi:"\nO número de palavras é demasiado grande.",
nameCreated:(b,n)=>`Nível ${b} bits ${n}`,nameRandom:(w,b)=>`Nível aleatório: ${b} bits, palavras: ${w}`,
lang:"Escolher idioma",clear:"Apagar todos os dados guardados",sure:"Tem a certeza de que quer apagar todos os dados guardados?",yes:"SIM",no:"NÃO",
tutTitle:"Tutorial do jogo",p1:"Informações básicas",p2:"Modos de jogo",p3:"Ganhar prémios",p4:"Sobre o jogo",
info:"Ative os botões para formar a representação binária do número que aparece à direita. Por cima dos botões encontra pistas com o valor decimal de cada bit. Quando uma linha está correta, o número passa de branco a verde. O nível fica concluído quando todas as linhas estiverem corretas.",
modes:"Existem dois modos de jogo: níveis criados e níveis aleatórios.\n\nNos níveis criados, tem à sua espera 120 níveis prontos, de quatro tipos: 4, 6, 8 e 10 bits. Cada nível pode conter vários números para converter em binário.\n\nNos níveis aleatórios, escolhe o comprimento da palavra (de 4 a 10 bits) e o número de palavras (de 1 a 10). Com base nisso, o jogo gera um novo nível com números escolhidos ao acaso.",
award:"Por cada nível criado que concluir, recebe um ponto. Pode trocá-lo por um quadrado descoberto de uma fotografia. Cada fotografia está coberta por 20 quadrados, por isso é preciso concluir níveis suficientes para a ver por inteiro. Quando a fotografia estiver totalmente descoberta, é apresentada a sua descrição.",
credits:"Jogo criado por\nBartłomiej Grywalski\n\nVersão HTML/JS: conversão do projeto Unity\n\nOrigem das imagens:\nwww.flickr.com/photos/pawelbobowski (prémios)",
awTitle:"Prémios",pic:"Fotografia ",full:"Fotografia em ecrã inteiro",canUncover:(n)=>`Pontos disponíveis: ${n}`,
done:"Nível concluído!",ok:"OK",page:"Página "};

I18N.it={
play:"Gioca i livelli creati",rand:"Gioca livelli casuali",tut:"Tutorial",opt:"Opzioni",awd:"Premi",back:"Indietro",
created:"Livelli creati",randTitle:"Livelli casuali",create:"Crea livello",
bitsLbl:"Numero di bit\nMinimo = 4\nMassimo = 10",wordsLbl:"Numero di parole\nMinimo = 1\nMassimo = 10",
eBitsNo:"Numero di bit non indicato.",eWordsNo:"\nNumero di parole non indicato.",eBitsLo:"Il numero di bit è troppo piccolo.",eBitsHi:"Il numero di bit è troppo grande.",eWordsLo:"\nIl numero di parole è troppo piccolo.",eWordsHi:"\nIl numero di parole è troppo grande.",
nameCreated:(b,n)=>`Livello ${b} bit ${n}`,nameRandom:(w,b)=>`Livello casuale: ${b} bit, parole: ${w}`,
lang:"Seleziona la lingua",clear:"Cancella tutti i dati salvati",sure:"Vuoi davvero eliminare tutti i dati salvati?",yes:"SÌ",no:"NO",
tutTitle:"Tutorial del gioco",p1:"Informazioni di base",p2:"Modalità di gioco",p3:"Ottenere premi",p4:"Info sul gioco",
info:"Attiva i pulsanti in modo da formare la rappresentazione binaria del numero mostrato a destra. Sopra i pulsanti trovi dei suggerimenti: il valore decimale di ogni bit. Quando una riga è corretta, il suo numero passa da bianco a verde. Il livello è completato quando tutte le righe sono corrette.",
modes:"Ci sono due modalità di gioco: livelli creati e livelli casuali.\n\nNei livelli creati ti aspettano 120 livelli già pronti, di quattro tipi: 4, 6, 8 e 10 bit. Ogni livello può contenere più numeri da convertire in binario.\n\nNei livelli casuali scegli la lunghezza della parola (da 4 a 10 bit) e il numero di parole (da 1 a 10). In base a questo, il gioco genera un nuovo livello con numeri scelti a caso.",
award:"Per ogni livello creato completato ricevi un punto. Puoi usarlo per scoprire una tessera di una foto. Ogni foto è coperta da 20 tessere, quindi devi completare abbastanza livelli per vederla per intero. Quando la foto è completamente scoperta, viene mostrata la sua descrizione.",
credits:"Gioco creato da\nBartłomiej Grywalski\n\nVersione HTML/JS: conversione del progetto Unity\n\nFonti delle immagini:\nwww.flickr.com/photos/pawelbobowski (premi)",
awTitle:"Premi",pic:"Foto ",full:"Foto a schermo intero",canUncover:(n)=>`Punti disponibili: ${n}`,
done:"Livello completato!",ok:"OK",page:"Pagina "};

I18N.cs={
play:"Hrát vytvořené úrovně",rand:"Hrát náhodné úrovně",tut:"Návod",opt:"Nastavení",awd:"Odměny",back:"Zpět",
created:"Vytvořené úrovně",randTitle:"Náhodné úrovně",create:"Vytvořit úroveň",
bitsLbl:"Počet bitů\nMinimum = 4\nMaximum = 10",wordsLbl:"Počet slov\nMinimum = 1\nMaximum = 10",
eBitsNo:"Nebyl zadán počet bitů.",eWordsNo:"\nNebyl zadán počet slov.",eBitsLo:"Počet bitů je příliš malý.",eBitsHi:"Počet bitů je příliš velký.",eWordsLo:"\nPočet slov je příliš malý.",eWordsHi:"\nPočet slov je příliš velký.",
nameCreated:(b,n)=>`Úroveň ${b} bitů ${n}`,nameRandom:(w,b)=>`Náhodná úroveň: ${b} bitů, slov: ${w}`,
lang:"Výběr jazyka",clear:"Smazat všechna uložená data",sure:"Opravdu chcete smazat všechna uložená data?",yes:"ANO",no:"NE",
tutTitle:"Návod ke hře",p1:"Základní informace",p2:"Herní režimy",p3:"Získávání odměn",p4:"O hře",
info:"Zapínejte tlačítka tak, aby vytvořila binární zápis čísla vpravo. Nad tlačítky najdete nápovědu – desetinnou hodnotu každého bitu. Je-li řádek nastaven správně, číslo změní barvu z bílé na zelenou. Úroveň je dokončena, jakmile jsou správně všechny řádky.",
modes:"Ve hře jsou dva režimy: vytvořené úrovně a náhodné úrovně.\n\nVe vytvořených úrovních na vás čeká 120 připravených úrovní čtyř typů: 4, 6, 8 a 10 bitů. Každá úroveň může obsahovat několik čísel k převodu do binární soustavy.\n\nV náhodných úrovních si sami zvolíte délku slova (4 až 10 bitů) a počet slov (1 až 10). Hra z toho vytvoří novou úroveň s náhodně vybranými čísly.",
award:"Za každou dokončenou vytvořenou úroveň získáte jeden bod. Můžete ho vyměnit za odkrytí jednoho políčka fotografie. Každá fotografie je zakryta 20 políčky, takže k jejímu úplnému odkrytí je třeba dokončit dostatek úrovní. Po odkrytí celé fotografie se zobrazí její popis.",
credits:"Hru vytvořil\nBartłomiej Grywalski\n\nVerze HTML/JS: převod projektu z Unity\n\nZdroje obrázků:\nwww.flickr.com/photos/pawelbobowski (odměny)",
awTitle:"Odměny",pic:"Fotografie ",full:"Fotografie na celou obrazovku",canUncover:(n)=>`Dostupné body: ${n}`,
done:"Úroveň dokončena!",ok:"OK",page:"Strana "};

I18N.uk={
play:"Грати створені рівні",rand:"Грати випадкові рівні",tut:"Посібник",opt:"Налаштування",awd:"Нагороди",back:"Назад",
created:"Створені рівні",randTitle:"Випадкові рівні",create:"Створити рівень",
bitsLbl:"Кількість бітів\nМінімум = 4\nМаксимум = 10",wordsLbl:"Кількість слів\nМінімум = 1\nМаксимум = 10",
eBitsNo:"Не вказано кількість бітів.",eWordsNo:"\nНе вказано кількість слів.",eBitsLo:"Кількість бітів замала.",eBitsHi:"Кількість бітів завелика.",eWordsLo:"\nКількість слів замала.",eWordsHi:"\nКількість слів завелика.",
nameCreated:(b,n)=>`Рівень ${b} біт ${n}`,nameRandom:(w,b)=>`Випадковий рівень: ${b} біт, слів: ${w}`,
lang:"Вибір мови",clear:"Видалити всі збережені дані",sure:"Ви впевнені, що хочете видалити всі збережені дані?",yes:"ТАК",no:"НІ",
tutTitle:"Посібник до гри",p1:"Основна інформація",p2:"Режими гри",p3:"Отримання нагород",p4:"Про гру",
info:"Вмикайте кнопки так, щоб вони утворили двійковий запис числа праворуч. Над кнопками є підказки — десяткові значення кожного біта. Коли рядок налаштовано правильно, число змінює колір з білого на зелений. Рівень пройдено, коли всі рядки правильні.",
modes:"У грі є два режими: створені рівні та випадкові рівні.\n\nУ створених рівнях на вас чекають 120 готових рівнів чотирьох типів: 4, 6, 8 і 10 біт. Кожен рівень може містити кілька чисел для перетворення в двійкову систему.\n\nУ випадкових рівнях ви самі обираєте довжину слова (від 4 до 10 біт) і кількість слів (від 1 до 10). На цій основі гра створює новий рівень із випадково підібраними числами.",
award:"За кожен пройдений створений рівень ви отримуєте одне очко. Його можна обміняти на відкриття однієї плитки фотографії. Кожне фото закрите 20 плитками, тож щоб побачити його повністю, потрібно пройти достатньо рівнів. Коли фото відкрито повністю, з'являється його опис.",
credits:"Гру створив\nBartłomiej Grywalski\n\nВерсія HTML/JS: перенесення проєкту з Unity\n\nДжерела зображень:\nwww.flickr.com/photos/pawelbobowski (нагороди)",
awTitle:"Нагороди",pic:"Фото ",full:"Фото на весь екран",canUncover:(n)=>`Доступні очки: ${n}`,
done:"Рівень пройдено!",ok:"OK",page:"Сторінка "};

I18N.ja={
play:"作成済みレベルをプレイ",rand:"ランダムレベルをプレイ",tut:"遊び方",opt:"オプション",awd:"報酬",back:"戻る",
created:"作成済みレベル",randTitle:"ランダムレベル",create:"レベルを作成",
bitsLbl:"ビット数\n最小 = 4\n最大 = 10",wordsLbl:"単語数\n最小 = 1\n最大 = 10",
eBitsNo:"ビット数が入力されていません。",eWordsNo:"\n単語数が入力されていません。",eBitsLo:"ビット数が小さすぎます。",eBitsHi:"ビット数が大きすぎます。",eWordsLo:"\n単語数が小さすぎます。",eWordsHi:"\n単語数が大きすぎます。",
nameCreated:(b,n)=>`レベル ${b}ビット ${n}`,nameRandom:(w,b)=>`ランダムレベル：${b}ビット、単語数：${w}`,
lang:"言語を選択",clear:"保存データをすべて削除",sure:"保存データをすべて削除してもよろしいですか？",yes:"はい",no:"いいえ",
tutTitle:"遊び方",p1:"基本情報",p2:"ゲームモード",p3:"報酬の獲得",p4:"このゲームについて",
info:"ボタンをオンにして、右側に表示された数を2進数で表しましょう。ボタンの上には、各ビットの10進数の値がヒントとして表示されています。行が正しく設定されると、数字が白から緑に変わります。すべての行が正しくなるとレベルクリアです。",
modes:"ゲームモードは「作成済みレベル」と「ランダムレベル」の2種類です。\n\n作成済みレベルには、4・6・8・10ビットの4タイプ、全120レベルが用意されています。各レベルには、2進数に変換する数が複数含まれることがあります。\n\nランダムレベルでは、ワードの長さ（4〜10ビット）と単語数（1〜10）を自分で選びます。その設定をもとに、ランダムな数で新しいレベルが作られます。",
award:"作成済みレベルをクリアするたびに1ポイント獲得できます。このポイントで、写真のタイルを1枚めくることができます。各写真は20枚のタイルで覆われているため、すべて見るには十分な数のレベルをクリアする必要があります。写真がすべて現れると、その説明が表示されます。",
credits:"ゲーム作者\nBartłomiej Grywalski\n\nHTML/JS版：Unityプロジェクトからの移植\n\n画像の出典：\nwww.flickr.com/photos/pawelbobowski（報酬）",
awTitle:"報酬",pic:"写真 ",full:"写真を全画面表示",canUncover:(n)=>`使えるポイント：${n}`,
done:"レベルクリア！",ok:"OK",page:"ページ "};

I18N.zh={
play:"玩已创建的关卡",rand:"玩随机关卡",tut:"游戏教程",opt:"选项",awd:"奖励",back:"返回",
created:"已创建的关卡",randTitle:"随机关卡",create:"创建关卡",
bitsLbl:"位数\n最小 = 4\n最大 = 10",wordsLbl:"单词数\n最小 = 1\n最大 = 10",
eBitsNo:"未填写位数。",eWordsNo:"\n未填写单词数。",eBitsLo:"位数太小。",eBitsHi:"位数太大。",eWordsLo:"\n单词数太小。",eWordsHi:"\n单词数太大。",
nameCreated:(b,n)=>`关卡 ${b}位 ${n}`,nameRandom:(w,b)=>`随机关卡：${b}位，单词数：${w}`,
lang:"选择语言",clear:"清除所有存档数据",sure:"确定要删除所有存档数据吗？",yes:"是",no:"否",
tutTitle:"游戏教程",p1:"基本信息",p2:"游戏模式",p3:"获得奖励",p4:"关于游戏",
info:"点亮按钮，使其组成右侧数字的二进制形式。按钮上方有提示，显示每一位对应的十进制数值。当某一行设置正确时，数字会由白色变为绿色。所有行都正确时，关卡即告完成。",
modes:"游戏有两种模式：已创建的关卡和随机关卡。\n\n已创建的关卡共有120个，分为4位、6位、8位和10位四种类型。每个关卡可能包含多个需要转换为二进制的数字。\n\n在随机关卡中，你可以自己选择单词的长度（4至10位）和单词的数量（1至10个），游戏会据此用随机数字生成新的关卡。",
award:"每完成一个已创建的关卡，就能获得1点积分。用积分可以翻开照片的一块图块。每张照片由20块图块遮盖，因此需要完成足够多的关卡才能完整看到。照片全部翻开后，会显示它的说明。",
credits:"游戏作者\nBartłomiej Grywalski\n\nHTML/JS 版本：由 Unity 项目移植\n\n图片来源：\nwww.flickr.com/photos/pawelbobowski（奖励）",
awTitle:"奖励",pic:"照片 ",full:"全屏查看照片",canUncover:(n)=>`可用积分：${n}`,
done:"关卡完成！",ok:"确定",page:"页码 "};

I18N.ko={
play:"만들어진 레벨 플레이",rand:"무작위 레벨 플레이",tut:"게임 방법",opt:"설정",awd:"보상",back:"뒤로",
created:"만들어진 레벨",randTitle:"무작위 레벨",create:"레벨 만들기",
bitsLbl:"비트 수\n최소 = 4\n최대 = 10",wordsLbl:"단어 수\n최소 = 1\n최대 = 10",
eBitsNo:"비트 수가 입력되지 않았습니다.",eWordsNo:"\n단어 수가 입력되지 않았습니다.",eBitsLo:"비트 수가 너무 작습니다.",eBitsHi:"비트 수가 너무 큽니다.",eWordsLo:"\n단어 수가 너무 작습니다.",eWordsHi:"\n단어 수가 너무 큽니다.",
nameCreated:(b,n)=>`레벨 ${b}비트 ${n}`,nameRandom:(w,b)=>`무작위 레벨: ${b}비트, 단어 수: ${w}`,
lang:"언어 선택",clear:"저장 데이터 모두 삭제",sure:"저장된 데이터를 모두 삭제하시겠습니까?",yes:"예",no:"아니요",
tutTitle:"게임 방법",p1:"기본 정보",p2:"게임 모드",p3:"보상 받기",p4:"게임 소개",
info:"버튼을 켜서 오른쪽에 표시된 숫자를 2진수로 나타내 보세요. 버튼 위에는 각 비트의 10진수 값이 힌트로 표시됩니다. 한 줄이 올바르게 설정되면 숫자가 흰색에서 초록색으로 바뀝니다. 모든 줄이 맞으면 레벨이 완료됩니다.",
modes:"게임 모드는 두 가지입니다. 만들어진 레벨과 무작위 레벨입니다.\n\n만들어진 레벨에는 4, 6, 8, 10비트의 네 가지 유형으로 준비된 120개의 레벨이 있습니다. 각 레벨에는 2진수로 바꿔야 할 숫자가 여러 개 들어 있을 수 있습니다.\n\n무작위 레벨에서는 단어의 길이(4~10비트)와 단어 수(1~10개)를 직접 정합니다. 이를 바탕으로 무작위 숫자로 새로운 레벨이 만들어집니다.",
award:"만들어진 레벨을 완료할 때마다 1점을 얻습니다. 이 점수로 사진의 타일 한 조각을 열 수 있습니다. 각 사진은 20개의 타일로 가려져 있어서, 전체를 보려면 충분한 레벨을 완료해야 합니다. 사진이 모두 드러나면 설명이 표시됩니다.",
credits:"게임 제작\nBartłomiej Grywalski\n\nHTML/JS 버전: Unity 프로젝트 변환\n\n이미지 출처:\nwww.flickr.com/photos/pawelbobowski (보상)",
awTitle:"보상",pic:"사진 ",full:"사진 전체 화면",canUncover:(n)=>`사용 가능한 점수: ${n}`,
done:"레벨 완료!",ok:"확인",page:"페이지 "};

const PICS_EXTRA={
fr:["Štrbské Pleso avec le mont Kriváň en arrière-plan","Vue depuis Sokolica (parc national des Pieniny)","Vue panoramique sur les Tatras de Belá (Ždiar, Slovaquie)","La Krka (Croatie – Dalmatie)","Coucher de lune (Grandeus, Pologne)","Hêtraie (Dębina, mer Baltique)"],
pt:["Štrbské Pleso com o monte Kriváň ao fundo","Vista de Sokolica (Parque Nacional de Pieniny)","Vista panorâmica dos Tatras de Belá (Ždiar, Eslováquia)","Rio Krka (Croácia – Dalmácia)","Pôr da lua (Grandeus, Polónia)","Floresta de faias (Dębina, mar Báltico)"],
it:["Štrbské Pleso con il monte Kriváň sullo sfondo","Vista da Sokolica (Parco nazionale dei Pieniny)","Vista panoramica sui Tatra di Belá (Ždiar, Slovacchia)","Fiume Krka (Croazia – Dalmazia)","Tramonto della luna (Grandeus, Polonia)","Faggeta (Dębina, mar Baltico)"],
cs:["Štrbské pleso s horou Kriváň v pozadí","Výhled ze Sokolice (Pieninský národní park)","Panorama Belianských Tater (Ždiar, Slovensko)","Řeka Krka (Chorvatsko – Dalmácie)","Západ měsíce (Grandeus, Polsko)","Bukový les (Dębina, Baltské moře)"],
uk:["Штрбське плесо на тлі гори Кривань","Вид із Соколиці (Національний парк Пєніни)","Панорама Белянських Татр (Ждяр, Словаччина)","Річка Крка (Хорватія, Далмація)","Захід місяця (Грандеус, Польща)","Буковий ліс (Дембіна, Балтійське море)"],
ja:["背景にクリヴァン山を望むシュトルプスケー湖","ソコリツァからの眺め（ピエニヌィ国立公園）","ベリアンスケ・タトラの大パノラマ（ジャル、スロバキア）","クルカ川（クロアチア・ダルマチア）","月の入り（グランデウス、ポーランド）","ブナの森（デンビナ、バルト海）"],
zh:["背景为克里瓦恩山的什特尔布斯凯湖","从索科利察远眺（皮耶尼内国家公园）","别拉塔特拉山全景（日亚尔，斯洛伐克）","克尔卡河（克罗地亚·达尔马提亚）","月落（格兰德乌斯，波兰）","山毛榉森林（登比纳，波罗的海）"],
ko:["크리반산을 배경으로 한 슈트르브스케 플레소","소콜리차에서 본 전경（피에니니 국립공원）","벨라 타트라 파노라마（주다르, 슬로바키아）","크르카강（크로아티아 달마티아）","달 지는 풍경（그란데우스, 폴란드）","너도밤나무 숲（덴비나, 발트해）"]};
for(const c in PICS_EXTRA)PICS_EXTRA[c].forEach((d,i)=>{PICS[i][c]=d});
