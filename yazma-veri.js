/* P1 Masa · Writing + Final içerik verisi
   Kaynak: P1 Student Booklet 1 (The Paragraph 1–3), Student Booklet 2 (The Paragraph 4–5, Introduction to the Essay),
   P1 Paragraph-Level Writing Rubric, P1A/P1B Fall Syllabus 2026-27.
   Örnek paragraflarda her cümle bir rolle başlar: T = topic sentence, M = ana fikir (main point), D = açıklama / örnek, C = concluding sentence. */
window.YAZ = (function(){

const TYPES = [
{id:'cause', ad:'Sebepler', en:'Causes / Reasons', week:'Hafta 8–9 · The Paragraph 4',
 ne:'Bir durumun <b>neden</b> olduğunu anlatırsın. Odak sebeplerde: “Why…?”, “the reasons why…”, “the causes of…”.',
 prompts:['Write a paragraph about why people visit foreign countries.','Write a paragraph about the reasons why people become obese.','Why do university students feel stressed? Write a paragraph.'],
 sk:[['T','Topic sentence','Durum + sebep sayısı','There are several reasons why university students feel stressed.'],
     ['M','Sebep 1','Listing signal + sebep','First, many students have too many exams and assignments.'],
     ['D','Açıkla / örnek ver','Neden? Nasıl? Örnek?','For example, they sometimes have three quizzes in one week, so they cannot sleep enough.'],
     ['M','Sebep 2','Another reason is that…','Another reason is that some students live away from their families for the first time.'],
     ['D','Açıkla / örnek ver','',"Because they feel lonely, small problems seem much bigger."],
     ['M','Sebep 3','Finally, …','Finally, money can be a serious problem.'],
     ['D','Açıkla / örnek ver','','Rent and food are expensive, and this makes students worried all the time.'],
     ['C','Concluding sentence','Sebepleri özetle, yeni fikir yok','To conclude, heavy workload, loneliness and financial problems are the main reasons why students feel stressed.']]},
{id:'effect', ad:'Sonuçlar', en:'Effects / Results', week:'Hafta 8–9 · The Paragraph 4',
 ne:'Bir durumun <b>ne sonuç doğurduğunu</b> anlatırsın. Odak etkilerde: “the effects of…”, “How does … affect …?”.',
 prompts:['Write a paragraph discussing the effects of living in a crowded city.','Write a paragraph discussing the effects of environmental pollution.','Write a paragraph discussing the effects of working part-time while studying at university.'],
 sk:[['T','Topic sentence','Durum + etki sayısı','Living in a crowded city can have several negative effects on people.'],
     ['M','Etki 1','One effect is that…','One effect is that people lose a lot of time in traffic.'],
     ['D','Açıkla / örnek ver','',"For instance, many workers in Istanbul spend three hours on the road every day."],
     ['M','Etki 2','Another effect is…','Another effect is high stress.'],
     ['D','Açıkla / örnek ver','','Noise and crowds make people tired, and as a result, they become impatient.'],
     ['M','Etki 3','Finally, …','Finally, crowded cities can affect people’s health.'],
     ['D','Açıkla / örnek ver','','Air pollution from cars causes breathing problems such as asthma.'],
     ['C','Concluding sentence','Etkileri özetle','In short, living in a crowded city affects people’s time, mood and health negatively.']]},
{id:'ps', ad:'Problem – Çözüm', en:'Solutions to a Problem', week:'Hafta 10–11 · The Paragraph 5',
 ne:'Problemi <b>kısaca tanımlar</b>, sonra paragrafın çoğunu <b>çözümlere</b> ayırırsın. Her çözümün nasıl işe yarayacağını açıklarsın. Sadece problemi anlatmak konu dışıdır.',
 prompts:['Many university students suffer from poor sleeping habits. What are some solutions to this problem?','A lot of people are experiencing problems because of their addiction to social media. What are some solutions to this problem?','Many students have unhealthy eating habits. Suggest some solutions.'],
 sk:[['T','Problemi tanımla','Problem + neden önemli','Poor sleeping habits are a serious problem for many university students.'],
     ['T','Topic sentence','Çözüm cümlesi','However, there are a few simple solutions to this problem.'],
     ['M','Çözüm 1','First, students should…','First, students should turn off their phones an hour before bed.'],
     ['D','Nasıl çözer?','If…, they will…','If they stop looking at bright screens, they will fall asleep more easily.'],
     ['M','Çözüm 2','Another solution is to…','Another solution is to keep a regular sleep schedule, even at weekends.'],
     ['D','Nasıl çözer?','This way, …','This way, the body learns when to sleep and wake up.'],
     ['M','Çözüm 3','Finally, they could…','Finally, they could avoid coffee and energy drinks in the evening.'],
     ['D','Nasıl çözer?','','Caffeine keeps the brain awake for hours, so cutting it will improve sleep quality.'],
     ['C','Concluding sentence','İyimser kapanış','If students try these solutions, they will feel more rested and do better in their classes.']]},
{id:'ad', ad:'Avantaj – Dezavantaj', en:'Advantages / Disadvantages', week:'Hafta 6–7 · The Paragraph 3',
 ne:'Bir şeyin artılarını ve/veya eksilerini anlatırsın. Soru sadece “advantages” diyorsa dezavantaj yazma (konu dışı). İkisi de isteniyorsa <b>However / On the other hand</b> ile geçiş yap.',
 prompts:['Write a paragraph discussing the advantages of joining student clubs and societies.','Write a paragraph discussing the drawbacks of living in a dormitory.','Write a paragraph about the advantages and disadvantages of having a roommate.'],
 sk:[['T','Topic sentence','Konu + artı/eksi','Living in a dormitory has both benefits and drawbacks.'],
     ['M','Avantaj','One advantage of … is that…','One advantage of dorm life is that it is close to the campus.'],
     ['D','Açıkla / örnek ver','','Students can walk to the library in five minutes and save money on transport.'],
     ['M','Geçiş + dezavantaj','However, … / One drawback is…','However, one major drawback is the lack of privacy.'],
     ['D','Açıkla / örnek ver','','Students usually share a small room, so it is hard to find a quiet place to study.'],
     ['C','Concluding sentence','Dengeli kapanış','In conclusion, dorm life is convenient, but students should think about privacy before they decide.']]},
{id:'desc', ad:'Betimleme', en:'Description of a Place / Person', week:'Hafta 1–5 · Description',
 ne:'Bir yeri veya kişiyi tanıtırsın: konum, iklim, nüfus, yapılacaklar, yemekler; kişide görünüş, karakter, alışkanlıklar. Çok sıfat kullan.',
 prompts:['Write a paragraph about your hometown or a city you want to visit.','Describe a member of your family.'],
 sk:[['T','Topic sentence','Yer + genel izlenim','Izmir is a lively and relaxing city on the west coast of Turkey.'],
     ['M','Gerçekler','Location, population, climate','It is located on the Aegean Sea, and about four million people live there.'],
     ['M','Yapılacaklar','You can… / People enjoy…','You can walk along the Kordon and watch the sunset.'],
     ['M','Yemek','It is famous for…','The city is famous for boyoz, a delicious pastry people eat for breakfast.'],
     ['C','Kapanış','Öneri / son fikir','This place is definitely worth a visit because it is friendly and beautiful.']]},
{id:'essay', ad:'Essay’e giriş', en:'Introduction to the Essay', week:'Hafta 12–13',
 ne:'Essay = Introduction (4–5 cümle, son cümle <b>thesis statement</b>) + 3 main body paragraph (5–7 cümle, her biri topic sentence ile başlar) + Conclusion (4–5 cümle, yeni fikir yok).',
 prompts:['There are many ways to overcome cigarette addiction.','A successful leader has some important qualities.','Peer pressure can be harmful to young people in many ways.'],
 sk:[['T','Introduction','Genelden özele (funnel), son cümle thesis','Many people … Today, … However, … Thesis: There are three main reasons why …'],
     ['M','Body 1','Topic sentence + support + elaboration','The first reason is that …'],
     ['M','Body 2','Topic sentence + support + elaboration','Another reason is that …'],
     ['M','Body 3','Topic sentence + support + elaboration','The final reason is that …'],
     ['C','Conclusion','Thesis’i başka kelimelerle + öneri/tahmin','In conclusion, … . If …, … will … .']]}
];

/* ---------- Kalıplar (booklet “Useful Language” tabloları + ekler) ---------- */
const FR = {
cause:[
 ['Topic sentence',[
  ['There are several reasons why + cümle.','… olmasının birkaç sebebi var.','There are several reasons why people visit foreign countries.'],
  ['There are three main reasons for + isim.','… için üç ana sebep var.','There are three main reasons for obesity.'],
  ['Many factors cause + isim.','Birçok etken …a yol açar.','Many factors cause stress in university students.'],
  ['People + fiil + for different reasons.','İnsanlar farklı sebeplerle …','People learn a new language for different reasons.']]],
 ['Sebepleri sıralama',[
  ['First of all, / First, + cümle.','İlk olarak','First of all, a motorcycle is easy to park.'],
  ['The first reason is (that) + cümle.','İlk sebep şu ki','The first reason is that it is easy to park.'],
  ['The first reason is + isim.','İlk sebep …','The first reason is the low cost.'],
  ['Another (important) reason is (that) …','Bir diğer (önemli) sebep','Another reason is that it doesn’t use much gas.'],
  ['Another reason why … is …','… olmasının bir diğer sebebi','Another important reason why people are overweight is their unhealthy eating habits.'],
  ['Second, / Third, / Finally, / Lastly,','İkinci, üçüncü, son olarak','Finally, people sometimes prefer soda to water.']]],
 ['Sebep bağlaçları (noktalamaya dikkat)',[
  ['… because + cümle.','çünkü (arkasından özne+fiil)','More people are learning Korean because it is very popular.'],
  ['Because + cümle, + cümle.','Başa gelirse virgül şart','Because Korean is very popular, more people are learning it.'],
  ['… because of + isim.','yüzünden / sayesinde (arkasından isim)','More people are learning Korean because of its popularity.'],
  ['… due to + isim.','nedeniyle','They do not cook at home due to their busy schedules.'],
  ['Since + cümle, + cümle.','-dığı için','Since Korean is popular, many people learn it.'],
  ['This is because + cümle.','Bunun sebebi şu:','Many students feel tired. This is because they sleep late.']]],
 ['Açıklama ve örnek',[
  ['For example, / For instance, + cümle.','Örneğin','For example, they often eat on the bus.'],
  ['… such as + isimler.','gibi','foods such as burgers, fries and pizza'],
  ['This means that + cümle.','Bu şu demek:','This means that they do not have time to cook.'],
  ['According to + kaynak, …','…a göre','According to nutritionists, one can of soda has as much sugar as a candy bar.']]],
 ['Concluding sentence',[
  ['To conclude, X, Y and Z are the main reasons why …','Sonuç olarak X, Y ve Z ana sebeplerdir.','To conclude, a lack of exercise, unhealthy eating habits and sugary drinks are the main reasons why people are overweight.'],
  ['For these (three) reasons, …','Bu (üç) sebepten dolayı','For these three reasons, I decided to buy a motorcycle.'],
  ['These three reasons explain why …','Bu üç sebep … açıklıyor.','These reasons explain why swimming is my favorite sport.'],
  ['Because of X and Y, …','X ve Y yüzünden','Because of the low price and convenience, I would rather own a motorcycle.']]]
],
effect:[
 ['Topic sentence',[
  ['X has several (positive / negative) effects on Y.','X’in Y üzerinde birkaç etkisi var.','Technology has various effects on our daily communication.'],
  ['X affects Y in many ways.','X, Y’yi birçok yönden etkiler.','Technology affects our daily communication in many ways.'],
  ['X can have many harmful effects on Y.','X’in Y’ye birçok zararlı etkisi olabilir.','Obesity in young people can have many harmful effects on them.'],
  ['X can lead to several problems.','X birkaç soruna yol açabilir.','Playing video games too much can lead to several problems.']]],
 ['Etkileri sıralama',[
  ['One (positive / negative) effect is + isim.','Bir etkisi …','One positive effect is faster communication.'],
  ['One effect is that + cümle.','Bir etkisi şu:','One effect is that we can communicate faster now.'],
  ['Another effect is that …','Bir diğer etkisi','Another effect is that screens might hurt the eyes.'],
  ['One result is that …','Bir sonucu şu:','One result is that there is less time for homework.'],
  ['Firstly, / Secondly, / Lastly,','','Lastly, obesity can affect self-confidence.']]],
 ['Sonuç bağlaçları (noktalamaya dikkat)',[
  ['…, so + cümle.','bu yüzden (virgül + so)','Korean is very popular, so more people are learning it.'],
  ['… . Therefore, + cümle.','Bu nedenle (nokta, virgül)','Korean is popular. Therefore, more people are learning it.'],
  ['… ; therefore, + cümle.','Noktalı virgülle de olur','Korean is popular; therefore, more people are learning it.'],
  ['… . As a result, + cümle.','Sonuç olarak','They do not exercise. As a result, they gain weight.'],
  ['X leads to / causes / results in + isim.','X …a yol açar','Lack of sleep leads to poor concentration.'],
  ['X can cause Y to + fiil.','X, Y’nin …masına sebep olur','All that sugar can cause them to become overweight.'],
  ['X affects Y (fiil) / X has an effect on Y (isim).','affect = fiil, effect = isim','Noise affects sleep. Noise has an effect on sleep.']]],
 ['Concluding sentence',[
  ['In summary, X can cause A, B and C.','Özetle','In summary, obesity can cause health issues and affect mental well-being.'],
  ['All in all, X has influenced Y positively / negatively.','Sonuçta','All in all, technology has influenced daily communication positively.'],
  ['All of these effects show that …','Bütün bu etkiler gösteriyor ki','All of these effects show that pollution is a serious threat.'],
  ['In conclusion, X has both good and bad effects on Y.','','In conclusion, technology has both good and challenging effects on communication.']]]
],
ps:[
 ['Problemi tanımla',[
  ['X is a significant / serious issue these days.','X bugünlerde ciddi bir sorun.','Social media addiction is a significant issue these days.'],
  ['Many people suffer from X.','Birçok kişi X’ten muzdarip.','Many university students suffer from poor sleeping habits.'],
  ['If + present, + will / may (olumsuz sonuç).','Problemin önemini 1. tip koşulla göster','If students do not sleep enough, they may have concentration problems.']]],
 ['Topic sentence (çözüme geçiş)',[
  ['To solve this problem, there are a few actions we can take.','Bu sorunu çözmek için yapabileceğimiz birkaç şey var.','To solve this problem, there are a few actions we can all take.'],
  ['There are several effective ways to deal with X.','X ile başa çıkmanın birkaç etkili yolu var.','There are several effective ways to deal with stress.'],
  ['Fortunately, there are some simple solutions to this problem.','Neyse ki birkaç basit çözüm var.','']]],
 ['Çözüm sunma',[
  ['First, people should + fiil.','should = en doğru tavsiye','You should study a little every day.'],
  ['They could + fiil.','could = olası seçenek','You could ask your teacher for help.'],
  ['One (good / simple) solution is to + fiil.','Bir çözüm …mek','A good solution is to take short breaks during lessons.'],
  ['Another solution is + -ing / to + fiil.','Bir diğer çözüm','Another solution is using earplugs.'],
  ['A helpful / feasible solution to this is to …','Uygulanabilir bir çözüm','A feasible fix is to move closer to the router.'],
  ['Secondly, / In addition, / Finally, try to …','','Secondly, try to make more in-person contacts.']]],
 ['Çözümü destekle (nasıl işe yarar?)',[
  ['If + present simple, + will / can + fiil.','1. tip koşul: olumlu sonucu göster','If you limit screen time, you’ll have a healthier relationship with social media.'],
  ['This way, + cümle.','Bu sayede','This way, you can have real conversations.'],
  ['This can help them + fiil.','Bu onlara …mekte yardım eder','This can help you reduce the need to check social media.'],
  ['As a result, + cümle.','Sonuç olarak','As a result, they will feel more energetic.']]],
 ['Concluding sentence (genelde iyimser)',[
  ['Trying these solutions may help … and make … better.','Bu çözümleri denemek … yardımcı olabilir.','Trying these solutions may help you take control of your social media use and make your life better.'],
  ['By addressing these problems, X can + fiil.','Bu sorunları ele alarak','By addressing these problems, students can adapt better to university life.'],
  ['With these solutions, X can become …','Bu çözümlerle','With these solutions, online classes can become more comfortable.'],
  ['If people follow these steps, they will …','','If students follow these steps, they will sleep better.']]]
],
ad:[
 ['Topic sentence',[
  ['There are many advantages to + -ing.','…in birçok avantajı var.','There are many advantages to having a roommate.'],
  ['There are both pros and cons of + -ing.','Hem artıları hem eksileri var.','There are both pros and cons of having a roommate.'],
  ['X can offer both benefits and drawbacks.','','This situation can offer both benefits and drawbacks.'],
  ['X has several perks in terms of …','… açısından birkaç artısı var.','Having a roommate has several perks in terms of money.']]],
 ['Avantaj / dezavantaj sıralama',[
  ['One (dis)advantage of X is (that) …','X’in bir (dez)avantajı','One advantage of dorm life is that it is close to school.'],
  ['One drawback / downside of X is (that) …','Bir eksisi','One drawback of having a roommate is the lack of privacy.'],
  ['Another benefit of X is (that) …','Bir diğer faydası','Another benefit is that you can share the rent.'],
  ['Another positive / negative aspect is …','Bir diğer olumlu/olumsuz yön','Another positive aspect is that they can be a big help.'],
  ['The final positive / negative aspect of X is …','Son olumlu/olumsuz yön','']]],
 ['Geçiş',[
  ['However, there are also some downsides.','Ancak bazı eksileri de var.',''],
  ['On the other hand, …','Öte yandan',''],
  ['X can sometimes / often + fiil.','“can” = genelde doğru, kesin değil','Roommates can sometimes be annoying.']]],
 ['Concluding sentence',[
  ['In conclusion, X has A and B benefits, but it can also mean C.','','In conclusion, sharing your apartment can have cost-saving and social benefits, but it can also mean problems like fights.'],
  ['The upsides of X outweigh the potential drawbacks.','Artıları eksilerinden ağır basar.',''],
  ['…, so it is important to think about the pros and cons before …','','']]]
],
desc:[
 ['Konum / nüfus / iklim',[
  ['X is a city / country in …','',''],['It is located / situated in …','… konumunda',''],['The population is … / … people live in …','',''],['In summer, it is usually …; in winter, it often …','','']]],
 ['Yapılacaklar ve yerler',[
  ['You can … / People enjoy … / It is fun to …','',''],['There are a lot of / many / some …','',''],['This city has lots of … / … is a great place to …','',''],['X is famous for … / … is a traditional food in …','','']]],
 ['Kapanış',[
  ['I suggest you visit … because …','',''],['This place is definitely worth a visit because …','',''],['I really like this city because it …','','']]]
],
essay:[
 ['Introduction teknikleri',[
  ['Funnel: genel cümle → daralt → thesis','Genelden özele',''],['Definition: The term “X” refers to …','Tanımla başla',''],['Quotation: “…,” says …','Alıntı',''],['Question: Who can imagine a world without …?','Soruyla başla',''],['Turn about: zıt fikir → But in reality, …','Tersinden başla','']]],
 ['Thesis statement',[
  ['Topic + controlling idea: Education can be classified into three categories.','Konu + odak',''],
  ['Organization ekle: … as elementary, secondary, and higher education.','Paralel yapı şart',''],
  ['Duyuru değil iddia: “In this essay I will…” YOK','',''],
  ['Soru değil, gerçek değil, tek fikir, ne çok geniş ne çok dar','','']]],
 ['Body topic sentences',[
  ['The first / second / third advantage of X is …','',''],['One big change is …','',''],['Another important part of X is …','','']]],
 ['Conclusion',[
  ['In conclusion / To sum up, + thesis’i başka kelimelerle','',''],['Öneri, uyarı, tahmin, çözüm veya son değerlendirme ekle','',''],['Yeni fikir ekleme','','']]]
]
};

/* ---------- Örnek paragraflar ---------- */
const MODELS = {
cause:[
{t:'Why people visit foreign countries', p:'Portfolio Task 4 konusu', s:[
'T:People travel to foreign countries for several reasons.',
'M:First of all, many people want to learn about different cultures.',
'D:When they visit a new country, they can see how local people live, try traditional food, and hear a different language.',
'D:For example, tourists in Japan often visit old temples and eat sushi in small local restaurants.',
'M:Another important reason is work.',
'D:Some people travel abroad because their companies send them to meetings or conferences, and others go to find better job opportunities.',
'M:In addition, people travel for adventure and nature.',
'D:They want to do exciting activities such as hiking in the Alps, diving in the Red Sea, or seeing the northern lights in Norway.',
'D:These experiences are not possible in their own countries, so they are ready to spend money on them.',
'M:Finally, many people simply need a break from their busy lives.',
'D:A holiday in a different place helps them relax and forget their stress.',
'C:For these reasons, culture, work, adventure and relaxation are the main reasons why people visit foreign countries.']},
{t:'Why university students feel stressed', p:'Booklet: “Stress in College Students”', s:[
'T:There are several reasons why many university students feel stressed today.',
'M:The first reason is the heavy workload.',
'D:Students usually have quizzes, projects and assignments at the same time, and they often study late at night because of tight deadlines.',
'D:As a result, they do not have enough time to rest.',
'M:Another reason is that many students live away from their families for the first time.',
'D:They have to cook, clean and pay bills on their own, and they sometimes feel lonely in a new city.',
'M:Money is also a serious problem.',
'D:Rent, food and books are expensive, so some students work part-time while they are studying, which makes their days even longer.',
'M:Finally, students worry about their future.',
'D:They want to find a good job after graduation, and they think that every low grade can damage their career.',
'C:To conclude, heavy workload, loneliness, financial problems and worries about the future are the main causes of stress among university students.']},
{t:'Why people prefer to live in big cities', p:'Sık çıkan konu', s:[
'T:Many people choose to live in big cities for three main reasons.',
'M:The first reason is job opportunities.',
'D:Large companies, banks and hospitals are usually in big cities, so it is easier to find a well-paid job there.',
'D:For instance, thousands of young people move to Istanbul every year to start their careers.',
'M:Second, big cities offer better education.',
'D:The best universities and language schools are often in cities, and students have many choices.',
'M:Another reason is the social life.',
'D:Cities have cinemas, theaters, concerts, museums and restaurants, so people can do something different every weekend.',
'D:Because life in a small town can be quiet and boring, especially young people prefer the energy of a big city.',
'C:For these reasons, work, education and an active social life explain why so many people want to live in big cities.']},
{t:'Why online shopping is so popular', p:'Ekstra örnek', s:[
'T:There are several reasons why online shopping has become very popular.',
'M:First, it saves time.',
'D:People do not have to drive to a shopping center or wait in long lines; they can order anything in a few minutes from their phones.',
'M:Another reason is the low prices.',
'D:Online stores often offer discounts, and customers can easily compare prices on different websites before they buy.',
'M:In addition, online shopping gives people more choice.',
'D:For example, a small town may have only two shoe stores, but online there are thousands of models in every size.',
'M:Lastly, it is convenient for busy people.',
'D:Since the shops are open twenty-four hours a day, people can shop late at night after work.',
'C:In short, saving time, lower prices, more choice and convenience are the main reasons why many people prefer to shop online.']}
],
effect:[
{t:'Effects of living in a crowded city', p:'Portfolio Task 3 · Option 1', s:[
'T:Living in a crowded city can have several negative effects on people.',
'M:One effect is that people lose a lot of time in traffic.',
'D:The roads are full of cars, so a short journey can take more than an hour.',
'D:For example, many workers in Istanbul spend three hours on the road every day, and they have less time for their families.',
'M:Another effect is high stress.',
'D:The noise of cars, crowded buses and long lines make people tired and nervous.',
'D:As a result, they become impatient and argue with others more easily.',
'M:Finally, crowded cities affect people’s health.',
'D:Air pollution from cars and factories causes breathing problems such as asthma, and there are not enough green spaces for exercise.',
'C:In conclusion, living in a crowded city affects people’s time, mood and health negatively.']},
{t:'Effects of environmental pollution', p:'Portfolio Task 3 · Option 2', s:[
'T:Environmental pollution has many harmful effects on our planet and our lives.',
'M:Firstly, it damages human health.',
'D:When people breathe dirty air every day, they can have serious illnesses such as lung disease and heart problems.',
'D:Polluted water can also make people sick, especially children.',
'M:Secondly, pollution harms animals and plants.',
'D:For instance, plastic waste in the oceans kills thousands of fish and sea birds every year because they eat it by mistake.',
'M:Another effect is climate change.',
'D:Gases from cars and factories make the Earth warmer, and this leads to floods, droughts and extreme weather.',
'D:Therefore, farmers cannot grow enough food in some regions.',
'C:In summary, pollution affects our health, wildlife and the climate, so it is one of the most serious problems in the world today.']},
{t:'Effects of working part-time at university', p:'Portfolio Task 3 · Option 3 · olumlu + olumsuz', s:[
'T:Working part-time while studying at university has both positive and negative effects on students.',
'M:One positive effect is financial independence.',
'D:Students earn their own money, so they can pay for books, transport and coffee without asking their parents.',
'M:Another positive effect is that they gain work experience.',
'D:For example, a student who works in a café learns how to communicate with customers and work in a team, and these skills are useful in future jobs.',
'M:However, a part-time job can also have a negative effect on grades.',
'D:Students who work in the evenings have less time to study, and they often feel too tired to concentrate in class.',
'D:As a result, some of them fail their exams.',
'C:All in all, a part-time job can make students more independent and experienced, but it can also hurt their academic success.']},
{t:'Effects of social media on young people', p:'Sık çıkan konu', s:[
'T:Social media affects young people in many ways.',
'M:One effect is that it helps them stay in touch with friends.',
'D:They can share photos and send messages instantly, even if their friends live in another city.',
'M:On the other hand, social media can harm their self-confidence.',
'D:Young people often compare themselves with the perfect pictures they see online, and this can make them feel unhappy about their own lives.',
'M:Another effect is lack of sleep.',
'D:Many teenagers check their phones in bed until late at night; therefore, they wake up tired and cannot focus at school.',
'M:Lastly, spending hours on social media reduces face-to-face communication.',
'D:Because they chat online, some young people find it difficult to talk to people in real life.',
'C:In short, social media connects young people, but it can also cause low self-esteem, sleep problems and weaker social skills.']},
{t:'Effects of regular exercise', p:'Olumlu etkiler örneği', s:[
'T:Regular exercise has several positive effects on our body and mind.',
'M:First, it makes the heart stronger.',
'D:When we run, swim or cycle, our heart works harder, and this improves blood circulation.',
'M:Second, exercise helps people control their weight.',
'D:It burns calories, so people who exercise three times a week are less likely to become overweight.',
'M:Exercise also has a positive effect on mental health.',
'D:When we exercise, our body releases chemicals that make us feel happy; as a result, we feel less stressed and sleep better.',
'C:To sum up, exercising regularly makes us healthier, fitter and happier, so everyone should find time for it.']}
],
ps:[
{t:'Poor sleeping habits among university students', p:'Portfolio Task 5A', s:[
'T:Poor sleeping habits are a serious problem for many university students.',
'D:If students do not sleep enough, they may have concentration problems and get lower grades.',
'T:Fortunately, there are a few simple solutions to this problem.',
'M:First, students should turn off their phones and laptops an hour before bed.',
'D:The bright light from screens keeps the brain awake, so if they read a book instead, they will fall asleep more easily.',
'M:Another solution is to keep a regular sleep schedule.',
'D:Students should go to bed and wake up at the same time every day, even at weekends.',
'D:This way, their body learns when it is time to sleep.',
'M:Finally, they could avoid coffee and energy drinks in the evening.',
'D:Caffeine stays in the body for hours; therefore, drinking it after 6 p.m. can ruin a whole night of sleep.',
'C:If students try these solutions, they will feel more rested and perform better in their classes.']},
{t:'Social media addiction', p:'Portfolio Task 5B · booklet örneğiyle aynı fikirler', s:[
'T:Social media addiction is a significant issue these days, and it negatively affects people’s relationships, health and daily life.',
'T:To solve this problem, there are a few actions we can all take.',
'M:First, people should switch off their notifications.',
'D:This can help them reduce the need to check their phones all the time.',
'M:In addition, they should not bring their smartphones into the bedroom.',
'D:If the phone is in another room, they will not be tempted to look at it in bed, and they will sleep better.',
'M:Secondly, people could spend more time with friends and family face to face.',
'D:This way, they can have real conversations and take a break from screens.',
'M:Lastly, setting a minimum time for offline activities such as reading, sports or music is a good idea.',
'D:As a result, they will balance their time better and stay away from their phones.',
'C:Trying these solutions may help people take control of their social media use and make their lives better.']},
{t:'Stress in college students', p:'Booklet Exercise 2 & 5', s:[
'T:Stress is a common problem among college students, but there are several effective ways to deal with it.',
'M:First, students should plan their time carefully.',
'D:If they use a weekly planner and break big projects into small tasks, they will not have to study all night before a deadline.',
'M:Another solution is to exercise regularly.',
'D:Even a thirty-minute walk every day can reduce stress because physical activity relaxes both the body and the mind.',
'M:In addition, students could talk to someone they trust.',
'D:Most universities have counseling centers, and sharing problems with a counselor or a friend helps students feel less alone.',
'M:Finally, they should take short breaks while studying.',
'D:For example, after fifty minutes of study, a ten-minute break helps the brain rest and remember information better.',
'C:By following these simple steps, students can control their stress and enjoy their university life more.']},
{t:'Unhealthy eating habits of students', p:'Booklet Exercise 2', s:[
'T:Many students have unhealthy eating habits because they are busy and have little money.',
'D:If they continue to eat fast food every day, they may gain weight and feel tired all the time.',
'T:However, there are some practical solutions to this problem.',
'M:One solution is to cook simple meals at home.',
'D:Dishes such as pasta with vegetables or lentil soup are cheap and quick, and students can cook them for a few days at once.',
'M:Another solution is to carry healthy snacks.',
'D:If students keep fruit or nuts in their bags, they will not buy chocolate or chips between classes.',
'M:Universities could also help.',
'D:For example, campus cafeterias could offer cheaper healthy menus, so students will choose salads instead of burgers.',
'C:With these solutions, students can eat better, save money and stay healthy during their studies.']},
{t:'Traffic in big cities', p:'Sık çıkan konu', s:[
'T:Traffic is a serious problem in big cities like Istanbul, but there are several ways to solve it.',
'M:First, the government should improve public transportation.',
'D:If there are more metro lines and buses come on time, people will leave their cars at home.',
'M:Another solution is to encourage cycling.',
'D:Cities could build safe bicycle lanes; this way, people can travel short distances without cars and also exercise.',
'M:In addition, companies could allow flexible working hours or working from home.',
'D:As a result, fewer people will be on the roads at the same time in the morning.',
'C:If cities apply these solutions, traffic will decrease and people will spend less time on the road.']},
{t:'Procrastination', p:'Ekstra örnek', s:[
'T:Many students procrastinate, which means they delay their work until the last minute.',
'D:As a result, they often hand in poor assignments and feel stressed before exams.',
'T:Luckily, there are some simple solutions to this problem.',
'M:First, students should set small and clear goals.',
'D:For example, “write one paragraph tonight” is easier to start than “finish the project”.',
'M:Another solution is to remove distractions.',
'D:If they put their phones in another room while studying, they will focus better and finish faster.',
'M:Finally, they could study with a friend.',
'D:A study partner keeps them responsible because they do not want to let their friend down.',
'C:By trying these solutions, students can stop procrastinating and manage their time more effectively.']}
],
ad:[
{t:'Living in a dormitory', p:'Avantaj + dezavantaj', s:[
'T:Living in a dormitory has both pros and cons.',
'M:One advantage of dorm life is that it is close to school buildings.',
'D:Students can easily get to the library and labs, so they save time and money on transport.',
'M:It is also social because students can make friends with their dorm neighbors.',
'M:However, there are some disadvantages, too.',
'M:One big drawback is that students do not have much privacy.',
'D:They usually share a room, and it can be hard to find a quiet place to study.',
'M:Another problem is the noise, which can make it hard to study, especially during exam weeks.',
'C:In conclusion, dorm life has benefits like being close to school and making friends, but it also has negative aspects like less privacy and noise.']},
{t:'Advantages of joining student clubs', p:'Portfolio Task 2 · Option 1 · sadece avantaj', s:[
'T:Joining student clubs and societies has many advantages for university students.',
'M:The first advantage is that students can make new friends.',
'D:Club members share the same interests, so it is easy to start a conversation and build friendships.',
'M:Another benefit is that clubs help students develop new skills.',
'D:For example, a student in the debate club learns how to speak in public, and a member of the photography club learns how to use a camera professionally.',
'M:Finally, clubs can be useful for students’ future careers.',
'D:Organizing events and working in a team look good on a CV, and employers value these experiences.',
'C:For these reasons, joining a student club is one of the best ways to make university life richer and more useful.']},
{t:'Online learning', p:'Avantaj + dezavantaj', s:[
'T:Online learning offers both benefits and drawbacks for students.',
'M:One advantage is flexibility.',
'D:Students can watch lessons at any time and from any place, so they can study and work at the same time.',
'M:Another benefit is that it is cheaper.',
'D:Students do not pay for transport or rent in an expensive city.',
'M:On the other hand, online learning has some downsides.',
'M:One disadvantage is the lack of social contact.',
'D:Students cannot chat with classmates after class, and some of them feel lonely.',
'M:Another negative aspect is that it requires a lot of self-discipline; students who are easily distracted can fall behind.',
'C:In conclusion, online learning is flexible and affordable, but students need to be organized and find ways to stay connected.']}
],
desc:[
{t:'Istanbul', p:'Description of a Place', s:[
'T:Istanbul is an exciting and colorful city in the northwest of Turkey.',
'M:It is located on both sides of the Bosphorus, so it is in Europe and Asia at the same time.',
'D:More than fifteen million people live there, and the city is always busy.',
'M:The weather is hot and humid in summer, but it is often cold and rainy in winter.',
'M:There are a lot of historical places in Istanbul, such as Hagia Sophia and Topkapı Palace.',
'D:You can also take a ferry, feed the seagulls and drink tea while you watch the beautiful view.',
'M:The city is famous for its food; people usually eat simit for breakfast and fish sandwiches by the sea.',
'C:I suggest you visit Istanbul in spring because the weather is perfect and the city is full of flowers.']}
],
essay:[
{t:'Ways to overcome cigarette addiction (giriş + gelişme + sonuç)', p:'Booklet Exercise 5 thesis’i', s:[
'T:Smoking is one of the most common habits in the world, and millions of people try to quit every year. However, many of them start again after a few weeks because nicotine addiction is very strong. Fortunately, quitting is not impossible. There are many ways to overcome cigarette addiction.',
'M:The first way is to get medical support. Doctors can suggest nicotine patches or chewing gum, which reduce the need for cigarettes slowly. Many hospitals also have free programs for people who want to quit.',
'M:Another effective way is to change daily routines. Many smokers light a cigarette after a meal or with coffee. If they go for a short walk after lunch or drink tea instead, they will break these connections.',
'M:The final way is to get support from family and friends. When people tell others about their decision, they feel more responsible, and their friends can encourage them on difficult days.',
'C:In conclusion, medical help, new routines and social support can help smokers quit for good. If people use these methods together, they will have a healthier and longer life.']}
]
};

/* ---------- Fikir bankası: sınavda “ne yazacağım” donmasına karşı ---------- */
const IDEAS = [
 ['cause','Why do young people spend so much time on social media?',[['to stay in touch with friends','messages, photos, even friends in other cities'],['boredom / entertainment','short videos, memes, nothing else to do on the bus'],['fear of missing out (FOMO)','they want to know everything their friends do'],['self-expression and likes','sharing photos makes them feel popular']]],
 ['cause','Why do people learn a foreign language?',[['career opportunities','international business, tourism, better salaries'],['travel','communicate with local people, travel more easily'],['culture','films, music, books in the original language'],['education abroad','study at a foreign university, exchange programs']]],
 ['cause','Why do people move from villages to cities?',[['jobs','factories, offices, higher salaries'],['education','universities and better schools for children'],['health services','hospitals and specialist doctors'],['social life','cinemas, shopping centers, more activities']]],
 ['cause','Why do students fail exams?',[['poor time management','studying everything the night before'],['lack of sleep','tired brain, cannot remember'],['stress / anxiety','panic during the exam'],['distractions','phone notifications while studying']]],
 ['cause','Why are many people overweight today?',[['lack of exercise','sitting at a computer all day, driving instead of walking'],['unhealthy eating','fast food, eating on the go'],['sugary drinks','one can of soda = sugar of a candy bar']]],
 ['effect','Effects of smartphones on students',[['easy access to information','dictionary, online lessons, research'],['distraction in class','notifications, games, lower grades'],['sleep problems','using the phone in bed late at night'],['less face-to-face communication','chatting online instead of talking']]],
 ['effect','Effects of fast food',[['weight gain / obesity','full of fat, salt and sugar'],['health problems','heart disease, diabetes'],['saves time','busy workers and students eat quickly'],['less family time','families do not cook and eat together']]],
 ['effect','Effects of playing video games too much',[['less time for homework and outdoor activities','grades go down'],['eye problems','screens cause discomfort'],['social problems','less interaction with family and friends'],['(positive) problem-solving skills','strategy games improve quick thinking']]],
 ['effect','Effects of tourism on a city',[['economy','jobs in hotels, restaurants, shops'],['crowds and traffic','historical sites full, long lines'],['higher prices','rent and food become expensive for locals'],['cultural exchange','locals meet people from other countries']]],
 ['effect','Effects of studying abroad',[['language improves quickly','speaking every day'],['independence','cooking, paying bills, solving problems alone'],['homesickness / culture shock','feeling lonely at first'],['better career','international experience on the CV']]],
 ['ps','Many new university students feel lonely. Suggest solutions.',[['join clubs and societies','meet people with the same interests'],['attend orientation events','first weeks, everyone is new'],['study groups','make friends while studying'],['keep in touch with family','video calls, personal things in the room']]],
 ['ps','Noise in student dormitories',[['create quiet hours with roommates','e.g. after 11 p.m.'],['earplugs / noise-cancelling headphones','if noise continues'],['polite notes','remind others to keep the noise down'],['study in the library','quiet place during exam weeks']]],
 ['ps','Air pollution in big cities',[['better public transport','fewer cars on the roads'],['plant more trees / green spaces','trees clean the air'],['strict rules for factories','filters, fines'],['electric cars / cycling','no exhaust gas']]],
 ['ps','Wasting food at home',[['make a shopping list','buy only what you need'],['plan weekly meals','use leftovers'],['store food correctly','fridge, containers'],['donate extra food','food banks, neighbors']]],
 ['ps','Cyberbullying among teenagers',[['parents should talk to children','know which apps they use'],['schools could organize seminars','teach online respect'],['block and report','social media tools'],['save evidence and tell an adult','screenshots']]],
 ['ps','Many students forget their assignments / deadlines',[['use a digital calendar','reminders on the phone'],['class group chat','students share reminders'],['planner','write every deadline on Sunday'],['do the task the same day','do not wait until the last minute']]],
 ['ad','Having a part-time job as a student',[['+ earn money','pay for books, transport'],['+ work experience','communication, teamwork'],['− less time to study','tired in class'],['− stress','balancing work and school']]],
 ['ad','Living with your parents while at university',[['+ save money','no rent, home-cooked meals'],['+ emotional support','family is always there'],['− less independence','rules, curfew'],['− long commute','if the house is far from campus']]],
 ['ad','Using smartphones in class',[['+ quick research and dictionary','look up words instantly'],['+ educational apps','quizzes, online books'],['− distraction','social media, games'],['− cheating','during quizzes']]],
 ['ad','Being the eldest child in a family',[['− responsibility','looking after younger siblings'],['− high expectations','parents expect more'],['+ leadership skills','learning to make decisions'],['+ close relationship with parents','first child, more attention at first']]]
];

/* ---------- Alıştırmalar (ders motoru formatı) ---------- */
const mc=(id,p,s,o,a,w)=>({t:'mc',id:'w:'+id,item:'w:'+id,p,s,o,a,w,src:{kind:'g',t:'yazma'},topic:'Writing'});
const ord=(id,p,toks,w)=>({t:'order',id:'w:'+id,item:'w:'+id,p,s:'',toks,w,src:{kind:'g',t:'yazma'},topic:'Writing'});
const typ=(id,p,s,ans,w,hint)=>({t:'type',id:'w:'+id,item:'w:'+id,p,s,ans,w,hint,src:{kind:'g',t:'yazma'},topic:'Writing'});
const DRILLS = [
 /* because / because of / due to */
 mc('bc1','Boşluğa hangisi gelir?','I was late this morning ___ the heavy traffic.',['because','because of','so'],1,'Arkasında isim öbeği (the heavy traffic) var → because of.'),
 mc('bc2','Boşluğa hangisi gelir?','John crashed his car ___ he is a careless driver.',['because of','because','therefore'],1,'Arkasında özne + fiil (he is) var → because.'),
 mc('bc3','Boşluğa hangisi gelir?','She can’t drive ___ her disability.',['because','since','due to'],2,'due to / because of + isim.'),
 mc('bc4','Hangisi doğru yazılmış?','',['I slept early last night. Because I was tired.','I slept early last night because I was tired.','Because I was tired. I slept early last night.'],1,'Because tek başına cümle olamaz; iki cümleyi bağlar, araya nokta konmaz.'),
 mc('bc5','Hangisi doğru yazılmış?','',['Because Korean is popular more people learn it.','Because Korean is popular, more people learn it.','Korean is popular, because of more people learn it.'],1,'Because cümlenin başındaysa iki cümlenin arasına virgül gelir.'),
 mc('bc6','Boşluğa hangisi gelir?','___ you have no more money, you have to stop buying useless things.',['Since','Because of','Therefore'],0,'Since + cümle, + cümle (since = çünkü).'),
 /* so / therefore / as a result */
 mc('so1','Hangisi doğru noktalanmış?','',['Korean is popular therefore more people learn it.','Korean is popular. Therefore, more people learn it.','Korean is popular, therefore more people learn it.'],1,'Therefore: önce nokta (veya ;), sonra virgül.'),
 mc('so2','Hangisi doğru noktalanmış?','',['They love skiing, so they often go to the mountains.','They love skiing. So, they often go to the mountains.','They love skiing so, they often go to the mountains.'],0,'so iki cümleyi virgülle bağlar: …, so …'),
 mc('so3','Boşluğa hangisi gelir?','You are not following the doctor’s advice. ___, you won’t get better.',['Because','As a result','Because of'],1,'Sonuç bildiriyor ve cümle başında → As a result, / Therefore,'),
 mc('so4','Boşluğa hangisi gelir?','I knew I couldn’t win; ___ I didn’t play in the match.',['because','therefore,','because of'],1,'; therefore, + cümle.'),
 mc('so5','Boşluğa hangisi gelir?','She didn’t love cats, ___ she wasn’t happy when her husband brought two kittens home.',['so','because','due to'],0,'Sebep → sonuç sırası, virgül + so.'),
 /* affect / effect */
 mc('af1','Boşluğa hangisi gelir?','Noise can ___ our health.',['effect','affect','effects'],1,'affect = etkilemek (fiil). can + fiil.'),
 mc('af2','Boşluğa hangisi gelir?','Technology has many ___ on how we communicate.',['affects','effects','affecting'],1,'effect = etki (isim). have an effect on.'),
 mc('af3','Boşluğa hangisi gelir?','One positive ___ is faster communication.',['affect','effect','effective'],1,'One … effect is → isim.'),
 mc('af4','Hangisi doğru?','',['Social media effects young people.','Social media affects young people.','Social media has an affect on young people.'],1,'Fiil → affects. İsim → an effect on.'),
 /* topic sentence */
 mc('ts1','En iyi topic sentence hangisi?','(Paragraf: small classes, easy to meet professors, friendly campus)',['Small colleges are friendlier than large universities.','There are several reasons for attending a small college instead of a large university.','You can get an excellent education at a small college.'],1,'Topic sentence paragrafın tamamını kapsamalı ve controlling idea (several reasons) içermeli.'),
 mc('ts2','Hangisi iyi bir topic sentence?','',['Libraries have books.','Tea is delicious.','Green tea has many health benefits.'],2,'Herkesin bildiği gerçek (fact) ya da çok genel cümle topic sentence olmaz.'),
 mc('ts3','Hangisi iyi bir topic sentence?','',['This dictionary contains more than 42,000 words.','There are several reasons why people visit foreign countries.','In this paragraph I will write about obesity.'],1,'Çok dar (sayı/gerçek) veya duyuru (I will write about) olmaz.'),
 mc('ts4','Prompt: “Write a paragraph about the effects of pollution.” Hangisi uygun topic sentence?','',['There are many reasons for pollution.','Pollution has several harmful effects on people and nature.','Factories should use filters to stop pollution.'],1,'Soru effects istiyor; sebepler veya çözümler konu dışı.'),
 mc('ts5','Prompt: “Students have poor sleeping habits. What are some solutions?” Paragrafın çoğu neyle ilgili olmalı?','',['Problemin sebepleri','Problemin sonuçları','Çözümler ve nasıl işe yarayacakları'],2,'Problem kısaca tanımlanır, paragrafın çoğu çözümlere ayrılır.'),
 /* concluding */
 mc('cs1','En iyi concluding sentence hangisi?','There are two reasons I hate big cities. First, they are noisy 24 hours a day. Second, there is no feeling of community.',['In brief, big cities are noisy, lonely places to live.','In conclusion, I prefer to live in a small town.','Also, big cities have a lot of crime.'],0,'Topic sentence’ı özetler, yeni fikir eklemez. “Also, crime” yeni fikir.'),
 mc('cs2','Hangisi concluding sentence’ta YAPILMAZ?','',['Ana fikri farklı kelimelerle tekrar etmek','Öneri vermek','Yeni bir sebep eklemek'],2,'Sonuç cümlesinde yeni fikir olmaz.'),
 mc('cs3','Hangisi bir conclusion signal DEĞİL?','',['To sum up,','In addition,','In short,'],1,'In addition yeni bir madde ekler; sonuç bildirmez.'),
 /* unity */
 mc('un1','Hangi cümle paragrafın bütünlüğünü bozuyor?','Starting a day early is a good thing. (A) You feel more positive and energetic. (B) You can finish homework more easily. (C) Talking to your teacher is also important for success. (D) You don’t get stuck in morning traffic.',['A','B','C','D'],2,'Erken kalkmakla ilgisi yok → unity bozuluyor.'),
 mc('un2','Hangi cümle konu dışı?','If you cannot fall asleep, you can do three things to relax. (A) Imagine a peaceful place. (B) Imagination also helps children learn. (C) Do deep breathing exercises. (D) Listen to soft music.',['A','B','C','D'],1,'Çocukların öğrenmesi uyku konusuyla ilgisiz.'),
 mc('un3','Snorkeling paragrafında hangisi uygun DEĞİL?','',['You can see tiny squids, turtles and sea cucumbers.','Floating on the water and watching fish is a great experience.','One time I snorkeled and I saw a shark, and it really scared me.'],2,'Kişisel anı akademik paragrafta zayıf destek; ayrıca konuyu (amazing adventure) desteklemiyor.'),
 /* strong / weak solution */
 mc('sw1','Problem: You keep forgetting your online passwords. En uygulanabilir çözüm?','',['Write them on a sticky note on your computer.','Use a password manager app.','Use your name and birth year everywhere.'],1,'Güçlü çözüm: problemi çözer, yeni problem yaratmaz.'),
 mc('sw2','Problem: Your friend feels tired every morning. En iyi çözüm?','',['Drink a lot of coffee.','Take power naps during the day.','Turn off screens an hour before bed and relax.'],2,'Sebebe yönelik, kalıcı ve yeni problem yaratmayan çözüm.'),
 mc('sw3','Problem: Students forget to bring their portfolio tasks. En uygun çözüm?','',['Use a class group chat for reminders.','Give extra homework as a penalty.','One student reminds everyone one by one.'],0,'Ceza yeni problem yaratır; bir öğrenciye yük bindirmek uygulanabilir değil.'),
 /* first conditional */
 mc('fc1','Boşluğa hangisi gelir?','If students ___ enough sleep, they will concentrate better.',['will get','get','got'],1,'If cümlesinde present simple; will ana cümlede.'),
 mc('fc2','Hangisi doğru?','',['If you will limit screen time, you feel better.','If you limit screen time, you will feel better.','If you limited screen time, you will feel better.'],1,'If + present simple, will + fiil.'),
 mc('fc3','Bu cümle ne yapıyor?','If you don’t get enough sleep, you may have concentration problems.',['Problemi tanımlıyor','Çözümü destekliyor'],0,'Olumsuz sonucu gösterip problemin önemini anlatıyor.'),
 mc('fc4','Bu cümle ne yapıyor?','If we form study groups, we can share knowledge and improve together.',['Problemi tanımlıyor','Çözümü destekliyor'],1,'Çözümün olumlu sonucunu gösteriyor.'),
 typ('fc5','Birinci tip koşul cümlesi kur (boşluğu doldur)','If you ___ (not wear) sunscreen, you will get sunburned.',['don’t wear','do not wear',"don't wear"],'If + present simple olumsuz: don’t wear.','iki kelime'),
 typ('fc6','Boşluğu doldur','If we don’t plan our route, we ___ (get) lost.',['will get','’ll get',"'ll get"],'Ana cümle: will + fiil.','iki kelime'),
 /* should / could */
 mc('sh1','Hangisi “en iyisi bu” anlamında tavsiye?','',['You could ask your teacher for help.','You should study a little every day.'],1,'should = önerilen en doğru şey; could = olası seçenek.'),
 mc('sh2','Boşluğa hangisi gelir?','Students should ___ short breaks.',['to take','take','taking'],1,'should + yalın fiil (to yok).'),
 /* listing */
 mc('ls1','Boşluğa en uygun ifade?','A great student has many good qualities. ___, they like to learn. ___, they are responsible.',['First of all / Furthermore','For example / Such as','In short / Lastly'],0,'Madde ekleme: First of all, … Furthermore / In addition, …'),
 mc('ls2','Boşluğa hangisi gelir?','When there is a difficult math problem, they practice until they get better. ___ ',['In addition','For example','To sum up'],1,'Somut bir durum veriliyor → örnek.'),
 mc('ls3','Hangisi örnek vermek için kullanılmaz?','',['For instance,','To illustrate,','Moreover,'],2,'Moreover = ayrıca (ekleme).'),
 /* thesis */
 mc('th1','Hangisi iyi bir thesis statement?','',['In this essay I will discuss the advantages of living alone.','Generally speaking, living on one’s own is much better than living with family.','What are the advantages of living alone?'],1,'Thesis: soru veya duyuru değil, tartışılabilir bir iddia.'),
 mc('th2','Hangisi thesis statement olamaz?','',['The rate of unemployment in Turkey is 11%.','Credit cards are convenient to use for three main reasons.','There are several effective ways to deal with alcoholism.'],0,'Bu bir gerçek; tartışılacak bir şey yok.'),
 mc('th3','Paralel yapıya uygun olan hangisi?','The three main problems of big cities are pollution, crime, and ___.',['people can’t find jobs','unemployment','finding jobs is hard'],1,'İsim, isim, isim → unemployment.'),
 mc('th4','Bu giriş hangi tekniği kullanıyor?','“Two heads are better than one” perfectly emphasizes the value of teamwork…',['Question','Quotation','Definition'],1,'Bir atasözü/alıntı ile başlıyor.'),
 mc('th5','Bu giriş hangi tekniği kullanıyor?','Technology is harmful for our lives… But in reality, technology has improved the quality of life in countless ways.',['Turn about','Funnel','Question'],0,'Yazarın görüşünün tersiyle başlıyor.'),
 /* sentence order */
 ord('or1','Paragrafı doğru sıraya koy',['There are several reasons why it is good for children to have pets.','First of all, pets are fun to play with.','A second reason is that pets teach responsibility.','Finally, having pets is good for children’s health.','For all these reasons, I plan to get a pet for my children.'],'Topic sentence → First → Second → Finally → conclusion.'),
 ord('or2','Paragrafı doğru sıraya koy',['Playing too many video games can have various effects.','One result is less time for homework.','Another effect is eye discomfort.','Lastly, it may impact social interactions.','In conclusion, excessive gaming affects time, eyes and social life.'],'Topic sentence → One result → Another effect → Lastly → In conclusion.'),
 ord('or3','Paragrafı doğru sıraya koy',['Social media addiction is a significant issue these days.','To solve this problem, there are a few actions we can take.','First, turn off notifications on your smartphone.','Secondly, make more in-person contacts.','Trying these solutions may help you take control.'],'Problem → çözüme geçiş → çözüm 1 → çözüm 2 → iyimser kapanış.'),
 /* rubric / mechanics */
 mc('mk1','Rubrikte “Mechanics” neyi kapsar?','',['Gramer doğruluğu','Büyük harf, noktalama, yazım, girinti ve sayfa düzeni','Kelime çeşitliliği'],1,'Capitalization, punctuation, spelling, indentation and spacing.'),
 mc('mk2','Rubrikte “Content and Analysis of Ideas” neyi ölçer?','',['Net bir ana fikir ve onu açıklayan/örnekleyen destekler','Bağlaç sayısı','Kelime sayısı'],0,'Clear main idea + thoughtful analysis and strong supporting details.'),
 mc('mk3','“A list of sentences, not a paragraph.” rubrikte hangi seviye?','',['Excellent','Adequate','Limited'],2,'Paragraph Organization · Limited: no clear organization.'),
 mc('mk4','Hangi cümlede hata YOK?','',['lying can have many damaging effects.','It can to affect the way you see yourself.','Lying causes stress and anxiety.'],2,'Cümle büyük harfle başlar; can + yalın fiil (can to yok).')
];

/* ---------- Kontrol listesi (P1 Paragraph-Level Writing Rubric) ---------- */
const RUBRIC = [
 ['Content and Analysis','Ana fikrim net mi? Her fikri en az bir açıklama veya örnekle destekledim mi? Soruyu cevapladım mı (sebep sorulduysa sonuç yazmadım)?'],
 ['Paragraph Organization','Topic sentence + destekler + concluding sentence var mı? Listing signals (First, Another, Finally) kullandım mı? Akış mantıklı mı?'],
 ['Grammar','Özne–fiil uyumu, zamanlar, can/should + yalın fiil, because/because of, if-cümlesinde will yok.'],
 ['Vocabulary','Aynı kelimeyi tekrar etmedim mi (advantage → benefit, perk; problem → issue)? affect/effect doğru mu?'],
 ['Mechanics','Her cümle büyük harfle başlıyor mu? Noktalama: Because…, / . Therefore, / , so. Paragraf girintisi (indent) var mı? Tek paragraf mı?']
];

/* ---------- Gramer tuzakları (final için en çok puan götürenler) ---------- */
const TRAPS = [
 ['be','She is agree with me.','She agrees with me.','agree bir fiil; önüne be gelmez.'],
 ['pres','He don’t like coffee.','He doesn’t like coffee.','he/she/it → doesn’t.'],
 ['pres','My brother watchs TV every night.','My brother watches TV every night.','-ch, -sh, -s, -x, -o → -es.'],
 ['plural','There are three childs in the park.','There are three children in the park.','Düzensiz çoğul: child → children, person → people.'],
 ['there','There is many students in the class.','There are many students in the class.','Çoğul isim → there are.'],
 ['art1','She is engineer.','She is an engineer.','Meslekten önce a/an.'],
 ['quant','How many money do you have?','How much money do you have?','money sayılamaz → how much.'],
 ['quant','I have a few homework.','I have a little homework.','homework sayılamaz → a little.'],
 ['prog','I am knowing the answer.','I know the answer.','know, like, want, need → stative; continuous olmaz.'],
 ['sva','Everyone are happy.','Everyone is happy.','everyone / everybody tekil.'],
 ['sva','People is very friendly here.','People are very friendly here.','people çoğul.'],
 ['past','Did you went to school yesterday?','Did you go to school yesterday?','did + yalın fiil.'],
 ['comp','This book is more better.','This book is better.','Çift karşılaştırma yok.'],
 ['comp','She is the most tall girl.','She is the tallest girl.','Tek heceli → -est.'],
 ['comp','He is as tall than me.','He is as tall as me.','as … as.'],
 ['too','The coffee is enough hot.','The coffee is hot enough.','sıfat + enough; enough + isim.'],
 ['too','The box is very heavy to carry.','The box is too heavy to carry.','Yapılamayacak kadar → too … to.'],
 ['rel','The man which lives next door is a doctor.','The man who lives next door is a doctor.','İnsan → who / that.'],
 ['rel','This is the book who I bought.','This is the book (which/that) I bought.','Nesne → which / that, ayrıca düşürülebilir.'],
 ['fut','I will to call you tomorrow.','I will call you tomorrow.','will + yalın fiil.'],
 ['fut','Look at the clouds! It will rain.','Look at the clouds! It is going to rain.','Kanıt varsa → be going to.'],
 ['manner','She speaks English very good.','She speaks English very well.','Fiili niteleyen → zarf (well).'],
 ['modal','You must to study.','You must study.','Modal + yalın fiil.'],
 ['modal','You don’t have to smoke here. (Yasak)','You mustn’t smoke here.','mustn’t = yasak; don’t have to = gerek yok.'],
 ['maymight','He mights come.','He might come.','Modallara -s gelmez.'],
 ['pperf','I have seen him yesterday.','I saw him yesterday.','Belirli geçmiş zaman (yesterday, ago, in 2020) → past simple.'],
 ['pperf','I live here since 2020.','I have lived here since 2020.','since/for + devam eden durum → present perfect.'],
 ['pperf','She has went home.','She has gone home.','have + V3 (gone).'],
 ['inged','I am boring in this class.','I am bored in this class.','-ed = hisseden kişi; -ing = his veren şey.'],
 ['inged','The film was very interested.','The film was very interesting.','Film his veriyor → -ing.'],
 ['gerund','I enjoy to swim.','I enjoy swimming.','enjoy, finish, avoid, mind + -ing.'],
 ['gerund','I decided going abroad.','I decided to go abroad.','decide, want, hope, plan + to.'],
 ['gerund','She is good at draw.','She is good at drawing.','Edattan sonra -ing.'],
 ['pastcont','While I walked home, it was starting to rain.','While I was walking home, it started to rain.','Uzun eylem → past continuous, kesen kısa eylem → past simple.'],
 ['pastcont','When the phone rang, I was have a shower.','When the phone rang, I was having a shower.','was/were + -ing.'],
 ['art2','The life is beautiful.','Life is beautiful.','Genel/soyut anlamda isimlerde the yok.'],
 ['art2','I love the music in general.','I love music in general.','Genel → Ø.'],
 ['cond','If it will rain, we will stay home.','If it rains, we will stay home.','If cümlesinde will yok.'],
 ['passive','The house built in 1990.','The house was built in 1990.','Passive: be + V3.']
];

/* ---------- Final kapsamı (syllabus’tan) ---------- */
const SCOPE = {
 grammar:[['1–2','be, present simple, çoğullar, a/an, this/that'],['3','there is/are, zamirler, can, articles 1, some/any'],['4','quantifiers, present continuous, özne–fiil uyumu, soru kurma'],['5','was/were, could, past simple'],['6','comparatives & superlatives'],['7','too / enough / very'],['8','be going to, will, adjective clauses 1'],['9','may/might, should/must/have to, adverbs of manner'],['10','present perfect, -ing / -ed sıfatlar'],['11','present simple vs continuous (FoG4), gerunds & infinitives 1'],['12','past simple vs past continuous, articles 2']],
 reading:[['A','The Maldives · Sheryl Sandberg · Boğaziçi University · Hagia Sophia · What is Anime? · Incredible Human Machine · A Short History of the Changing Family · Media Literacy'],['B','Making Connections 2: Unit 1 The News Media · Unit 2 Education · Unit 3 The World of Business · Unit 4 Population Change (R1–R2)'],['Beceriler','Scanning, skimming, finding the main idea, guessing words from context']],
 writing:[['Paragraph 1–2','Topic sentence, supporting sentences, unity, coherence, concluding sentence'],['Paragraph 3','Advantages / disadvantages'],['Paragraph 4','Causes or effects'],['Paragraph 5','Solutions to a problem'],['Essay','Introduction, thesis statement, body, conclusion (hafta 12–13)']]
};

const PLAN = [
 ['w1','20 dk','Writing kalıplarını oku','Cause/effect ve problem–solution kalıplarını yüksek sesle oku; en sevdiğin 3 topic sentence’ı ezberle.','#yazma/cause/kaliplar'],
 ['w0','10 dk','Paragrafı kur','Karışık cümleleri sırala: topic sentence → ana fikirler → concluding. İki paragraf yap.','#yazma/kur'],
 ['w2','30 dk','Sınav provası: bir paragraf yaz','Final formatında rastgele konu (MC2 Unit 1–4 konuları dahil), 30 dk sayaç, sonra kırmızı kalem kontrolü.','#yazma/sinav'],
 ['g0','15 dk','Hata avı','Öğrenci paragraflarındaki hataların kodunu bul (SVA, ART, WWF, NN…). Kâğıdındaki işaretlerle aynı.','#yazma/hata'],
 ['g1','15 dk','Paragraf içi gramer','Tuzak testi: SVA, modal + yalın fiil, because/because of, if … will.','#final/tuzak'],
 ['v1','10 dk','Paragraf kelimeleri','Eş anlamlılar (advantage → benefit) ve kelime türleri (success → successful).','#final/kelime'],
 ['r1','25 dk','Reading: iki MC2 metni','Making Connections 2 Unit 1–4 konularında iki metin; süre tut, yanlışlarda “Kanıt ¶” ile paragrafa dön.','#final/oku'],
 ['l1','20 dk','Listening: iki kayıt','Syllabus ünitelerine denk gelen bir BBC ve bir British Council kaydı. Not alarak dinle; yanlışları tekrar dinle.','#final/dinle'],
 ['s1','—','Uyku','En az 7 saat. Yorgun beyin writing’de cümle kuramaz.','']
];

/* Paragraf kelimeleri: tekrar yerine eş anlamlı + kelime türü (WWF) */
const SYN = [
 ['advantage','benefit · perk · upside · positive aspect'],['disadvantage','drawback · downside · negative aspect · problem'],['problem','issue · challenge · difficulty'],['important','essential · significant · crucial · vital'],['many','a large number of · numerous · a lot of'],['people','individuals · they · citizens · young people'],['cause (fiil)','lead to · result in · bring about'],['result','effect · consequence · outcome'],['reason','cause · factor'],['solve','deal with · tackle · address · overcome'],['good','beneficial · positive · useful'],['bad','harmful · negative · damaging'],['help','support · assist · encourage'],['increase','rise · grow · go up'],['reduce','decrease · lower · cut down on'],['nowadays','these days · today · in modern society'],['think','believe · feel · consider'],['show','demonstrate · indicate · prove'],['very','extremely · highly · really (kaçın)'],['also','in addition · moreover · furthermore']
];
const WF = [
 ['success','succeed','successful','successfully'],['health','—','healthy','healthily'],['benefit','benefit','beneficial','—'],['responsibility','—','responsible','responsibly'],['importance','—','important','importantly'],['difference','differ','different','differently'],['stress','stress','stressful / stressed','—'],['addiction','addict','addicted / addictive','—'],['confidence','—','confident','confidently'],['pollution','pollute','polluted','—'],['danger','endanger','dangerous','dangerously'],['solution','solve','—','—'],['effect','affect','effective','effectively'],['communication','communicate','communicative','—'],['education','educate','educational','—'],['loneliness','—','lonely / alone','—'],['comfort','comfort','comfortable','comfortably'],['independence','—','independent','independently'],['negativity','—','negative','negatively'],['improvement','improve','—','—']
];
const WFQ = [
 mc('wf1','Boşluğa doğru kelime türü?','Bullying affects teenagers ___.',['negative','negatively','negativity'],1,'Fiili niteleyen zarf: negatively.'),
 mc('wf2','Boşluğa doğru kelime türü?','Regular practice is the key to ___ language learning.',['success','succeed','successful'],2,'İsimden önce sıfat: successful learning.'),
 mc('wf3','Boşluğa doğru kelime türü?','Students who exercise feel more ___.',['confidence','confident','confidently'],1,'feel + sıfat.'),
 mc('wf4','Boşluğa doğru kelime türü?','Fast food is not good for our ___.',['healthy','health','healthily'],1,'our + isim.'),
 mc('wf5','Boşluğa doğru kelime türü?','Social media can be very ___ for teenagers.',['addiction','addict','addictive'],2,'be + sıfat; bağımlılık yapan = addictive.'),
 mc('wf6','Boşluğa doğru kelime türü?','The exam was very ___, so I could not sleep.',['stress','stressful','stressed'],1,'Sınav stres veriyor → stressful. Ben stresliyim → stressed.'),
 mc('wf7','Boşluğa doğru kelime türü?','Joining clubs is ___ for students.',['benefit','beneficial','benefits'],1,'be + sıfat: beneficial.'),
 mc('wf8','Boşluğa doğru kelime türü?','We must find a ___ to this problem.',['solve','solution','solving'],1,'a + isim: a solution to.'),
 mc('wf9','Boşluğa doğru kelime türü?','Working part-time makes students more ___.',['independence','independent','independently'],1,'make + nesne + sıfat.'),
 mc('wf10','Boşluğa doğru kelime türü?','Teachers should ___ with parents regularly.',['communication','communicate','communicative'],1,'should + yalın fiil.'),
 mc('wf11','Boşluğa doğru kelime türü?','Air ___ causes breathing problems.',['pollute','polluted','pollution'],2,'Özne konumunda isim.'),
 mc('wf12','Hangisi doğru?','',['It is a very important problem for the people.','It is a significant issue for many people.','It is very much important problem.'],1,'Akademik kelime + doğru article: a significant issue.'),
 mc('sv1','Hangisi doğru? (S + V + O)','',['Bullying among teenagers a serious problem.','Bullying among teenagers is a serious problem.','Bullying among teenagers it is a serious problem.'],1,'Fiil eksik olamaz (VERB); özne tekrar edilmez (NN).'),
 mc('sv2','Hangisi doğru?','',['If bullies go to prison, they bully each other less.','If bullies go to prison, they will bully others less.','If bullies will go to prison, they bully others less.'],1,'If + present, will + fiil (modal eksik olmaz).'),
 mc('sv3','Hangisi doğru?','',['This problem affect many students.','This problem affects many students.','This problem effects many students.'],1,'Tekil özne + affects (SVA).'),
 mc('sv4','Hangisi doğru?','',['The victim don’t care about this.','The victim doesn’t care about this.','The victim not care about this.'],1,'Tekil özne → doesn’t.')
];
DRILLS.push(...WFQ);

/* ---------- Sınav tipi konular ( WT4 / WT5 kâğıtları) ---------- */
const HOCA_MODELS = {
ad:{t:'Having a pet in an apartment', p:'Finalde çıkabilecek tipte konu', hoca:true, s:[
'T:Having a pet in an apartment has both advantages and disadvantages.',
'M:One advantage is that a pet is great company.',
'D:People who live alone often feel lonely after work, but a cat or a small dog is always happy to see them.',
'D:As a result, they feel less stressed and more relaxed at home.',
'M:Another benefit is that pets teach responsibility.',
'D:For example, children who feed their cat every morning learn to take care of another living thing.',
'M:However, there are also some drawbacks.',
'M:One major disadvantage is the lack of space.',
'D:Apartments are usually small, so big dogs cannot run or play freely, and this can make them unhappy.',
'M:Another problem is noise and neighbors.',
'D:A dog that barks at night can disturb the neighbors, and some buildings do not even allow pets.',
'C:In conclusion, a pet can bring love and responsibility into an apartment, but owners should think about space and neighbors before they decide.']},
cause:{t:'Why people spend less time with their neighbors', p:'Finalde çıkabilecek tipte konu', hoca:true, s:[
'T:There are several reasons why people are spending less time with their neighbors today.',
'M:First, many people have very busy lives.',
'D:They work long hours and come home late, so they do not have time to visit the people next door.',
'D:For example, in big cities many people leave home at 7 a.m. and return after 8 p.m.',
'M:Another reason is technology.',
'D:People spend their free time on their phones or watch series online, and they talk to their friends on social media instead of chatting with neighbors.',
'M:In addition, people move house more often than in the past.',
'D:Because they stay in an apartment for only one or two years, they do not have a chance to build strong relationships with the people around them.',
'M:Finally, some people do not trust strangers.',
'D:Since they hear about crimes on the news, they prefer to keep their doors closed.',
'C:To conclude, busy schedules, technology, frequent moving and a lack of trust are the main reasons why neighbors are not as close as before.']},
effect:{t:'Effects of ordering meals online too often', p:'Finalde çıkabilecek tipte konu', hoca:true, s:[
'T:Ordering meals online too often can have several negative effects on people.',
'M:One effect is that it can harm their health.',
'D:Most delivery meals, such as burgers, pizza and fried chicken, are full of fat, salt and sugar.',
'D:As a result, people who order food every day can gain weight and have heart problems.',
'M:Another effect is on their budget.',
'D:Delivery food is much more expensive than cooking at home because people also pay for delivery and service fees.',
'D:For instance, a student who orders dinner every evening can spend half of his monthly allowance on food.',
'M:Finally, ordering food too often can make people lazy and lonely.',
'D:They stop cooking, which is an important life skill, and they eat alone in front of a screen instead of sharing a meal with their family.',
'C:In short, ordering meals online too often affects people’s health, money and social life negatively.']},
ps:{t:'Waiting too long for public transport', p:'Finalde çıkabilecek tipte konu', hoca:true, s:[
'T:Many people spend too much time waiting for buses and trains every day.',
'D:If they wait for a long time, they may be late for work or school and feel stressed.',
'T:Fortunately, there are several solutions to this problem.',
'M:First, cities should add more buses during rush hours.',
'D:If more buses come in the morning and evening, people will not have to wait for twenty minutes at the stop.',
'M:Another solution is to use mobile apps that show real-time arrival times.',
'D:This way, passengers can stay at home or in a café and leave just before the bus arrives.',
'M:In addition, the government could build special bus lanes.',
'D:Buses in these lanes do not get stuck in traffic, so they arrive on time and the waiting time becomes shorter.',
'C:If cities apply these solutions, people will spend less time at bus stops and use public transport more happily.']},
cause2:{t:'Factors that contribute to successful language learning', p:'Writing Task 4 · Causes of a Positive Phenomenon', hoca:true, s:[
'T:There are several important factors that contribute to successful language learning.',
'M:The first factor is consistent effort.',
'D:Learners who study for thirty minutes every day remember new words better than learners who study for five hours once a week.',
'D:This is because regular practice moves information into long-term memory.',
'M:Another factor is setting clear learning goals.',
'D:For example, a student who decides to learn twenty new words a week and to watch one English film every weekend knows exactly what to do, so she does not waste time.',
'M:In addition, interest in the target language makes learning easier.',
'D:When people love the music, films or culture of a language, they practice it outside the classroom without feeling bored.',
'M:Finally, building confidence in speaking and writing is essential.',
'D:Confident learners are not afraid of making mistakes, so they speak more often and, as a result, improve faster.',
'C:To conclude, consistent effort, clear goals, real interest and self-confidence are the main factors that help people learn a language successfully.']},
ps2:{t:'Bullying among teenagers in educational institutions', p:'Writing Task 5 tipi konu', hoca:true, s:[
'T:Bullying among teenagers is a serious problem in many schools these days.',
'D:If students are bullied, they may feel afraid, lose their self-confidence and even stop going to school.',
'T:However, there are several effective solutions to this problem.',
'M:First, schools should organize anti-bullying campaigns.',
'D:Posters, short films and seminars can show students that bullying is harmful, and they will learn how to report it.',
'M:Another solution is to provide psychological support.',
'D:School counselors can talk to both the victims and the bullies; this way, victims feel safe again, and bullies understand the reasons for their behavior.',
'M:In addition, teachers could teach empathy in class.',
'D:For example, through role-plays, students imagine how a bullied classmate feels, so they are less likely to hurt others.',
'M:Finally, schools should organize parent-teacher meetings.',
'D:When parents and teachers work together, they can notice the problem early and stop it before it becomes serious.',
'C:If schools apply these solutions, teenagers will feel safer and happier in their educational institutions.']}
};
['ad','cause','effect','ps'].forEach(k=>MODELS[k].unshift(HOCA_MODELS[k]));
MODELS.cause.splice(1,0,HOCA_MODELS.cause2);MODELS.ps.splice(1,0,HOCA_MODELS.ps2);

IDEAS.unshift(
 ['ad','Having a pet in an apartment',[['+ company, less loneliness','a cat waiting at home after work'],['+ teaches responsibility','children feed and walk the pet'],['− not enough space','big dogs cannot run'],['− noise and neighbors / building rules','barking at night, some buildings do not allow pets']]],
 ['cause','Why are people spending less time with their neighbors?',[['busy lives / long working hours','leave at 7 a.m., return after 8 p.m.'],['technology','phones, online series, social media instead of chatting'],['moving house often','no time to build relationships'],['lack of trust','news about crime, doors stay closed']]],
 ['effect','Effects of ordering meals online too often',[['health problems','fat, salt, sugar → weight gain'],['spending too much money','delivery and service fees'],['losing cooking skills / laziness','no need to cook'],['eating alone','in front of a screen, not with family']]],
 ['ps','People spend too much time waiting for public transport',[['more buses in rush hours','shorter waiting time'],['real-time mobile apps','leave home just before the bus arrives'],['special bus lanes','no traffic → buses arrive on time'],['better timetables / more metro lines','trains every 3–5 minutes']]],
 ['cause','Factors that contribute to successful language learning (WT4)',[['consistent effort','30 minutes every day > 5 hours once a week'],['setting clear learning goals','20 new words a week, one film every weekend'],['interest in the target language','music, films, culture → practice outside class'],['building confidence in speaking and writing','not afraid of mistakes → speak more → improve faster']]],
 ['ps','Bullying among teenagers in educational institutions (WT5)',[['organize anti-bullying campaigns','posters, short films, seminars'],['provide psychological support','counselors for victims and bullies'],['teach empathy','role-plays in class'],['organize parent-teacher meetings','notice the problem early']]]
);

/* Sınav simülasyonu: P1 writing kâğıt formatı (prompt + fikir maddeleri + “Write about half a page.”) */
const EXAM = [
 {ty:'cause',p:'Write a paragraph about the reasons why people are spending less time with their neighbors.',ideas:['busy working hours','technology and social media','moving house often'],job:'Explain why this happens. Develop each reason with specific details or realistic examples.'},
 {ty:'effect',p:'Write a paragraph about the effects of ordering meals online too often.',ideas:['health','money','cooking skills and family time'],job:'Show how ordering food online too often affects people. Develop each effect with details or examples.'},
 {ty:'ps',p:'Write a paragraph that offers solutions to the problem of people spending too much time waiting for public transport.',ideas:['more buses during rush hours','real-time mobile apps','special bus lanes'],job:'Define the problem briefly, then explain how each solution will solve it.'},
 {ty:'ad',p:'Write a paragraph about the advantages and disadvantages of having a pet in an apartment.',ideas:['company','responsibility','space','neighbors'],job:'Discuss both sides with explanations or examples.'},
 {ty:'cause',p:'Write a paragraph about factors that contribute to successful language learning.',ideas:['consistent effort','setting clear learning goals','interest in the target language','building confidence in speaking and writing'],job:'Show the connection between each cause and successful language learning.'},
 {ty:'ps',p:'Write a paragraph offering solutions to the problem of bullying among teenagers in educational institutions.',ideas:['organize anti-bullying campaigns','provide psychological support','teach empathy','organize parent-teacher meetings'],job:'Focus on the solutions and explain how they will work.'},
 {ty:'ps',p:'Many university students suffer from poor sleeping habits. Write a paragraph offering solutions to this problem.',ideas:['screens before bed','a regular sleep schedule','caffeine'],job:'Do not explain only the problem; most of the paragraph should be about solutions.'},
 {ty:'effect',p:'Write a paragraph discussing the effects of living in a crowded city.',ideas:['traffic','stress','health'],job:'Explain each effect with details or realistic examples.'},
 {ty:'effect',p:'Write a paragraph discussing the effects of working part-time while studying at university.',ideas:['money','work experience','grades and free time'],job:'Explain each effect with details or realistic examples.'},
 {ty:'cause',p:'Write a paragraph about why people visit foreign countries.',ideas:['culture','work','adventure','relaxation'],job:'Do not discuss the effects of traveling abroad.'},
 {ty:'ps',p:'A lot of people are experiencing problems because of their addiction to social media. Write a paragraph offering solutions.',ideas:['notifications','phones in the bedroom','offline activities'],job:'Explain how each solution will solve the problem.'},
 {ty:'ad',p:'Write a paragraph discussing the drawbacks of living in a dormitory.',ideas:['privacy','noise','rules'],job:'Discuss only the drawbacks.'}
];

/* Writing kâğıtlarında kullanılan düzeltme kodları (WT4 / WT5 geri bildirimleri) */
const CODES = [
 ['ART','article eksik/yanlış','a / an / the eksik veya fazla: “the bully”, “a problem”'],
 ['VERB','fiil eksik','Cümlede fiil yok: “Bullying ^ a problem” → is'],
 ['SVA','özne–fiil uyumu','“the victim don’t” → doesn’t; “this problem affect” → affects'],
 ['WW','yanlış kelime','Anlama uymayan kelime: “old time” → past'],
 ['WWF','yanlış kelime türü','isim/sıfat/fiil karışık: “negative” → negatively, “suspend” → suspension'],
 ['WWO','yanlış kelime sırası','“enough similar beliefs” → similar enough beliefs'],
 ['PL','çoğul eki','“each other’s life” → lives; “two main solution” → solutions'],
 ['SP','yazım','“fist” → first, “bceuse” → because'],
 ['NN','gereksiz','Fazla kelime: “someone is lie” → someone lies; “If he to go” → go'],
 ['S','özne eksik','Her cümlenin öznesi olmalı: “^ can’t understand” → they'],
 ['C','büyük harf','Cümle başı ve özel isimler büyük harf'],
 ['^','eksik kelime','Araya kelime girmeli (to, of, that, modal…)'],
 ['modal','modal eksik/yanlış','“bullies ^ each other less” → will bully; modal + yalın fiil'],
 ['USE PRON','zamir kullan','Aynı ismi tekrar etme: “teenagers … teenagers” → they'],
 ['Repetition','tekrar','Aynı ifadeyi tekrar etme, eş anlamlı kullan']
];
const HOCA_NOT = [
 'Sınav kâğıdı formatı: konu + “You can use the ideas below and/or your own ideas.” + fikir maddeleri + “Write about half a page.”',
 'Cause/effect paragrafında: “Show the connection between a cause and the result. Develop each cause with specific details or realistic examples.”',
 'En sık düzeltmeler: S + V + O düzeni, yardımcı fiiller, modallar; kelime türü (WWF) ve kelime sırası (WWO).',
 'Verilen fikir maddelerini aynen kopyalama: cümleye çevir ve her birine açıklama/örnek ekle.'
];

/* 14 Ara · P1 kitaplarına dayalı ek Writing içeriği (MC2 Unit 1–4, CC Booklet okumaları) */
const MODELS_EK = {
 cause:[
  {t:'Why people move from villages to cities',p:'MC2 Unit 4 · Population Change',s:[
   'T:There are several reasons why many people move from villages to big cities.',
   'M:The main reason is work.',
   'D:In most villages, the only jobs are in farming, and farming does not bring a regular income.',
   'D:In cities, however, there are factories, offices, shops and hospitals, so people can find jobs with a monthly salary.',
   'M:Another reason is education.',
   'D:Villages usually have only a small primary school, while cities have high schools and universities.',
   'D:For this reason, many families move to the city so that their children can get a better education.',
   'M:Finally, cities offer better services.',
   'D:For example, a person who lives in a village may have to travel for hours to see a specialist doctor, but in a city there is a hospital in almost every district.',
   'C:In conclusion, jobs, education and better services are the main reasons why people leave their villages and move to cities.']},
  {t:'Why young people do not read printed newspapers',p:'MC2 Unit 1 · The News Media',s:[
   'T:There are three main reasons why young people do not read printed newspapers today.',
   'M:First, news on the internet is free.',
   'D:A printed newspaper costs money every day, but students can read the same news on websites and apps without paying anything.',
   'M:Second, online news is faster.',
   'D:A newspaper reports what happened yesterday, while news websites and social media share an event a few minutes after it happens.',
   'D:For instance, when there is an earthquake, young people learn about it from their phones long before the next morning’s paper arrives.',
   'M:Finally, young people prefer short and visual content.',
   'D:They are used to videos, photos and short posts, so long articles on paper seem boring and difficult to them.',
   'C:To sum up, because online news is free, fast and visual, printed newspapers are not popular among young people anymore.']}
 ],
 effect:[
  {t:'Effects of studying abroad',p:'MC2 Unit 2 · Education',s:[
   'T:Studying abroad has several positive effects on students.',
   'M:First of all, it improves their foreign language skills.',
   'D:Students have to use the language every day at school, in shops and with their roommates.',
   'D:As a result, they speak more fluently and understand native speakers more easily after a few months.',
   'M:Another effect is that students become more independent.',
   'D:They live far away from their families, so they have to cook, pay their bills and solve their own problems.',
   'M:Finally, studying abroad can help students find a better job in the future.',
   'D:Many international companies prefer to hire graduates who have lived in another country because these people can communicate with different cultures.',
   'C:In short, studying abroad helps students improve their language, become independent and have better career opportunities.']},
  {t:'Effects of working from home',p:'MC2 Unit 3 · The World of Business',s:[
   'T:Working from home has both positive and negative effects on employees.',
   'M:One positive effect is that employees save time and money.',
   'D:They do not have to travel to the office every day, so they do not spend hours in traffic or pay for transport.',
   'D:For example, an employee who used to spend two hours on the bus can use this time to rest or to spend with the family.',
   'M:On the other hand, working from home can make people feel lonely.',
   'D:They do not see their colleagues, and they miss the short conversations they used to have during coffee breaks.',
   'M:Another negative effect is that it becomes difficult to separate work and private life.',
   'D:Because the laptop is always at home, many people answer emails late at night and do not have enough time to relax.',
   'C:In conclusion, working from home saves time and money, but it can also cause loneliness and longer working hours.']},
  {t:'Effects of rapid population growth on a city',p:'MC2 Unit 4 · Population Change',s:[
   'T:Rapid population growth has several negative effects on a city.',
   'M:The first effect is heavy traffic.',
   'D:When thousands of new people move to a city every year, the number of cars increases much faster than the number of roads.',
   'D:As a result, people spend hours in traffic jams every morning and evening.',
   'M:The second effect is a shortage of housing.',
   'D:There are not enough apartments for everyone, so rents become very high and some families have to live in small, crowded homes.',
   'M:Finally, public services cannot meet the needs of the population.',
   'D:For instance, schools become overcrowded, and patients have to wait for weeks to see a doctor at a public hospital.',
   'C:In short, rapid population growth causes traffic, housing problems and poor public services in a city.']}
 ],
 ps:[
  {t:'Fake news on social media',p:'MC2 Unit 1 · Citizen Journalism · Booklet: Media Literacy',s:[
   'T:Fake news on social media is a serious problem today, but there are several ways to solve it.',
   'M:First, schools should teach media literacy.',
   'D:If students learn how to check the source of a story and compare it with other reliable websites, they will not believe everything they see online.',
   'M:Second, social media companies must do more to stop fake news.',
   'D:For example, they can label posts that contain false information and remove accounts that share fake stories again and again.',
   'M:Finally, users should think before they share a post.',
   'D:Many people share shocking news immediately without reading it carefully, so a few seconds of checking can stop false information from spreading.',
   'C:In conclusion, if schools, social media companies and users work together, the problem of fake news can be reduced.']},
  {t:'Overcrowded classrooms',p:'MC2 Unit 2 · Education',s:[
   'T:Overcrowded classrooms are a common problem in many schools, and there are a few possible solutions to it.',
   'M:One solution is to build new schools in crowded areas.',
   'D:If the government opens new schools in districts where the population is growing quickly, the number of students in each class will decrease.',
   'M:Another solution is to hire more teachers.',
   'D:With more teachers, schools can divide large classes into two smaller groups, so each student can get more attention.',
   'M:Finally, schools can use technology to support learning.',
   'D:For instance, students can watch some lessons online and come to school for discussions and practice, which makes classrooms less crowded.',
   'C:To conclude, building new schools, hiring more teachers and using technology can help solve the problem of overcrowded classrooms.']},
  {t:'Housing problems in big cities',p:'MC2 Unit 4 · Challenges Facing the World’s Cities',s:[
   'T:Many people in big cities cannot find affordable homes, but this problem can be solved in several ways.',
   'M:First, the government should build low-cost apartments.',
   'D:These apartments can be rented to young people and low-income families at a lower price than private homes.',
   'M:Second, empty buildings can be turned into homes.',
   'D:In many cities, old offices and factories are not used anymore, so they can be changed into apartments instead of building new ones.',
   'M:Finally, companies can be encouraged to open offices in smaller towns.',
   'D:If people can find good jobs outside big cities, fewer people will move to them, and rents will not rise so quickly.',
   'C:In conclusion, low-cost apartments, the use of empty buildings and jobs in smaller towns can help solve housing problems in big cities.']}
 ]
};
const EXAM_EK = [
 {ty:'cause',p:'Write a paragraph about the reasons why people move from villages to cities.',ideas:['job opportunities','better education','health services'],job:'Explain why this happens. Develop each reason with specific details or realistic examples.'},
 {ty:'cause',p:'Write a paragraph about why young people do not read printed newspapers.',ideas:['free online news','speed of social media','short and visual content'],job:'Explain the reasons. Support each reason with a detail or an example.'},
 {ty:'effect',p:'Write a paragraph discussing the effects of studying abroad on students.',ideas:['language skills','independence','career opportunities'],job:'Show the connection between the cause and the results. Develop each effect with specific details or realistic examples.'},
 {ty:'effect',p:'Write a paragraph discussing the effects of working from home.',ideas:['saving time and money','loneliness','work and private life'],job:'Explain each effect and give an example.'},
 {ty:'effect',p:'Write a paragraph about the effects of rapid population growth on a city.',ideas:['traffic','housing','schools and hospitals'],job:'Show how population growth leads to each result.'},
 {ty:'ps',p:'Fake news spreads very quickly on social media. Write a paragraph offering solutions to this problem.',ideas:['media literacy at school','social media companies','careful users'],job:'Define the problem briefly, then explain how each solution will solve it.'},
 {ty:'ps',p:'Write a paragraph offering solutions to the problem of overcrowded classrooms.',ideas:['new schools','more teachers','online lessons'],job:'Explain how each solution will reduce the problem.'},
 {ty:'ps',p:'Many people in big cities cannot find affordable homes. Write a paragraph offering solutions to this problem.',ideas:['low-cost apartments','using empty buildings','jobs in smaller towns'],job:'Explain each solution and how it will help.'}
];
const IDEAS_EK = [
 ['cause','Why do people move from villages to cities? (MC2 U4)',[['jobs with a regular salary','factories, offices, hospitals'],['better education','high schools and universities'],['better services','a specialist doctor in every district']]],
 ['cause','Why don’t young people read printed newspapers? (MC2 U1)',[['online news is free','apps and websites'],['social media is faster','an earthquake on your phone in minutes'],['short, visual content','videos and photos instead of long articles']]],
 ['effect','Effects of studying abroad (MC2 U2)',[['better language skills','using the language every day'],['more independence','cooking, bills, own problems'],['better jobs','international companies']]],
 ['effect','Effects of working from home (MC2 U3)',[['+ saves time and money','no traffic, no transport costs'],['− loneliness','no coffee-break chats'],['− work never ends','emails late at night']]],
 ['effect','Effects of rapid population growth on a city (MC2 U4)',[['traffic jams','more cars than roads'],['housing shortage','high rents, crowded homes'],['poor public services','crowded schools, long hospital waits']]],
 ['ps','Fake news on social media (MC2 U1 · Media Literacy)',[['media literacy lessons','check the source, compare'],['action by social media companies','label or remove false posts'],['think before you share','a few seconds of checking']]],
 ['ps','Overcrowded classrooms (MC2 U2)',[['build new schools','growing districts'],['hire more teachers','split big classes'],['use technology','some lessons online']]],
 ['ps','Housing problems in big cities (MC2 U4)',[['low-cost apartments','for young people and low-income families'],['use empty buildings','old offices and factories'],['jobs in smaller towns','fewer people move to big cities']]]
];
/* Hata avı: syllabus gramerine (hafta 1–12) göre öğrenci paragrafları. {yanlış|KOD|doğru|neden} */
const HATA = [
 {t:'Why people move to cities',p:'Cause · MC2 Unit 4',x:'There are several reasons why people move from villages to cities. First, {there is|SVA|there are|Çoğul isim (many job opportunities) → there are.} many job opportunities in cities. People can work in {factory|ART|a factory|Tekil sayılabilir isimden önce a/an gerekir.} or in an office and earn a regular salary. Second, cities have {more better|NN|better|better zaten karşılaştırma; more fazla.} schools than villages. Parents want {that their children get|WW|their children to get|want + nesne + to + fiil.} a good education. Finally, {because of hospitals are|WW|because hospitals are|because + cümle (özne + fiil); because of + isim.} closer, people feel safer in cities. To conclude, jobs, education and health services {is|SVA|are|Üç ayrı özne (and ile bağlı) → çoğul fiil.} the main reasons for moving to cities.'},
 {t:'Effects of social media on students',p:'Effect · MC2 Unit 1',x:'Social media has several effects on university students. First, it {affect|SVA|affects|Tekil özne (it) → fiile -s.} their sleep. Many students check their phones in bed, so they {doesn’t|SVA|don’t|they → don’t.} sleep enough. Second, social media can be {a waste time|^|a waste of time|a waste of + isim: “a waste of time”.}. Students {have spent|WW|spend|Genel alışkanlık → present simple.} hours on videos instead of studying. Another effect is that some students feel {depress|WWF|depressed|-ed sıfat: kişinin hissettiği duygu.} when they compare their lives with other people’s posts. In short, social media affects students’ sleep, time and {happy|WWF|happiness|İsim gerekiyor (sleep, time and …).}.'},
 {t:'Fake news',p:'Problem–solution · Booklet: Media Literacy',x:'Fake news is {the serious problem|ART|a serious problem|İlk kez söz edilen, genel bir sorun → a.} today. One solution is media literacy lessons. If students {will learn|WW|learn|If cümlesinde present simple; will ana cümlede.} how to check a source, they will not believe every post. Another solution is that social media companies {should to remove|NN|should remove|Modal + yalın fiil; to fazla.} false posts. Also, users must {thinking|WWF|think|must + yalın fiil.} before they share something. People are {enough careful|WWO|careful enough|Sıfat + enough.} when they read news online. In conclusion, these solutions {can reducing|WWF|can reduce|can + yalın fiil.} the problem.'},
 {t:'Studying abroad',p:'Effect · MC2 Unit 2',x:'Studying abroad has many positive {effect|PL|effects|many + çoğul isim.} on students. First, they {improves|SVA|improve|they → fiile -s gelmez.} their language skills because they speak the language every day. Second, students become {more independent than|NN|more independent|Karşılaştırılan ikinci şey yoksa than kullanma.}. They cook, clean and pay their bills {theirselves|WWF|themselves|Dönüşlü zamir: themselves.}. Finally, many companies prefer {hire|WWF|to hire|prefer + to + fiil (ya da -ing).} graduates who {has|SVA|have|who, graduates’ı niteler → çoğul: have.} lived in another country. In short, studying abroad helps students in many ways.'},
 {t:'Working part-time',p:'Advantages / disadvantages · Paragraph 3',x:'Working part-time while studying {have|SVA|has|Gerund özne (Working part-time) tekil sayılır → has.} advantages and disadvantages. On the one hand, students earn {a money|ART|money|money sayılamaz → a/an almaz.}. They also learn how to manage {there|SP|their|İyelik: their.} time. On the other hand, a student who works every evening is often too {tire|WWF|tired|too + sıfat; -ed sıfatı.} to study. As a result, this student {can’t to get|NN|can’t get|Modal + yalın fiil; to fazla.} good grades. Last year my friend {work|WW|worked|Last year → past simple.} in a café, and his grades went down. To sum up, working part-time is useful, but it can be harmful for students’ grades.'}
];
for(const k in MODELS_EK)MODELS[k].push(...MODELS_EK[k]);EXAM.push(...EXAM_EK);IDEAS.push(...IDEAS_EK);

/* WT2 betimleme ve essay için booklet’e dayalı konular */
MODELS.desc.push({t:'Boğaziçi University',p:'Booklet okuması: Boğaziçi University · Description of a Place',s:[
 'T:Boğaziçi University is one of the oldest and most beautiful universities in Turkey.',
 'M:It is located in Bebek, on the European side of Istanbul, and it has a wonderful view of the Bosphorus.',
 'D:The university was founded as Robert College in 1863, so it has a long history.',
 'M:The South Campus is the most famous part of the university.',
 'D:It has old stone buildings, tall trees and green gardens, and students often sit on the grass between their classes.',
 'M:Boğaziçi is also famous for teaching in English.',
 'D:That is why many students study English for a year at the preparatory school before they start their departments.',
 'M:In addition, there are many student clubs, from mountaineering to theatre.',
 'C:All in all, Boğaziçi is a historic, green and lively place, and it is a great university to study at.']});
IDEAS.push(
 ['desc','Describe a holiday destination (Booklet: Marrakech · Favorite Holiday Destination)',[['location and climate','in the west of Morocco, hot and dry'],['things to do','markets, old squares, mountains nearby'],['food','tagine, mint tea'],['why visit','colourful, different culture']]],
 ['desc','Describe a historical building (Booklet: Pera Palace · Hagia Sophia)',[['where and when it was built','Istanbul, 19th century / 6th century'],['what it looks like','big dome, old furniture, marble'],['famous visitors / history','writers, kings, emperors'],['why it is special','a museum of history']]],
 ['desc','Describe your university campus (Booklet: Boğaziçi University)',[['location','Bebek, Bosphorus view'],['buildings and nature','stone buildings, trees, gardens'],['student life','clubs, cafés, sports'],['general feeling','historic, green, lively']]],
 ['essay','Causes and effects of moving to big cities (MC2 Unit 4)',[['intro: background + thesis','millions move every year; this has reasons and results'],['body: causes','jobs, education, services'],['body: effects','traffic, housing, pollution'],['conclusion','summary + recommendation']]],
 ['essay','Solutions to the problem of fake news (MC2 Unit 1 · Media Literacy)',[['intro: background + thesis','fake news spreads fast; three solutions'],['body: schools','media literacy lessons'],['body: companies and users','label posts, think before sharing'],['conclusion','work together']]]);
SCOPE.listening=[['Skillful L&S 1','Unit 1 Character · Unit 2 Time · Unit 3 Cities · Unit 4 Culture · Unit 5 Food · Unit 6 Extremes · Unit 7 Progress'],['CC Booklet (SL)','Bilingualism · Basketball · Portobello Road Market · Chocolate · Pera Palace'],['Beceriler','Selective listening, not alma, sayı ve isim yakalama, ana fikir']];
SCOPE.reading2=[['P1B okumaları','Life at Three Universities · Work and Stress · Three Interesting Jobs · Marrakech · Heathrow Airport · University Admissions around the World · Minerva University']];
return {TYPES,FR,MODELS,IDEAS,DRILLS,RUBRIC,TRAPS,SCOPE,PLAN,EXAM,CODES,HOCA_NOT,SYN,WF,WFQ,HATA};
})();
