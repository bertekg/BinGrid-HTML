const I18N={
pl:{
play:"Graj w utworzone poziomy",rand:"Graj w losowe poziomy",tut:"Samouczek",opt:"Opcje",awd:"Nagrody",back:"Powrót",
created:"Utworzone poziomy",randTitle:"Losowe poziomy",create:"Stwórz poziom",
bitsLbl:"Ilość bitów\nMinimalna = 4\nMaksymalna = 10",wordsLbl:"Ilość słów\nMinimalna = 1\nMaksymalna = 10",
eBitsNo:"Brak podanej ilości bitów.",eWordsNo:"\nBrak podanej ilości słów.",eBitsLo:"Ilość bitów jest za mała.",eBitsHi:"Ilość bitów jest za duża.",eWordsLo:"\nIlość słów jest za mała.",eWordsHi:"\nIlość słów jest za duża.",
nameCreated:(b,n)=>`Utworzony ${b}-bit ${n}`,nameRandom:(w,b)=>`Losowy ${w} słów, typ ${b}-bit`,
lang:"Wybór język",clear:"Wyczyść wszystkie dane zapisu",sure:"Czy na pewno chcesz usunąć wszyskie dane?",yes:"TAK",no:"NIE",
tutTitle:"Samouczek gry",p1:"Podstawowe informacje",p2:"Tryby gry",p3:"Odbieranie nagród",p4:"O grze",
info:"Należy załączyć przycisków tak aby binarnie utworzyły wartość która znajduje się po prawej. Ponad przyciskami znajdują się podpowiedzi (wartość dziesiętna konkretnego przycisku). Jeżeli kombinacja przycisków zostanie poprawnie ustawiona to liczba zmieni swój kolor z białego na zielony. Poziom zostanie ukończony gdy wszystkie kombinacje będą poprawne.",
modes:"Możliwe są dwa tryby gry: Utworzone poziomy oraz Losowe poziomy.\n\nW trybie utworzone poziomy zostało przygotowanych 120 poziomów. Poziomy mogą być typu 4, 6, 8 lub 10 bitów. W każdym poziomie możliwe jest kilka liczb do rozkodowania.\n\nW trybie losowego poziomu to gracz decyduje jakiego typu ma być słowo (od 4 do 10 bitów) oraz ile ma być słów (od 1 do 10 słów) w poziomie. Na postawie tych danych zostaje tworzony nowy poziom z losowo dobranymi liczbami.",
award:"Po ukończeniu każdego z utworzonych poziomów, otrzymuje się jeden punkt. Ten punkt można wykorzystać do odebrania nagrody w postaci odsłonięcia części zdjęcia. Każde zdjęcie jest przykryte kilkoma kafelkami, więc aby je odkryć całkowicie należy ukończyć odpowiednią ilość poziomów. Po odkrycia całego zdjęcia zostanie wyświetlona jego szczegółowy opis.",
credits:"Gra stworzona przez\nBartłomiej Grywalski\n\nWersja HTML/JS: konwersja projektu Unity\n\nŹródła grafiki:\nwww.flickr.com/photos/pawelbobowski (nagrody)\nmaterialdesignicons.com (ikony)\nwww.wikipedia.org (flagi)",
awTitle:"Nagrody",pic:"Zdjęcie ",full:"Zdjęcie na pełnym ekranie",canUncover:(n)=>`Możesz odkryć ${n} elementy`,
done:"Poziom ukończony!",ok:"OK",page:"Strona "},
en:{
play:"Play created levels",rand:"Play random levels",tut:"Tutorial",opt:"Option",awd:"Awards",back:"Back",
created:"Created Levels",randTitle:"Random Levels",create:"Create Level",
bitsLbl:"Number Of Bits\nMinimum = 4\nMaximum = 10",wordsLbl:"Words In Rows\nMinimum = 1\nMaximum = 10",
eBitsNo:"No value for number of Bits.",eWordsNo:"\nNo value for number of Words.",eBitsLo:"Too small number of Bits.",eBitsHi:"Too big number of Bits.",eWordsLo:"\nToo small number of Words.",eWordsHi:"\nToo big number of Words.",
nameCreated:(b,n)=>`Created ${b}-bit ${n}`,nameRandom:(w,b)=>`Random ${w} words, type ${b}-bit`,
lang:"Select Language",clear:"Clear All Save Data",sure:"Are you sure you want delate all save data?",yes:"YES",no:"NO",
tutTitle:"Game Tutorial",p1:"Basic information",p2:"Game modes",p3:"Gathering award",p4:"About game",
info:"You should turn on the buttons in correct order like binary representation of value on the right. Above the buttons there are hints (decimal value of a particular button). If the button combination is correctly set, font color will change from white to green. The level will be completed when all the combinations are correct.",
modes:"There are two game modes: Created Levels and Random Levels.\n\nIn the Created Levels, 120 levels have been prepared. Levels can be 4, 6, 8 or 10 bit type. In each level can be several numbers to decode.\n\nIn the Random Level mode, the player decides what type of word should be (4 to 10 bits) and how many words (1 to 10 words) should be in the level. Based on this data, a new level is created with randomly selected numbers.",
award:"After completing each of the created levels, you get one point. This point can be used to uncover a part of a photo. Each photo is covered with several tiles, so you need to complete the appropriate number of levels to uncover completely picture. After uncover all photo will be shown detailed description.",
credits:"Game created by\nBartłomiej Grywalski\n\nHTML/JS version: conversion of the Unity project\n\nGraphic source:\nwww.flickr.com/photos/pawelbobowski (awards)\nmaterialdesignicons.com (icons)\nwww.wikipedia.org (flags)",
awTitle:"Awards",pic:"Picture ",full:"Picture on fullscreen",canUncover:(n)=>`You can uncover ${n} parts`,
done:"Level completed!",ok:"OK",page:"Page "}
};
const PICS=[
{pl:"Szczyrbskie pleso z górą Krywan w tle",en:"Strbske pleso with Krivan mountain in the background"},
{pl:"Widok z Sokolicy (Pieniński Park Narodowy)",en:"View from Sokolica (Pieniny National Park)"},
{pl:"Panorama na Tatry Bielskie (Zdziar, Słowacja)",en:"Panoramic view on Belanske Tatry (Ždiar, Slovakia)"},
{pl:"Rzeka Krka (Chorwacja - Dalmacja)",en:"Krka River (Croatia – Dalmatia)"},
{pl:"Zachód księżyca (Grandeus, Polska)",en:"Moonset (Grandeus, Poland)"},
{pl:"Las bukowy (Dębina, Morze Bałtyckie)",en:"Beech forest (Dębina, Baltic Sea)"}];
